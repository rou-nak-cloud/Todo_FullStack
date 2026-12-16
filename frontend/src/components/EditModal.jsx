import { Pencil, X } from "lucide-react";
import { useState } from "react";

const EditModal = ({ addEditTask, cancelDel, editTodoId, todo }) => {
  const targetTodoEditId = todo?.find(
    (editItem) => editItem._id === editTodoId,
  );
  const editTitle = targetTodoEditId?.title ?? "No edit todo!!";
  const [editVal, setEditVal] = useState(editTitle);

  function handleEnter(e) {
    if (e.key === "Enter") {
      addEditTask(editVal, editTodoId);
    }
  }
  function handleAddNewTask() {
    addEditTask(editVal, editTodoId);
  }
  function handleCancelDel() {
    cancelDel();
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg overflow-hidden">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900">
            Edit this Todo {"->"} {editTitle}{" "}
            {/* <span className="font-semibold text-2xl ml-1 underline text-amber-700 overflow-auto scrollbar-none">
              {todoArray[todoId].title}?
            </span> */}
          </h2>
          <input
            type="text"
            // placeholder="Edit Task..."
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={handleEnter}
            className="text-amber-600 w-[80%] border border-amber-300 outline-none focus:ring-1 duration-150 ease-in focus:shadow-2xl focus:shadow-amber-100 p-2.5 rounded-lg text-xl"
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={handleCancelDel}
            className="rounded-lg border border-amber-300 bg-amber-100/30 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-amber-100 cursor-pointer"
          >
            <X />
          </button>
          <button
            onClick={() => handleAddNewTask()}
            className="rounded-lg bg-amber-600/60 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600/90 duration-150 ease-in cursor-pointer"
          >
            <Pencil />
          </button>
        </div>
      </div>
    </div>
  );
};
export default EditModal;
