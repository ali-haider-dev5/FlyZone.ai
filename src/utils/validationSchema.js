import * as yup from "yup";

export const getValidationSchema = (formType) => {
  switch (formType) {
    case "login":
      return yup.object({
        email: yup.string().trim().email("Invalid email format").required("Email is required"),
        password: yup.string().trim().min(6, "Password must be at least 6 characters").required("Password is required"),
      });

    case "register":
      return yup.object({
        name: yup.string().trim().required("Full Name is required"),
        email: yup.string().trim().email("Invalid email format").required("Email is required"),
        password: yup.string().trim().min(6, "Password must be at least 6 characters").required("Password is required"),
        password_confirmation: yup
          .string()
          .trim()
          .oneOf([yup.ref("password")], "Passwords must match")
          .required("Confirm Password is required"),
      });
    default:
      return yup.object({});
  }
};
