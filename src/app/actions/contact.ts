"use server";

import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { sendContactEmail } from "@/lib/email/send-contact";

export type ContactFormState = {
  ok: boolean;
  error?: string;
};

export async function submitContactForm(
  data: ContactFormValues
): Promise<ContactFormState> {
  const parsed = contactFormSchema.safeParse(data);

  if (!parsed.success) {
    return { ok: false, error: "Please check the form and try again." };
  }

  try {
    await sendContactEmail(parsed.data);
    return { ok: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";
    return {
      ok: false,
      error:
        process.env.NODE_ENV === "development"
          ? message
          : "We couldn't send your message. Please call us directly.",
    };
  }
}
