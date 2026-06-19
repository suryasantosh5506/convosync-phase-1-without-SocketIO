import React, { useContext, useEffect } from "react";
import axios from "axios";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";
import { ShowMsgContext } from "../../Contexts/ShowMessageContext/ShowMsgContextProvider";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { jwtToken, user, logout } = useContext(AuthContext);
  const { showMsg } = useContext(ShowMsgContext);

  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/auth/me", {
          headers: {
            authorization: `Bearer ${jwtToken}`,
          },
        });
      } catch (err) {
        showMsg(
          err.response?.data?.message || "Failed to load profile",
          "error",
        );
      }
    };

    getProfile();
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Profile
        </h1>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Username</p>
            <p className="text-lg font-medium text-gray-800">
              {user?.username || "Loading..."}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-medium text-gray-800">
              {user?.email || "Loading..."}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="text-lg font-medium text-gray-800">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "Loading..."}
            </p>
          </div>

          <button
            onClick={() => navigate("/chats")}
            className="mt-3 w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-700"
          >
            Open Chats
          </button>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="mt-4 w-full rounded-lg bg-red-600 py-2 font-medium text-white transition hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
