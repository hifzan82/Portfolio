import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [leftRef, leftVisible] = useReveal();
  const [rightRef, rightVisible] = useReveal();

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (profile.contactEndpoint) {
      setStatus('submitting');
      try {
        const response = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!response.ok) throw new Error('Failed');
        setStatus('success');
        setFeedback('Thank you for reaching out. Your message has been sent.');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
        setFeedback(`Could not send right now. Please email me directly at ${profile.email}.`);
      }
      return;
    }

    const body = `Hi Mohd Hifzan,\n\n${form.message.trim()}\n\nBest,\n${form.name.trim()} (${form.email.trim()})`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    setStatus('success');
    setFeedback(
      `Your email app should open with this message addressed to ${profile.email}.`
    );
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          title="Let's Connect"
          description="Feel free to reach out for internship opportunities, collaborations, or technical discussions."
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            ref={leftRef}
            className={`reveal ${leftVisible ? 'is-visible' : ''} space-y-3 lg:col-span-5`}
          >
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#e4e8ef] bg-[#fafbfc] p-4 transition-colors hover:border-[#bfdbfe] hover:bg-[#eff4ff]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#1d4ed8] ring-1 ring-[#e4e8ef]">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#0f2544]">Email</p>
                  <p className="truncate text-[13px] text-[#526075]">{profile.email}</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#6b7a90]" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-[#e4e8ef] bg-[#fafbfc] p-4 transition-colors hover:border-[#bfdbfe] hover:bg-[#eff4ff]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#1d4ed8] ring-1 ring-[#e4e8ef]">
                  <Linkedin className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#0f2544]">LinkedIn</p>
                  <p className="truncate text-[13px] text-[#526075]">mohd-hifzan-2a27522b4</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#6b7a90]" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-[#e4e8ef] bg-[#fafbfc] p-4 transition-colors hover:border-[#cbd5e1] hover:bg-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#0f2544] ring-1 ring-[#e4e8ef]">
                  <Github className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#0f2544]">GitHub</p>
                  <p className="truncate text-[13px] text-[#526075]">github.com/hifzan82</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#6b7a90]" />
            </a>
          </div>

          <div
            ref={rightRef}
            className={`reveal ${rightVisible ? 'is-visible' : ''} lg:col-span-7`}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#e4e8ef] bg-[#fafbfc] p-6 sm:p-7"
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[13.5px] font-semibold text-[#0f2544]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14.5px] text-[#182230] placeholder:text-[#94a3b8] ${
                      errors.name ? 'border-[#dc2626]' : 'border-[#dce3ec] focus:border-[#1d4ed8]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-[12.5px] text-[#b91c1c]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[13.5px] font-semibold text-[#0f2544]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14.5px] text-[#182230] placeholder:text-[#94a3b8] ${
                      errors.email ? 'border-[#dc2626]' : 'border-[#dce3ec] focus:border-[#1d4ed8]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[12.5px] text-[#b91c1c]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#0f2544]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[14.5px] text-[#182230] placeholder:text-[#94a3b8] ${
                    errors.subject ? 'border-[#dc2626]' : 'border-[#dce3ec] focus:border-[#1d4ed8]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-[12.5px] text-[#b91c1c]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[13.5px] font-semibold text-[#0f2544]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-[14.5px] text-[#182230] placeholder:text-[#94a3b8] ${
                    errors.message ? 'border-[#dc2626]' : 'border-[#dce3ec] focus:border-[#1d4ed8]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-[12.5px] text-[#b91c1c]">{errors.message}</p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2 rounded-lg border p-3.5 text-[13.5px] ${
                    status === 'error'
                      ? 'border-[#fecaca] bg-[#fef2f2] text-[#991b1b]'
                      : 'border-[#bbf7d0] bg-[#f0fdf4] text-[#166534]'
                  }`}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>{feedback}</p>
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#17345e] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
