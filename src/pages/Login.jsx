import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login successful (frontend only)");
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
      <div
        className="
          w-full max-w-md
          bg-white/90 backdrop-blur
          rounded-2xl shadow-2xl
          p-8
          animate-[fadeInUp_0.7s_ease-out]
        "
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Login to continue shopping
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              className="
                peer w-full
                border border-gray-300
                rounded-lg px-4 py-3
                outline-none
                focus:border-blue-600
                focus:ring-2 focus:ring-blue-500/30
                transition
              "
            />
            <label
              className="
                absolute left-4 top-1/2 -translate-y-1/2
                text-gray-500 text-sm
                pointer-events-none
                transition-all
                peer-focus:top-1
                peer-focus:text-xs
                peer-focus:text-blue-600
                peer-not-placeholder-shown:top-1
                peer-not-placeholder-shown:text-xs
              "
            >
              Email
            </label>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className="
                peer w-full
                border border-gray-300
                rounded-lg px-4 py-3
                outline-none
                focus:border-blue-600
                focus:ring-2 focus:ring-blue-500/30
                transition
              "
            />
            <label
              className="
                absolute left-4 top-1/2 -translate-y-1/2
                text-gray-500 text-sm
                pointer-events-none
                transition-all
                peer-focus:top-1
                peer-focus:text-xs
                peer-focus:text-blue-600
                peer-not-placeholder-shown:top-1
                peer-not-placeholder-shown:text-xs
              "
            >
              Password
            </label>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              w-full py-3 rounded-lg
              bg-gradient-to-r from-orange-500 to-red-500
              text-white font-semibold text-lg
              hover:scale-[1.02]
              hover:shadow-lg
              active:scale-[0.98]
              transition-transform
            "
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-gray-600">
          New to Flipkart?{" "}
          <span className="text-blue-600 font-medium cursor-pointer">
            Create an account
          </span>
        </p>
      </div>

      {/* Tailwind-only keyframe */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Login;
