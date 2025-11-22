"use client";

import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("todo");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const updateTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editingText } : t)));
    setEditingId(null);
    setEditingText("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesTab = activeTab === "todo" ? !t.completed : t.completed;
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-300 dark:from-black dark:to-zinc-900 py-16 px-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white dark:bg-zinc-950 shadow-xl rounded-2xl p-8 border border-zinc-200 dark:border-zinc-800">
        
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-gradient-to-r from-black to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
          To-Do List
        </h1>

        {/* Add Task */}
        <div className="flex items-center gap-3 mb-6">
          <input
            className="flex-1 p-4 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:ring-2 focus:ring-black dark:focus:ring-white transition"
            placeholder="Add a task..."
            value = {input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button
            onClick={addTask}
            className="px-5 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black active:scale-95 transition"
          >
            Add
          </button>
        </div>

        {/* Search */}
        <input
          className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 focus:ring-2 focus:ring-black dark:focus:ring-white transition mb-6"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Tabs */}
        <div className="flex justify-center mb-6 gap-8">
          {["todo", "completed"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-lg font-semibold px-3 pb-1 transition-all ${
                activeTab === tab
                  ? "border-b-4 border-black dark:border-white"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {tab === "todo" ? "To Do" : "Completed"}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="flex flex-col gap-3">
          {filteredTasks.length === 0 && (
            <p className="text-center text-zinc-500 dark:text-zinc-400">
              No tasks found.
            </p>
          )}

          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 transition shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  className="h-5 w-5 accent-black dark:accent-white"
                />

                {editingId === task.id ? (
                  <input
                    className="border p-2 rounded bg-white dark:bg-zinc-800"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                ) : (
                  <span
                    className={`text-lg ${
                      task.completed ? "line-through text-zinc-400" : "text-black dark:text-white"
                    }`}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              <div className="flex gap-3">
                {editingId === task.id ? (
                  <button
                    onClick={() => updateTask(task.id)}
                    className="text-green-600 font-medium"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(task.id);
                      setEditingText(task.text);
                    }}
                    className="text-blue-600 font-medium"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-600 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
