import React, { useState } from "react";
import MessageContext from "./MessageContext";

const MessageContextProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  return (
    <MessageContext.Provider
      value={{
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
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export default MessageContextProvider;
