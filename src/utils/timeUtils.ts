export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getElapsedTime = (totalDuration: number, timeLeft: number): string => {
  const elapsed = totalDuration - timeLeft;
  return formatTime(elapsed);
};