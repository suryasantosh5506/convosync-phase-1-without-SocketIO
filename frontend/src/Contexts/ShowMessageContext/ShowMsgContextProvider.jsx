import React, { createContext, useState } from "react";

export const ShowMsgContext = createContext();

const ShowMsgContextProvider = ({ children }) => {
  const [msgData, setMsgData] = useState({
    show: false,
    message: "",
    type: "info",
  });

  const showMsg = (message, type = "info") => {
    setMsgData({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setMsgData({
        show: false,
        message: "",
        type: "info",
      });
    }, 3000);
  };

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
  };

  return (
    <ShowMsgContext.Provider value={{ showMsg }}>
      {children}

      {msgData.show && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg text-white shadow-lg z-50 ${bgColor[msgData.type]}`}
        >
          {msgData.message}
        </div>
      )}
    </ShowMsgContext.Provider>
  );
};

export default ShowMsgContextProvider;
