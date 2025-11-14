import React, { useEffect, useState } from "react";
import assets, { imagesDummyData } from "../assets/assets";
import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";

const RightSidebar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [msgImages, setMsgImages] = useState([]);

  //get all images from the mwssages and set them to state

  useEffect(() => {
    setMsgImages(messages.filter((msg) => msg.image).map((msg) => msg.image));
  }, [messages]);

  // if (!selectedUser) return null;

  return (
    selectedUser && (
      <div
        className={`bg-[#8185B2]/10 text-white w-full h-full relative overflow-y-auto ${
          selectedUser ? "hidden md:block" : ""
        }`}
      >
        <div className="pt-16 flex flex-col items-center gap-3 text-sm font-light px-6">
          <img
            src={selectedUser?.profilePic || assets.avatar_icon}
            alt={`${selectedUser.fullName || "User"} profile`}
            className="w-20 h-20 object-cover rounded-full"
          />

          <h2 className="text-xl font-medium flex items-center gap-2">
            {onlineUsers.includes(selectedUser._id) && (
              <span
                className="w-2 h-2 rounded-full bg-green-500 inline-block"
                aria-hidden="true"
              />
            )}
            <span className="truncate">{selectedUser.fullName}</span>
          </h2>

          <p className="text-center text-gray-200 mt-1 text-sm">
            {selectedUser.bio}
          </p>
        </div>

        <hr className="border-[#ffffff50] my-4" />

        <div className="px-5 text-sm">
          <p className="font-medium mb-2">Media</p>
          <div className="mt-2 max-h-48 overflow-y-auto grid grid-cols-3 gap-3">
            {msgImages.map((url, index) => (
              <button
                key={index}
                onClick={() => window.open(url)}
                className="cursor-pointer rounded-md overflow-hidden block"
                aria-label={`Open media ${index + 1}`}
              >
                <img
                  src={url}
                  alt={`media-${index + 1}`}
                  className="w-full h-20 object-cover rounded-md"
                />
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => logout()}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-linear-to-r from-purple-400 to-violet-600 text-white text-sm font-medium py-2 px-6 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          Logout
        </button>
      </div>
    )
  );
};

export default RightSidebar;
