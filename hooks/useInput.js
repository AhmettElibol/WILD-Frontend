import { useState } from "react";

export function useInput(defaultValue, validationFn) {
  const [enteredValue, setEnteredValue] = useState({
    value: defaultValue,
    didEdit: false,
  });

  const valueIsValid = validationFn(enteredValue.value);
  // const [didEdit, setDidEdit] = useState(false);

  function handleInputChange(e) {
    setEnteredValue({
      value: e.target.value,
      didEdit: false,
    });
  }

  function handleInputBlur() {
    setEnteredValue((prevEnteredValue) => ({
      ...prevEnteredValue,
      didEdit: true,
    }));
  }

  return {
    value: enteredValue.value,
    hasError: enteredValue.didEdit && !valueIsValid,
    handleInputBlur,
    handleInputChange,
  };
}
