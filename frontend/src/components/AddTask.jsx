import { SquarePenIcon } from "lucide-react";
import { useState } from "react";

const AddTask = ({ addTask }) => {
  const [input, setInput] = useState("");

  function handleEnter(e) {
    if (e.key === "Enter") {
      addTask(input);
      setInput("");
    }
  }

  function handleAddTask() {
    addTask(input);
    setInput("");
  }

  return (
    <div className="taskAdd flex items-center justify-center flex-col p-3">
      <div className="header p-5">
        <h2 className="text-3xl text-center text-orange-500">
          Todo Full Stack
        </h2>
      </div>
      <div className="inputBox flex gap-2 w-[70%] md:w-[30%]">
        <input
          type="text"
          placeholder="What Task needs to be Done.."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleEnter}
          className="border border-amber-700/80 outline-none focus:ring-1 focus:ring-amber-800 px-3 py-2 w-full rounded-md focus:rounded-lg duration-200 ease-in placeholder:text-amber-600 placeholder:opacity-50 placeholder:pl-16 text-amber-700 font-medium text-md"
        />
        <button
          type="button"
          onClick={handleAddTask}
          className="px-6 py-1 text-white/90 bg-linear-to-r from-amber-600 to-amber-800 rounded-md duration-200 active:scale-[97%] outline-none cursor-pointer"
        >
          <SquarePenIcon />
        </button>
      </div>
    </div>
  );
};

export default AddTask;
