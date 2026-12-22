import React from 'react'

const Logo = () => {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-gutter-sm rounded-full bg-surface/90 border border-outline-variant/60 px-gutter-md py-gutter-sm shadow-sm transition-colors duration-state-change ease-state-change hover:bg-surface"
    >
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
      <span className="font-headline text-[17px] text-on-surface whitespace-nowrap">
        StudySpace
      </span>
    </a>
  )
}

export default Logo