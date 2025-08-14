import React from "react";
import toast from "react-hot-toast";

const LinkShareModal = ({ isOpen, onClose, title = "Share File", link = "" }) => {
  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    toast.success("Linked Copied Success")
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          &times;
        </button>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>

        {/* Link Display */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Share this link with others to give them access to this file:</label>
          <input
            type="text"
            readOnly
            value={link}
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm bg-gray-100"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
          >
            Close
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            Copy Link
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinkShareModal;
