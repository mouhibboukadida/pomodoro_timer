import { useState, useEffect, useRef } from "react"
import { Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react"
import "./App.css"

export default function App() {
  {/* functions */}
  const [mode, setMode] = useState("focus")
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const intervalRef = useRef(null)

  const timerConfig = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
  }

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            handleTimerComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft])

  const handleTimerComplete = () => {
    if (mode === "focus") {
      const next = sessionsCompleted + 1
      setSessionsCompleted(next)
      switchMode(next % 4 === 0 ? "longBreak" : "shortBreak")
    } else {
      switchMode("focus")
    }
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setTimeLeft(timerConfig[newMode])
    setIsRunning(false)
  }

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(
      2,
      "0"
    )}`

  const progress = (timeLeft / timerConfig[mode]) * 100
  const radius = 140
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference
    {/* functions */}

  return (
    /* frontend */
    <div className="app">
      <div className="card">
        <header>
          <h1>Pomodoro Timer</h1>
          <p>Focus • Break • Repeat</p>
        </header>

        <div className="modes">
          <button
            className={mode === "focus" ? "active focus" : ""}
            onClick={() => switchMode("focus")}
          >
            <Brain size={16} /> Focus
          </button>

          <button
            className={mode === "shortBreak" ? "active short" : ""}
            onClick={() => switchMode("shortBreak")}
          >
            <Coffee size={16} /> Short
          </button>

          <button
            className={mode === "longBreak" ? "active long" : ""}
            onClick={() => switchMode("longBreak")}
          >
            <Coffee size={16} /> Long
          </button>
        </div>

        <div className="timer">
          <svg width="320" height="320">
            <circle cx="160" cy="160" r={radius} />
            <circle
              cx="160"
              cy="160"
              r={radius}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={mode}
            />
          </svg>

          <div className="time">
            {mode === "focus" ? <Brain /> : <Coffee />}
            <span>{formatTime(timeLeft)}</span>
            <small>{mode}</small>
          </div>
        </div>

        <div className="controls">
          <button onClick={() => setTimeLeft(timerConfig[mode])}>
            <RotateCcw />
          </button>

          <button className="play" onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? <Pause /> : <Play />}
          </button>
        </div>

        <footer>
          Sessions completed: <strong>{sessionsCompleted}</strong>
        </footer>
      </div>
    </div>
  )
}
