import axios from "axios";
import AddTask from "./components/AddTask";
import TaskShow from "./components/TaskShow";
import { useEffect, useState } from "react";
import DeleteModal from "./components/DeleteModal";
import EditModal from "./components/EditModal";
import ErrorModal from "./components/ErrorModal";

let timerId;
const App = () => {
  const [todo, setTodo] = useState([]);

  const [deleteModal, setDeleteModal] = useState(false);
  const [delTodoId, setDelTodoId] = useState(null);

  const [editModal, setEditModal] = useState(false);
  const [editTodoId, setEditTodoId] = useState(null);

  const [errorModal, setErrorModal] = useState(false);
  const [errorText, setErrorText] = useState("");

  function timer() {
    clearTimeout(timerId);
    timerId = setInterval(() => {
      setErrorModal(false);
      setErrorText("");
    }, 2000);
  }

  function checkAddTask(input) {
    if (!input || !input.trim()) {
      setErrorModal(true);
      setErrorText("Input fields cant be empty!!");
      timer();
      return false;
    }
    const matchFound = todo.some(
      (item) => item.title.toLowerCase() === input.trim().toLowerCase(),
    );
    if (matchFound) {
      setErrorModal(true);
      setErrorText("Same task already exists!!");
      timer();
      return false;
    }
    return true;
  }
  function checkEditTask(input) {
    if (!input || !input.trim()) {
      setErrorModal(true);
      setErrorText("Edit input field cant be empty!!");
      timer();
      return false;
    }
    const matchFound = todo.some(
      (item) =>
        item._id !== editTodoId &&
        item.title.toLowerCase() === input.trim().toLowerCase(),
    );
    if (matchFound) {
      setErrorModal(true);
      setErrorText("This edit task already exists!!");
      timer();
      return false;
    }
    return true;
  }

  async function addTask(input) {
    if (checkAddTask(input)) {
      const inputData = {
        title: input.trim(),
      };

      const resData = await axios.post(
        "http://localhost:8001/todo/create",
        inputData,
      );
      console.log(resData.data);
      getAllTask();
    }
  }
  async function addEditTask(input, updateIndex) {
    if (checkEditTask(input)) {
      const inputData = {
        title: input.trim(),
      };

      const resData = await axios.put(
        `http://localhost:8001/todo/update/${updateIndex}`,
        inputData,
      );
      console.log(resData.data);
      getAllTask();
      setEditModal(false);
      setEditTodoId(null);
    }
  }

  async function getAllTask() {
    const resData = await axios.get("http://localhost:8001/todo/getAll");
    console.log(resData.data.data);
    setTodo(resData.data.data);
  }

  async function deleteTask(delTodoId) {
    const resData = await axios.delete(
      `http://localhost:8001/todo/delete/${delTodoId}`,
    );
    console.log(resData);
    getAllTask();
    setDeleteModal(false);
    setDelTodoId(null);
  }

  function delTodo(index) {
    setDelTodoId(index);
    setDeleteModal(true);
  }
  function editTodo(index) {
    setEditTodoId(index);
    setEditModal(true);
  }

  function cancelDel() {
    setDeleteModal(false);
    setEditModal(false);
    setDelTodoId(null);
    setEditTodoId(null);
  }

  useEffect(() => {
    getAllTask();
  }, []);

  return (
    <>
      <div className=" h-screen bg-amber-100/40 overflow-hidden ease-in">
        <div className="bg-amber-100/70 h-[20%]">
          <AddTask addTask={addTask} />
        </div>
        {todo.length === 0 ? (
          <p className="py-8 bg-amber-100/30 h-[80%] flex items-center justify-center text-center text-4xl text-amber-800/60 ">
            No Todos yet, Chill !!
          </p>
        ) : (
          <div className="bg-amber-100/40 h-[80%] overflow-y-scroll scrollbar-none">
            <TaskShow todo={todo} delTodo={delTodo} editTodo={editTodo} />
          </div>
        )}
        {/* <TaskShow todo={todo} delTodo={delTodo} editTodo={editTodo} /> */}
      </div>

      {deleteModal && (
        <DeleteModal
          todo={todo}
          deleteTask={deleteTask}
          delTodoId={delTodoId}
          cancelDel={cancelDel}
        />
      )}

      {editModal && (
        <EditModal
          addEditTask={addEditTask}
          cancelDel={cancelDel}
          editTodoId={editTodoId}
          todo={todo}
        />
      )}
      {errorModal && <ErrorModal errorText={errorText} />}
    </>
  );
};

export default App;
