import React from "react";


const Button = ({
  label = "Click Me",
  onClick = () => {},
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  className = "",
}) => {
  /* ------------------ Button Style Variants ------------------ */
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-700 hover:bg-gray-800 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    outline: "border border-gray-400 text-gray-300 hover:bg-gray-800",
  };

  /* ------------------ Button Sizes ------------------ */
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2
        rounded-lg transition-all font-medium
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {/* Optional Icon */}
      {icon && <span className="text-xl">{icon}</span>}

      {/* Button Text */}
      {label}
    </button>
  );
};

export default Button;
