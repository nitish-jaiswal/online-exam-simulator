// File: src/utils/validation.js

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (10 digits)
const PHONE_REGEX = /^\d{10}$/;

// Validation rules for react-hook-form
export const validationRules = {
  firstName: {
    required: 'First name is required',
    minLength: {
      value: 2,
      message: 'First name must be at least 2 characters'
    },
    maxLength: {
      value: 100,
      message: 'First name must not exceed 100 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s'-]+$/,
      message: 'First name can only contain letters, spaces, hyphens, and apostrophes'
    }
  },

  lastName: {
    required: 'Last name is required',
    minLength: {
      value: 2,
      message: 'Last name must be at least 2 characters'
    },
    maxLength: {
      value: 100,
      message: 'Last name must not exceed 100 characters'
    },
    pattern: {
      value: /^[a-zA-Z\s'-]+$/,
      message: 'Last name can only contain letters, spaces, hyphens, and apostrophes'
    }
  },

  email: {
    required: 'Email is required',
    pattern: {
      value: EMAIL_REGEX,
      message: 'Please enter a valid email address'
    },
    maxLength: {
      value: 255,
      message: 'Email must not exceed 255 characters'
    }
  },

  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters long'
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }
  },

  phoneNumber: {
    required: 'Phone number is required',
    pattern: {
      value: PHONE_REGEX,
      message: 'Phone number must be exactly 10 digits'
    }
  }
};

// Helper functions for custom validation
export const validateEmail = (email) => {
  return EMAIL_REGEX.test(email);
};

export const validatePhone = (phone) => {
  return PHONE_REGEX.test(phone);
};

export const validatePassword = (password) => {
  return password.length >= 8 && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);
};