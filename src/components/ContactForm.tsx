"use client";

import { submitContactAction } from "@/app/actions/contactActions";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ContactFormProps { subjectOptions?: string[] }
interface FormValues { name: string; email: string; subject: string; message: string }
type FormErrors = Partial<Record<keyof FormValues, string>>;
const initial: FormValues = { name:"", email:"", subject:"", message:"" };

export default function ContactForm({ subjectOptions = ["A film suggestion", "Feedback", "Something else"] }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError,setServerError]=useState("");
  const [pending,setPending]=useState(false);
  const [sent, setSent] = useState(false);
  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = "Please enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (!values.subject) next.subject = "Choose a subject.";
    if (values.message.trim().length < 10) next.message = "Your message should be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setPending(true); setServerError("");
      try {const result=await submitContactAction(values);if(result.ok){setSent(true);setValues(initial);}else setServerError(result.error);}catch{setServerError("Unable to send message. Try again.");}finally{setPending(false); }
    }
  };
  if (sent) return <div role="status" className="rounded-xl border border-white/20 bg-[#141414] p-8"><CheckCircle2 size={30} className="text-white" /><h2 className="mt-4 font-display text-3xl">Message received</h2><p className="mt-2 leading-7 text-[#b7b7b5]">Thanks for your note.</p><button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-white underline underline-offset-4">Send another message</button></div>;
  const inputClass = "mt-2 w-full rounded-lg border border-white/15 bg-[#1c1c1c] px-4 py-3 text-[#f6f6f3] placeholder:text-[#777777] outline-none focus:border-[#f1f1ef] focus-visible:ring-2 focus-visible:ring-[#f1f1ef]/50";
  return <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-white/10 bg-[#141414] p-5 sm:p-8">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-medium">Your name<input value={values.name} onChange={(e) => update("name",e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} placeholder="Your name" />{errors.name && <span id="name-error" className="mt-2 block text-xs text-[#f1a7b5]">{errors.name}</span>}</label>
      <label className="block text-sm font-medium">Email address<input type="email" value={values.email} onChange={(e) => update("email",e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} placeholder="you@example.com" />{errors.email && <span id="email-error" className="mt-2 block text-xs text-[#f1a7b5]">{errors.email}</span>}</label>
    </div>
    <label className="block text-sm font-medium">Subject<select value={values.subject} onChange={(e) => update("subject",e.target.value)} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "subject-error" : undefined} className={inputClass}><option value="">Choose a subject</option>{subjectOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select>{errors.subject && <span id="subject-error" className="mt-2 block text-xs text-[#f1a7b5]">{errors.subject}</span>}</label>
    <label className="block text-sm font-medium">Message<textarea rows={6} value={values.message} onChange={(e) => update("message",e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={inputClass} placeholder="Tell us what's on your mind..." />{errors.message && <span id="message-error" className="mt-2 block text-xs text-[#f1a7b5]">{errors.message}</span>}</label>
    {serverError && <p role="alert">{serverError}</p>}<button disabled={pending} type="submit" className="rounded-lg bg-[#f1f1ef] px-6 py-3 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#e7e7e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1f1ef]">Send message</button>
  </form>;
}
