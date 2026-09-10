type JsonLdScriptProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/*
  `<` is escaped to its unicode form before the payload lands in the tag.

  `JSON.stringify` does not do this, and the Next.js JSON-LD guide calls it out
  explicitly: a value containing `</script>` would close the tag early and let
  whatever followed parse as markup. Every value here is authored in this repo
  today, but FAQ answers, review quotes and article text are exactly the fields
  that get edited later by someone who is not thinking about escaping. The
  escape is invisible to parsers — \u003c decodes back to `<`.
*/
export function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
