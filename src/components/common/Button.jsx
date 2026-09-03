function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  href,
  target,
  rel,
  disabled = false,
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-bold transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-200";

  const variants = {
    primary:
      "bg-blue-600 text-white shadow-sm hover:-translate-y-px hover:bg-blue-700 hover:shadow-md",
    secondary:
      "border border-gray-200 bg-white text-gray-700 shadow-sm hover:-translate-y-px hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700",
    ghost:
      "text-blue-600 hover:bg-blue-50",
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-disabled={disabled}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        className={`${baseStyles} ${variants[variant]} ${disabled ? "cursor-not-allowed opacity-50" : ""} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;