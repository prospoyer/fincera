#!/usr/bin/env bash
# Provision a free-tier EC2 instance for Fincera (eu-west-2)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ -f .env ]]; then
  export AWS_ACCESS_KEY_ID=$(grep -E '^AWS_ACCESS_KEY_ID=' .env | cut -d= -f2-)
  export AWS_SECRET_ACCESS_KEY=$(grep -E '^AWS_SECRET_ACCESS_KEY=' .env | cut -d= -f2-)
  export AWS_REGION=$(grep -E '^AWS_REGION=' .env | cut -d= -f2-)
fi

: "${AWS_ACCESS_KEY_ID:?Set AWS_ACCESS_KEY_ID in .env}"
: "${AWS_SECRET_ACCESS_KEY:?Set AWS_SECRET_ACCESS_KEY in .env}"
export AWS_REGION="${AWS_REGION:-eu-west-2}"
export AWS_DEFAULT_REGION="$AWS_REGION"

export AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY

KEY_NAME="fincera-deploy"
KEY_PATH="$HOME/.ssh/${KEY_NAME}.pem"
SG_NAME="fincera-web-sg"
INSTANCE_NAME="fincera-web"
STATE_FILE="$ROOT/.ec2-instance.json"

AMI_ID=$(aws ec2 describe-images \
  --owners amazon \
  --filters "Name=name,Values=al2023-ami-2023.*-x86_64" "Name=state,Values=available" \
  --query 'sort_by(Images, &CreationDate)[-1].ImageId' \
  --output text)

echo "→ AMI: $AMI_ID"

if ! aws ec2 describe-key-pairs --key-names "$KEY_NAME" &>/dev/null; then
  echo "→ Creating key pair $KEY_NAME"
  aws ec2 create-key-pair --key-name "$KEY_NAME" \
    --query 'KeyMaterial' --output text > "$KEY_PATH"
  chmod 400 "$KEY_PATH"
else
  echo "→ Key pair $KEY_NAME already exists"
  [[ -f "$KEY_PATH" ]] || echo "⚠ Missing $KEY_PATH — create a new key pair or restore the PEM"
fi

VPC_ID=$(aws ec2 describe-vpcs --filters Name=is-default,Values=true \
  --query 'Vpcs[0].VpcId' --output text)

SG_ID=$(aws ec2 describe-security-groups \
  --filters "Name=group-name,Values=$SG_NAME" "Name=vpc-id,Values=$VPC_ID" \
  --query 'SecurityGroups[0].GroupId' --output text 2>/dev/null || echo "None")

if [[ "$SG_ID" == "None" || -z "$SG_ID" ]]; then
  echo "→ Creating security group $SG_NAME"
  SG_ID=$(aws ec2 create-security-group \
    --group-name "$SG_NAME" \
    --description "Fincera web - HTTP SSH" \
    --vpc-id "$VPC_ID" \
    --query 'GroupId' --output text)
  aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 22 --cidr 0.0.0.0/0
  aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 80 --cidr 0.0.0.0/0
  aws ec2 authorize-security-group-ingress --group-id "$SG_ID" --protocol tcp --port 443 --cidr 0.0.0.0/0
fi

echo "→ Security group: $SG_ID"

USER_DATA=$(base64 -w0 < "$ROOT/scripts/ec2-user-data.sh")

INSTANCE_ID=$(aws ec2 run-instances \
  --image-id "$AMI_ID" \
  --instance-type t3.micro \
  --key-name "$KEY_NAME" \
  --security-group-ids "$SG_ID" \
  --user-data "$USER_DATA" \
  --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=$INSTANCE_NAME}]" \
  --query 'Instances[0].InstanceId' \
  --output text)

echo "→ Launched instance: $INSTANCE_ID"
echo "→ Waiting for instance to run..."
aws ec2 wait instance-running --instance-ids "$INSTANCE_ID"

PUBLIC_IP=$(aws ec2 describe-instances --instance-ids "$INSTANCE_ID" \
  --query 'Reservations[0].Instances[0].PublicIpAddress' --output text)

echo "→ Allocating Elastic IP..."
EIP_ALLOC=$(aws ec2 allocate-address --domain vpc --query 'AllocationId' --output text)
aws ec2 associate-address --instance-id "$INSTANCE_ID" --allocation-id "$EIP_ALLOC" >/dev/null
PUBLIC_IP=$(aws ec2 describe-addresses --allocation-ids "$EIP_ALLOC" \
  --query 'Addresses[0].PublicIp' --output text)

cat > "$STATE_FILE" <<EOF
{
  "instanceId": "$INSTANCE_ID",
  "publicIp": "$PUBLIC_IP",
  "elasticIpAllocationId": "$EIP_ALLOC",
  "region": "$AWS_REGION",
  "keyPath": "$KEY_PATH",
  "securityGroupId": "$SG_ID"
}
EOF

echo ""
echo "✓ EC2 ready"
echo "  Instance: $INSTANCE_ID"
echo "  Elastic IP: $PUBLIC_IP ($EIP_ALLOC)"
echo "  SSH: ssh -i $KEY_PATH ec2-user@$PUBLIC_IP"
echo ""
echo "Next: ./scripts/docker-deploy.sh"
