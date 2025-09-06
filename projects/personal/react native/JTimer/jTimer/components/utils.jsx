// utils.js

// Ensure two digits (e.g. 7 → "07")
const padToTwo = (number) => (number < 10 ? `0${number}` : number);

// Convert centiseconds → MM:SS:CS
export const displayTime = (centiseconds) => {
  if (centiseconds < 0) centiseconds = 0;

  const cs = centiseconds % 100; // remainder centiseconds
  const totalSeconds = Math.floor(centiseconds / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${padToTwo(minutes)}:${padToTwo(seconds)}:${padToTwo(cs)}`;
};
