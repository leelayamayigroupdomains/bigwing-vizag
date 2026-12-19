import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isDark}
      aria-label="Toggle light / dark theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`relative inline-flex h-8 w-[62px] shrink-0 items-center justify-between rounded-full border border-white/15 bg-white/10 p-1 transition-colors duration-300 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-honda-red ${className}`}
    >
      {/* Sliding knob */}
      <span
        className={`absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-honda-red text-white shadow-md transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-[30px]' : 'translate-x-0'
        }`}
      />

      {/* Sun */}
      <span
        className={`relative z-10 flex w-6 items-center justify-center transition-colors duration-300 ${
          isDark ? 'text-white/45' : 'text-white'
        }`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path
            strokeLinecap="round"
            d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          />
        </svg>
      </span>

      {/* Moon */}
      <span
        className={`relative z-10 flex w-6 items-center justify-center transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-white/45'
        }`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
          />
        </svg>
      </span>
    </button>
  );
}

