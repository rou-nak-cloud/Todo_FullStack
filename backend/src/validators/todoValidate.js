import yup from "yup";

export const todoValidateSchema = yup.object({
  title: yup
    .string()
    .trim("Fields cant be empty")
    .min(3, "title must be at least 3 characters")
    .required(),
});

export const validateData = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body);
    next();
  } catch (err) {
    return res.status(400).json({ errors: err.errors });
  }
};
