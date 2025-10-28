/**
 * Multi-Step Form Component
 * Renders multi-step forms with progress tracking
 */

import { useFormBuilder } from '../hooks/useFormBuilder';
import { getVisibleFields } from '../utils/formSchema';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

const FormField = ({ field, fieldProps, error, formData }) => {
  const { name, label, type, placeholder, options, helpText, className = '' } = field;

  const baseInputClass = `w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 ${
    error
      ? 'border-red-500 focus:ring-red-500'
      : 'border-gray-200 dark:border-gray-700 focus:ring-primary-500'
  } text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:border-transparent transition-all ${className}`;

  // Handle dynamic options
  const fieldOptions = field.getDynamicOptions
    ? field.getDynamicOptions(formData || {})
    : field.options || [];

  const renderInput = () => {
    switch (type) {
      case 'text':
      case 'email':
      case 'number':
      case 'date':
        return (
          <input
            type={type}
            id={name}
            placeholder={placeholder}
            className={baseInputClass}
            {...fieldProps}
          />
        );

      case 'textarea':
        return (
          <textarea
            id={name}
            placeholder={placeholder}
            rows={field.rows || 4}
            className={`${baseInputClass} resize-none`}
            {...fieldProps}
          />
        );

      case 'select':
        return (
          <select id={name} className={baseInputClass} {...fieldProps}>
            <option value="">{placeholder || 'Select an option'}</option>
            {fieldOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'button-group':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {fieldOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => fieldProps.onChange({ target: { value: option.value } })}
                className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                  fieldProps.value === option.value
                    ? 'bg-gradient-to-br from-primary-500 to-blue-500 border-primary-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-300 hover:scale-105'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              id={name}
              checked={fieldProps.value}
              onChange={fieldProps.onChange}
              onBlur={fieldProps.onBlur}
              className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
            />
            <span className="text-gray-900 dark:text-white">{label}</span>
          </label>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {type !== 'checkbox' && label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          {label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {renderInput()}

      {helpText && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400">{helpText}</p>
      )}

      {error && (
        <div
          id={`${name}-error`}
          className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export const MultiStepForm = ({
  schema,
  onSubmit,
  autoSave = true,
  storageKey = 'multi-step-form',
  onStepChange,
  className = ''
}) => {
  const formBuilder = useFormBuilder(schema, {
    onSubmit,
    autoSave,
    storageKey,
    enableDraftRecovery: true,
    multiStep: true
  });

  const {
    formData,
    errors,
    isSubmitting,
    currentStep,
    totalSteps,
    isFirstStep,
    isLastStep,
    handleSubmit,
    nextStep,
    prevStep,
    goToStep,
    getFieldProps,
    getStepFields
  } = formBuilder;

  const currentStepData = schema.steps[currentStep];
  const stepFields = getStepFields(currentStep);
  const visibleFields = getVisibleFields(stepFields, formData);

  const handleNext = async () => {
    await nextStep();
    onStepChange?.(currentStep + 1);
  };

  const handlePrev = () => {
    prevStep();
    onStepChange?.(currentStep - 1);
  };

  return (
    <div className={className}>
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          {/* Progress Line */}
          <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 -z-10">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-blue-500 transition-all duration-500"
              style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
            ></div>
          </div>

          {schema.steps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = currentStep === index;
            const isCompleted = currentStep > index;

            return (
              <div key={index} className="flex flex-col items-center relative">
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  disabled={index > currentStep}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    isCompleted
                      ? 'bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg scale-110 cursor-pointer'
                      : isActive
                      ? 'bg-gradient-to-br from-primary-500 to-blue-500 shadow-lg scale-110'
                      : 'bg-gray-200 dark:bg-gray-700 cursor-not-allowed'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={28} className="text-white" />
                  ) : StepIcon ? (
                    <StepIcon size={28} className={isActive ? 'text-white' : 'text-gray-400'} />
                  ) : (
                    <span className={`text-xl font-bold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                      {index + 1}
                    </span>
                  )}
                </button>
                <p
                  className={`mt-3 text-sm font-semibold text-center ${
                    isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {step.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-strong rounded-3xl p-8 mb-8">
        {currentStepData.description && (
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              {currentStepData.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{currentStepData.description}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {visibleFields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              fieldProps={getFieldProps(field.name)}
              error={errors[field.name]}
              formData={formData}
            />
          ))}
        </form>

        {/* Summary Section - Show on last step */}
        {isLastStep && Object.keys(formData).length > 0 && (
          <div className="mt-8 p-6 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl border-2 border-primary-200 dark:border-primary-800">
            <h4 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-primary-600" />
              Project Summary
            </h4>
            <div className="space-y-3">
              {formData.name && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Project Name:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{formData.name}</span>
                </div>
              )}
              {formData.type && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Building Type:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{formData.type}</span>
                </div>
              )}
              {formData.area && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Area:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{formData.area} sq.ft</span>
                </div>
              )}
              {formData.location && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Location:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{formData.location}</span>
                </div>
              )}
              {formData.certType && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Certification:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {formData.certType} {formData.targetRating}
                  </span>
                </div>
              )}
              {formData.startDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Start Date:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {new Date(formData.startDate).toLocaleDateString()}
                  </span>
                </div>
              )}
              {formData.targetCompletionDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Target Completion:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {new Date(formData.targetCompletionDate).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={handlePrev}
          disabled={isFirstStep}
          className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-primary-500 hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                Submitting...
              </>
            ) : (
              <>
                <CheckCircle2 size={20} />
                Submit
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Next
            <ArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
