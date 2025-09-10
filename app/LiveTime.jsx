"use client";

import { useEffect, useState } from "react";
// import { liveTIME } from "./helpers/timeZoned";
 function liveTIME(date) {
        const egyptTime = new Date(date);
        // Convert the offset to milliseconds
        const offsetInMilliseconds = egyptTime.getTimezoneOffset() * 60 * 1000;
      
        // Adjust the date by adding the offset
        const egyptTimeD = new Date(egyptTime.getTime() + (offsetInMilliseconds*-1));
        const diff = new Date(egyptTime).getTime() - Date.now();
        const totalseconds = Math.floor(diff / 1000);
        const hours = Math.floor(totalseconds / 3600);
        const minutes = Math.floor((totalseconds % 3600) / 60);
        const seconds = totalseconds % 60;
        let Left = `${hours}h ${minutes}m ${seconds}s`;
        const animationStates = ["ستبدا قريبا .", "ستبدا قريبا ..", "ستبدا قريبا ..."];
        if(diff < 0) return animationStates[Math.floor(Math.abs(diff / 1000)) % animationStates.length];
        return  `${Left} : لم تبدأ بعد - باقي`;
      }
export default function LiveTime(props) {
  const [time, setTime] = useState(liveTIME(props.date)); // Initialize state with the initial time

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(liveTIME(props.date)); // Update state with the live time
      
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, [props.date]); // Re-run effect if date prop changes

  return (
    <div>
      {time}
    </div>
  );
}
