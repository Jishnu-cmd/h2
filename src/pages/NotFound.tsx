import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import GameForm from "@/components/GameForm";
import { useTimer } from "@/components/TimerContext";
import { getElapsedTime } from "@/utils/timeUtils";

const NotFound = () => {
  const location = useLocation();
  const { timeLeft } = useTimer();
  const TIMER_DURATION = 45 * 60; // 45 minutes in seconds
  const timeSpent = getElapsedTime(TIMER_DURATION, timeLeft);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  // Check if this is a time-out scenario (when timer reaches 0)
  const isTimeOut = timeLeft === 0;

  if (isTimeOut) {
    return (
      <div className="min-h-screen matrix-bg flex items-center justify-center bg-background relative">
        <div className="container max-w-4xl px-6">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl font-bold text-destructive glow-text">
                TIME'S UP!
              </h1>
              <h2 className="text-2xl text-secondary matrix-text">
                Mission Failed
              </h2>
              <div className="phase-indicator">
                GAME OVER
              </div>
            </div>

            <div className="terminal space-y-6 text-left max-w-3xl mx-auto">
              <div className="text-lg border-b border-destructive/30 pb-2">
                <span className="text-destructive">THE PROFESSOR</span> - Final Message
              </div>
              
              <div className="space-y-4 text-muted-foreground">
                <p className="text-destructive font-semibold">
                  The security systems have detected our presence. The mission has been compromised.
                </p>
                
                <p>
                  You fought valiantly for <span className="text-primary">{timeSpent}</span>, but the bank's 
                  quantum defenses proved too strong this time.
                </p>
                
                <p className="text-secondary">
                  Every great hacker learns from their failures. Please fill out the form below 
                  to help us improve future missions.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="terminal space-y-4 text-center max-w-2xl mx-auto">
                <p className="text-lg text-destructive">Mission Aborted - Please fill out the feedback form:</p>
                <p className="text-secondary">Time spent: {timeSpent}</p>
              </div>
              <GameForm type="abortive" timeCompleted={timeSpent} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
        <a href="/" className="text-blue-500 hover:text-blue-700 underline">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
