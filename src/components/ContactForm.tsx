import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Mail, Clock, ShieldCheck, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { addNewInquiry } from '../data/mockInquiries';
import { ClientInquiry } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface ContactFormProps {
  initialService?: string;
  initialProjectTitle?: string;
  initialBudget?: string;
  onInquirySubmitted?: (inquiry: ClientInquiry) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialService,
  initialProjectTitle,
  initialBudget,
  onInquirySubmitted
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceType: initialService || 'Multi-Page Business Website',
    budget: initialBudget || '₦450,000 – ₦850,000 (Multi-Page Business)',
    timeline: 'Within 1 month',
    message: initialProjectTitle
      ? `Hi Codex Technologies team, I'd like to discuss a project with scope and performance standards similar to "${initialProjectTitle}".`
      : ''
  });

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceType: initialService }));
    }
    if (initialBudget) {
      setFormData((prev) => ({ ...prev, budget: initialBudget }));
    }
    if (initialProjectTitle) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Codex Technologies team, I'd like to discuss a project with scope similar to "${initialProjectTitle}".`
      }));
    }
  }, [initialService, initialBudget, initialProjectTitle]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  const serviceOptions = [
    '1-Pager Launchpad',
    'Multi-Page Business Website',
    'Full Web App & E-Commerce',
    'Cross-Platform Mobile App (iOS & Android)',
    'Enterprise Cloud Architecture',
    'Design Systems & Brand Consistency'
  ];

  const budgetOptions = [
    '₦150,000 – ₦300,000 (1-Pager)',
    '₦450,000 – ₦850,000 (Multi-Page Business)',
    '₦1,200,000 – ₦2,500,000 (Web App / Store)',
    '₦2,800,000 – ₦5,000,000 (Mobile App)',
    '₦5,000,000+ (Custom Enterprise)'
  ];

  const timelineOptions = [
    'Immediate (Next 2 weeks)',
    'Within 1 month',
    '1–3 months',
    'Flexible roadmap'
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      errs.message = 'Please provide a brief summary of your project goals (at least 15 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const created = addNewInquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      serviceType: formData.serviceType,
      budget: formData.budget,
      timeline: formData.timeline,
      message: formData.message.trim()
    });

    // Persist to Express backend and Firestore in parallel
    const backendPromise = fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(created)
    }).catch((err) => {
      console.error('Failed to sync inquiry to server:', err);
    });

    const firestorePromise = (async () => {
      try {
        await setDoc(doc(db, 'inquiries', created.id), {
          referenceId: created.id,
          name: created.name,
          email: created.email,
          company: created.company || '',
          serviceType: created.serviceType,
          budget: created.budget,
          timeline: created.timeline,
          message: created.message,
          status: 'new',
          internalNotes: '',
          createdAt: serverTimestamp()
        });
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.CREATE, `inquiries/${created.id}`);
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    })();

    await Promise.all([backendPromise, firestorePromise]);

    setSubmittedReference(created.id);
    setIsSubmitting(false);
    if (onInquirySubmitted) {
      onInquirySubmitted(created);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-slate-200 dark:border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Context & Guarantees */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal direction="up" delay={0}>
              <div className="text-xs font-semibold text-[#00E5B3] tracking-wider uppercase mb-3">
                Project Inquiries
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Let&apos;s build something extraordinary together.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Whether you need a custom web application, an ultra-fast online store, or an upgrade to an existing platform, we provide transparent scoping and swift execution.
              </p>
            </ScrollReveal>

            {/* Direct Contact Cards */}
            <ScrollReveal direction="up" delay={150}>
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-[#00E5B3] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-300">Direct Email</div>
                    <a
                      href="mailto:danielchimezie547@gmail.com"
                      className="text-sm font-mono text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors"
                    >
                      danielchimezie547@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-emerald-500 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-300">Guaranteed Response</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Comprehensive feasibility response within 12 business hours
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-purple-500 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-300">Strict Non-Disclosure</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Mutual NDA signed prior to code audits or proprietary asset reviews
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Availability Box */}
            <ScrollReveal direction="up" delay={250}>
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] space-y-2 shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">Current Booking Status</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Accepting 2 new client engagements for the upcoming quarter to guarantee undivided senior engineering attention.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up" delay={150}>
              <div className="bg-white dark:bg-[#0e1422] border border-slate-200 dark:border-white/[0.08] rounded-2xl p-6 sm:p-8 relative shadow-sm">
                {submittedReference ? (
                  <div className="py-8 px-4 text-center space-y-6 animate-in fade-in duration-300">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold">
                        Inquiry Received · {submittedReference}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Thank you for reaching out, {formData.name}.
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                        We have received your project details regarding {formData.serviceType}. Our lead engineer will review your scope and provide a formal feasibility summary within 12 hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/[0.06] text-left max-w-md mx-auto space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>Target Budget:</span>
                        <span className="text-slate-900 dark:text-white font-mono font-medium">{formData.budget}</span>
                      </div>
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>Target Timeline:</span>
                        <span className="text-slate-900 dark:text-white font-mono font-medium">{formData.timeline}</span>
                      </div>
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>Confirmation Email:</span>
                        <span className="text-slate-900 dark:text-white font-mono font-medium">{formData.email}</span>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        onClick={() => setSubmittedReference(null)}
                        type="button"
                        className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                      <a
                        href="https://cal.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-blue-500/20"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Reserve Discovery Slot</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Your Name <span className="text-blue-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Chinedu Okafor"
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors ${
                            errors.name
                              ? 'border-red-500/80 focus:border-red-500'
                              : 'border-slate-200 dark:border-white/[0.08] focus:border-blue-500'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-[11px] text-red-500 dark:text-red-400 mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                          Work Email <span className="text-blue-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="chinedu@company.ng"
                          className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors ${
                            errors.email
                              ? 'border-red-500/80 focus:border-red-500'
                              : 'border-slate-200 dark:border-white/[0.08] focus:border-blue-500'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-[11px] text-red-500 dark:text-red-400 mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Company / Organization (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Crestline Logistics Ltd"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    {/* Service Domain Selection */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Service Domain
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {serviceOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormData({ ...formData, serviceType: opt })}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                              formData.serviceType === opt
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-white/[0.06]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget Tier Selector */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Expected Budget Range (₦ NGN)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {budgetOptions.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setFormData({ ...formData, budget: b })}
                            className={`px-3 py-2 text-xs font-mono text-center rounded-lg transition-colors cursor-pointer ${
                              formData.budget === b
                                ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-500/40 font-semibold'
                                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-white/[0.06]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Target Timeline */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Target Launch Window
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {timelineOptions.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: t })}
                            className={`px-3 py-2 text-xs text-center rounded-lg transition-colors cursor-pointer ${
                              formData.timeline === t
                                ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-500/40 font-medium'
                                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-white/[0.06]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message / Project Scope */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Project Objectives &amp; Technical Requirements <span className="text-blue-500">*</span>
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Briefly describe what you are looking to build, any target timelines, existing codebases, or reference products you admire..."
                        className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/80 border text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-colors ${
                          errors.message
                            ? 'border-red-500/80 focus:border-red-500'
                            : 'border-slate-200 dark:border-white/[0.08] focus:border-blue-500'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-[11px] text-red-500 dark:text-red-400 mt-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/20"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            <span>Dispatching Inquiry...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit Project Inquiry</span>
                          </>
                        )}
                      </button>
                      <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-2.5">
                        Average response time &lt; 12 hours · Mutual NDA standard
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
