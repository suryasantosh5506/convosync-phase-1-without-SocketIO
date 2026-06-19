import React, { useContext } from "react";
import MessageContext from "../../Contexts/MessageContext/MessageContext";

const UserCard = ({ user }) => {
  const { setSelectedUser } = useContext(MessageContext);
  return (
    <div
      onClick={() => setSelectedUser(user)}
      className="mb-2 cursor-pointer rounded-xl p-3 transition hover:bg-gray-100"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 font-semibold text-white">
          {user.username?.charAt(0)?.toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-gray-800">
            {user.username}
          </h3>

          <p className="truncate text-sm text-gray-500">
            Click to start chatting
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
