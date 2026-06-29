import { useState } from "react";

export default function Darkmode() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <div
      className={`rounded-xl p-8 transition-all duration-300 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <h2 className="mb-4 text-xl font-bold">
        The theme is {isDarkMode ? "Dark" : "Light"}
      </h2>

      <button
        type="button"
        onClick={() => setIsDarkMode((currentMode) => !currentMode)}
        className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
      >
        Toggle Theme
      </button>
    </div>
  );
}
