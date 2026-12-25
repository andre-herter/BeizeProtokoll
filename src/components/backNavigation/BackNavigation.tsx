import { Link } from "react-router-dom";

const BackNavigation = () => {
  return (
    <nav className="mb-5 flex justify-center">
      <Link
        to="/"
        className="inline-flex items-center justify-center gap-2 no-underline font-bold text-[#2c3e50] bg-[#e2e8f0] hover:bg-slate-300 px-4 py-2 rounded transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>

        <span>Zurück zum Hauptformular</span>
      </Link>
    </nav>
  );
};

export default BackNavigation;
