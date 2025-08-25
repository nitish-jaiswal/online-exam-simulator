// File: src/pages/Login.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { candidateAPI } from "../services/api";
import { validationRules } from "../utils/validation";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setSubmitError("");

      const response = await candidateAPI.login(data);
      if (response.token) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("candidateId", response.candidateId || "N/A");

        const decoded = jwtDecode(response.token);
        navigate(`/exam/${decoded.candidateId}/candidateexams`);
      } else {
        throw new Error("No token received from server");
      }
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="Sign In to Your Account">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <Input
          label="Email Address"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: validationRules.email.pattern.value,
              message: validationRules.email.pattern.message,
            },
          })}
          error={errors.email?.message}
          placeholder="Enter your email address"
          autoComplete="email"
          required
          className="mt-1"
          inputClassName="px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 w-full"
          labelClassName="block font-medium text-gray-700"
          errorClassName="text-sm text-red-600 mt-1"
        />

        <Input
          label="Password"
          type="password"
          {...register("password", { required: "Password is required" })}
          error={errors.password?.message}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          className="mt-1"
          inputClassName="px-3 py-2 border rounded-md focus:ring-2 focus:ring-cyan-400 w-full"
          labelClassName="block font-medium text-gray-700"
          errorClassName="text-sm text-red-600 mt-1"
        />

        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-600" role="alert">
                  {submitError}
                </p>
              </div>
            </div>
          </div>
        )}

        <Button
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-md py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-60"
          size="lg"
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </Button>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/registration/register"
              className="font-medium text-cyan-700 hover:text-cyan-800 focus:outline-none focus:underline"
            >
              Create one here
            </Link>
          </p>
        </div>
      </form>
    </Layout>
  );
};

export default Login;
