import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
                                         children,
                                         onClick,
                                         type = "button",
                                         variant = "primary",
                                         className = "",
                                       }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={[
        "py-2.5 text-base font-medium cursor-pointer transition-colors duration-200 ease-in flex-1",
        variant === "primary"
          ? "bg-primary-blue text-white border-none hover:bg-[#2563eb]"
          : "bg-black text-white border border-primary-blue hover:bg-[#3a3a3a]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
};

export default Button;