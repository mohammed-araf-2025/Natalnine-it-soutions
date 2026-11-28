import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  Mail, 
  Phone, 
  User, 
  MessageSquare, 
  ShieldCheck
} from 'lucide-react';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  budget: string;
  details: string;
}

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  service: 'Web Development',
  budget: '',
  details: ''
};

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your contact phone number';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Please enter your company or organization name';
    }

    if (!formData.details.trim()) {
      newErrors.details = 'Please briefly describe your project scope or goals';
    } else if (formData.details.trim().length < 15) {
      newErrors.details = 'Please enter at least 15 characters describing the project';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData(initialFormState);
    }, 1200);
  };

  return (
    <div className="relative rounded-[6px] bg-white p-8 sm:p-10 border border-black/[0.12] shadow-wild-card">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 px-4"
        >
          <div className="w-16 h-16 rounded-[6px] bg-[#f3e8ff] border border-[#7c1be2] flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-[#7c1be2]" />
          </div>
          <h3 className="text-2xl font-bold text-[#0a0a0a] mb-3">
            Inquiry Successfully Received!
          </h3>
          <p className="text-[#6b7385] max-w-md mx-auto text-sm leading-relaxed mb-8">
            Thank you for reaching out to Natal Nine IT Solutions. Our engineering and solutions team will analyze your requirements and connect with you within 24 business hours.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold bg-[#7c1be2] text-white hover:bg-[#6713be] transition-all"
          >
            <span>Submit Another Inquiry</span>
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Araf Bin Askeen"
                  className={`w-full rounded-[4px] bg-[#fafafa] border ${
                    errors.fullName ? 'border-red-500' : 'border-black/15 focus:border-[#7c1be2]'
                  } px-4 py-3 text-sm text-[#0a0a0a] placeholder-[#b3b9ca] focus:outline-none transition-colors`}
                />
                <User className="absolute right-3.5 top-3.5 w-4 h-4 text-[#b3b9ca] pointer-events-none" />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Work Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="client@natalnine.com"
                  className={`w-full rounded-[4px] bg-[#fafafa] border ${
                    errors.email ? 'border-red-500' : 'border-black/15 focus:border-[#7c1be2]'
                  } px-4 py-3 text-sm text-[#0a0a0a] placeholder-[#b3b9ca] focus:outline-none transition-colors`}
                />
                <Mail className="absolute right-3.5 top-3.5 w-4 h-4 text-[#b3b9ca] pointer-events-none" />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 81224 71994"
                  className={`w-full rounded-[4px] bg-[#fafafa] border ${
                    errors.phone ? 'border-red-500' : 'border-black/15 focus:border-[#7c1be2]'
                  } px-4 py-3 text-sm text-[#0a0a0a] placeholder-[#b3b9ca] focus:outline-none transition-colors`}
                />
                <Phone className="absolute right-3.5 top-3.5 w-4 h-4 text-[#b3b9ca] pointer-events-none" />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Company Name */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Company Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Natal Nine IT Solutions"
                  className={`w-full rounded-[4px] bg-[#fafafa] border ${
                    errors.companyName ? 'border-red-500' : 'border-black/15 focus:border-[#7c1be2]'
                  } px-4 py-3 text-sm text-[#0a0a0a] placeholder-[#b3b9ca] focus:outline-none transition-colors`}
                />
                <Building2 className="absolute right-3.5 top-3.5 w-4 h-4 text-[#b3b9ca] pointer-events-none" />
              </div>
              {errors.companyName && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.companyName}
                </p>
              )}
            </div>

            {/* Service Interested In */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Service Interested In
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-[4px] bg-[#fafafa] border border-black/15 px-4 py-3 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#7c1be2] transition-colors"
              >
                <option value="Web Development">Web Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="AI Agent Development">AI Agent Development</option>
                <option value="Blockchain Development">Blockchain Development</option>
                <option value="Custom ERP Software">Custom ERP Software</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Project Budget (Optional) */}
            <div>
              <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
                Project Budget <span className="text-[#6b7385] font-normal font-sans">(Optional)</span>
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full rounded-[4px] bg-[#fafafa] border border-black/15 px-4 py-3 text-sm text-[#0a0a0a] focus:outline-none focus:border-[#7c1be2] transition-colors"
              >
                <option value="">Select an estimated range</option>
                <option value="<$10k">&lt; $10,000</option>
                <option value="$10k-$25k">$10,000 - $25,000</option>
                <option value="$25k-$50k">$25,000 - $50,000</option>
                <option value="$50k+">$50,000+</option>
              </select>
            </div>
          </div>

          {/* Project Details */}
          <div>
            <label className="block font-mono text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider mb-2">
              Project Details & Requirements *
            </label>
            <div className="relative">
              <textarea
                name="details"
                rows={4}
                value={formData.details}
                onChange={handleChange}
                placeholder="Share your project goals, key technical requirements, timelines, and expectations..."
                className={`w-full rounded-[4px] bg-[#fafafa] border ${
                  errors.details ? 'border-red-500' : 'border-black/15 focus:border-[#7c1be2]'
                } px-4 py-3 text-sm text-[#0a0a0a] placeholder-[#b3b9ca] focus:outline-none transition-colors`}
              />
              <MessageSquare className="absolute right-3.5 top-3.5 w-4 h-4 text-[#b3b9ca] pointer-events-none" />
            </div>
            {errors.details && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-mono">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.details}
              </p>
            )}
          </div>

          {/* Submit Inquiry Button: Brand Logo Purple */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-6 rounded-[6px] font-mono text-xs uppercase tracking-wider font-semibold text-white bg-[#7c1be2] hover:bg-[#6713be] border border-[#7c1be2] hover:border-[#6713be] shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing Inquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Inquiry</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </>
            )}
          </button>

          <p className="text-center font-mono text-xs text-[#6b7385] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7c1be2]" />
            We respect your intellectual property. All consultations protected by standard NDA.
          </p>
        </form>
      )}
    </div>
  );
};
