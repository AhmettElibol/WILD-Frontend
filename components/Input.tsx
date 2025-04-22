import React from "react";

interface InputFieldProps {
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  hasError?: boolean;
  [key: string]: unknown;
}

const InputField: React.FC<InputFieldProps> = ({
  type,
  value,
  onChange,
  onBlur,
  hasError = false,
  ...inputProps
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={`
        w-full
        py-2.5 px-2.5
        border-none
        bg-primary-darkblue
        text-white
        text-[clamp(0.9rem,4vw,1rem)]
        focus:outline-none focus:ring-1 focus:ring-primary-blue
        ${type === "number" ? "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" : ""}
        ${hasError ? "ring-1 ring-red-500" : ""}
      `}
      {...inputProps}
    />
  );
};

export default InputField;
