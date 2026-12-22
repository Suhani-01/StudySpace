import React, { useState } from "react";
import {
  FiBookOpen,
  FiGrid,
  FiSettings,
  FiLogOut,
  FiArrowLeft,
  FiClock,
  FiCalendar,
} from "react-icons/fi";

import welcomeRoom from "../assets/welcomeroom.jpg";
import { Link } from "react-router-dom";
import otterProfile from "../assets/otterprofile.jpg";

const initialDashboardData = {
  metrics: {
    totalMinutes: 8550,
    todayMinutes: 105,
    weeklyMinutes: 860,
    monthlyMinutes: 3490,
    sessionsToday: 2,
    activeDays: 6,
  },

  tasks: {
    completed: 38,
    total: 44,
    completedThisWeek: 9,
    categories: [
      { id: 1, name: "Reading & Literature", completed: 14, total: 15 },
      { id: 2, name: "Writing & Essays", completed: 12, total: 14 },
      { id: 3, name: "Revision & Notes", completed: 12, total: 15 },
    ],
  },

  weeklyStudy: [
    { label: "Mon", hours: 2.2 },
    { label: "Tue", hours: 1.8 },
    { label: "Wed", hours: 2.9 },
    { label: "Thu", hours: 1.5 },
    { label: "Fri", hours: 2.4 },
    { label: "Sat", hours: 1.75 },
    { label: "Sun", hours: 1.8 },
  ],

  monthlyStudy: [
    { label: "W1", hours: 13.5 },
    { label: "W2", hours: 15.2 },
    { label: "W3", hours: 12.8 },
    { label: "W4", hours: 16.6 },
  ],

  activity: [
    0, 2, 3, 1, 3, 2, 0, 2, 3, 3, 1, 2, 2, 0, 3, 2, 3, 3, 1, 2, 1, 3, 2, 1, 2,
    3, 2, 1, 2, 3, 2,
  ],
};

