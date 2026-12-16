import Header from "./Header";
import InputCard from "../utilities/InputCard";

const AddTask = ({ addTask }) => {
  return (
    <div className="taskAdd flex items-center justify-center flex-col p-3">
      <Header />
      <InputCard addTask={addTask} />
    </div>
  );
};

export default AddTask;
