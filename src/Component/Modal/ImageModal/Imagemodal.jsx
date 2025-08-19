import React from "react";
import { FaTimes } from "react-icons/fa";

const Imagemodal = ({ isOpen, onClose, imageUrl }) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative  bg-white rounded-lg shadow-xl max-w-3xl w-full p-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
        >
          <FaTimes />
        </button>

        {/* Image */}
        <img
          src={imageUrl}
          alt="Preview"
          className="w-full p-4 h-auto rounded-md object-contain"
        />
      </div>
    </div>
  );
};

export default Imagemodal;
