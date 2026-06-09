import React, { forwardRef, useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Eye, EyeOff } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
  success?: boolean;
  successMessage?: string;
  helperText?: string;
  type?: 'text' | 'email' | 'password' | 'textarea';
  rows?: number;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      label,
      error,
      success = false,
      successMessage,
      helperText,
      type = 'text',
      rows = 4,
      disabled = false,
      required = false,
      className = '',
      containerClassName = '',
      labelClassName = '',
      inputClassName = '',
      id: externalId,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const generatedId = useId();
    const id = externalId || generatedId;

    const isPassword = type === 'password';
    const isTextarea = type === 'textarea';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const getInputClasses = (): string => {
      const baseClasses = 'input-field';
      const stateClasses = [];

      if (error) {
        stateClasses.push('input-error');
      } else if (success) {
        stateClasses.push('input-success');
      } else if (isFocused) {
        stateClasses.push('input-focused');
      }

      if (disabled) {
        stateClasses.push('input-disabled');
      }

      return `${baseClasses} ${stateClasses.join(' ')} ${inputClassName}`.trim();
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setIsFocused(true);
      if (props.onFocus) {
        props.onFocus(e);
      }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setIsFocused(false);
      if (props.onBlur) {
        props.onBlur(e);
      }
    };

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev);
    };

    const renderInput = () => {
      const commonProps = {
        id,
        ref: ref as React.Ref<HTMLInputElement & HTMLTextAreaElement>,
        className: getInputClasses(),
        disabled,
        required,
        onFocus: handleFocus,
        onBlur: handleBlur,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-error` : helperText ? `${id}-helper` : undefined,
      };

      if (isTextarea) {
        return (
          <textarea
            {...commonProps}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            rows={rows}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        );
      }

      return (
        <div className="input-wrapper">
          <input
            {...commonProps}
            ref={ref as React.Ref<HTMLInputElement>}
            type={inputType}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
          {isPassword && (
            <button
              type="button"
              className="input-password-toggle"
              onClick={togglePasswordVisibility}
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff size={18} aria-hidden="true" />
              ) : (
                <Eye size={18} aria-hidden="true" />
              )}
            </button>
          )}
          {!isPassword && success && !error && (
            <div className="input-success-icon">
              <Check size={18} aria-hidden="true" />
            </div>
          )}
          {!isPassword && error && (
            <div className="input-error-icon">
              <AlertCircle size={18} aria-hidden="true" />
            </div>
          )}
        </div>
      );
    };

    return (
      <div className={`input-container ${containerClassName}`.trim()}>
        {label && (
          <label htmlFor={id} className={`input-label ${labelClassName}`.trim()}>
            {label}
            {required && <span className="input-required" aria-hidden="true"> *</span>}
          </label>
        )}
        {renderInput()}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              id={`${id}-error`}
              className="input-error-message"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              role="alert"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{error}</span>
            </motion.div>
          )}
          {!error && success && successMessage && (
            <motion.div
              id={`${id}-success`}
              className="input-success-message"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <Check size={14} aria-hidden="true" />
              <span>{successMessage}</span>
            </motion.div>
          )}
          {!error && !success && helperText && (
            <motion.div
              id={`${id}-helper`}
              className="input-helper-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              {helperText}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;