const TaskShow = ({ todo }) => {
  return (
    <div className="taskWrapper">
      {todo.map((task) => {
        return <div key={task._id}>{task?.title}</div>;
      })}
    </div>
  );
};

export default TaskShow;
