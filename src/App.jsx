import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (!savedTasks) return [];

    const parsed = JSON.parse(savedTasks);
    return parsed.map((item, i) =>
      typeof item === "string" ? { id: Date.now() + i, text: item } : item,
    );
  });

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  const handleAddTask = (e) => {
    e.preventDefault();

    const trimmed = input.trim();

    if (trimmed === "") {
      if (editId !== null) {
        setEditId(null);
        setInput("");
      }
      return;
    }

    const isDuplicate = task.some(
      (item) =>
        item.id !== editId && item.text.toLowerCase() === trimmed.toLowerCase(),
    );

    if (isDuplicate) {
      alert("This task already exists!");
      return;
    }

    if (editId !== null) {
      const updatedTasks = task.map((item) =>
        item.id === editId ? { ...item, text: trimmed } : item,
      );
      setTask(updatedTasks);
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: trimmed,
      };
      setTask([...task, newTask]);
    }

    setInput("");
  };

  const handleEditTask = (taskToEdit) => {
    setInput(taskToEdit.text);
    setEditId(taskToEdit.id);
  };

  const handleDeleteTask = (idToDelete) => {
    const updatedTasks = task.filter((item) => item.id !== idToDelete);
    setTask(updatedTasks);

    if (editId === idToDelete) {
      setEditId(null);
      setInput("");
    }
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-white p-3 sm:p-4 select-none">
      <div
        id="box"
        className="flex w-full max-w-[480px] flex-col items-center gap-3.5 sm:gap-[18px] rounded-[12px] bg-white px-3.5 py-[18px] sm:p-6 shadow-[0px_0px_24px_rgba(0,0,0,0.121)]"
      >
        <h1 className="mb-0.5 text-center text-[clamp(1.4rem,4vw,1.85rem)] font-bold text-slate-900">
          To Do App
        </h1>

        <form
          onSubmit={handleAddTask}
          className="flex w-full flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5"
        >
          <input
            type="text"
            placeholder="Enter your task here"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full sm:flex-1 min-w-0 rounded-[6px] border-[1.5px] border-[rgba(70,70,71,0.142)] p-3 text-[14px] focus:border-2 focus:border-[rgb(63,63,255)] focus:outline-none"
          />
          <button
            type="submit"
            className="w-full sm:w-auto min-w-0 sm:min-w-[125px] shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border-0 bg-[blue] px-4 py-3 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[rgb(65,65,255)]"
          >
            {editId !== null ? "Update Task" : "Add Task"}
          </button>
        </form>

        <ul className="flex max-h-[52dvh] min-h-[40px] w-full list-none flex-col gap-2 overflow-y-auto rounded-[8px] px-0 py-1.5">
          {task.length === 0 ? (
            <div className="w-full rounded-[10px] border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-4 py-6 text-center text-[14px] text-[#64748b]">
              No tasks left! Add a new one above.
            </div>
          ) : (
            task.map((item) => (
              <li
                key={item.id}
                className="flex w-full list-none items-center justify-between gap-2 sm:gap-3 rounded-[10px] border border-[#e2e8f0] bg-white px-3 py-2.5 sm:px-3.5 sm:py-3 transition-[border-color,box-shadow] duration-150"
              >
                <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] text-[14px] leading-[1.5] text-[#334155]">
                  {item.text}
                </span>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEditTask(item)}
                    className="cursor-pointer rounded-[6px] border border-[#e2e8f0] bg-white px-2 sm:px-2.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium text-[blue] transition-all duration-150 hover:border-[rgb(200,200,255)] hover:bg-[rgb(240,245,254)]"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTask(item.id)}
                    className="cursor-pointer rounded-[6px] border border-[#e2e8f0] bg-white px-2 sm:px-2.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium text-[red] transition-all duration-150 hover:border-[rgb(252,199,199)] hover:bg-[rgb(255,239,239)]"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
