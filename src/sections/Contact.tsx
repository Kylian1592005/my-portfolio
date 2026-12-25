import emailjs from "@emailjs/browser";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, GitBranch, Mail } from "lucide-react";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmissionStatus = "idle" | "sending" | "success" | "error";

const initialFormValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClassName =
  "w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/20";

export default function Contact() {
  const [formValues, setFormValues] =
    useState<ContactFormValues>(initialFormValues);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setFormValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));

    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = formValues.name.trim();
    const email = formValues.email.trim();
    const subject = formValues.subject.trim();
    const message = formValues.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus("error");
      setFeedback("Please complete all required fields.");
      return;
    }

    if (!emailPattern.test(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "The contact form is not configured yet. Please try again later.",
      );
      return;
    }

    setStatus("sending");
    setFeedback("Sending your message...");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject,
          message,
        },
        { publicKey },
      );

      setFormValues(initialFormValues);
      setStatus("success");
      setFeedback("Thanks for reaching out. Your message has been sent.");
    } catch (error: unknown) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? `Your message could not be sent: ${error.message}`
          : "Your message could not be sent. Please try again.",
      );
    }
  };

  const isSending = status === "sending";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080b16] px-6 py-24 text-slate-100 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 font-mono text-sm text-emerald-300">
            // let's connect
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Get In{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-400">
            Have a project idea or an opportunity? Send me a message and
            I&apos;ll get back to you.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-indigo-950/30 backdrop-blur-xl lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-between border-b border-white/10 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-300/20 bg-indigo-400/10 text-indigo-300">
                <Mail size={22} aria-hidden="true" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                Contact
              </p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Let&apos;s build something great.
              </h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                I&apos;m open to junior frontend roles, internships, and
                interesting collaborations. I look forward to hearing from you.
              </p>
            </div>

            <a
              href="https://github.com/Kylian1592005"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-300/40 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <GitBranch size={18} aria-hidden="true" />
              GitHub profile
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6 sm:p-8 lg:p-10"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={formValues.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={fieldClassName}
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                value={formValues.email}
                onChange={(event) => updateField("email", event.target.value)}
                className={fieldClassName}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={150}
                required
                value={formValues.subject}
                onChange={(event) => updateField("subject", event.target.value)}
                className={fieldClassName}
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={5000}
                required
                value={formValues.message}
                onChange={(event) => updateField("message", event.target.value)}
                className={`${fieldClassName} resize-y`}
                placeholder="How can I help?"
              />
            </div>

            {status !== "idle" && (
              <p
                id="contact-feedback"
                role={status === "error" ? "alert" : "status"}
                aria-live={status === "error" ? "assertive" : "polite"}
                className={`text-sm ${
                  status === "error"
                    ? "text-rose-300"
                    : status === "success"
                      ? "text-emerald-300"
                      : "text-slate-300"
                }`}
              >
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSending ? "Sending..." : "Send message"}
              {!isSending && <ArrowUpRight size={17} aria-hidden="true" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
