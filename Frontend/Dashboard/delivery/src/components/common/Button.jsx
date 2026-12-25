import "./Button.css";

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`qc-button ${variant} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;