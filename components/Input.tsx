import React from "react";
import styles from "@/styles/Input.module.css";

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
          className={`${styles.input} ${hasError ? styles.error : ""} ${type === "number" ? styles.numberInput : ""}`}
          {...inputProps}
        />
  );
};

export default InputField;
