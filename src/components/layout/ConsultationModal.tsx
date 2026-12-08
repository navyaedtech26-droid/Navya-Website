import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Dialog as DialogPrimitive } from "radix-ui";
import { CalendarClock, CheckCircle2, ChevronDown, Send, X } from "lucide-react";
import { Field, Input, Select, Textarea } from "@/components/common/Field";
import { Honeypot } from "@/components/common/Honeypot";
import { Spinner } from "@/components/common/Spinner";
import { useToast } from "@/components/common/Toast";
import Turnstile from "@/components/common/Turnstile";
import { CONSULTATION_SERVICE_OPTIONS, navLinks } from "@/data/navigation";
import { useSpamGuard } from "@/hooks/useSpamGuard";
import { isTurnstileConfigured } from "@/lib/turnstile";
import { submitContactLazy } from "@/lib/submitContactLazy";

const SUBMIT_COOLDOWN_MS = 20000;

const BUDGET_OPTIONS = [
  "Rs. 50,000 - 1 Lakh",
  "Rs. 1 Lakh - 3 Lakhs",
  "Rs. 3 Lakhs - 10 Lakhs",
  "Rs. 10 Lakhs+",
  "Not sure yet",
];

const AVAILABILITY_OPTIONS = [
  "As soon as possible",
  "This week",
  "Next week",
  "Flexible / Exploring options",
];

interface PageContext {
  service: string;
  industry?: string;
  contextLabel?: string;
}

