import React from "react";

/*
  ✔ Reusable Modal Component
  ✔ Props:
      - isOpen: modal show/hide
      - onClose: close function
      - title: modal heading text
      - children: modal body content
      - width: custom width (optional)
  ✔ Fully responsive & animated modal
  ✔ Dark mode supported
*/

const Modal = ({
  isOpen,
  onClose,
  title = "Modal Title",
  children,
  width = "max-w-lg", // default width
}) => {
  if (!isOpen) return null; // If modal is not open, don't render

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn"
        onClick={onClose} // Click outside to close modal
      ></div>

      {/* Modal Box */}
      <div
        className={`
          relative bg-white dark:bg-gray-900
          rounded-xl shadow-lg p-6
          w-full ${width}
          mx-4
          animate-scaleIn
        `}
      >
        {/* Header Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>

          {/* Close Button */}
          <button
            className="text-gray-500 hover:text-gray-800 dark:hover:text-white transition text-xl"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="text-gray-700 dark:text-gray-300">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
