import React from "react";
import { useTimer } from "./TimerContext";

const TimerDisplay: React.FC = () => {
  const { timeLeft } = useTimer();
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, "0");
  return (
    <div className="text-xl font-mono text-primary glow-text">
      TIME REMAINING: {minutes}:{seconds}
    </div>
  );
};

export default TimerDisplay;
