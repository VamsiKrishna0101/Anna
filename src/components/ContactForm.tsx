import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitContact } from '@/services/contactService';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

// ============================================
// ZOD SCHEMA
// ============================================

const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  company: z
    .string()
    .min(1, 'Company name is required')
    .max(100, 'Company name must be less than 100 characters'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be less than 2000 characters'),
  source: z
    .string()
    .min(1, 'Please select how you heard about us'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

// ============================================
// COMPONENT
// ============================================

interface ContactFormProps {
  variant?: 'default' | 'compact';
  onSuccess?: () => void;
}

export function ContactForm({ variant = 'default', onSuccess }: ContactFormProps): JSX.Element {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    reset,
    trigger,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
      source: '',
    },
  });

  const isCompact = variant === 'compact';

  const onSubmit = async (data: ContactFormData): Promise<void> => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const result = await submitContact(data as Parameters<typeof submitContact>[0]);

      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage(result.message);
        reset();
        onSuccess?.();
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('An unexpected error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sourceOptions = [
    { value: '', label: 'How did you hear about us?' },
    { value: 'search', label: 'Search Engine (Google, Bing, etc.)' },
    { value: 'social', label: 'Social Media' },
    { value: 'referral', label: 'Referral from a colleague' },
    { value: 'event', label: 'Industry Event or Conference' },
    { value: 'advertisement', label: 'Online Advertisement' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`contact-form ${isCompact ? 'contact-form--compact' : ''}`}
      noValidate
    >
      <AnimatePresence mode="wait">
        {submitStatus === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="contact-form__success"
          >
            <div className="contact-form__success-icon">
              <CheckCircle size={48} strokeWidth={1.5} />
            </div>
            <h3 className="contact-form__success-title">Message Sent!</h3>
            <p className="contact-form__success-message">{submitMessage}</p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setSubmitStatus('idle');
                setSubmitMessage('');
              }}
            >
              Send Another Message
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="contact-form__fields"
          >
            <div className={`contact-form__grid ${isCompact ? 'contact-form__grid--compact' : ''}`}>
              {/* Name Field */}
              <div className="contact-form__field">
                <label htmlFor="name" className="contact-form__label">
                  Full Name <span className="contact-form__required">*</span>
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  {...register('name')}
                  onBlur={() => trigger('name')}
                  error={errors.name?.message}
                  success={!!touchedFields.name && !errors.name}
                  disabled={isSubmitting}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.span
                      id="name-error"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="contact-form__error"
                      role="alert"
                    >
                      <AlertCircle size={14} />
                      {errors.name.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Email Field */}
              <div className="contact-form__field">
                <label htmlFor="email" className="contact-form__label">
                  Work Email <span className="contact-form__required">*</span>
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@company.com"
                  {...register('email')}
                  onBlur={() => trigger('email')}
                  error={errors.email?.message}
                  success={!!touchedFields.email && !errors.email}
                  disabled={isSubmitting}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.span
                      id="email-error"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="contact-form__error"
                      role="alert"
                    >
                      <AlertCircle size={14} />
                      {errors.email.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Field */}
              <div className="contact-form__field">
                <label htmlFor="company" className="contact-form__label">
                  Company <span className="contact-form__required">*</span>
                </label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Acme Inc."
                  {...register('company')}
                  onBlur={() => trigger('company')}
                  error={errors.company?.message}
                  success={!!touchedFields.company && !errors.company}
                  disabled={isSubmitting}
                  aria-invalid={errors.company ? 'true' : 'false'}
                  aria-describedby={errors.company ? 'company-error' : undefined}
                />
                <AnimatePresence>
                  {errors.company && (
                    <motion.span
                      id="company-error"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="contact-form__error"
                      role="alert"
                    >
                      <AlertCircle size={14} />
                      {errors.company.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Source Field */}
              <div className="contact-form__field">
                <label htmlFor="source" className="contact-form__label">
                  How did you hear about us? <span className="contact-form__required">*</span>
                </label>
                <div className="contact-form__select-wrapper">
                  <select
                    id="source"
                    {...register('source')}
                    onBlur={() => trigger('source')}
                    disabled={isSubmitting}
                    aria-invalid={errors.source ? 'true' : 'false'}
                    aria-describedby={errors.source ? 'source-error' : undefined}
                    className={`contact-form__select ${errors.source ? 'contact-form__select--error' : ''} ${touchedFields.source && !errors.source ? 'contact-form__select--valid' : ''}`}
                  >
                    {sourceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="contact-form__select-arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <AnimatePresence>
                  {errors.source && (
                    <motion.span
                      id="source-error"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="contact-form__error"
                      role="alert"
                    >
                      <AlertCircle size={14} />
                      {errors.source.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Message Field - Full Width */}
            <div className="contact-form__field contact-form__field--full">
              <label htmlFor="message" className="contact-form__label">
                Message <span className="contact-form__required">*</span>
              </label>
              <textarea
                id="message"
                {...register('message')}
                onBlur={() => trigger('message')}
                disabled={isSubmitting}
                placeholder="Tell us about your event marketing needs and how we can help..."
                rows={isCompact ? 4 : 6}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`contact-form__textarea ${errors.message ? 'contact-form__textarea--error' : ''} ${touchedFields.message && !errors.message ? 'contact-form__textarea--valid' : ''}`}
              />
              <AnimatePresence>
                {errors.message && (
                  <motion.span
                    id="message-error"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="contact-form__error"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    {errors.message.message}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Error */}
            <AnimatePresence>
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="contact-form__submit-error"
                  role="alert"
                >
                  <AlertCircle size={18} />
                  <span>{submitMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <div className="contact-form__submit">
              <Button
                type="submit"
                variant="primary"
                size={isCompact ? 'md' : 'lg'}
                disabled={isSubmitting}
                className="contact-form__button"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="contact-form__spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

// ============================================
// STYLES (injected via style tag for single-file component)
// ============================================

const styles = `
.contact-form {
  width: 100%;
}

.contact-form__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .contact-form__grid:not(.contact-form__grid--compact) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.contact-form__field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.contact-form__field--full {
  grid-column: 1 / -1;
  margin-bottom: 1.5rem;
}

.contact-form__label {
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.4;
}

.contact-form__required {
  color: var(--color-error);
  margin-left: 0.25rem;
}

/* Select Styling */
.contact-form__select-wrapper {
  position: relative;
}

.contact-form__select {
  width: 100%;
  appearance: none;
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  padding-right: 2.5rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--color-text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.contact-form__select:hover:not(:disabled) {
  border-color: var(--color-border-focus);
}

.contact-form__select:focus {
  outline: none;
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 3px rgba(14, 207, 177, 0.1);
}

.contact-form__select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.contact-form__select--error {
  border-color: var(--color-error);
}

.contact-form__select--error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.contact-form__select--valid {
  border-color: var(--color-success);
}

.contact-form__select-arrow {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-secondary);
  pointer-events: none;
  transition: color 0.2s ease;
}

.contact-form__select:focus + .contact-form__select-arrow {
  color: var(--color-primary);
}

/* Textarea Styling */
.contact-form__textarea {
  width: 100%;
  background: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.875rem 1rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--color-text-primary);
  resize: vertical;
  min-height: 120px;
  transition: all 0.2s ease;
  line-height: 1.6;
}

.contact-form__textarea::placeholder {
  color: var(--color-text-disabled);
}

.contact-form__textarea:hover:not(:disabled) {
  border-color: var(--color-border-focus);
}

.contact-form__textarea:focus {
  outline: none;
  border-color: var(--color-border-focus);
  box-shadow: 0 0 0 3px rgba(14, 207, 177, 0.1);
}

.contact-form__textarea:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.contact-form__textarea--error {
  border-color: var(--color-error);
}

.contact-form__textarea--error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.contact-form__textarea--valid {
  border-color: var(--color-success);
}

/* Error Messages */
.contact-form__error {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: var(--color-error);
  line-height: 1.4;
}

/* Submit Error */
.contact-form__submit-error {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid var(--color-error);
  border-radius: 0.5rem;
  color: var(--color-error);
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

/* Submit Button */
.contact-form__submit {
  display: flex;
  justify-content: flex-start;
}

.contact-form__button {
  min-width: 160px;
}

.contact-form__spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Success State */
.contact-form__success {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.contact-form__success-icon {
  color: var(--color-success);
  margin-bottom: 1rem;
}

.contact-form__success-title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.5rem;
}

.contact-form__success-message {
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  max-width: 400px;
}

/* Compact Variant */
.contact-form--compact .contact-form__grid {
  gap: 1rem;
  margin-bottom: 1rem;
}

.contact-form--compact .contact-form__field--full {
  margin-bottom: 1rem;
}

.contact-form--compact .contact-form__textarea {
  min-height: 100px;
}

.contact-form--compact .contact-form__success {
  padding: 1.5rem;
}

/* Focus Visible for Accessibility */
.contact-form__select:focus-visible,
.contact-form__textarea:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .contact-form__spinner {
    animation: none;
  }
  
  .contact-form__select,
  .contact-form__textarea {
    transition: none;
  }
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleId = 'contact-form-styles';
  if (!document.getElementById(styleId)) {
    const styleEl = document.createElement('style');
    styleEl.id = styleId;
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }
}
