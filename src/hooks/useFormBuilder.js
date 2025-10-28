/**
 * Advanced Form Builder Hook
 * Handles form state, validation, auto-save, and multi-step logic
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { generateValidationSchema, getVisibleFields, getDefaultValues } from '../utils/formSchema';

export const useFormBuilder = (schema, options = {}) => {
  const {
    onSubmit,
    autoSave = false,
    autoSaveDelay = 2000,
    storageKey = 'form-draft',
    enableDraftRecovery = true,
    initialValues = {},
    multiStep = false
  } = options;

  // Form state
  const [formData, setFormData] = useState(() => {
    // Try to recover draft
    if (enableDraftRecovery) {
      const draft = localStorage.getItem(storageKey);
      if (draft) {
        try {
          return JSON.parse(draft);
        } catch (e) {
          console.error('Failed to parse draft:', e);
        }
      }
    }
    return { ...getDefaultValues(schema), ...initialValues };
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasDraft, setHasDraft] = useState(false);

  const autoSaveTimer = useRef(null);
  const validationSchema = useRef(generateValidationSchema(schema));

  // Check for existing draft on mount
  useEffect(() => {
    if (enableDraftRecovery) {
      const draft = localStorage.getItem(storageKey);
      setHasDraft(!!draft);
    }
  }, [enableDraftRecovery, storageKey]);

  // Auto-save functionality
  useEffect(() => {
    if (!autoSave || !isDirty) return;

    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }

    autoSaveTimer.current = setTimeout(() => {
      saveDraft();
    }, autoSaveDelay);

    return () => {
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }
    };
  }, [formData, autoSave, autoSaveDelay, isDirty]);

  // Save draft to localStorage
  const saveDraft = useCallback(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(formData));
      localStorage.setItem(`${storageKey}-timestamp`, new Date().toISOString());
    } catch (e) {
      console.error('Failed to save draft:', e);
    }
  }, [formData, storageKey]);

  // Clear draft
  const clearDraft = useCallback(() => {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(`${storageKey}-timestamp`);
    setHasDraft(false);
  }, [storageKey]);

  // Recover draft
  const recoverDraft = useCallback(() => {
    const draft = localStorage.getItem(storageKey);
    if (draft) {
      try {
        setFormData(JSON.parse(draft));
        setIsDirty(true);
        return true;
      } catch (e) {
        console.error('Failed to recover draft:', e);
        return false;
      }
    }
    return false;
  }, [storageKey]);

  // Get draft timestamp
  const getDraftTimestamp = useCallback(() => {
    const timestamp = localStorage.getItem(`${storageKey}-timestamp`);
    return timestamp ? new Date(timestamp) : null;
  }, [storageKey]);

  // Set field value
  const setFieldValue = useCallback((name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsDirty(true);
    
    // Clear error for this field
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  }, []);

  // Set field touched
  const setFieldTouched = useCallback((name, isTouched = true) => {
    setTouched((prev) => ({ ...prev, [name]: isTouched }));
  }, []);

  // Validate single field
  const validateField = useCallback(async (name) => {
    try {
      await validationSchema.current.validateAt(name, formData);
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
      return null;
    } catch (error) {
      const errorMessage = error.message;
      setErrors((prev) => ({ ...prev, [name]: errorMessage }));
      return errorMessage;
    }
  }, [formData]);

  // Validate all fields
  const validateForm = useCallback(async () => {
    try {
      await validationSchema.current.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error) {
      const newErrors = {};
      error.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
      return false;
    }
  }, [formData]);

  // Get visible fields for current step
  const getStepFields = useCallback((step) => {
    if (!multiStep) {
      return getVisibleFields(schema.fields, formData);
    }

    const stepFields = schema.steps?.[step]?.fields || [];
    return getVisibleFields(
      schema.fields.filter((f) => stepFields.includes(f.name)),
      formData
    );
  }, [schema, formData, multiStep]);

  // Validate current step
  const validateStep = useCallback(async (step) => {
    const stepFields = getStepFields(step);
    const stepFieldNames = stepFields.map((f) => f.name);

    try {
      await validationSchema.current.validate(formData, { abortEarly: false });
      return true;
    } catch (error) {
      const stepErrors = {};
      error.inner.forEach((err) => {
        if (stepFieldNames.includes(err.path)) {
          stepErrors[err.path] = err.message;
        }
      });
      
      if (Object.keys(stepErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...stepErrors }));
        return false;
      }
      return true;
    }
  }, [formData, getStepFields]);

  // Go to next step
  const nextStep = useCallback(async () => {
    if (!multiStep) return;

    const isValid = await validateStep(currentStep);
    if (isValid && currentStep < (schema.steps?.length || 0) - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, multiStep, schema.steps, validateStep]);

  // Go to previous step
  const prevStep = useCallback(() => {
    if (!multiStep) return;
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep, multiStep]);

  // Go to specific step
  const goToStep = useCallback((step) => {
    if (!multiStep) return;
    if (step >= 0 && step < (schema.steps?.length || 0)) {
      setCurrentStep(step);
    }
  }, [multiStep, schema.steps]);

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    if (e) e.preventDefault();

    setIsSubmitting(true);

    const isValid = await validateForm();
    if (!isValid) {
      setIsSubmitting(false);
      return;
    }

    try {
      await onSubmit?.(formData);
      clearDraft();
      setIsDirty(false);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, onSubmit, clearDraft]);

  // Reset form
  const resetForm = useCallback(() => {
    setFormData({ ...getDefaultValues(schema), ...initialValues });
    setErrors({});
    setTouched({});
    setIsDirty(false);
    setCurrentStep(0);
    clearDraft();
  }, [schema, initialValues, clearDraft]);

  // Get field props helper
  const getFieldProps = useCallback((name) => {
    return {
      name,
      value: formData[name] || '',
      onChange: (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFieldValue(name, value);
      },
      onBlur: () => {
        setFieldTouched(name);
        validateField(name);
      },
      error: touched[name] && errors[name],
      'aria-invalid': touched[name] && !!errors[name],
      'aria-describedby': errors[name] ? `${name}-error` : undefined
    };
  }, [formData, errors, touched, setFieldValue, setFieldTouched, validateField]);

  return {
    // Form state
    formData,
    errors,
    touched,
    isSubmitting,
    isDirty,
    
    // Multi-step
    currentStep,
    totalSteps: schema.steps?.length || 1,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === (schema.steps?.length || 1) - 1,
    
    // Draft management
    hasDraft,
    saveDraft,
    clearDraft,
    recoverDraft,
    getDraftTimestamp,
    
    // Field operations
    setFieldValue,
    setFieldTouched,
    validateField,
    getFieldProps,
    
    // Form operations
    validateForm,
    handleSubmit,
    resetForm,
    
    // Step operations
    nextStep,
    prevStep,
    goToStep,
    getStepFields,
    validateStep
  };
};
