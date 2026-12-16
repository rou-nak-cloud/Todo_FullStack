const DeleteModal = ({ deleteTask, delTodoId, todo, cancelDel }) => {
  const targetTodoTitleId = todo?.find(
    (todoItem) => todoItem._id === delTodoId,
  );
  const taskTitle = targetTodoTitleId?.title ?? "No title here!!";

  function handleDelete(delTodoId) {
    deleteTask(delTodoId);
  }
  function handleCancelDel() {
    cancelDel();
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg overflow-hidden">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900 ">
            Delete this Todo{" "}
            <p className="font-semibold text-2xl ml-1 underline text-amber-700 overflow-scroll scrollbar-none">
              {taskTitle} ?
            </p>
          </h2>
          <p className="text-md text-gray-500">
            Are you sure you want to delete your todo? This action is permanent
            and your todo{" "}
            <span className="text-lg text-amber-900/60 underline overflow-scroll scrollbar-none">
              {taskTitle}
            </span>{" "}
            will be lost.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={handleCancelDel}
            className="rounded-lg border border-amber-300 bg-amber-200/40 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-amber-50 cursor-pointer duration-200 ease-in"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDelete(delTodoId)}
            className="rounded-lg bg-amber-800/70 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 duration-150 ease-in cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default DeleteModal;
