"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitContactForm } from "@/app/actions/contact";
import { serviceOptions } from "@/lib/site-config";
import { SCOPE_STORAGE_KEY } from "@/lib/scoping";
import { HEALTH_STORAGE_KEY } from "@/lib/tools";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  className?: string;
};

export function ContactForm({ className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      service: "not-sure",
      message: "",
      consent: false,
    },
  });

  /*
    Pick up a scope handed over by the scoping tool. Read once on mount and
    cleared immediately, so a stale summary never reappears on a later visit.
    Only fills an untouched message field — never overwrites typing.
  */
  useEffect(() => {
    try {
      const stored =
        sessionStorage.getItem(SCOPE_STORAGE_KEY) ??
        sessionStorage.getItem(HEALTH_STORAGE_KEY);
      if (!stored) return;
      sessionStorage.removeItem(SCOPE_STORAGE_KEY);
      sessionStorage.removeItem(HEALTH_STORAGE_KEY);
      if (!form.getValues("message")) {
        form.setValue("message", stored, { shouldDirty: true });
      }
    } catch {
      // Storage unavailable: the form just opens empty.
    }
  }, [form]);

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const result = await submitContactForm(values);
    if (result.ok) {
      setSubmitted(true);
      return;
    }
    setServerError(result.error ?? "Something went wrong. Please try again.");
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 px-5 py-12 text-center sm:px-8 sm:py-16",
          className
        )}
      >
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden />
        <h3 className="mt-4 font-display text-2xl">We&apos;ll be in touch</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. A member of our team will respond within 24
          hours.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        id="contact-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("space-y-5", className)}
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Jane Smith"
                    autoComplete="name"
                    className="h-11 rounded-xl border-border bg-background/60"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="jane@company.com"
                    autoComplete="email"
                    className="h-11 rounded-xl border-border bg-background/60"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Acme Inc."
                    autoComplete="organization"
                    className="h-11 rounded-xl border-border bg-background/60"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone (optional)</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    placeholder="(646) 555-0100"
                    autoComplete="tel"
                    className="h-11 rounded-xl border-border bg-background/60"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What do you need help with?</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="h-11 w-full rounded-xl border-border bg-background/60">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {serviceOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tell us about your business</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Revenue range, current software, timeline, pain points..."
                  rows={5}
                  className="rounded-xl border-border bg-background/60"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start gap-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(checked === true)
                  }
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-normal text-muted-foreground">
                  I agree to the{" "}
                  <Link
                    href="/privacy"
                    className="text-foreground underline-offset-4 hover:underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and consent to Fincera contacting me about my inquiry.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        {serverError ? (
          <p role="alert" className="text-sm text-destructive">
            {serverError}
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          disabled={form.formState.isSubmitting}
          className="glow-brand h-12 w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            "Request consultation"
          )}
        </Button>
      </form>
    </Form>
  );
}
