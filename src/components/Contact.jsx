import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { IMAGES } from '../data/images';
import { Reveal } from './Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: 'Residential Architecture',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [mailtoReady, setMailtoReady] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please share a brief note about your project (at least 15 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`ATELIER Enquiry — ${form.projectType} (${form.name})`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\n\n${form.message}`
    );
    return `mailto:studio@atelier-architecture.example?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setMailtoReady(false);
      return;
    }
    setMailtoReady(true);
    window.location.href = buildMailtoHref();
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (mailtoReady) setMailtoReady(false);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#171715] text-[#F4F1EA]">
      {/* Subtle architectural background */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.contactPavilion.src}
          alt={IMAGES.contactPavilion.alt}
          loading="lazy"
          className="h-full w-full object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(23,23,21,0.88) 0%, rgba(23,23,21,0.78) 50%, rgba(23,23,21,0.94) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 py-16 sm:px-6 sm:py-20 md:px-10 md:py-28 lg:px-14 lg:py-40">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial headline & info */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <Reveal>
                <p className="eyebrow text-[#A18C73] mb-6">07 — Contact</p>
                <h2 className="font-editorial text-[clamp(2.8rem,5.4vw,4.8rem)] font-light leading-[1.02] tracking-[-0.02em]">
                  Have something
                  <br />
                  <span className="italic">in mind?</span>
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#F4F1EA]/78 font-light">
                  Every meaningful space begins with a conversation. Tell us what you&apos;re
                  imagining.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#F4F1EA]/15 pt-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-[#A9A59C] mb-2">Direct Email</p>
                  <a
                    href="mailto:studio@atelier-architecture.example"
                    className="inline-flex items-center gap-2 text-sm text-[#F4F1EA] hover:text-[#A18C73] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#A18C73]" />
                    studio@atelier-architecture.example
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-[#A9A59C] mb-2">Studio Location</p>
                  <p className="text-sm text-[#F4F1EA]/85 leading-relaxed">
                    Seefeldstrasse 118, Zurich
                    <br />
                    <span className="text-xs text-[#A9A59C]">
                      Fictional portfolio studio address
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right validated enquiry form */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#F4F1EA]/15 bg-[#171715]/80 p-5 sm:p-8 md:p-10 backdrop-blur-sm space-y-6"
              >
                <div className="flex items-baseline justify-between border-b border-[#F4F1EA]/12 pb-4">
                  <h3 className="font-editorial text-2xl font-light">Studio Enquiry</h3>
                  <span className="eyebrow text-[#A9A59C]">Private</span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A59C] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your full name"
                      className="w-full border-b border-[#F4F1EA]/25 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#A9A59C]/50 focus:border-[#A18C73] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#D9A77A]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A59C] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="name@domain.com"
                      className="w-full border-b border-[#F4F1EA]/25 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#A9A59C]/50 focus:border-[#A18C73] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#D9A77A]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A59C] mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    value={form.projectType}
                    onChange={handleChange('projectType')}
                    className="w-full border-b border-[#F4F1EA]/25 bg-[#171715] py-2.5 text-sm text-[#F4F1EA] focus:border-[#A18C73] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="Residential Architecture">Residential Architecture</option>
                    <option value="Commercial Architecture">Commercial Architecture</option>
                    <option value="Cultural Architecture">Cultural Architecture</option>
                    <option value="Hospitality Architecture">Hospitality Architecture</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Spatial Planning">Spatial Planning</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#A9A59C] mb-2"
                  >
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Location, approximate scale, goals, and target timeline..."
                    className="w-full resize-none border-b border-[#F4F1EA]/25 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#A9A59C]/50 focus:border-[#A18C73] focus:outline-none transition-colors"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#D9A77A]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col gap-4">
                  <button
                    type="submit"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#F4F1EA] px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-medium text-[#171715] transition-colors duration-300 hover:bg-[#A18C73] hover:text-[#F4F1EA] cursor-pointer self-start"
                  >
                    Start a Conversation
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-[11px] leading-relaxed text-[#A9A59C]">
                    No backend mail server is connected in this demo portfolio — submitting opens
                    your email client with a pre-filled enquiry draft.
                  </p>

                  {mailtoReady && (
                    <div className="flex items-start gap-2.5 border border-[#A18C73]/50 bg-[#A18C73]/10 px-4 py-3 text-xs text-[#F4F1EA]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A18C73] mt-0.5" />
                      <span>
                        Validation passed and your mail client was invoked. If it did not open,{' '}
                        <a href={buildMailtoHref()} className="underline hover:text-[#A18C73]">
                          click here to launch the draft
                        </a>
                        .
                      </span>
                    </div>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
