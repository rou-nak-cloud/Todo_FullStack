import axios from "axios";
import AddTask from "../components/AddTask";
import TaskShow from "../components/TaskShow";
import { useEffect, useState } from "react";
import DeleteModal from "../components/DeleteModal";
import Footer from "../components/Footer";
import { toast } from "react-hot-toast";

const Home = () => {
  const [reloadFlag, setReloadFlag] = useState(false);
  const [todo, setTodo] = useState([]);

  const [deleteModal, setDeleteModal] = useState(false);
  const [delTodoId, setDelTodoId] = useState(null);

  //   helper function to reload the page with reloadFlag
  function triggerReload() {
    setReloadFlag((prev) => !prev);
    // prev tells => flip whatever the latest boolean value is right now.
  }

  //   function checkAddTask(input) {
  //     if (!input || !input.trim()) {
  //       //   setErrorModal(true);
  //       //   setErrorText("Input fields cant be empty!!");
  //       return false;
  //     }
  //     const matchFound = todo.some(
  //       (item) => item.title.toLowerCase() === input.trim().toLowerCase(),
  //     );
  //     if (matchFound) {
  //       //   setErrorModal(true);
  //       //   setErrorText("Same task already exists!!");
  //       return false;
  //     }
  //     return true;
  //   }
  //   function checkEditTask(input) {
  //     if (!input || !input.trim()) {
  //       //   setErrorModal(true);
  //       //   setErrorText("Edit input field cant be empty!!");

  //       return false;
  //     }
  //     const matchFound = todo.some(
  //       (item) =>
  //         item._id !== editTodoId &&
  //         item.title.toLowerCase() === input.trim().toLowerCase(),
  //     );
  //     if (matchFound) {
  //       //   setErrorModal(true);
  //       //   setErrorText("This edit task already exists!!");
  //       return false;
  //     }
  //     return true;
  //   }

  async function addTask(input, setError) {
    try {
      const inputData = {
        title: input,
      };

      const resData = await axios.post(
        "http://localhost:8001/todo/create",
        inputData,
      );
      console.log(resData.data);
      toast.success(resData.data.message);
      triggerReload();
      //   getAllTask();
      return true; // for reset in input card
    } catch (error) {
      console.log("Backend error:", error.response?.data);
      const errMsg =
        error.response?.data?.errors || // yuo validation errors
        error.response?.data?.message || // backend validation errors
        "Failed to add Task..";
      setError?.("title", { message: errMsg }); // put the backend error msg in the title field that will be shown under the form in inputCard
      return false;
    }
  }

  // use in the useEffect hook
  //   async function getAllTask() {
  //     const resData = await axios.get("http://localhost:8001/todo/getAll");
  //     console.log(resData.data.data);
  //     setTodo(resData.data.data);
  // The linter doesn't inspect the body of every external helper function deeply enough to prove that setTodo only runs after await axios.get(...). To be safe, it sees an external function call inside useEffect and warns as if it were calling setState synchronously.
  //   }

  async function deleteTask(delTodoId) {
    const resData = await axios.delete(
      `http://localhost:8001/todo/delete/${delTodoId}`,
    );
    console.log(resData);
    toast.success(resData.data.message);
    triggerReload();
    // getAllTask();
    setDeleteModal(false);
    setDelTodoId(null);
  }

  function delTodo(index) {
    setDelTodoId(index);
    setDeleteModal(true);
  }
  //   function editTodo(index) {
  //     setEditTodoId(index);
  //     setEditModal(true);
  //   }

  function cancelDel() {
    setDeleteModal(false);
    // setEditModal(false);
    setDelTodoId(null);
    // setEditTodoId(null);
  }

  useEffect(() => {
    // getAllTask(); lint error -> moving the async function inside useEffect is what silences the linter.
    let active = true; // this is because race condition

    async function getAllTasks() {
      try {
        const resData = await axios.get("http://localhost:8001/todo/getAll");
        if (active) {
          setTodo(resData.data.data);
        }
      } catch (error) {
        console.log(error);
      }
    }
    getAllTasks();

    // clean up function to avoid race condition
    return () => {
      active = false;
    };
  }, [reloadFlag]);

  return (
    <>
      <div className=" h-screen bg-amber-100/40 overflow-hidden ease-in">
        <div className="bg-amber-100/70 h-[20%]">
          <AddTask addTask={addTask} />
        </div>
        {todo.length === 0 ? (
          <p className="py-8 bg-amber-100/30 h-[75%] flex items-center justify-center text-center text-4xl text-amber-800/60 ">
            No Todos yet, Chill !!
          </p>
        ) : (
          <div className="bg-amber-100/40 h-[75%] overflow-y-scroll scrollbar-none">
            <TaskShow todo={todo} delTodo={delTodo} />
          </div>
        )}
        {/* <TaskShow todo={todo} delTodo={delTodo} editTodo={editTodo} /> */}
        <Footer className="h-[15%]" />
      </div>

      {deleteModal && (
        <DeleteModal
          todo={todo}
          deleteTask={deleteTask}
          delTodoId={delTodoId}
          cancelDel={cancelDel}
        />
      )}

      {/* {editModal && (
        <EditModal
          addEditTask={addEditTask}
          cancelDel={cancelDel}
          editTodoId={editTodoId}
          todo={todo}
        />
      )} */}
    </>
  );
};

export default Home;
