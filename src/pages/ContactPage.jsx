import { useState } from 'react';
import {
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/links';
import { validateContactForm } from '../utils/validators';
import { apiRequest } from '../services/api';
import { Button } from '../components/ui/Button';

const SOCIALS = [
  { label: 'Instagram', href: siteConfig.social.instagram, icon: Instagram },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, icon: Linkedin },
  { label: 'YouTube', href: siteConfig.social.youtube, icon: Youtube },
  { label: 'X', href: siteConfig.social.twitter, icon: Twitter },
].filter((s) => Boolean(s.href));

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Tutor Inquiry', message: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = siteConfig.contact.whatsappCoordinatorNumber
    ? buildWhatsAppUrl(
        siteConfig.contact.whatsappCoordinatorNumber,
        'Hi LearnGrid Coordinator, I have a question via the Contact page.'
      )
    : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validation = validateContactForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
              <span>Contact Us</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
              Get in touch
            </h1>
            <p className="mt-3.5 text-[15px] leading-relaxed text-white/70 sm:text-base">
              Questions about a tuition listing or posting a new requirement? Send us a message.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-6">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#A3F730] text-[#0B0D0A]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#101210]">
                    Message sent
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4D534B]">
                    Thanks, <strong>{form.name}</strong>. We received your inquiry and will reply to{' '}
                    <strong>{form.email}</strong>.
                  </p>
                  <div className="mt-6">
                    <Button
                      onClick={() => {
                        setForm({ name: '', email: '', topic: 'Tutor Inquiry', message: '' });
                        setSubmitted(false);
                      }}
                      variant="secondaryLight"
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#101210]">
                      Send an Inquiry
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#6C736A]">
                      We typically respond within one business day.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#F2C6C2] bg-[#FEF2F1] px-4 py-3 text-[13.5px] text-[#8F241A]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                        Your Name <span className="text-[#C23426]">*</span>
                      </span>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Full name"
                        className={fieldClass(errors.name)}
                      />
                      {errors.name && (
                        <span className="mt-1 block text-[12px] text-[#B42318]">{errors.name}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                        Email Address <span className="text-[#C23426]">*</span>
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, email: e.target.value }));
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={fieldClass(errors.email)}
                      />
                      {errors.email && (
                        <span className="mt-1 block text-[12px] text-[#B42318]">{errors.email}</span>
                      )}
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                      Topic <span className="text-[#C23426]">*</span>
                    </span>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                      className={fieldClass(errors.topic)}
                    >
                      <option>Tutor Inquiry</option>
                      <option>Post a Student Tuition Requirement</option>
                      <option>Account Support</option>
                      <option>Partnership or Feedback</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                      Message <span className="text-[#C23426]">*</span>
                    </span>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, message: e.target.value }));
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Tell us how we can help..."
                      className={`${fieldClass(errors.message)} h-auto py-3 resize-y`}
                    />
                    {errors.message && (
                      <span className="mt-1 block text-[12px] text-[#B42318]">{errors.message}</span>
                    )}
                  </label>

                  <Button type="submit" variant="primary" size="lg" showArrow disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl bg-[#0A0B0A] p-7 text-white">
              <h2 className="font-display text-xl font-semibold">Direct Contact</h2>
              <ul className="mt-6 space-y-4 text-[14px] text-white/80">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A3F730]" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/45">
                      Email
                    </span>
                    <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-white">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A3F730]" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-white/45">
                      Hours
                    </span>
                    <span>{siteConfig.contact.workingHours}</span>
                  </div>
                </li>
                {siteConfig.contact.officeAddress && (
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A3F730]" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-white/45">
                        Address
                      </span>
                      <span>{siteConfig.contact.officeAddress}</span>
                    </div>
                  </li>
                )}
              </ul>

              {whatsappUrl ? (
                <Button
                  href={whatsappUrl}
                  external
                  variant="whatsapp"
                  size="lg"
                  icon={MessageCircle}
                  className="mt-7 w-full"
                >
                  Contact Tuition Coordinator
                </Button>
              ) : (
                <p className="mt-6 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-[12px] text-white/60">
                  Set <code className="font-mono text-[#A3F730]">VITE_WHATSAPP_COORDINATOR</code> in{' '}
                  <code className="font-mono text-white">.env</code> to enable direct WhatsApp chat.
                </p>
              )}
            </div>

            {SOCIALS.length > 0 && (
              <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6">
                <h3 className="font-display text-[17px] font-semibold text-[#101210]">
                  Social Channels
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {SOCIALS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#DCE0D6] bg-[#F6F7F4] px-3.5 py-2.5 text-[13.5px] font-medium text-[#1F231E] transition-colors hover:border-[#101210] hover:bg-white"
                    >
                      <Icon className="h-4 w-4 text-[#5B8E10]" aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

function fieldClass(hasError) {
  return [
    'h-11 w-full rounded-lg border bg-[#F9FAF7] px-3.5 text-[14px] text-[#101210] placeholder:text-[#848B82] focus:bg-white focus:outline-none',
    hasError ? 'border-[#D92D20]' : 'border-[#D4D8CE] focus:border-[#101210]',
  ].join(' ');
}
