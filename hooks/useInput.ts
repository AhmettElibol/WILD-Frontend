import React, { useState, useCallback } from "react";

interface UseInputReturn<T> {
  value: T;
  hasError: boolean;
  isValid: boolean;
  handleChange: (value: T | React.ChangeEvent<HTMLInputElement>) => void;
  handleBlur: () => void;
  reset: () => void;
}

export function useInput<T>(defaultValue: T, validate: (value: T) => boolean, validateOnChange = true): UseInputReturn<T> {
  const [value, setValue] = useState<T>(defaultValue);
  const [didEdit, setDidEdit] = useState<boolean>(false);

  const isValid = useCallback(() => validate(value), [value, validate]);
  const hasError = didEdit && !isValid();

  const handleChange = useCallback(
    (input: T | React.ChangeEvent<HTMLInputElement>) => {
      const newValue = input instanceof Object && "target" in input ? (input.target.value as T) : input;
      setValue(newValue);
      if (validateOnChange) {
        setDidEdit(true);
      }
    },
    [validateOnChange]
  );

  const handleBlur = useCallback(() => {
    setDidEdit(!(defaultValue === value));
  }, [defaultValue, value]);

  const reset = useCallback(() => {
    setValue(defaultValue);
    setDidEdit(false);
  }, [defaultValue]);

  return {
    value,
    hasError,
    isValid: isValid(),
    handleChange,
    handleBlur,
    reset,
  };
}