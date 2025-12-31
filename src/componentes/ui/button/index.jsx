import "./style.css";
import { ICONS } from "@/js/constants/icons";  

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  children,
  icon,
  sizeIcon = 20,
  pos = "center",
  ...props
  
}) {
  const Icon = ICONS[icon] || null;
  return (
    <button
      className={`btn btn-${variant} btn-${size} btn-${pos}`}
      disabled={disabled}
      {...props}
    >

      <span className="texto spanBtn">
        {Icon && <Icon className="icon" size={sizeIcon} strokeWidth={1.65} />}
        {children}
      </span>

    </button>
  );
}

export default Button;
