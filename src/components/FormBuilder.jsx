/**
 * FormBuilder Component
 * Renders forms from JSON schema with validation and conditional fields
 */

import { useFormBuilder } from '../hooks/useFormBuilder';
import { getVisibleFields } from '../utils/formSchema';
import { AlertCircle, Save, RotateCcw, Clock } from 'lucide-react';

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
          <select
            id={name}
            className={baseInputClass}
            {...fieldProps}
          >
            <option value="">{placeholder || 'Select an option'}</option>
            {fieldOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <div className="space-y-3">
            {fieldOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={fieldProps.value === option.value}
                  onChange={fieldProps.onChange}
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-gray-900 dark:text-white">{option.label}</span>
              </label>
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

const DraftRecoveryBanner = ({ onRecover, onDismiss, timestamp }) => {
  const timeAgo = timestamp
    ? new Date(timestamp).toLocaleString()
    : 'Unknown time';

  return (
    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl animate-slide-down">
      <div className="flex items-start gap-3">
        <Clock size={20} className="text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-1">
            Draft Available
          </h4>
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
            You have an unsaved draft from {timeAgo}. Would you like to recover it?
          </p>
          <div className="flex gap-3">
            <button
              onClick={onRecover}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Recover Draft
            </button>
            <button
              onClick={onDismiss}
              className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 transition-colors"
            >
              Start Fresh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const FormBuilder = ({
  schema,
  onSubmit,
  autoSave = false,
  autoSaveDelay = 2000,
  storageKey = 'form-draft',
  enableDraftRecovery = true,
  initialValues = {},
  submitButtonText = 'Submit',
  showResetButton = true,
  className = ''
}) => {
  const formBuilder = useFormBuilder(schema, {
    onSubmit,
    autoSave,
    autoSaveDelay,
    storageKey,
    enableDraftRecovery,
    initialValues
  });

  const {
    formData,
    errors,
    isSubmitting,
    isDirty,
    hasDraft,
    handleSubmit,
    resetForm,
    getFieldProps,
    recoverDraft,
    clearDraft,
    getDraftTimestamp
  } = formBuilder;

  const visibleFields = getVisibleFields(schema.fields, formData);

  return (
    <div className={className}>
      {hasDraft && enableDraftRecovery && (
        <DraftRecoveryBanner
          onRecover={recoverDraft}
          onDismiss={clearDraft}
          timestamp={getDraftTimestamp()}
        />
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

        <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            {showResetButton && (
              <button
                type="button"
                onClick={resetForm}
                disabled={!isDirty}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCcw size={18} />
                Reset
              </button>
            )}

            {autoSave && isDirty && (
              <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Save size={16} className="animate-pulse" />
                Auto-saving...
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                Submitting...
              </>
            ) : (
              submitButtonText
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormBuilder;
