import { SquarePenIcon } from "lucide-react";
// import { useState } from "react";
import { useForm } from "react-hook-form";

const InputCard = ({ addTask }) => {
  //   const [input, setInput] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  async function handleAddTask(data) {
    const ok = await addTask(data.title, setError); // setError for handling backend errors that will be passed to addTask function in Home page
    if (ok) reset();
    // setInput("");
  }
  return (
    <>
      <div className="inputBox w-[90%] md:w-[30%]">
        <form onSubmit={handleSubmit(handleAddTask)} className="flex gap-2 ">
          <input
            type="text"
            placeholder="What Task needs to be Done.."
            name="title"
            {...register(
              "title",
              //     {
              //   required: "Task title is required",
              //   minLength: { value: 3, message: "Min length 3 characters" },
              // }
            )}
            //   value={input}
            //   onChange={(e) => setInput(e.target.value)}
            // onKeyDown={handleEnter} doesn't need for type submit buttons
            className={`border border-amber-700/80 outline-none focus:ring-1 focus:ring-amber-800 px-3 py-2 w-full rounded-md focus:rounded-lg duration-200 ease-in placeholder:text-amber-600 placeholder:opacity-50 max-sm:placeholder:text-[12px] md:placeholder:pl-16 text-amber-700 font-medium text-md ${errors.title ? "border-red-500 focus:ring-red-500" : ""}`}
          />
          <button
            type="submit" // submit for handleEnter()
            disabled={isSubmitting}
            // onClick={handleAddTask}  Dont need this
            className="px-6 py-1 text-white/90 bg-linear-to-r from-amber-600 to-amber-800 rounded-md duration-200 active:scale-[97%] outline-none cursor-pointer"
          >
            <SquarePenIcon />
          </button>
        </form>
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>
    </>
  );
};

export default InputCard;
