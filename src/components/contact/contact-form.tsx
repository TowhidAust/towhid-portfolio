"use client";

import { LoaderCircleIcon } from "lucide-react";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ContactInput } from "@/lib/contact-schema";

/** Validation code is only downloaded once someone submits the form. */
const resolver: Resolver<ContactInput> = async (values, ...rest) => {
  try {
    const { contactResolver } = await import("@/lib/contact-resolver");
    return await contactResolver(values, ...rest);
  } catch {
    // If the download fails, submit anyway: the server applies the same rules.
    return { values, errors: {} };
  }
};

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver,
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setSent(false);
    let message =
      "Your message couldn't be sent. Check your connection and try again.";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        reset();
        setSent(true);
        return;
      }
      const body: { message?: string } = await response.json();
      message = body.message ?? message;
    } catch {
      // Keep the connection message.
    }
    setError("root", { message });
  }

  const describe = (name: keyof ContactInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const errorText = (name: keyof ContactInput) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="text-sm text-destructive">
        {errors[name].message}
      </p>
    );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 rounded-2xl border bg-card p-5 sm:grid-cols-2 sm:p-7"
    >
      {fields.map(({ name, label, ...input }) => (
        <div
          key={name}
          className={
            name === "subject"
              ? "grid content-start gap-2 sm:col-span-2"
              : "grid content-start gap-2"
          }
        >
          <Label htmlFor={`contact-${name}`}>{label}</Label>
          <Input
            id={`contact-${name}`}
            className="h-11"
            {...input}
            {...describe(name)}
            {...register(name)}
          />
          {errorText(name)}
        </div>
      ))}
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          className="min-h-36"
          {...describe("message")}
          {...register("message")}
        />
        {errorText("message")}
      </div>
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="contact-website">Leave this empty</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11 px-6 text-base"
        >
          {isSubmitting && (
            <LoaderCircleIcon aria-hidden className="animate-spin" />
          )}
          {isSubmitting ? "Sending" : "Send message"}
        </Button>
        <div role="status">
          {sent && <p>Message sent. Thank you, I&apos;ll reply by email.</p>}
          {errors.root && (
            <p className="text-destructive">{errors.root.message}</p>
          )}
        </div>
      </div>
    </form>
  );
}
