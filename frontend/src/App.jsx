import axios from "axios";
import AddTask from "./components/AddTask";
import TaskShow from "./components/TaskShow";
import { useEffect, useState } from "react";

const App = () => {
  const [todo, setTodo] = useState([]);

  async function addTask(input) {
    const inputData = {
      title: input,
    };

    const resData = await axios.post(
      "http://localhost:8001/todo/create",
      inputData,
    );
    console.log(resData.data);
    getAllTask();
  }

  async function getAllTask() {
    const resData = await axios.get("http://localhost:8001/todo/getAll");
    console.log(resData.data.data);
    setTodo(resData.data.data);
  }

  useEffect(() => {
    getAllTask();
  }, []);

  return (
    <>
      <div className=" bg-amber-50">
        <AddTask addTask={addTask} />
        <TaskShow todo={todo} />
      </div>
    </>
  );
};

export default App;
