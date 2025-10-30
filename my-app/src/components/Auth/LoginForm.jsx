import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      try {
        console.log("📩 Submitting login with:", values);

        const user = await login(values.email, values.password);
        console.log("✅ Login success:", user);

        // Redirect based on role
        if (user.role === "admin") navigate("/admin");
        else if (user.role === "owner") navigate("/owner");
        else navigate("/stores");
      } catch (error) {
        console.error("❌ Login error (frontend):", error);
        setErrors({ email: "Invalid credentials" });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>Login</h2>
      <form onSubmit={formik.handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          {...formik.getFieldProps("email")}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        {formik.touched.email && formik.errors.email && (
          <p style={{ color: "red" }}>{formik.errors.email}</p>
        )}

        <input
          type="password"
          placeholder="Password"
          {...formik.getFieldProps("password")}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        {formik.touched.password && formik.errors.password && (
          <p style={{ color: "red" }}>{formik.errors.password}</p>
        )}

        <button
          type="submit"
          disabled={formik.isSubmitting}
          style={{ padding: "8px 16px" }}
        >
          {formik.isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
