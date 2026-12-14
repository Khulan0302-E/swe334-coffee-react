// Хар-цагаан товч + дарахад "keyboard" шиг үсрэх анимац
import { forwardRef, useRef } from "react";

const Button = forwardRef(function Button(
  { variant = "default", size = "default", className = "", onClick, as: Tag = "button", ...props },
  ref
) {
  const localRef = useRef(null);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  const handleClick = (e) => {
    const el = localRef.current;
    if (el) {
      el.classList.remove("btn-bounce");
      void el.offsetWidth; // анимацыг дахин эхлүүлэх
      el.classList.add("btn-bounce");
    }
    onClick?.(e);
  };

  const classes = ["btn", `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(" ");
  return <Tag ref={setRefs} className={classes} onClick={handleClick} {...props} />;
});

export default Button;
