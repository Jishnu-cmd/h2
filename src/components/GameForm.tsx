import React from "react";

interface GameFormProps {
  type: "start" | "winner" | "abortive";
  timeCompleted?: string;
}

const GameForm: React.FC<GameFormProps> = ({ type, timeCompleted }) => {
  const getFormUrl = () => {
    switch (type) {
      case "start":
        // Temporary: Using the short URL directly - this might not embed properly
        // You need to replace this with the full form ID from https://forms.gle/R8eX9BhSWFxdpMe69
        return "https://forms.gle/R8eX9BhSWFxdpMe69";
      case "winner":
        const winnerBaseUrl = "https://docs.google.com/forms/d/e/1FAIpQLScBmHp0-Sg72zfsN3MpOJ0M_4qe8AeP75mLAMCIGo12hsqGMg/viewform";
        return timeCompleted ? `${winnerBaseUrl}?embedded=true&usp=pp_url&entry.2039261618=${timeCompleted}` : `${winnerBaseUrl}?embedded=true`;
      case "abortive":
        const abortiveBaseUrl = "https://docs.google.com/forms/d/e/1FAIpQLScNwQjuhxzLPUm0yIIb3JbUW1QxeY3EeQmSV5U_GVIwcwNH4A/viewform";
        return timeCompleted ? `${abortiveBaseUrl}?embedded=true&usp=pp_url&entry.964646701=${timeCompleted}` : `${abortiveBaseUrl}?embedded=true`;
      default:
        return "";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <iframe
        src={getFormUrl()}
        width="100%"
        height="600"
        style={{ border: 0, margin: 0 }}
        className="rounded-lg"
        title={`${type} form`}
      >
        Loading…
      </iframe>
    </div>
  );
};

export default GameForm;