"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/MotionPrimitives";
import { SocialLinks } from "@/components/SocialLinks";
import { SectionHeader } from "@/components/SectionHeader";
import { isValidEmail, isValidExternalUrl } from "@/lib/utils";

const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() ?? "";
const IS_FORMSPREE_CONFIGURED = isValidExternalUrl(FORMSPREE_ENDPOINT);

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const email = profile.contactChannels.find(
    (channel) => channel.id === "email",
  )?.value;
  const [notice, setNotice] = useState("");
  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Email copied");
    } catch {
      setNotice("Select the email address to copy it manually.");
    }
  }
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
      const first = Object.keys(validationErrors)[0];
      document.getElementById("contact-" + first)?.focus();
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
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader
              index="06"
              eyebrow="Contact"
              title="Get in Touch"
              description="Working on a web app, exploring cloud tools or editing a video? I’d love to hear about your project and learn together."
              headingId="contact-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              {email && (
                <div className="surface-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    className="flex items-center gap-2 text-sm font-medium hover:text-[var(--accent)] [overflow-wrap:anywhere]"
                    href={"mailto:" + email}
                  >
                    <Mail
                      size={18}
                      aria-hidden
                      className="text-[var(--accent)] shrink-0"
                    />
                    {email}
                  </a>
                  <button
                    className="cmd-trigger"
                    onClick={copyEmail}
                    onBlur={() => setNotice("")}
                  >
                    <Copy size={14} aria-hidden />
                    Copy email
                  </button>
                  <span
                    role="status"
                    className="empty:hidden w-full font-mono text-xs text-[var(--accent)]"
                  >
                    {notice}
                  </span>
                </div>
              )}
              <SocialLinks mode="icons" />
              {IS_FORMSPREE_CONFIGURED && (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-describedby={
                    !IS_FORMSPREE_CONFIGURED
                      ? "formspree-config-notice"
                      : undefined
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
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Your name"
                        className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-transform focus:border-[var(--accent)] focus:outline-2 focus:outline-[var(--accent)]"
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
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-transform focus:border-[var(--accent)] focus:outline-2 focus:outline-[var(--accent)]"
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
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="What would you like to talk about?"
                      className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-transform focus:border-[var(--accent)] focus:outline-2 focus:outline-[var(--accent)]"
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
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Write your message here..."
                      className="w-full resize-y rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/70 transition-transform focus:border-[var(--accent)] focus:outline-2 focus:outline-[var(--accent)]"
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
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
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
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{statusMessage}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={
                        !IS_FORMSPREE_CONFIGURED || status === "submitting"
                      }
                      className="inline-flex h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)] transition-[background-color,transform] duration-150 hover:-translate-y-[1px] hover:bg-[var(--accent-hover)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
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
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
