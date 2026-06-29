import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Button from "./Button";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const addTask = (event) => {
    event.preventDefault();

    const name = taskName.trim() || `Task ${tasks.length + 1}`;

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        name,
      },
    ]);
    setTaskName("");
  };

  return (
    <div
      className={
        isDarkMode
          ? "min-h-screen bg-gray-950 text-gray-100"
          : "min-h-screen bg-gray-50 text-gray-900"
      }
    >
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
      />
      <div
        className="flex min-h-[85vh] flex-col items-center

justify-center gap-6 px-4 py-8"
      >
        <div
          className={`w-full max-w-md rounded-md border p-4 text-left shadow-sm ${
            isDarkMode
              ? "border-gray-700 bg-gray-900"
              : "border-gray-200 bg-white"
          }`}
        >
          <h1
            className={`mb-4 text-2xl font-semibold ${
              isDarkMode ? "text-green-200" : "text-green-900"
            }`}
          >
            Tasks
          </h1>

          <form className="mb-5 flex gap-3" onSubmit={addTask}>
            <input
              type="text"
              value={taskName}
              onChange={(event) => setTaskName(event.target.value)}
              placeholder="Enter a task"
              className={`min-w-0 flex-1 rounded-md border px-3 py-2 outline-none focus:border-green-700 ${
                isDarkMode
                  ? "border-gray-700 bg-gray-800 text-white placeholder:text-gray-400"
                  : "border-gray-300 bg-white text-gray-900"
              }`}
              required
            />
            <Button />
          </form>

          {tasks.length === 0 ? (
            <p className={isDarkMode ? "text-gray-400" : "text-gray-500"}>
              No tasks yet. Add your first one.
            </p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className={`rounded-md px-4 py-3 ${
                    isDarkMode
                      ? "bg-gray-800 text-green-100"
                      : "bg-green-50 text-green-950"
                  }`}
                >
                  {task.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
