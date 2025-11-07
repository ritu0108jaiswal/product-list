import { useState, useEffect } from "react";

function useDebounce(value, delay = 1000) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const intervalId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearInterval(intervalId);
  }, [value, delay]);

  return debouncedValue;
}
export default useDebounce;
