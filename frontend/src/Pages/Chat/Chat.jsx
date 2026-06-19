import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";
import { ShowMsgContext } from "../../Contexts/ShowMessageContext/ShowMsgContextProvider";
import RecentChat from "../../Components/Chat/RecentChat";
import UserCard from "../../Components/Chat/UserCard";
import ChatWindow from "../../Components/Chat/ChatWindow";
import ShowMessages from "../../Components/Chat/ShowMessages";
import MessageContext from "../../Contexts/MessageContext/MessageContext";

const Chat = () => {
  const {
    conversations,
    setConversations,
    users,
    setUsers,
    selectedUser,
    setSelectedUser,
    messages,
    setMessages,
    text,
    setText,
  } = useContext(MessageContext);

  const { user, jwtToken } = useContext(AuthContext);
  const { showMsg } = useContext(ShowMsgContext);

  const [search, setSearch] = useState("");
  const [showUsers, setShowUsers] = useState(false);

  console.log("Chat User:", user);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/users", {
          headers: {
            authorization: `Bearer ${jwtToken}`,
          },
        });

        setUsers(response.data.users || []);
      } catch (err) {
        showMsg(err.response?.data?.message || "Failed to load users", "error");
      }
    };

    if (jwtToken) {
      getUsers();
    }
  }, [jwtToken]);

  useEffect(() => {
    const getConversations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/conversations",
          {
            headers: {
              authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setConversations(response.data.conversations || []);
      } catch (err) {
        showMsg(
          err.response?.data?.message || "Failed to load conversations",
          "error",
        );
      }
    };

    if (jwtToken) {
      getConversations();
    }
  }, [jwtToken, messages]);

  const getMessages = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/conversations/${selectedUser._id}/messages`,
        {
          headers: {
            authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setMessages(response.data.messages);
    } catch (err) {
      showMsg(
        err.response?.data?.message || "Failed to load messages",
        "error",
      );
    }
  };

  useEffect(() => {
    if (!selectedUser) return;

    getMessages();

    const interval = setInterval(() => {
      getMessages();
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedUser]);

  const filteredUsers = users.filter((userItem) =>
    userItem.username.toLowerCase().includes(search.toLowerCase()),
  );

  let content;

  if (showUsers) {
    content =
      filteredUsers.length === 0 ? (
        <div className="mt-10 text-center text-gray-500">No users found.</div>
      ) : (
        filteredUsers.map((userItem) => (
          <UserCard key={userItem._id} user={userItem} />
        ))
      );
  } else {
    content = conversations.map((conversation) => (
      <RecentChat key={conversation._id} conversation={conversation} />
    ));
  }

  return (
    <div className="flex h-[calc(100vh-64px-64px)] bg-gray-100">
      {/* Sidebar */}
      <div className="flex w-80 flex-col border-r bg-white shadow-sm">
        {/* Fixed Button */}
        <div className="sticky top-0 z-10 border-b bg-white p-4">
          <button
            onClick={() => setShowUsers(!showUsers)}
            className="w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700"
          >
            {showUsers ? "← Back to Chats" : "+ New Chat"}
          </button>
          {showUsers && (
            <div className="relative mt-3">
              <input
                type="text"
                placeholder="Search users..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 outline-none focus:border-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-2">{content}</div>
      </div>

      {/* Chat Window */}
      <div className="flex flex-1 bg-gray-50">
        {!selectedUser ? <ChatWindow /> : <ShowMessages />}
      </div>
    </div>
  );
};

export default Chat;
