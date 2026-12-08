import { useState, type FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  Lock,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { Honeypot } from "@/components/common/Honeypot";
import { Spinner } from "@/components/common/Spinner";
import { useToast } from "@/components/common/Toast";
import Turnstile from "@/components/common/Turnstile";
import { CONSULTATION_SERVICE_OPTIONS } from "@/data/navigation";
import { useSpamGuard } from "@/hooks/useSpamGuard";
import { isTurnstileConfigured } from "@/lib/turnstile";
import { cn } from "@/lib/utils";
import { submitContactLazy } from "@/lib/submitContactLazy";

const SUBMIT_COOLDOWN_MS = 20000;

const BUDGETS = [
  "Rs. 50,000 - 1 Lakh",
  "Rs. 1 Lakh - 3 Lakhs",
  "Rs. 3 Lakhs - 10 Lakhs",
  "Rs. 10 Lakhs+",
  "Not Sure Yet",
];

const TIMELINES = [
  "Immediately",
  "Within 1-3 months",
  "Within 3-6 months",
  "Strategic Planning Phase",
];

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

function controlClass(error?: string, withIcon = false) {
  return cn(
    "w-full rounded-xl border bg-mist/60 py-2.5 text-sm text-heading placeholder:text-neutral-400 outline-none transition-all duration-150",
    "focus:bg-white focus:border-primary/70 focus:ring-2 focus:ring-primary/15",
    withIcon ? "pl-10 pr-3.5" : "px-3.5",
    error ? "border-red-500 bg-red-50/40 focus:border-red-500 focus:ring-red-500/15" : "border-neutral-900/[0.10]"
  );
}

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-heading">
        {label}
        {required && <span className="ml-1 text-primary">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{error}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const guard = useSpamGuard("contact", SUBMIT_COOLDOWN_MS);
  const toast = useToast();

  const validateField = (key: keyof FormState, value: string): string | undefined => {
    const val = value.trim();
    let err: string | undefined;

    if (key === "name") {
      if (!val) err = "Full Name is required.";
      else if (val.length < 2) err = "Please enter your full name (minimum 2 characters).";
    } else if (key === "email") {
      if (!val) err = "Work email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        err = "Invalid email format. Please enter a valid email (e.g. name@company.com).";
      }
    } else if (key === "phone") {
      if (val && !/^[+]?[\d\s()-]{7,20}$/.test(val)) {
        err = "Please enter a valid phone number.";
      }
    } else if (key === "service") {
      if (!val) err = "Please select a service.";
    } else if (key === "message") {
      if (!val) err = "Project Description is required.";
      else if (val.length < 10) err = "Please provide at least 10 characters describing your project.";
    }

    setErrors((prev) => ({ ...prev, [key]: err }));
    return err;
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (attemptedSubmit) {
      validateField(key, value);
    } else if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const checks: Array<{ key: keyof FormState; id: string }> = [
      { key: "name", id: "name" },
      { key: "email", id: "email" },
      { key: "service", id: "service" },
      { key: "message", id: "message" },
    ];

    let firstErr: { msg: string; id: string } | null = null;
    for (const item of checks) {
      const err = validateField(item.key, form[item.key]);
      if (err && !firstErr) firstErr = { msg: err, id: item.id };
    }

    if (!firstErr && form.phone) {
      const phoneErr = validateField("phone", form.phone);
      if (phoneErr) firstErr = { msg: phoneErr, id: "phone" };
    }

    if (firstErr) {
      document.getElementById(firstErr.id)?.focus();
      return;
    }

    const spamError = guard.check("Please review your details before sending.");
    if (spamError) {
      toast.error(spamError);
      return;
    }

    if (isTurnstileConfigured() && !captchaToken) {
      toast.error("Please complete the security verification below.");
      return;
    }

    setStatus("loading");

    // Loads the contact service (and the Supabase SDK) only now, on submit.
    const result = await submitContactLazy(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        service: form.service,
        budget: form.budget,
        timeline: form.timeline,
        source: "contact_page",
        source_page: "/contact",
        message: form.message.trim(),
        company_website: guard.honeypot,
      },
      captchaToken ?? undefined
    );

    if (result.ok) {
      guard.markUsed();
      setStatus("success");
    } else {
      setStatus("idle");
      toast.error(result.error ?? "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[30rem] flex-col items-center justify-center rounded-2xl border border-neutral-900/[0.10] bg-paper p-10 text-center shadow-[0_24px_60px_-28px_rgba(8,30,77,0.16)]"
      >
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16a34a]/10 text-[#16a34a]">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} aria-hidden />
        </div>
        <h3 className="mt-5 font-display text-2xl font-medium text-heading">Message received</h3>
        <p className="mt-2.5 max-w-sm text-base leading-relaxed text-faint">
          Thank you for reaching out. We will reply within 24 hours with a proposed time for a short discovery call.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setErrors({});
            setAttemptedSubmit(false);
            setStatus("idle");
          }}
          className="mt-8 inline-flex h-11 items-center rounded-xl border border-neutral-900/10 bg-white px-5 text-sm font-medium text-heading transition-colors duration-fast ease-out hover:bg-neutral-50"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="overflow-hidden rounded-2xl border border-neutral-900/[0.10] bg-paper shadow-[0_24px_60px_-28px_rgba(8,30,77,0.16)]"
    >
      {/* Card Header */}
      <div className="bg-primary px-6 py-6 text-white sm:px-8 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#15bcdf]">
            Project inquiry · 24h response
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] text-white/85">
            <ShieldCheck size={13} className="text-[#15bcdf]" aria-hidden />
            NDA available
          </span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
          Tell us about your project
        </h3>
        <p className="mt-1.5 text-sm text-white/75">
          Share a few details so we can prepare something practical for our first call. Fields marked{" "}
          <span className="font-semibold text-[#15bcdf]">*</span> are required.
        </p>
      </div>

      <Honeypot
        id="company_website"
        label="Company website (leave blank)"
        value={guard.honeypot}
        onChange={guard.setHoneypot}
      />

      <div className="space-y-8 p-6 sm:p-8 lg:p-10">
        {/* Step 01: Contact details */}
        <section aria-labelledby="contact-step-1" className="space-y-5">
          <div className="flex items-center gap-2.5 border-b border-neutral-900/[0.08] pb-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/[0.08] font-mono text-[11px] font-semibold text-primary">
              01
            </span>
            <h4 id="contact-step-1" className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-heading">
              Your details
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField id="name" label="Full name" required error={errors.name}>
              <div className="relative">
                <User size={16} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Aarav Shrestha"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  onBlur={() => validateField("name", form.name)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={controlClass(errors.name, true)}
                />
              </div>
            </FormField>

            <FormField id="company" label="Company">
              <div className="relative">
                <Building2 size={16} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  id="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Optional"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  className={controlClass(undefined, true)}
                />
              </div>
            </FormField>

            <FormField id="email" label="Work email" required error={errors.email}>
              <div className="relative">
                <Mail size={16} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => validateField("email", form.email)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={controlClass(errors.email, true)}
                />
              </div>
            </FormField>

            <FormField id="phone" label="Phone" error={errors.phone}>
              <div className="relative">
                <Phone size={16} aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+977 98XXXXXXXX (optional)"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  onBlur={() => validateField("phone", form.phone)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={controlClass(errors.phone, true)}
                />
              </div>
            </FormField>
          </div>
        </section>

        {/* Step 02: Project scope */}
        <section aria-labelledby="contact-step-2" className="space-y-5">
          <div className="flex items-center gap-2.5 border-b border-neutral-900/[0.08] pb-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary/[0.08] font-mono text-[11px] font-semibold text-primary">
              02
            </span>
            <h4 id="contact-step-2" className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-heading">
              Project scope
            </h4>
          </div>

          <FormField id="service" label="Service" required error={errors.service}>
            <div className="relative">
              <select
                id="service"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                value={form.service}
                onChange={(e) => update("service", e.target.value)}
                onBlur={() => validateField("service", form.service)}
                className={cn(controlClass(errors.service, false), "appearance-none pr-10")}
              >
                <option value="" disabled>
                  Select the service you need
                </option>
                {CONSULTATION_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                aria-hidden
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint"
              />
            </div>
          </FormField>

          {/* Budget chips */}
          <div className="space-y-2.5">
            <span className="block text-sm font-medium text-heading">
              Estimated budget <span className="font-normal text-faint">(optional)</span>
            </span>
            <div role="group" aria-label="Estimated budget" className="flex flex-wrap gap-2">
              {BUDGETS.map((opt) => {
                const active = form.budget === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update("budget", active ? "" : opt)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      active
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-neutral-900/[0.10] bg-mist/60 text-neutral-700 hover:border-neutral-900/20 hover:bg-white"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timeline chips */}
          <div className="space-y-2.5">
            <span className="block text-sm font-medium text-heading">
              Target timeline <span className="font-normal text-faint">(optional)</span>
            </span>
            <div role="group" aria-label="Target timeline" className="flex flex-wrap gap-2">
              {TIMELINES.map((opt) => {
                const active = form.timeline === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update("timeline", active ? "" : opt)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      active
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-neutral-900/[0.10] bg-mist/60 text-neutral-700 hover:border-neutral-900/20 hover:bg-white"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project description */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="message" className="text-sm font-medium text-heading">
                Project description <span className="text-primary">*</span>
              </label>
              <span className="font-mono text-[11px] tabular-nums text-neutral-500">
                {form.message.trim().length} chars
              </span>
            </div>
            <textarea
              id="message"
              rows={4}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              placeholder="Briefly describe your workflow, goals, or what you want to build…"
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() => validateField("message", form.message)}
              className={cn(controlClass(errors.message, false), "resize-none leading-relaxed")}
            />
            <AnimatePresence>
              {errors.message && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{errors.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <Turnstile
          onVerify={setCaptchaToken}
          onExpire={() => setCaptchaToken(null)}
          onError={() => setCaptchaToken(null)}
        />

        {/* Submit bar */}
        <div className="flex flex-col-reverse gap-4 border-t border-neutral-900/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-neutral-600">
            <Lock size={13} className="shrink-0 text-neutral-500" aria-hidden />
            <span>
              By submitting, you agree to our{" "}
              <a href="/privacy-policy" className="font-medium text-heading underline underline-offset-4 hover:text-primary">
                Privacy Policy
              </a>
              .
            </span>
          </p>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-[15px] font-medium text-white shadow-primary-sm transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.99] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {status === "loading" ? (
              <>
                <Spinner />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <span>Send message</span>
                <Send size={16} strokeWidth={1.75} aria-hidden />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
