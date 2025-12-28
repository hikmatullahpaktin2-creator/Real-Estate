import { Mail, Lock, Eye, LogIn, UserPlus } from "lucide-react";

export default function SignIn() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-pink-50 px-4 relative overflow-hidden">
      {/* soft blobs */}
      <div className="absolute w-72 h-72 bg-blue-300/30 rounded-full blur-3xl top-10 left-10" />
      <div className="absolute w-72 h-72 bg-pink-300/30 rounded-full blur-3xl bottom-10 right-10" />

      {/* CARD */}
      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8">
        {/* LOGO */}
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
            🏠
          </div>
          <h2 className="mt-3 text-xl font-bold text-gray-800">
            BuildEstate ✨
          </h2>
          <p className="mt-2 font-semibold">Welcome back!</p>
          <p className="text-sm text-gray-500">
            Sign in to your secure account
          </p>
        </div>

        {/* FORM */}
        <form className="mt-8 space-y-5">
          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email address
            </label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <Eye className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 cursor-pointer" />
            </div>
          </div>

          {/* FORGOT */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* SIGN IN */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-white font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition"
          >
            <LogIn size={16} />
            Sign in →
          </button>
        </form>

        {/* DIVIDER */}
        <div className="text-center text-sm text-gray-500 my-6">
          Don’t have an account?
        </div>

        {/* CREATE ACCOUNT */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-sm font-medium">
          <UserPlus size={16} />
          Create an account →
        </button>
      </div>
    </div>
  );
}
