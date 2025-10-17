import React from "react";
import { Button } from "@/components/ui/button";

interface GameFormProps {
  type: "start" | "winner" | "abortive";
  timeCompleted?: string;
}

const GameForm: React.FC<GameFormProps> = ({ type, timeCompleted }) => {
  const getFormUrl = () => {
    switch (type) {
      case "start":
        return "https://forms.gle/R8eX9BhSWFxdpMe69";
      case "winner":
        const winnerBaseUrl = "https://docs.google.com/forms/d/e/1FAIpQLScBmHp0-Sg72zfsN3MpOJ0M_4qe8AeP75mLAMCIGo12hsqGMg/viewform";
        return timeCompleted ? `${winnerBaseUrl}?usp=pp_url&entry.2039261618=${timeCompleted}` : winnerBaseUrl;
      case "abortive":
        const abortiveBaseUrl = "https://docs.google.com/forms/d/e/1FAIpQLScNwQjuhxzLPUm0yIIb3JbUW1QxeY3EeQmSV5U_GVIwcwNH4A/viewform";
        return timeCompleted ? `${abortiveBaseUrl}?usp=pp_url&entry.964646701=${timeCompleted}` : abortiveBaseUrl;
      default:
        return "";
    }
  };

  const getFormTitle = () => {
    switch (type) {
      case "start":
        return "Registration Form";
      case "winner":
        return "Winner Form";
      case "abortive":
        return "Feedback Form";
      default:
        return "Form";
    }
  };

  const getFormDescription = () => {
    switch (type) {
      case "start":
        return "Please fill out the registration form to begin your mission";
      case "winner":
        return `Congratulations! Please fill out the winner form. Your completion time: ${timeCompleted}`;
      case "abortive":
        return `Mission aborted. Please fill out the feedback form. Time spent: ${timeCompleted}`;
      default:
        return "Please fill out the form";
    }
  };

  const openForm = () => {
    window.open(getFormUrl(), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="terminal text-center space-y-4">
        <h3 className="text-lg text-primary font-semibold">{getFormTitle()}</h3>
        <p className="text-muted-foreground">{getFormDescription()}</p>
        <Button
          variant="cyber"
          size="lg"
          onClick={openForm}
          className="w-full max-w-md"
        >
          Open {getFormTitle()}
        </Button>
        <p className="text-sm text-muted-foreground">
          The form will open in a new tab. After completing it, return here to continue.
        </p>
      </div>
    </div>
  );
};

export default GameForm;