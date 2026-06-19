import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";

const Header = () => {
  const navigate = useNavigate();

  const { isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md shadow-sm">
      <div className="flex h-16 w-full items-center justify-between px-6">
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer text-2xl font-bold text-blue-600"
        >
          ConvoSync
        </h1>

        {!isAuthenticated ? (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/signup")}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/chats")}
              className="rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100"
            >
              Chats
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100"
            >
              Profile
            </button>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
