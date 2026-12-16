import axios from "axios";
import { Pencil, X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const EditModal = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors },
  } = useForm();

  const { id } = useParams();
  const navigate = useNavigate();

  async function handleAddNewTask(data) {
    const ok = await addEditTask(data.titleEdit, setError);
    if (ok) reset();
  }

  async function loadTodo() {
    try {
      const res = await axios.get(`http://localhost:8001/todo/getById/${id}`);
      const title = res.data?.data?.title ?? "No title Found";
      setValue("titleEdit", title);
    } catch (error) {
      console.log(error);
    }
  }
  // loadTodo();  directly inside EditModal runs on every re-render (including when setError runs after a failed submit, which could wipe out or overwrite what is typed).

  async function addEditTask(input, setError) {
    try {
      const inputData = {
        title: input,
      };

      const resData = await axios.put(
        `http://localhost:8001/todo/update/${id}`,
        inputData,
      );
      console.log(resData.data);
      navigate("/");
      toast.success(resData.data.message);
      return true;
    } catch (error) {
      console.log("Backend error:", error.response?.data);
      const errMsg =
        error.response?.data?.errors ||
        error.response?.data?.message ||
        "Failed to add Task..";
      setError?.("titleEdit", { message: errMsg });
      return false;
    }
  }

  function handleCancelDel() {
    // cancelDel();
    navigate("/");
  }

  useEffect(() => {
    if (!id) return;
    loadTodo();
  });

  return (
    <>
      <form
        onSubmit={handleSubmit(handleAddNewTask)}
        className="flex items-center justify-center p-4 fixed inset-0 z-50  bg-black/50 backdrop-blur-sm"
      >
        <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg overflow-hidden">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-gray-900">
              Edit this Todo {}{" "}
            </h2>
            <input
              type="text"
              name="titleEdit"
              {...register("titleEdit")}
              className="text-amber-600 w-[80%] border border-amber-300 outline-none focus:ring-1 duration-150 ease-in focus:shadow-2xl focus:shadow-amber-100 p-2.5 rounded-lg text-xl"
            />
            {errors.titleEdit && (
              <p className="text-red-500 text-sm mt-1">
                {errors.titleEdit.message}
              </p>
            )}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleCancelDel}
              className="rounded-lg border border-amber-300 bg-amber-100/30 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-amber-100 cursor-pointer"
            >
              <X />
            </button>
            <button
              type="submit"
              className="rounded-lg bg-amber-600/60 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600/90 duration-150 ease-in cursor-pointer"
            >
              <Pencil />
            </button>
          </div>
        </div>
      </form>
    </>
  );
};
export default EditModal;
