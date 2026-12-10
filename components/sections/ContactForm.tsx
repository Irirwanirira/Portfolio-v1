"use client";

import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

export function ContactForm() {
  const {
    register,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const valid = await trigger();
    if (!valid) e.preventDefault();
  };

  return (
    <form
      action="https://formsubmit.co/a96f568d6294b8867987549d1239033a"
      method="POST"
      target="_blank"
      onSubmit={onSubmit}
      className="rounded-[28px] border border-border bg-surface p-6 md:p-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Send a message
        </p>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> replies in
          24h
        </span>
      </div>

      <div className="space-y-4">
        <Field label="Your name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            className={inputClasses(!!errors.name)}
            {...register("name", {
              required: "Name is required",
              maxLength: { value: 120, message: "Max 120 characters" },
            })}
          />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            className={inputClasses(!!errors.email)}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email",
              },
            })}
          />
        </Field>

        <Field label="Message" error={errors.message?.message}>
          <textarea
            rows={5}
            placeholder="Tell me about the role, team or project."
            className={cn(inputClasses(!!errors.message), "min-h-[140px] resize-y")}
            {...register("message", {
              required: "A short message helps.",
              maxLength: { value: 2000, message: "Max 2000 characters" },
            })}
          />
        </Field>
      </div>

      <Button
        type="submit"
        size="lg"
        variant="accent"
        className="mt-6 w-full"
        disabled={isSubmitting}
      >
        <Send size={14} />
        Send message
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {label}
        </span>
        {error && <span className="text-[11px] text-accent">{error}</span>}
      </span>
      {children}
    </label>
  );
}

function inputClasses(hasError: boolean) {
  return cn(
    "w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-strong focus:border-accent focus:outline-none",
    hasError ? "border-accent/60" : "border-border",
  );
}
