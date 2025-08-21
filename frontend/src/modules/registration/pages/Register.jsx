// File: src/pages/Register.jsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { candidateAPI } from '../services/api';
import { validationRules } from '../utils/validation';

const Register = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: 'onBlur', // Validate on blur for better UX
  });

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setSubmitError('');
      
      // Call registration API
      const response = await candidateAPI.register(data);
      
      console.log('Registration successful:', response);
      setSubmitSuccess(true);
      reset(); // Clear form
      
    } catch (error) {
      console.error('Registration error:', error);
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoToLogin = () => {
    navigate('/registration/login');
  };

  if (submitSuccess) {
    return (
      <Layout title="Registration Successful">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900">
            Registration Successful!
          </h3>
          <p className="text-gray-600">
            Your account has been created successfully. You can now log in with your credentials.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button onClick={handleGoToLogin} className="flex-1">
              Go to Login
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => setSubmitSuccess(false)}
              className="flex-1"
            >
              Register Another
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Create Your Account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        
        {/* First Name */}
        <Input
          label="First Name"
          type="text"
          {...register('firstName', validationRules.firstName)}
          error={errors.firstName?.message}
          placeholder="Enter your first name"
          autoComplete="given-name"
          required
        />

        {/* Last Name */}
        <Input
          label="Last Name"
          type="text"
          {...register('lastName', validationRules.lastName)}
          error={errors.lastName?.message}
          placeholder="Enter your last name"
          autoComplete="family-name"
          required
        />

        {/* Email */}
        <Input
          label="Email Address"
          type="email"
          {...register('email', validationRules.email)}
          error={errors.email?.message}
          placeholder="Enter your email address"
          autoComplete="email"
          required
        />

        {/* Password */}
        <Input
          label="Password"
          type="password"
          {...register('password', validationRules.password)}
          error={errors.password?.message}
          placeholder="Create a strong password"
          helpText="Must be at least 8 characters with uppercase, lowercase, and number"
          autoComplete="new-password"
          required
        />

        {/* Phone Number */}
        <Input
          label="Phone Number"
          type="tel"
          {...register('phoneNumber', validationRules.phoneNumber)}
          error={errors.phoneNumber?.message}
          placeholder="1234567890"
          helpText="Enter 10 digits without spaces or dashes"
          autoComplete="tel"
          required
        />

        {/* Submit Error */}
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-sm text-red-600" role="alert">
              {submitError}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          className="w-full"
          size="lg"
        >
          {isSubmitting ? 'Creating Account...' : 'Create Account'}
        </Button>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/registration/login"
              className="font-medium text-primary-600 hover:text-primary-500 focus:outline-none focus:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </form>
    </Layout>
  );
};

export default Register;