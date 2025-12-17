import styles from "./button.module.css";

interface ButtonProps {
  label: string;
  onClick: () => void;
  primary?: boolean;
  disabled?: boolean;
  loading?: boolean;
  size?: "small" | "medium" | "large";
  color?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  ariaLabel?: string;
}

const Button = ({
  label,
  onClick,
  disabled = false,
  primary = false,
  loading = false,
  size = "medium",
  color,
  fullWidth = false,
  icon,
  iconPosition,
  ariaLabel,
}: ButtonProps) => {
  const buttonClass = [
    styles.button,
    primary ? styles["button--primary"] : styles["button--secondary"],
    styles[`button--${size}`],
    fullWidth ? styles["button--fullwidth"] : "",
    loading ? styles["button--loading"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      style={color ? { backgroundColor: color, color: "white" } : {}}
    >
      {loading && <span className={styles["button__loading-spinner"]}>Loading...</span>}
      {icon && iconPosition === "left" && (
        <span className={styles["button__icon"]}>{icon}</span>
      )}
      <span className={styles["button__label"]}>{label}</span>
      {icon && iconPosition === "right" && (
        <span className={styles["button__icon"]}>{icon}</span>
      )}
    </button>
  );
};

export default Button;
