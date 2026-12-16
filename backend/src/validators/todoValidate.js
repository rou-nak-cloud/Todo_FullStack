import yup from "yup";

export const todoValidateSchema = yup.object({
  title: yup
    .string()
    .trim()
    .test(
      "not-only-spaces",
      "Fields cant be empty",
      (val) => Boolean(val && val.length > 0), // "" id 0 and it is falsy
    )
    .min(3, "title must be at least 3 characters")
    .required("Title is required"),
});

export const validateData = (schema) => async (req, res, next) => {
  try {
    req.body = await schema.validate(req.body);
    next();
  } catch (err) {
    return res.status(400).json({ errors: err.errors });
  }
};
