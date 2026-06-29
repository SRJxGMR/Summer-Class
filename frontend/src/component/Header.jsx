function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="">
      <nav className="flex h-20 items-center justify-between bg-green-900 p-6 text-white">
        <div>
          <a href="http://localhost:5173" className="text-2xl">
            Task Tracker
          </a>
        </div>
        <div className="flex items-center gap-5">
          <a href="#" className="text-amber-200 hover:text-white">
            Home
          </a>
          <a href="#" className="text-amber-200 hover:text-white">
            About
          </a>
          <a href="#" className="text-amber-200 hover:text-white">
            Contact
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-md bg-white px-3 py-2 text-sm font-medium text-green-900 transition hover:bg-amber-100"
          >
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>
    </header>
  );
}
export default Header;
