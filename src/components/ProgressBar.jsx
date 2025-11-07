import React, { useState, useEffect } from "react";

function ProgressBar() {
  const [progressValue, setProgressValue] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setProgressValue((prev) => {
        if (prev >= 100) {
          clearInterval(intervalId);
          return 100;
        }
        return prev + 10;
      });
    }, 2000);
    console.log("Value:", intervalId);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div style={{ width: "200px", background: "red" }}>
      Text
      <div
        style={{
          width: `${progressValue}%`,
          background: "blue",
          height: "40px",
        }}
      ></div>
    </div>
  );
}

export default ProgressBar;