function resolvePageContext(pathname: string): PageContext {
  const services = navLinks.find((l) => l.label === "Services")?.children ?? [];
  const solutions = navLinks.find((l) => l.label === "Solutions")?.children ?? [];
  const industries = navLinks.find((l) => l.label === "Industries")?.children ?? [];

  const matchedService = services.find((c) => c.href === pathname);
  if (matchedService) {
    return { service: matchedService.label, contextLabel: matchedService.label };
  }

  const matchedSolution = solutions.find((c) => c.href === pathname);
  if (matchedSolution) {
    return { service: matchedSolution.label, contextLabel: matchedSolution.label };
  }

  const matchedIndustry = industries.find((c) => c.href === pathname);
  if (matchedIndustry) {
    return {
      service: "",
      industry: matchedIndustry.label,
      contextLabel: `Industry: ${matchedIndustry.label}`,
    };
  }

  if (pathname === "/portfolio") {
    return { service: "", contextLabel: "Similar to portfolio work" };
  }

  return { service: "" };
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  preferredTime: string;
  budget: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

interface ConsultationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ConsultationModal({ open, onOpenChange }: ConsultationModalProps) {
  const { pathname } = useLocation();
  const pageContext = useMemo(() => resolvePageContext(pathname), [pathname]);

  const emptyForm = useMemo<FormState>(
    () => ({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: pageContext.service,
      preferredTime: "",
      budget: "",
      message: "",
    }),
    [pageContext.service]
  );

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const guard = useSpamGuard("consultation", SUBMIT_COOLDOWN_MS);
  const toast = useToast();

  // Sync context-matched service whenever the active route changes.
  useEffect(() => {
    setForm((prev) => ({ ...prev, service: pageContext.service }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }, [pageContext.service]);

  const validateField = (key: keyof FormState, value: string): string | undefined => {
    const val = value.trim();
    let err: string | undefined;

    if (key === "name") {
      if (!val) err = "Full name is required.";
      else if (val.length < 2) err = "Please enter at least 2 characters.";
    } else if (key === "email") {
      if (!val) err = "Work email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) err = "Please enter a valid email address.";
    } else if (key === "phone") {
      if (!val) err = "Phone or WhatsApp number is required to schedule your call.";
      else if (!/^[+]?[\d\s()-]{7,20}$/.test(val)) err = "Please enter a valid phone number.";
    } else if (key === "service") {
      if (!val) err = "Please select what you need help with.";
    } else if (key === "preferredTime") {
      if (!val) err = "Please select your preferred consultation timing.";
    } else if (key === "message") {
      if (!val) err = "Please share a brief summary of your project or goals.";
      else if (val.length < 10) err = "Please enter at least 10 characters.";
    }

    setErrors((prev) => ({ ...prev, [key]: err }));
    return err;
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (attemptedSubmit) {
      validateField(key, value);
    } else if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setErrors({});
    setAttemptedSubmit(false);
    setCaptchaToken(null);
    setStatus("idle");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && status === "success") {
      resetForm();
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const requiredOrder: Array<{ key: keyof FormState; id: string }> = [
      { key: "name", id: "consult-name" },
      { key: "email", id: "consult-email" },
      { key: "phone", id: "consult-phone" },
      { key: "service", id: "consult-service" },
      { key: "preferredTime", id: "consult-time" },
      { key: "message", id: "consult-message" },
    ];

    let firstInvalidId: string | null = null;
    for (const item of requiredOrder) {
      const err = validateField(item.key, form[item.key]);
      if (err && !firstInvalidId) {
        firstInvalidId = item.id;
      }
    }

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const spamError = guard.check("Please review your details before submitting.");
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
        timeline: form.preferredTime,
        source: "consultation_modal",
        source_page: pathname,
        industry: pageContext.industry,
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

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-heading/45 backdrop-blur-xs transition-opacity duration-base ease-out" />
        <DialogPrimitive.Content
          aria-describedby="consult-dialog-desc"
          className="fixed left-1/2 top-1/2 z-[90] max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-neutral-900/[0.08] bg-paper shadow-[0_32px_80px_-20px_rgba(8,30,77,0.38)] focus:outline-none"
        >
          {/* Header */}
          <div className="relative bg-primary px-6 py-5 text-white sm:px-8 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#15bcdf]">
                  <CalendarClock size={14} strokeWidth={1.75} aria-hidden />
                  Free 30-min discovery call
                </div>
                <DialogPrimitive.Title className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  Book a free consultation
                </DialogPrimitive.Title>
                <DialogPrimitive.Description id="consult-dialog-desc" className="mt-1 text-sm text-white/75">
                  Share a few details and we will reply within 24 hours with a confirmed time.
                </DialogPrimitive.Description>
                {pageContext.contextLabel && (
                  <p className="mt-3 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-white/90">
                    Context: {pageContext.contextLabel}
                  </p>
                )}
              </div>
              <DialogPrimitive.Close
                aria-label="Close consultation dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/80 transition-colors duration-fast hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X size={18} strokeWidth={1.75} aria-hidden />
              </DialogPrimitive.Close>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {status === "success" ? (
              <div role="status" className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="h-11 w-11 text-[#16a34a]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-medium text-heading">Consultation requested</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-faint">
                  Thank you, {form.name.trim()}. We have received your request and will reach out within 24 hours to
                  confirm your call.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenChange(false)}
                    className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-medium text-white transition-colors duration-fast hover:bg-primary-light"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex h-11 items-center rounded-xl border border-neutral-900/10 bg-white px-5 text-sm font-medium text-heading transition-colors duration-fast hover:bg-neutral-50"
                  >
                    Book another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <Honeypot
                  id="consult_company_website"
                  label="Company website (leave blank)"
                  value={guard.honeypot}
                  onChange={guard.setHoneypot}
                />

                <p className="text-xs text-faint">
                  Fields marked <span className="font-semibold text-primary">*</span> are required.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="consult-name" label="Full name" required error={errors.name}>
                    <Input
                      id="consult-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Aarav Shrestha"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      onBlur={() => validateField("name", form.name)}
                      error={Boolean(errors.name)}
                    />
                  </Field>

                  <Field id="consult-email" label="Work email" required error={errors.email}>
                    <Input
                      id="consult-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      onBlur={() => validateField("email", form.email)}
                      error={Boolean(errors.email)}
                    />
                  </Field>

                  <Field id="consult-phone" label="Phone / WhatsApp" required error={errors.phone}>
                    <Input
                      id="consult-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+977 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      onBlur={() => validateField("phone", form.phone)}
                      error={Boolean(errors.phone)}
                    />
                  </Field>

                  <Field id="consult-company" label="Company / Organization">
                    <Input
                      id="consult-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Optional"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                    />
                  </Field>
                </div>

                <Field id="consult-service" label="What do you need help with?" required error={errors.service}>
                  <div className="relative">
                    <Select
                      id="consult-service"
                      value={form.service}
                      onChange={(e) => update("service", e.target.value)}
                      onBlur={() => validateField("service", form.service)}
                      error={Boolean(errors.service)}
                      className="pr-10"
                    >
                      <option value="" disabled>
                        Select a service or solution
                      </option>
                      {CONSULTATION_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </Select>
                    <ChevronDown
                      size={16}
                      aria-hidden
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint"
                    />
                  </div>
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    id="consult-time"
                    label="Preferred consultation timing"
                    required
                    error={errors.preferredTime}
                  >
                    <div className="relative">
                      <Select
                        id="consult-time"
                        value={form.preferredTime}
                        onChange={(e) => update("preferredTime", e.target.value)}
                        onBlur={() => validateField("preferredTime", form.preferredTime)}
                        error={Boolean(errors.preferredTime)}
                        className="pr-10"
                      >
                        <option value="" disabled>
                          When works best?
                        </option>
                        {AVAILABILITY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </Select>
                      <ChevronDown
                        size={16}
                        aria-hidden
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint"
                      />
                    </div>
                  </Field>

                  <Field id="consult-budget" label="Estimated budget">
                    <div className="relative">
                      <Select
                        id="consult-budget"
                        value={form.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className="pr-10"
                      >
                        <option value="">Optional — choose a range</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </Select>
                      <ChevronDown
                        size={16}
                        aria-hidden
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-faint"
                      />
                    </div>
                  </Field>
                </div>

                <Field id="consult-message" label="Project or challenge summary" required error={errors.message}>
                  <Textarea
                    id="consult-message"
                    rows={3}
                    placeholder="Briefly describe what you want to build, fix, or automate…"
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    onBlur={() => validateField("message", form.message)}
                    error={Boolean(errors.message)}
                    className="resize-none"
                  />
                </Field>

                <Turnstile
                  onVerify={setCaptchaToken}
                  onExpire={() => setCaptchaToken(null)}
                  onError={() => setCaptchaToken(null)}
                />

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-faint">
                    No obligation. NDA available before sharing sensitive details.
                  </p>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-white transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.99] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {status === "loading" ? (
                      <>
                        <Spinner />
                        <span>Booking…</span>
                      </>
                    ) : (
                      <>
                        <span>Request consultation</span>
                        <Send size={15} strokeWidth={1.75} aria-hidden />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
