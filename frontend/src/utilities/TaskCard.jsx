import { SquarePen, Trash } from "lucide-react";
import { Link } from "react-router-dom";

const TaskCard = ({ delTodo, task, index }) => {
  function handleDeleteTodo(index) {
    delTodo(index);
  }
  //   function handleEditTodo(index) {
  //     editTodo(index);
  //   }
  return (
    <>
      <div className="max-sm:w-full max-md:w[80%] w-[55%] mx-auto flex flex-col mb-3 mt-1 bg-amber-500/20 rounded-md relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-5 -right-10 md:top-7 md:-right-60 z-10 flex justify-center overflow-hidden select-none"
        >
          <span className="text-[clamp(1.5rem,3vw,2rem)] leading-none opacity-50">
            🦙
          </span>
        </div>
        <div className=" flex justify-between items-center p-3 ">
          <h2 className="max-sm:text-lg text-xl font-medium w-[80%] overflow-y-scroll scrollbar-none">
            {task?.title}
          </h2>
          <div className="buttons flex items-center gap-2 md:gap-5">
            <Link to={`/update/${index}`}>
              <button
                // onClick={() => handleEditTodo(index)}
                className="px-2 py-2 md:px-4 md:py-2 bg-amber-500/50 hover:bg-amber-600/50 duration-200 ease-in rounded-lg cursor-pointer"
              >
                <SquarePen className="max-sm:scale-90" />
              </button>
            </Link>
            <button
              onClick={() => handleDeleteTodo(index)}
              className="px-2 py-2 md:px-4 md:py-2 bg-rose-500/50 hover:bg-rose-600/50 duration-200 ease-in rounded-lg cursor-pointer"
            >
              <Trash className="max-sm:scale-90" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskCard;
