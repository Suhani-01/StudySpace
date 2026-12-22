import React, { useEffect, useState } from "react";
import room from "../assets/room.jpg";
import deskImage from "../assets/desk.png";
import otterProfile from "../assets/otterprofile.jpg";
import {
  FiBookOpen,
  FiGrid,
  FiSettings,
  FiLogOut,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPlay,
  FiPause,
  FiSquare,
  FiCheck,
} from "react-icons/fi"; 
import {Link} from "react-router-dom"

const WorkRoom = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Read Chapter 4 — Botanical Illustration",
      completed: true,
    },
    { id: 2, title: "Outline literature review notes", completed: true },
    { id: 3, title: "Draft essay introduction paragraph", completed: false },
    { id: 4, title: "Review flashcards for Friday seminar", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Timer states
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Task functions
  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.title);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: editText.trim() } : task,
      ),
    );

    setEditingId(null);
  };

  // Timer functions
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const resetTimer = () => {
    setIsRunning(false);
    setElapsedTime(0);
  };

  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <main
      className="relative min-h-screen w-full bg-contain bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${room})` }}
    >
      {/* Background overlay */}
      <div className="min-h-screen w-full">
        <div className="max-w-[1230px] mx-auto">
          {/* Navbar */}
          <header className="mx-auto px-4 pt-4 sm:px-6">
            <nav className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-outline-variant/50 bg-surface/80 px-5 py-2 shadow-md backdrop-blur-md">
              <div className="flex items-center gap-1">
                <svg
                  className="w-6 h-6 text-primary shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  <path d="M12 7c-1.5 1.5-2 3.5-1 5 1-1.5 2.5-2 3.5-1.5-1 1-1.5 2.5-.5 4" />
                </svg>
                <span className="font-headline font-bold text-[20px] text-on-surface whitespace-nowrap">
                  StudySpace
                </span>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                <button className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-label text-[11px] font-bold text-on-primary shadow-sm">
                  <FiBookOpen size={13} />
                  Study Room
                </button>

                <Link to='/dashboard' className="flex items-center gap-2 rounded-full px-3 py-2 font-label text-[11px] text-on-surface hover:bg-surface-container-high">
                  <FiGrid size={13} />
                  Dashboard
                </Link>

                <button className="flex items-center gap-2 rounded-full px-3 py-2 font-label text-[11px] text-on-surface hover:bg-surface-container-high">
                  <FiSettings size={13} />
                  Settings
                </button>

                <button className="flex items-center gap-2 rounded-full px-3 py-2 font-label text-[11px] text-on-surface hover:bg-surface-container-high">
                  <FiLogOut size={13} />
                  Logout
                </button>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <section className="mx-auto grid min-h-[calc(100vh-90px)] max-w-[1450px] grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_1fr_1fr] lg:gap-6">
            {/* LEFT: Today's Tasks */}
            <div className="max-w-80 self-start rounded-[24px] border border-outline-variant/50 bg-surface/90 p-5 shadow-lg backdrop-blur-md">
              {/* Heading */}
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Today's Tasks
                  </h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    {completedTasks} of {tasks.length} completed
                  </p>
                </div>

                <span className="rounded-full bg-secondary-container px-2 py-1 font-label text-[10px] font-bold text-on-secondary-container">
                  {progress}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-surface-container-high">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Add Task */}
              <form onSubmit={addTask} className="mb-4 flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Write a gentle task..."
                  className="min-w-0 flex-1 rounded-xl border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-xs text-on-surface outline-none focus:border-primary"
                />

                <button
                  type="submit"
                  className="flex shrink-0 items-center gap-1 rounded-full bg-primary px-4 py-2 font-label text-xs font-bold text-on-primary transition hover:bg-primary-container"
                >
                  <FiPlus size={14} />
                  Add
                </button>
              </form>

              {/* Task List */}
              <div className="space-y-2">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2 rounded-xl border border-outline-variant/40 bg-surface-container-low/70 p-2.5"
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="h-4 w-4 shrink-0 cursor-pointer accent-secondary"
                    />

                    {editingId === task.id ? (
                      <input
                        autoFocus
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEdit(task.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        className="min-w-0 flex-1 rounded border border-outline bg-surface-container-lowest px-2 py-1 text-xs outline-none"
                      />
                    ) : (
                      <span
                        className={`min-w-0 flex-1 font-body text-xs leading-relaxed ${
                          task.completed
                            ? "text-on-surface-variant line-through"
                            : "text-on-surface"
                        }`}
                      >
                        {task.title}
                      </span>
                    )}

                    {editingId === task.id ? (
                      <button
                        onClick={() => saveEdit(task.id)}
                        className="shrink-0 text-secondary hover:opacity-70"
                        aria-label="Save task"
                      >
                        <FiCheck size={16} />
                      </button>
                    ) : (
                      <button
                        onClick={() => startEditing(task)}
                        className="shrink-0 text-on-surface-variant hover:text-primary"
                        aria-label="Edit task"
                      >
                        <FiEdit2 size={14} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="shrink-0 text-on-surface-variant hover:text-error"
                      aria-label="Delete task"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}

                {tasks.length === 0 && (
                  <p className="py-5 text-center font-body text-xs text-on-surface-variant">
                    No tasks yet. Add a little task to get started!
                  </p>
                )}
              </div>
            </div>

            {/* CENTER: Ollie Companion */}
            <div className="flex w-full self-start mt-17 flex-col items-center justify-center gap-4">
              {/* Companion message */}
              <div className="w-full max-w-[350px] bg-primary/80 rounded-[22px] border border-outline-variant/50 p-4 shadow-md backdrop-blur-md">
                <p className="font-title text-label-sm text-white text-center">
                  Ollie • Study Companion
                </p>

                <p className="mt-1 font-body text-xs text-center leading-relaxed text-amber-100">
                  {
                    !isRunning ? "I'm right here with you—pick a task or start the timer when you're ready." : "One distracted moment doesn't have to end your session."
                  }
                  
                </p>
              </div>

              {/* Otter */}
              <div className="flex w-full items-center justify-center"></div>
            </div>

            {/* RIGHT: Study Timer */}
            <div className="max-w-70 justify-self-end self-start max-h-95 rounded-[24px] border border-outline-variant/50 bg-surface/90 p-5 shadow-lg backdrop-blur-md">
              {/* Heading */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-headline text-title-lg text-on-surface">
                  Study Timer
                </h2>

                <span className="rounded-full bg-tertiary-container px-2 py-1 font-label text-[9px] font-bold text-on-tertiary-container">
                  Focused Today: 01:45:00
                </span>
              </div>

              {/* Circular Timer */}

              <div className="flex justify-center py-3">
                <div
                  className="relative flex h-43 w-43 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#4E6447 100%, #DEDAD0 0deg)`,
                  }}
                >
                  <div className="flex h-[88%] w-[88%] flex-col items-center justify-center rounded-full bg-surface">
                    <p className="mb-2 font-body text-[10px] text-on-surface-variant">
                      {isRunning
                        ? "Stay focused"
                        : elapsedTime > 0
                          ? "Session paused"
                          : "Ready to focus"}
                    </p>

                    <p className="font-mono text-[32px] font-bold tracking-tight text-on-surface">
                      {formatTime(elapsedTime)}
                    </p>

                    <p className="mt-1 font-body text-[10px] text-on-surface-variant">
                      Study session
                    </p>
                  </div>
                </div>
              </div>

              {/* Timer Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => setIsRunning((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-label text-xs font-bold text-on-primary shadow-sm transition hover:bg-primary-container"
                >
                  {isRunning ? <FiPause size={14} /> : <FiPlay size={14} />}
                  {isRunning ? "Pause" : "Start"}
                </button>

                <button
                  onClick={resetTimer}
                  className="flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 font-label text-xs font-bold text-on-surface transition hover:bg-surface-container-high"
                >
                  <FiSquare size={12} />
                  End Session
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default WorkRoom;
