import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Star, CheckCircle2 } from "lucide-react";
import { Field, Input, Textarea } from "@/components/common/Field";
import { Honeypot } from "@/components/common/Honeypot";
import Turnstile from "@/components/common/Turnstile";
import { Spinner } from "@/components/common/Spinner";
import { useToast } from "@/components/common/Toast";
import { useSpamGuard } from "@/hooks/useSpamGuard";
import { isTurnstileConfigured } from "@/lib/turnstile";
import { submitTestimonial } from "@/services/testimonials";
import { cn } from "@/lib/utils";

interface FormState {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

// Rating starts unselected (0) and must be chosen: the DB requires 1-5, so a
// pre-filled default would turn every untouched submission into 5 stars.
const initial: FormState = { quote: "", name: "", role: "", company: "", rating: 0 };
const COOLDOWN_MS = 30000;

export default function TestimonialForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const guard = useSpamGuard("testimonial", COOLDOWN_MS);
  const toast = useToast();

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.quote.trim() || !form.name.trim()) {
      toast.error("Please share a few words and your name.");
      return;
    }
    if (form.rating < 1) {
      toast.error("Please choose a rating.");
      return;
    }
    if (guard.isBot) return; // bot
    const spamError = guard.check("Please take a moment before submitting.");
    if (spamError) {
      toast.error(spamError);
      return;
    }

    if (isTurnstileConfigured() && !captchaToken) {
      toast.error("Please complete the verification below.");
      return;
    }

    setStatus("loading");
    const res = await submitTestimonial(
      {
        quote: form.quote,
        name: form.name,
        role: form.role,
        company: form.company,
        rating: form.rating,
      },
      captchaToken ?? undefined
    );
    if (res.ok) {
      guard.markUsed();
      setStatus("success");
    } else {
      setStatus("idle");
      toast.error(res.error ?? "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[24rem] flex-col items-center justify-center rounded-2xl border border-neutral-900/[0.08] bg-white p-10 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-[#16a34a]" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-6 font-display text-2xl font-medium text-heading">Thank you</h3>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-faint">
          We have received your review. Once our team approves it, it may appear on our website.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-neutral-900/[0.08] bg-white p-6 sm:p-8 lg:p-10"
    >
      <Honeypot
        id="company_url"
        label="Company URL (leave blank)"
        value={guard.honeypot}
        onChange={guard.setHoneypot}
      />

      <div className="flex flex-col gap-5">
        <Field label="Your experience" id="quote" required>
          <Textarea
            id="quote"
            value={form.quote}
            onChange={(e) => set("quote", e.target.value)}
            rows={5}
            placeholder="What did we build, and how did it go?"
            className="resize-none"
          />
        </Field>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Your name" id="name" required>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Full name"
            />
          </Field>
          <Field label="Role" id="role">
            <Input
              id="role"
              value={form.role}
              onChange={(e) => set("role", e.target.value)}
              placeholder="e.g. Owner, Manager"
            />
          </Field>
        </div>

        <Field label="Company" id="company">
          <Input
            id="company"
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            placeholder="Company name"
          />
        </Field>

        <div className="flex flex-col gap-2">
          <span id="rating-label" className="text-sm font-medium text-heading">
            Your rating <span className="text-neutral-500">*</span>
          </span>
          <div role="radiogroup" aria-labelledby="rating-label" className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={form.rating === n}
                onClick={() => set("rating", n)}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                className="rounded-md p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Star
                  size={24}
                  strokeWidth={1.5}
                  className={cn(
                    n <= form.rating
                      ? "fill-accent text-accent"
                      : "text-neutral-300 hover:text-neutral-400"
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <Turnstile
        className="mt-5"
        onVerify={setCaptchaToken}
        onExpire={() => setCaptchaToken(null)}
        onError={() => setCaptchaToken(null)}
      />

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.99] disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {status === "loading" ? (
          <>
            <Spinner />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} strokeWidth={1.75} aria-hidden />
            Send review
          </>
        )}
      </button>
    </form>
  );
}
