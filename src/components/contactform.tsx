import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { inquiryOptions } from '../inquiries';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactFormProps {
  inquiry: string;
  onInquiryChange: (value: string) => void;
}

function ContactForm({ inquiry, onInquiryChange }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',

    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isSubmitting || !validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID!; 
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID!; 
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY!; 

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Email service is not configured.');
      }

      const templateParams = {
        name: formData.name,
        from_name: formData.name,
        from_email: formData.email,
        project_type: inquiry || 'Other',
        message: formData.message,
        to_name: 'Von Cedric Fontanilla',
        time: new Date().toLocaleString('en-US', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      setSubmitStatus('success');
      onInquiryChange('');
      setFormData({
        name: '',
        email: '',

        message: ''
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClassName = (fieldName: keyof FormErrors) => {
    const baseClass = "w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors duration-200";
    const errorClass = errors[fieldName] ? "border-red-500" : "border-gray-300";
    return `${baseClass} ${errorClass}`;
  };

  return (
    <div className="depth-surface rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
      {submitStatus === 'success' && (
        <div role="status" className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div>
            <p className="text-green-800 font-medium">Message sent successfully!</p>
            <p className="text-green-600 text-sm">Thank you for reaching out. I'll get back to you soon.</p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <div>
            <p className="text-red-800 font-medium">Failed to send message</p>
            <p className="text-red-600 text-sm">Please try again or contact me directly at vonfontanilla22@gmail.com</p>
          </div>
        </div>
      )}

      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-gray-900 mb-2">
            Name *
          </label>
          <input 
            id="contact-name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={getInputClassName('name')}
            placeholder="Your name"
            disabled={isSubmitting}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-gray-900 mb-2">
            Email *
          </label>
          <input 
            id="contact-email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={getInputClassName('email')}
            placeholder="your@email.com"
            disabled={isSubmitting}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="project-type" className="block text-sm font-medium text-gray-900 mb-2">
            What do you need help with?
          </label>
          <select 
            id="project-type"
            name="projectType"
            value={inquiry}
            onChange={(event) => onInquiryChange(event.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors duration-200"
            disabled={isSubmitting}
          >
            <option value="">Select what you need help with</option>
            {inquiryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-gray-900 mb-2">
            What are you doing manually or trying to improve?
          </label>
          <textarea 
            id="contact-message"
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            maxLength={500}
            className={getInputClassName('message')}
            placeholder="Tell me about your business, a process you’d like to improve, or a role you’re hiring for. You don’t need to know the technical details yet."
            disabled={isSubmitting}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.message}
            </p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            {formData.message.length}/500 characters
          </p>
        </div>

        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-700 hover:bg-brand-800 text-white py-3 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Let's Connect
            </>
          )}
        </button>
      </form>

    </div>
  );
}

export default ContactForm;
