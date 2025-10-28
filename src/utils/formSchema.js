/**
 * Form Schema Utilities
 * Converts JSON schema to form fields with validation
 */

import * as yup from 'yup';

/**
 * Generate Yup validation schema from JSON schema
 */
export const generateValidationSchema = (schema) => {
  const shape = {};

  schema.fields.forEach((field) => {
    let validator;

    switch (field.type) {
      case 'text':
      case 'email':
      case 'textarea':
      case 'select':
        validator = yup.string();
        break;
      case 'number':
        validator = yup.number();
        break;
      case 'date':
        validator = yup.date();
        break;
      case 'checkbox':
        validator = yup.boolean();
        break;
      case 'array':
        validator = yup.array();
        break;
      default:
        validator = yup.mixed();
    }

    // Apply validation rules
    if (field.required) {
      validator = validator.required(field.errorMessage || `${field.label} is required`);
    }

    if (field.min !== undefined) {
      if (field.type === 'number') {
        validator = validator.min(field.min, `Must be at least ${field.min}`);
      } else if (field.type === 'text' || field.type === 'textarea') {
        validator = validator.min(field.min, `Must be at least ${field.min} characters`);
      }
    }

    if (field.max !== undefined) {
      if (field.type === 'number') {
        validator = validator.max(field.max, `Must be at most ${field.max}`);
      } else if (field.type === 'text' || field.type === 'textarea') {
        validator = validator.max(field.max, `Must be at most ${field.max} characters`);
      }
    }

    if (field.type === 'email') {
      validator = validator.email('Invalid email address');
    }

    if (field.pattern) {
      validator = validator.matches(
        new RegExp(field.pattern),
        field.patternMessage || 'Invalid format'
      );
    }

    // Custom validation
    if (field.validate) {
      validator = validator.test('custom', field.validateMessage || 'Invalid value', field.validate);
    }

    shape[field.name] = validator;
  });

  return yup.object().shape(shape);
};

/**
 * Evaluate conditional visibility
 */
export const evaluateCondition = (condition, formValues) => {
  if (!condition) return true;

  const { field, operator, value } = condition;
  const fieldValue = formValues[field];

  switch (operator) {
    case 'equals':
      return fieldValue === value;
    case 'notEquals':
      return fieldValue !== value;
    case 'contains':
      return Array.isArray(fieldValue) && fieldValue.includes(value);
    case 'greaterThan':
      return Number(fieldValue) > Number(value);
    case 'lessThan':
      return Number(fieldValue) < Number(value);
    case 'isEmpty':
      return !fieldValue || fieldValue.length === 0;
    case 'isNotEmpty':
      return fieldValue && fieldValue.length > 0;
    default:
      return true;
  }
};

/**
 * Get visible fields based on conditions
 */
export const getVisibleFields = (fields, formValues) => {
  return fields.filter((field) => {
    if (!field.condition) return true;
    return evaluateCondition(field.condition, formValues);
  });
};

/**
 * Get default values from schema
 */
export const getDefaultValues = (schema) => {
  const defaults = {};
  
  schema.fields.forEach((field) => {
    if (field.defaultValue !== undefined) {
      defaults[field.name] = field.defaultValue;
    } else {
      switch (field.type) {
        case 'checkbox':
          defaults[field.name] = false;
          break;
        case 'array':
          defaults[field.name] = [];
          break;
        case 'number':
          defaults[field.name] = '';
          break;
        default:
          defaults[field.name] = '';
      }
    }
  });

  return defaults;
};

/**
 * Validate single field
 */
export const validateField = async (field, value, schema) => {
  try {
    const fieldSchema = generateValidationSchema({ fields: [field] });
    await fieldSchema.validateAt(field.name, { [field.name]: value });
    return null;
  } catch (error) {
    return error.message;
  }
};