const Dashboard = () => {
  // Dashboard API data
  const [dashboardData, setDashboardData] = useState(initialDashboardData);

  // UI states
  const [chartRange, setChartRange] = useState("week");
  const [selectedDay, setSelectedDay] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { metrics, tasks } = dashboardData;

  // Derived data
  const taskProgress =
    tasks.total > 0 ? Math.round((tasks.completed / tasks.total) * 100) : 0;

  const chartData =
    chartRange === "week"
      ? dashboardData.weeklyStudy
      : dashboardData.monthlyStudy;

  const maxHours = Math.max(...chartData.map((item) => item.hours), 1);

  // Calendar
  const month = 11;
  const year = 2026;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;

  const monthName = new Date(year, month).toLocaleString("en-US", {
    month: "long",
  });

  // Format duration
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return hours > 0
      ? `${hours}h ${remainingMinutes}m`
      : `${remainingMinutes}m`;
  };

  // API update helper
  const updateDashboardData = (apiData) => {
    setDashboardData((prev) => ({
      ...prev,
      ...apiData,
      metrics: {
        ...prev.metrics,
        ...apiData.metrics,
      },
      tasks: {
        ...prev.tasks,
        ...apiData.tasks,
      },
    }));
  };

  // Activity colors
  const activityColors = [
    "bg-[#EEECE2]",
    "bg-[#FBEAD5]",
    "bg-[#CFE7C5]",
    "bg-[#50674B]",
  ];

  // Metric card data
  const metricCards = [
    {
      title: "Total Study Hours",
      value: `${(metrics.totalMinutes / 60).toFixed(1)} hrs`,
      subtitle: "All-time focused reading",
      icon: <FiBookOpen />,
    },
    {
      title: "Today's Study Duration",
      value: formatDuration(metrics.todayMinutes),
      subtitle: `${metrics.sessionsToday} quiet sessions today`,
      icon: <FiClock />,
    },
    {
      title: "Weekly Study",
      value: formatDuration(metrics.weeklyMinutes),
      subtitle: `${metrics.activeDays} active days this week`,
      icon: <FiCalendar />,
    },
    {
      title: "Monthly Study",
      value: formatDuration(metrics.monthlyMinutes),
      subtitle: `${monthName} ${year}`,
      icon: <FiCalendar />,
    },
  ];

  return (
    <main className="min-h-screen w-full  text-[#29251F]">
      <div className="mx-auto max-w-[1230px] ">
        <div
          className="fixed inset-0 -z-10 bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${welcomeRoom})` }}
        />

        {/* Whitish Blur Overlay */}
        <div className="fixed inset-0 -z-10 bg-white/5 backdrop-blur-[2px]" />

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
              <Link
                to="/study-room"
                className="flex items-center gap-2 rounded-full px-4 py-2 font-label text-[11px] font-bold  text-on-surface hover:bg-surface-container-high"
              >
                <FiBookOpen size={13} />
                Study Room
              </Link>

              <Link
                to="/dashboard"
                className="flex items-center gap-2 rounded-full  bg-primary px-3 py-2 font-label text-[11px] text-on-primary "
              >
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

        {/* Dashboard Content */}
        <div className="mx-auto flex max-w-[1450px] flex-col gap-4 px-4 py-5 sm:px-6">
          {/* Heading */}
          <section className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-headline text-[27px] font-semibold leading-tight text-[#29251F]">
                Your Study Journal
              </h1>

              <p className="mt-0.5 text-[11px] text-[#665C50]">
                A calm reflection of your hours spent learning and tasks
                completed.
              </p>
            </div>

            <a
              href="/study-room"
              className="flex items-center gap-1.5 rounded-full border border-[#E7DFD2] bg-white/70 px-3.5 py-2 text-[10px] text-[#554B3F] transition hover:bg-[#F3EDE2]"
            >
              <FiArrowLeft size={11} />
              Back to Study Room
            </a>
          </section>

          {/* Ollie Companion Card */}
<section className="flex items-center gap-4 rounded-2xl border border-white/60 bg-[#FFFDF7]/75 p-3 shadow-[0_4px_20px_rgba(74,60,40,0.06)] backdrop-blur-md sm:gap-5 sm:p-4">            <img
              src={otterProfile}
              alt="Ollie the study companion"
              className="h-[76px] w-[76px] shrink-0 rounded-xl border border-[#E8DFD0] bg-[#F5EDDC] object-cover"
            />

            <div className="min-w-0">
              <p className="font-title text-[10px] font-bold text-[#60472D]">
                Ollie • Study Companion
              </p>

              <p className="mt-1 font-headline text-[15px] font-semibold leading-snug text-[#30271F] sm:text-[16px]">
                "We've logged {(metrics.totalMinutes / 60).toFixed(1)} hours
                together and ticked off {tasks.completed} tasks this month—let's
                keep this gentle pace going."
              </p>
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {metricCards.map((item) => (
              <article
  key={item.title}
  className="group flex min-h-[112px] flex-col justify-between rounded-2xl border border-white/70 bg-[#FFFDF7]/75 p-4 shadow-[0_4px_20px_rgba(74,60,40,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFFDF7]/90 hover:shadow-lg"
>
  <div className="flex items-center justify-between gap-2">
    <p className="text-[10px] font-medium text-[#756A5D]">
      {item.title}
    </p>

    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E9EDE3] text-[#50674B]">
      {item.icon}
    </span>
  </div>

  <p className="font-headline text-[21px] font-semibold text-[#30271F]">
    {item.value}
  </p>

  <p className="text-[9px] text-[#8A7D6D]">{item.subtitle}</p>
</article>
            ))}
          </section>

          {/* Charts */}
          <section className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Study Time Chart */}
<article className="rounded-2xl border border-white/70 bg-[#FFFDF7]/80 p-4 shadow-[0_4px_20px_rgba(74,60,40,0.06)] backdrop-blur-md lg:col-span-7">              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline text-[16px] font-semibold">
                    Study Time This {chartRange === "week" ? "Week" : "Month"}
                  </h2>

                  <p className="text-[10px] text-[#756A5D]">
                    {chartRange === "week"
                      ? "Daily focused hours across Monday to Sunday"
                      : "Focused hours across the month"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center rounded-full bg-[#EEE9DF] p-0.5">
                  <button
                    type="button"
                    onClick={() => setChartRange("week")}
                    className={`rounded-full px-3 py-1 text-[10px] transition ${
                      chartRange === "week"
                        ? "bg-white font-bold shadow-sm"
                        : "text-[#756A5D]"
                    }`}
                  >
                    Week
                  </button>

                  <button
                    type="button"
                    onClick={() => setChartRange("month")}
                    className={`rounded-full px-3 py-1 text-[10px] transition ${
                      chartRange === "month"
                        ? "bg-white font-bold shadow-sm"
                        : "text-[#756A5D]"
                    }`}
                  >
                    Month
                  </button>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="mt-5 grid h-[155px] grid-cols-7 items-end gap-3 sm:gap-5">
                {chartData.map((item) => (
                  <div
                    key={item.label}
                    className="flex h-full min-w-0 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-[9px] text-[#665C50]">
                      {item.hours}h
                    </span>

                    <div className="flex w-full flex-1 items-end justify-center">
                      <div
                        className="w-full max-w-[26px] rounded-t-[9px] bg-[#50674B] transition-all duration-300 hover:bg-[#718767]"
                        style={{
                          height: `${Math.max(
                            (item.hours / maxHours) * 100,
                            3,
                          )}%`,
                        }}
                      />
                    </div>

                    <span className="text-[9px] font-medium text-[#51483E]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Completed Tasks */}
<article className="rounded-2xl border border-white/70 bg-[#FFFDF7]/80 p-4 shadow-[0_4px_20px_rgba(74,60,40,0.06)] backdrop-blur-md lg:col-span-5">              <div>
                <h2 className="font-headline text-[16px] font-semibold">
                  Completed Tasks
                </h2>

                <p className="text-[10px] text-[#756A5D]">
                  {tasks.completed} of {tasks.total} tasks finished this month
                </p>
              </div>

              {/* Progress Circle */}
              <div className="my-4 flex items-center gap-4">
                <div
                  className="relative flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#50674B ${taskProgress}%, #E5E1D7 ${taskProgress}% 100%)`,
                  }}
                >
                  <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#F8F4E9]">
                    <span className="font-headline text-[16px] font-bold">
                      {taskProgress}%
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold">Steady progress</p>

                  <p className="mt-0.5 text-[9px] leading-relaxed text-[#756A5D]">
                    You completed {tasks.completedThisWeek} tasks this week,
                    averaging{" "}
                    {tasks.completedThisWeek > 0
                      ? (tasks.completedThisWeek / 7).toFixed(0)
                      : 0}{" "}
                    tasks per study day.
                  </p>
                </div>
              </div>

              {/* Category Progress */}
              <div className="space-y-2.5">
                {tasks.categories.map((category, index) => {
                  const percentage =
                    category.total > 0
                      ? (category.completed / category.total) * 100
                      : 0;

                  const colors = [
                    "bg-[#50674B]",
                    "bg-[#805333]",
                    "bg-[#B88A44]",
                  ];

                  return (
                    <div key={category.id}>
                      <div className="mb-1 flex justify-between gap-2 text-[9px]">
                        <span className="font-medium">{category.name}</span>

                        <span className="shrink-0 text-[#756A5D]">
                          {category.completed} / {category.total}
                        </span>
                      </div>

                      <div className="h-[5px] overflow-hidden rounded-full bg-[#E6E0D4]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${colors[index % colors.length]}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </section>

          {/* Daily Study History */}
<section className="rounded-2xl border border-white/70 bg-[#FFFDF7]/80 p-4 shadow-[0_4px_20px_rgba(74,60,40,0.06)] backdrop-blur-md sm:p-5">            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-[16px] font-semibold">
                  Daily Study History
                </h2>

                <p className="text-[10px] text-[#756A5D]">
                  {monthName} {year} activity calendar
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-1 text-[9px] text-[#756A5D]">
                <span>Less</span>

                {activityColors.map((color, index) => (
                  <span
                    key={index}
                    className={`h-[11px] w-[11px] rounded-[3px] ${color}`}
                  />
                ))}

                <span>More</span>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <div
                  key={day}
                  className="pb-1 text-center text-[9px] font-medium text-[#665C50]"
                >
                  {day}
                </div>
              ))}

              {/* Empty spaces */}
              {Array.from({ length: firstDay }).map((_, index) => (
                <div key={`empty-${index}`} />
              ))}

              {/* Calendar Days */}
              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const activity = dashboardData.activity[index] ?? 0;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() =>
                      setSelectedDay(selectedDay === day ? null : day)
                    }
                    title={`${day} ${monthName}: Activity level ${activity}`}
                    className={`flex min-h-[27px] items-center justify-center rounded-lg text-[9px] font-medium transition hover:ring-2 hover:ring-[#80613B]/40 ${
                      activityColors[activity]
                    } ${activity === 3 ? "text-white" : "text-[#51483E]"} ${
                      selectedDay === day ? "ring-2 ring-[#805333]" : ""
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {selectedDay !== null && (
              <p className="mt-3 text-[10px] text-[#665C50]">
                {monthName} {selectedDay}: Activity level{" "}
                {dashboardData.activity[selectedDay - 1] ?? 0} of 3
              </p>
            )}
          </section>
        </div>

        {/* Settings Modal */}
        {isSettingsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
            onClick={() => setIsSettingsOpen(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#E8DFD0] bg-[#FEF9EF] p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-headline text-xl font-semibold">
                  Settings
                </h2>

                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  className="text-sm text-[#756A5D]"
                >
                  Close
                </button>
              </div>

              <p className="text-xs text-[#756A5D]">
                Your study preferences can be managed here.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Dashboard;
