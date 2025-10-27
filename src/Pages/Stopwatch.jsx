import React, { useState, useEffect, useRef } from "react";
import "./Stopwatch.css";

function AdvancedStopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    const savedLaps = JSON.parse(localStorage.getItem("laps"));
    if (savedLaps) setLaps(savedLaps);
  }, []);

  useEffect(() => {
    localStorage.setItem("laps", JSON.stringify(laps));
  }, [laps]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (t) => {
    const ms = String(t % 1000).padStart(3, "0").slice(0, 2);
    const seconds = Math.floor((t / 1000) % 60);
    const minutes = Math.floor((t / (1000 * 60)) % 60);
    const hours = Math.floor(t / (1000 * 60 * 60));
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}:${ms}`;
  };

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    localStorage.removeItem("laps");
  };
  const handleLap = () => setLaps((prev) => [time, ...prev]);

  return (
    <div className="stopwatch-container">
      <h1>⏱ Advanced Stopwatch</h1>
      <div className="time-display">{formatTime(time)}</div>
      <div className="button-group">
        <button onClick={handleStart} disabled={isRunning}>
          Start
        </button>
        <button onClick={handleStop} disabled={!isRunning}>
          Stop
        </button>
        <button onClick={handleLap} disabled={!isRunning}>
          Lap
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <h2>Laps</h2>
      <ul className="laps-list">
        {laps.map((lap, i) => (
          <li key={i}>
            Lap {laps.length - i}: {formatTime(lap)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdvancedStopwatch;
