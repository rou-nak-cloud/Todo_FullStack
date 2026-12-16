import TaskCard from "../utilities/TaskCard";

const TaskShow = ({ todo, delTodo, editTodo }) => {
  return (
    <div className="taskWrapper p-4 overflow-y-scroll scrollbar-none">
      {todo.map((task) => {
        return (
          <TaskCard
            key={task._id}
            task={task}
            delTodo={delTodo}
            editTodo={editTodo}
          />
        );
      })}
    </div>
  );
};

export default TaskShow;
