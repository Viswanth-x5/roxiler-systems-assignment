import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SignupForm() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      role: "user",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      role: Yup.string().oneOf(["admin", "user", "owner"], "Invalid role"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/auth/signup",
          values
        );
        console.log("✅ Signup success:", res.data);
        alert("Signup successful! You can now log in.");
        navigate("/login");
      } catch (err) {
        console.error("❌ Signup error:", err.response?.data || err.message);
        setErrors({
          email:
            err.response?.data?.message ||
            "Signup failed. Please try again later.",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div style={{ width: "320px", margin: "50px auto", textAlign: "center" }}>
      <h2>Sign Up</h2>
      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          {...formik.getFieldProps("name")}
        />
        {formik.touched.name && formik.errors.name && (
          <p style={{ color: "red" }}>{formik.errors.name}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          {...formik.getFieldProps("email")}
        />
        {formik.touched.email && formik.errors.email && (
          <p style={{ color: "red" }}>{formik.errors.email}</p>
        )}

        <input
          type="password"
          placeholder="Password"
          {...formik.getFieldProps("password")}
        />
        {formik.touched.password && formik.errors.password && (
          <p style={{ color: "red" }}>{formik.errors.password}</p>
        )}

        <select {...formik.getFieldProps("role")}>
          <option value="user">Normal User</option>
          <option value="admin">System Administrator</option>
          <option value="owner">Store Owner</option>
        </select>
        {formik.touched.role && formik.errors.role && (
          <p style={{ color: "red" }}>{formik.errors.role}</p>
        )}

        <button
          type="submit"
          disabled={formik.isSubmitting}
          style={{
            marginTop: "10px",
            padding: "8px 16px",
            cursor: formik.isSubmitting ? "not-allowed" : "pointer",
          }}
        >
          {formik.isSubmitting ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}
