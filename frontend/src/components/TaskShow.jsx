import TaskCard from "../utilities/TaskCard";

const TaskShow = ({ todo, delTodo }) => {
  return (
    <div className="taskWrapper p-4 overflow-y-scroll scrollbar-none">
      {todo.map((task) => {
        return (
          <TaskCard
            key={task._id}
            task={task}
            delTodo={delTodo}
            // editTodo={editTodo}
            index={task._id}
            // here props drilling, passing parent functions to deeper nested child even intermediate components doesn't need them
          />
        );
      })}
    </div>
  );
};

export default TaskShow;
