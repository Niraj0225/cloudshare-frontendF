import React from "react";

const Model = ({
  isOpen,
  onClose,
  title,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  confirmationOnButtonClass = "bg-red-600 hover:bg-red-700",
  size = "sm"
}) => {
  if (!isOpen) return null;

  const modalSizeClass = size === "sm" ? "max-w-md" : "max-w-xl";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
      <div className={`bg-white rounded-xl shadow-lg w-full ${modalSizeClass} p-6 relative`}>
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          &times;
        </button>

        {/* Title */}
        {title && <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>}

        {/* Content */}
        <div className="mb-6 cursor-pointer text-gray-600">{children}</div>

        {/* Buttons */}
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 cursor-pointer hover:bg-gray-300 text-gray-800 rounded"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-white cursor-pointer rounded ${confirmationOnButtonClass}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Model;
