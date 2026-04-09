import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useNavigate, Link } from "react-router-dom";
import { Field, Input, Label } from "@headlessui/react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { setLoginSession } from "../utils/auth";
import { CheckCircleIcon } from "@heroicons/react/20/solid";

function Login() {
  const { mutate, isPending, error } = useLogin();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Format email tidak valid (contoh: user@mail.com)");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password harus diisi");
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (hasError) return;

    mutate(
      {
        email,
        password,
      },
      {
        onSuccess: (data: any) => {
          setLoginSession(data?.data?.user?.name);
          setIsSuccess(true);
          setTimeout(() => {
            navigate("/dashboard");
          }, 1200); // Wait for the transition to finish before navigating
        },
      },
    );
  };

  return (
    <div className="relative isolate min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-6 py-12 lg:px-8 overflow-hidden transition-colors duration-300">
      {/* Background Gradient Top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] dark:from-[#3b82f6] dark:to-[#8b5cf6] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>

      <div
        className={`w-full max-w-sm transition-all duration-700 ease-in-out transform ${isSuccess ? "opacity-0 scale-90 -translate-y-8" : "opacity-100 scale-100 translate-y-0"
          }`}
      >
        <div className="bg-white dark:bg-gray-800 shadow-xl ring-1 ring-gray-900/5 dark:ring-white/10 sm:rounded-xl md:col-span-2 p-8 border border-gray-100 dark:border-gray-700">

          {/* Logo / Icon Placeholder */}
          <div className="sm:mx-auto sm:w-full sm:max-w-sm mb-6">
            <img
              alt="Company Logo"
              src="images/javis.png"
              className="mx-auto h-10 w-auto"
            />
            <h2 className="mt-6 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
              {isSuccess ? "Login successful!" : "Sign in to your account"}
            </h2>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Field>
                <Label className="block text-sm/6 font-medium text-gray-900 dark:text-gray-300">Email address</Label>
                <div className="mt-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    required
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    className={`block w-full rounded-md bg-white dark:bg-gray-700/50 px-3 py-1.5 text-base text-gray-900 dark:text-white outline-1 -outline-offset-1 sm:text-sm/6 transition-colors ${emailError
                        ? "outline-red-500 focus:outline-red-500"
                        : "outline-gray-300 dark:outline-gray-600 focus:outline-indigo-600"
                      }`}
                  />
                  {emailError && (
                    <p className="mt-1 text-sm text-red-500 font-medium">{emailError}</p>
                  )}
                </div>
              </Field>

              <Field>
                <div className="flex items-center justify-between">
                  <Label className="block text-sm/6 font-medium text-gray-900 dark:text-gray-300">Password</Label>
                </div>
                <div className="relative mt-2">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError("");
                    }}
                    className={`block w-full rounded-md bg-white dark:bg-gray-700/50 px-3 py-1.5 text-base text-gray-900 dark:text-white outline-1 -outline-offset-1 sm:text-sm/6 transition-colors pr-10 ${passwordError
                        ? "outline-red-500 focus:outline-red-500"
                        : "outline-gray-300 dark:outline-gray-600 focus:outline-indigo-600"
                      }`}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-10 -translate-y-1/2 cursor-pointer right-3 top-1/2 hover:opacity-80 transition-opacity"
                  >
                    {showPassword ? (
                      <EyeIcon aria-hidden="true" className="size-5 text-gray-500" />
                    ) : (
                      <EyeSlashIcon aria-hidden="true" className="size-5 text-gray-500" />
                    )}
                  </span>
                </div>
                {passwordError && (
                  <p className="mt-1 text-sm text-red-500 font-medium">{passwordError}</p>
                )}
              </Field>

              {error && (
                <p className="text-red-500 text-sm mt-2 font-medium">
                  {(error as any)?.response?.data?.message || "Terjadi kesalahan saat login"}
                </p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="flex w-full cursor-pointer items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isPending ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </div>

              <p className="mt-6 text-center text-sm/6 text-gray-500 dark:text-gray-400">
                Not a member?{" "}
                <Link to="/register" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 hover:underline transition-colors">
                  Create an account
                </Link>
              </p>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 animate-pulse">
              <CheckCircleIcon className="size-16 text-green-500 mb-4" />
              <p className="text-gray-600 dark:text-gray-300 font-medium">Redirecting to dashboard...</p>
            </div>
          )}
        </div>
      </div>

      {/* Background Gradient Bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] dark:from-[#3b82f6] dark:to-[#8b5cf6] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
        />
      </div>
    </div>
  );
}

export default Login;
