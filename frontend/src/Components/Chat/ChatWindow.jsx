import React from "react";

const ChatWindow = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="text-center">
        <div className="mb-4 text-7xl">💬</div>

        <h2 className="text-3xl font-semibold text-gray-700">
          Welcome to ConvoSync
        </h2>

        <p className="mt-3 text-gray-500">
          Select a conversation to start chatting.
        </p>
      </div>
    </div>
  );
};

export default ChatWindow;
