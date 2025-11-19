import React from "react";

/*
  ✔ Reusable Input Component
  ✔ Props:
      - label: input label text
      - type: text | email | password | number etc
      - placeholder: placeholder text
      - value: controlled input value
      - onChange: input change handler
      - error: error message (optional)
      - icon: left side icon (optional)
      - className: extra styling
  ✔ Fully responsive & modern UI
*/

const Input = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  error = "",
  icon = null,
  className = "",
}) => {
  return (
    <div className={`w-full ${className}`}>
      
      {/* Input Label */}
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {/* Icon (optional) */}
        {icon && (
          <span className="absolute left-3 text-gray-500 dark:text-gray-300">
            {icon}
          </span>
        )}

        {/* Main Input Field */}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full 
            py-2 
            ${icon ? "pl-10 pr-3" : "px-3"} 
            rounded-lg 
            border 
            border-gray-300 
            focus:border-blue-500 
            focus:ring-2 
            focus:ring-blue-300 
            dark:bg-gray-800 
            dark:text-white 
            dark:border-gray-600 
            outline-none 
            transition
          `}
        />
      </div>

      {/* Error Message (optional) */}
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
