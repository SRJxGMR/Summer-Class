function SearchBar({ value, onChange }) {
  return (
    <label className="w-full max-w-md text-left">
      <span className="sr-only">Search notes</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search notes..."
        className="h-11 w-full rounded-md border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
      />
    </label>
  );
}

export default SearchBar;
