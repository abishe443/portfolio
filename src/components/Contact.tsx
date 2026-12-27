"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { isValidEmail, isValidExternalUrl } from "@/lib/utils";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";
const IS_FORMSPREE_CONFIGURED = isValidExternalUrl(FORMSPREE_ENDPOINT);

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function ChannelIcon({ id }: { id: "email" | "github" | "linkedin" }) {
  if (id === "email") return <Mail className="h-4 w-4" aria-hidden="true" />;
  if (id === "github") return <Github className="h-4 w-4" aria-hidden="true" />;
  return <Linkedin className="h-4 w-4" aria-hidden="true" />;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  function validate(values: FormState): Partial<FormState> {
    const next: Partial<FormState> = {};
    if (values.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!isValidEmail(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!IS_FORMSPREE_CONFIGURED) {
      setStatus("error");
      setStatusMessage(
        "This contact form is not configured yet. Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in your environment variables to enable real submissions.",
      );
      return;
    }

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      setStatusMessage("");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || "Portfolio inquiry",
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        const remoteMessage =
          payload && Array.isArray(payload.errors) && payload.errors[0]?.message
            ? String(payload.errors[0].message)
            : "Your message could not be sent right now. Please try again later.";
        setStatus("error");
        setStatusMessage(remoteMessage);
        return;
      }

      setStatus("success");
      setStatusMessage("Thank you! Your message has been sent successfully.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus("error");
      setStatusMessage(
        "A network error prevented sending your message. Please check your connection and try again.",
      );
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="06"
              eyebrow="Contact"
              title="Get in Touch"
              description="Open to connecting about web development learning, collaborations, or future internships."
              headingId="contact-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              {/* Public Contact & Social Channels */}
              <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {profile.contactChannels.map((channel) => {
                  const isConfigured =
                    channel.id === "email"
                      ? isValidEmail(channel.value)
                      : isValidExternalUrl(channel.value);

                  if (isConfigured) {
                    const href =
                      channel.id === "email"
                        ? `${channel.hrefPrefix ?? "mailto:"}${channel.value}`
                        : channel.value;
                    return (
                      <a
                        key={channel.id}
                        href={href}
                        target={channel.id === "email" ? undefined : "_blank"}
                        rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                        className="group flex flex-col justify-between rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-4 transition-colors hover:border-[var(--accent)]"
                      >
                        <div className="flex items-center justify-between text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                          <ChannelIcon id={channel.id} />
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="mt-4">
                          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                            {channel.label}
                          </p>
                          <p className="mt-1 truncate text-xs font-medium text-[var(--text)]">
                            {channel.value}
                          </p>
                        </div>
                      </a>
                    );
                  }

                  return (
                    <div
                      key={channel.id}
                      className="flex flex-col justify-between rounded-sm border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/60 p-4"
                    >
                      <div className="flex items-center justify-between text-[var(--text-muted)]">
                        <ChannelIcon id={channel.id} />
                        <span className="font-mono text-[9px] tracking-[0.06em] uppercase">
                          Placeholder
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                          {channel.label}
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                          {channel.placeholderText}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Formspree Contact Form */}
              <div className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--text)]">
                      Send a Message
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Powered by Formspree (environment-configured).
                    </p>
                  </div>
                  <span
                    className="rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium uppercase"
                    style={
                      IS_FORMSPREE_CONFIGURED
                        ? {
                            backgroundColor: "var(--status-green-bg)",
                            borderColor: "var(--status-green-border)",
                            color: "var(--status-green-text)",
                          }
                        : {
                            backgroundColor: "var(--status-amber-bg)",
                            borderColor: "var(--status-amber-border)",
                            color: "var(--status-amber-text)",
                          }
                    }
                  >
                    {IS_FORMSPREE_CONFIGURED ? "Formspree Connected" : "Not Configured"}
                  </span>
                </div>

                {!IS_FORMSPREE_CONFIGURED ? (
                  <div
                    id="formspree-config-notice"
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-sm border p-4 text-sm"
                    style={{
                      backgroundColor: "var(--status-amber-bg)",
                      borderColor: "var(--status-amber-border)",
                      color: "var(--status-amber-text)",
                    }}
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="font-semibold">
                        Contact form is not configured yet — submissions are disabled.
                      </p>
                      <p>
                        To activate real message delivery, create a Formspree form and set{" "}
                        <code className="rounded-sm bg-black/10 px-1 py-0.5 font-mono dark:bg-white/10">
                          NEXT_PUBLIC_FORMSPREE_ENDPOINT
                        </code>{" "}
                        in <code className="font-mono">.env.local</code> (or your deployment
                        environment settings), then rebuild the app. No messages are simulated.
                      </p>
                    </div>
                  </div>
                ) : null}

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-describedby={
                    !IS_FORMSPREE_CONFIGURED ? "formspree-config-notice" : undefined
                  }
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text)] uppercase"
                      >
                        Name <span className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Your name"
                        className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs"
                          style={{ color: "var(--status-red-text)" }}
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text)] uppercase"
                      >
                        Email <span className="text-[var(--accent)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="you@example.com"
                        className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs"
                          style={{ color: "var(--status-red-text)" }}
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text)] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="What would you like to talk about?"
                      className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--text)] uppercase"
                    >
                      Message <span className="text-[var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Write your message here..."
                      className="w-full resize-y rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs"
                        style={{ color: "var(--status-red-text)" }}
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === "success" ? (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-sm border p-3.5 text-xs"
                      style={{
                        backgroundColor: "var(--status-green-bg)",
                        borderColor: "var(--status-green-border)",
                        color: "var(--status-green-text)",
                      }}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </div>
                  ) : null}

                  {status === "error" && statusMessage ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border p-3.5 text-xs"
                      style={{
                        backgroundColor: "var(--status-red-bg)",
                        borderColor: "var(--status-red-border)",
                        color: "var(--status-red-text)",
                      }}
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={!IS_FORMSPREE_CONFIGURED || status === "submitting"}
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {!IS_FORMSPREE_CONFIGURED
                          ? "Form Not Configured"
                          : status === "submitting"
                            ? "Sending..."
                            : "Send Message"}
                      </span>
                    </button>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">
                      * Required fields
                    </p>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
