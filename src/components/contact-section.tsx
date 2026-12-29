"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { usePortfolioUI } from "@/components/ui-context";
import { Reveal } from "@/components/ui/reveal";
import { BrandIcon, type BrandName } from "@/components/ui/brand-icons";
import { cn, copyText } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const SOCIALS: Array<{ name: BrandName; label: string; href: string }> = [
  { name: "github", label: "GitHub", href: PROFILE.github },
  { name: "linkedin", label: "LinkedIn", href: PROFILE.linkedin },
  { name: "x", label: "X / Twitter", href: PROFILE.x },
  { name: "threads", label: "Threads", href: PROFILE.threads },
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please tell me your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address so I can reply.";
  }
  if (values.subject.trim().length < 2) {
    errors.subject = "Add a short subject.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Tell me a little more — at least 10 characters.";
  }
  return errors;
}

function fieldClass(hasError: boolean) {
  return cn(
    "contact-input w-full rounded-xl border bg-transparent px-4 text-[15px] text-panel-fg outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-panel-muted/55 focus:ring-2",
    hasError
      ? "border-panel-danger focus:border-panel-danger focus:ring-panel-danger/15"
      : "border-panel-line focus:border-panel-focus focus:ring-panel-focus/15",
  );
}

export function ContactSection() {
  const { copyEmail, showToast } = usePortfolioUI();
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [status, setStatus] = useState<"idle" | "opening">("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const copyTimer = useRef<number | null>(null);
  const draftCopyTimer = useRef<number | null>(null);
  const statusTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      if (draftCopyTimer.current) window.clearTimeout(draftCopyTimer.current);
      if (statusTimer.current) window.clearTimeout(statusTimer.current);
    };
  }, []);

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const handleCopy = async () => {
    await copyEmail();
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const validateAndFocus = () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = (
      ["name", "email", "subject", "message"] as const
    ).find((field) => nextErrors[field]);

    if (firstError) {
      const refs = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };
      refs[firstError].current?.focus();
      return false;
    }

    return true;
  };

  const buildDraftBody = () =>
    `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;

  const handleCopyDraft = async () => {
    if (!validateAndFocus()) return;
    const formatted = `To: ${PROFILE.email}\nSubject: ${values.subject.trim()}\n\n${buildDraftBody()}`;
    try {
      await copyText(formatted);
      setCopiedDraft(true);
      showToast("Draft copied — paste into any email app");
      if (draftCopyTimer.current) window.clearTimeout(draftCopyTimer.current);
      draftCopyTimer.current = window.setTimeout(
        () => setCopiedDraft(false),
        2000,
      );
    } catch {
      showToast(`Could not copy — email is ${PROFILE.email}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateAndFocus()) return;

    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(buildDraftBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("opening");
    showToast("Opening your email app — draft ready to send");
    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus("idle"), 6000);
  };

  return (
    <section id="contact" className="section-pad relative border-t border-line">
      <div className="container-x">
        <Reveal>
          <div className="panel-invert relative overflow-hidden rounded-[28px] bg-panel text-panel-fg shadow-[0_40px_100px_-50px_rgba(0,0,0,0.7)] sm:rounded-[36px]">
            {/* Decorative texture inside the inverted panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--ink-panel-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--ink-panel-line)_1px,transparent_1px)] bg-[length:76px_76px] opacity-50 [mask-image:radial-gradient(85%_85%_at_18%_12%,black_0%,transparent_78%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full bg-[#ff5c2b] opacity-30 blur-[130px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-24 size-[24rem] rounded-full bg-[#ff5c2b] opacity-[0.12] blur-[120px]"
            />

            <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 xl:p-16">
              {/* Left: invitation + direct contact */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-panel-accent">
                    04
                  </span>
                  <span className="h-px w-8 bg-panel-accent/60" aria-hidden="true" />
                  <span className="label-mono text-panel-muted">Contact</span>
                </div>

                <h2 className="mt-6 text-[clamp(2.55rem,5.4vw,4.9rem)] font-medium leading-[0.94] tracking-[-0.055em] text-panel-fg">
                  Have an idea?
                  <br />
                  Let&apos;s make it{" "}
                  <em className="pr-[0.05em] font-serif font-normal italic tracking-[-0.025em] text-panel-accent">
                    real.
                  </em>
                </h2>

                <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.75] text-panel-muted">
                  Whether it&apos;s an internship, a freelance build, an
                  open-source collaboration or simply a good technical
                  conversation — my inbox is open. Tell me what you&apos;re
                  working on.
                </p>

                <div className="mt-9">
                  <p className="label-mono text-panel-muted">
                    Email me directly
                  </p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="link-underline w-fit break-all text-[clamp(1rem,1.7vw,1.25rem)] font-medium tracking-[-0.015em] text-panel-fg"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-full border border-panel-line px-4 text-xs font-medium text-panel-fg transition-colors duration-300 hover:border-panel-fg/45 hover:bg-panel-fg/[0.06]"
                    >
                      {copied ? (
                        <Check className="size-3.5 text-panel-accent" strokeWidth={2.2} />
                      ) : (
                        <Copy className="size-3.5 text-panel-muted" strokeWidth={1.8} />
                      )}
                      {copied ? "Copied" : "Copy email"}
                    </button>
                  </div>
                </div>

                <div className="mt-9 border-t border-panel-line pt-6">
                  <p className="label-mono text-panel-muted">Elsewhere</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {SOCIALS.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full border border-panel-line px-4 py-2 text-[13px] font-medium text-panel-fg transition-colors duration-300 hover:border-panel-fg/45 hover:bg-panel-fg/[0.06]"
                      >
                        <BrandIcon name={social.name} className="size-3.5 text-panel-muted transition-colors group-hover:text-panel-fg" />
                        {social.label}
                        <ArrowUpRight
                          className="size-3.5 text-panel-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.8}
                        />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 text-[12.5px] text-panel-muted">
                  <MapPin className="size-3.5 shrink-0 text-panel-accent" strokeWidth={1.8} />
                  Coimbatore, Tamil Nadu, India · IST (UTC+5:30)
                </div>
              </div>

              {/* Right: mailto composer */}
              <div className="lg:col-span-6">
                <div className="rounded-[24px] border border-panel-line bg-panel-fg/[0.035] p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-[19px] font-medium tracking-[-0.025em] text-panel-fg">
                      Send a message
                    </h3>
                    <span className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-panel-muted">
                      <span className="animate-pulse-dot size-1.5 rounded-full bg-panel-accent" />
                      Composer
                    </span>
                  </div>

                  <form
                    noValidate
                    onSubmit={handleSubmit}
                    className="mt-6 grid gap-5"
                    aria-label="Message composer"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-panel-muted"
                        >
                          Name
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          value={values.name}
                          onChange={(event) =>
                            updateValue("name", event.target.value)
                          }
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={cn(fieldClass(Boolean(errors.name)), "h-12")}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-2 text-xs leading-snug text-panel-danger"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-panel-muted"
                        >
                          Email
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(event) =>
                            updateValue("email", event.target.value)
                          }
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={cn(fieldClass(Boolean(errors.email)), "h-12")}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-2 text-xs leading-snug text-panel-danger"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-panel-muted"
                      >
                        Subject
                      </label>
                      <input
                        ref={subjectRef}
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder="What would you like to build or discuss?"
                        value={values.subject}
                        onChange={(event) =>
                          updateValue("subject", event.target.value)
                        }
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        className={cn(fieldClass(Boolean(errors.subject)), "h-12")}
                      />
                      {errors.subject && (
                        <p
                          id="contact-subject-error"
                          className="mt-2 text-xs leading-snug text-panel-danger"
                        >
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-panel-muted"
                      >
                        Message
                      </label>
                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="A few lines about the project, role or idea…"
                        value={values.message}
                        onChange={(event) =>
                          updateValue("message", event.target.value)
                        }
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className={cn(
                          fieldClass(Boolean(errors.message)),
                          "min-h-[140px] resize-y py-3.5 leading-relaxed",
                        )}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-2 text-xs leading-snug text-panel-danger"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="submit"
                          className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-panel-cta px-6 text-sm font-semibold text-panel-cta-fg transition-colors duration-300 hover:bg-panel-cta-hover"
                        >
                          <Send
                            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                          Open email draft
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-panel-line px-5 text-sm font-medium text-panel-fg transition-colors duration-300 hover:border-panel-fg/45 hover:bg-panel-fg/[0.06]"
                        >
                          {copiedDraft ? (
                            <Check
                              className="size-4 text-panel-accent"
                              strokeWidth={2.2}
                            />
                          ) : (
                            <Copy
                              className="size-4 text-panel-muted"
                              strokeWidth={1.8}
                            />
                          )}
                          {copiedDraft ? "Draft copied" : "Copy draft"}
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-panel-muted">
                        No server involved — open your mail app or copy the
                        formatted draft to paste into webmail.
                      </p>
                    </div>

                    <div aria-live="polite">
                      {status === "opening" && (
                        <p className="rounded-xl border border-panel-line bg-panel-fg/[0.04] px-4 py-3 text-[13px] leading-relaxed text-panel-muted">
                          Your mail app should be opening now. If nothing
                          happens, email me directly at{" "}
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="link-underline font-medium text-panel-fg"
                          >
                            {PROFILE.email}
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
