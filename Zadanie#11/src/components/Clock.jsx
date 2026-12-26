import React, { useEffect, useState } from "react";

function getTime() {
  return new Date().toLocaleTimeString("ru-RU", { timeZone: "Asia/Novokuznetsk" });
}

export default function Clock() {
  const [time, setTime] = useState(getTime);

  function updateTime() {
    setTime(getTime());
  }

  useEffect(() => {
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="demo">
      <h2>{time}</h2>
      <button onClick={updateTime}>Get Time</button>
    </div>
  );
}
