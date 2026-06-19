import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";

const Welcome = () => {
  const navigate = useNavigate();

  const { isAuthenticated, user, logout } = useContext(AuthContext);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 px-4">
      <div className="w-full max-w-4xl rounded-3xl bg-white p-10 shadow-xl">
        <div className="text-center">
          <h1 className="mb-4 text-5xl font-bold text-blue-600">ConvoSync</h1>

          <p className="mb-8 text-lg text-gray-600">
            Connect, chat, and stay in sync with the people who matter most.
          </p>
        </div>

        {!isAuthenticated ? (
          <div className="text-center">
            <h2 className="mb-6 text-2xl font-semibold text-gray-800">
              Welcome to ConvoSync
            </h2>

            <p className="mb-8 text-gray-500">
              Sign in to continue your conversations or create a new account.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={() => navigate("/login")}
                className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="rounded-lg border border-blue-600 px-8 py-3 font-medium text-blue-600 transition hover:bg-blue-50"
              >
                Sign Up
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-semibold text-gray-800">
              Welcome back, {user?.username || "User"} 👋
            </h2>

            <p className="mb-8 text-gray-500">
              Ready to continue your conversations?
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <button
                onClick={() => navigate("/chats")}
                className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Open Chats
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="rounded-lg border border-gray-300 px-8 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
              >
                View Profile
              </button>

              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="rounded-lg bg-red-600 px-8 py-3 font-medium text-white transition hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-gray-50 p-5 text-center">
            <h3 className="mb-2 font-semibold text-gray-800">Secure</h3>

            <p className="text-sm text-gray-500">
              JWT-based authentication keeps your account protected.
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-5 text-center">
            <h3 className="mb-2 font-semibold text-gray-800">Fast</h3>

            <p className="text-sm text-gray-500">
              Instant communication powered by the MERN stack.
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-5 text-center">
            <h3 className="mb-2 font-semibold text-gray-800">Reliable</h3>

            <p className="text-sm text-gray-500">
              Access all your conversations anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
