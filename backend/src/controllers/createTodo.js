import todoSchema from "../models/todoSchema.js";

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const existingTodo = await todoSchema.findOne({
      title: { $regex: `^${title}$`, $options: "i" },
      // ^ and $ act as start and end anchors so the whole title must match, not just a piece inside it.
    });

    if (existingTodo) {
      return res.status(400).json({
        success: false,
        message: "Task already exists",
      });
    }

    const data = await todoSchema.create({
      title,
    });
    if (data) {
      return res.status(200).json({
        success: true,
        message: "Todo created successfully",
        data: data,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
