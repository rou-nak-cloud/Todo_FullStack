import { SquarePen, Trash } from "lucide-react";

const TaskShow = ({ todo, delTodo, editTodo }) => {
  function handleDeleteTodo(index) {
    delTodo(index);
  }
  function handleEditTodo(index) {
    editTodo(index);
  }
  return (
    <div className="taskWrapper bg-amber-100/40 p-4">
      {todo.map((task) => {
        return (
          <div
            key={task._id}
            className="max-sm:w-full max-md:w[80%] w-[60%] mx-auto flex flex-col mb-3"
          >
            <div className=" flex justify-between items-center p-3 bg-amber-100/50">
              <h2 className="text-xl font-medium">{task?.title}</h2>
              <div className="buttons flex items-center gap-5">
                <button
                  onClick={() => handleEditTodo(task._id)}
                  className="px-4 py-2 bg-amber-500/50 hover:bg-amber-600/50 duration-200 ease-in rounded-lg cursor-pointer"
                >
                  <SquarePen />
                </button>
                <button
                  onClick={() => handleDeleteTodo(task._id)}
                  className="px-4 py-2 bg-rose-500/50 hover:bg-rose-600/50 duration-200 ease-in rounded-lg cursor-pointer"
                >
                  <Trash />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskShow;
