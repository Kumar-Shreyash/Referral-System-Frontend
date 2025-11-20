

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { baseURL } from "../utils/utils";
import signupImg from "../assets/signup.webp"; // your image

export const SignUp = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const notifySuccess = () => toast.success("Signup successful!");
  const notifyError = (msg) => toast.error(msg);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {

        if (!form.name.trim()){
        return notifyError("Name should have atleast 5 letters");
      } 

      if (!form.password.trim().length<8){
        return notifyError("Password should be atleast 8 digits long");
      } 


      await axios.post(`${baseURL}/auth/signup`, form, {
        headers: { "Content-Type": "application/json" },
      });

      notifySuccess();
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong!";
      notifyError(msg);
    } finally {
      setForm({ name: "", email: "", password: "" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="py-5 px-10 flex justify-between items-center bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">Referral System</h1>
        <Link to={"/login"} className="hover:text-blue-500">
          Login
        </Link>
      </nav>

      {/* Main content */}
      <div className="flex flex-col md:flex-row flex-1 items-center justify-center bg-gray-100 p-6">
        {/* Left image */}
        <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img src={signupImg} alt="Signup" className="w-3/4 h-auto" />
        </div>

        {/* Right form */}
        <div className="md:w-1/2 bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
            Sign Up
          </h2>
          <form className="flex flex-col gap-4" onSubmit={handleSignup}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your full name"
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter your email"
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
              className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition-colors"
            >
              Signup
            </button>
          </form>

          <div className="text-sm text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Log in here
            </Link>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={1000} />
    </div>
  );
};
