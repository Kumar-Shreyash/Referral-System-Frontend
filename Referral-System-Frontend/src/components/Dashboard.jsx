import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { baseURL } from "../utils/utils";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export const Dashboard = () => {
  const [candidatesReferred, setCandidatesReferred] = useState([]);
  const { accessToken, refreshToken } = JSON.parse(
    localStorage.getItem("tokens") || "{}"
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    jobTitle: "",
    status: "Pending",
  });

  const [update, setUpdate] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Fetch Candidates
  async function fetchCandidates() {
    try {
      const resp = await axios.get(`${baseURL}/candidate/`, {
        headers: {
          authorization: `Bearer ${accessToken}`,
          refreshtoken: `Bearer ${refreshToken}`,
        },
      });
      setCandidatesReferred(resp.data.refs || []);
    } catch (error) {
      toast.error("Failed to fetch candidates");
    }
  }

  // Submit referral
  async function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.mobile.trim() ||
      !form.jobTitle.trim()
    ) {
      return toast.error("All fields are required");
    }

    if (form.mobile.trim().length < 10) {
      return toast.error("Enter a valid 10-digit number");
    }

    try {
      await axios.post(`${baseURL}/candidate`, form, {
        headers: {
          authorization: `Bearer ${accessToken}`,
          refreshtoken: `Bearer ${refreshToken}`,
        },
      });

      toast.success("Candidate referred successfully!");
      fetchCandidates();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setForm({
        name: "",
        email: "",
        mobile: "",
        jobTitle: "",
        status: "Pending",
      });
    }
  }

  // Update candidate status
  async function handleUpdate(id) {
    if (!update) {
      return toast.error("Please select a status before updating.");
    }

    try {
      await axios.put(
        `${baseURL}/candidate/${id}/status`,
        { status: update },
        {
          headers: {
            authorization: `Bearer ${accessToken}`,
            refreshtoken: `Bearer ${refreshToken}`,
          },
        }
      );

      toast.success("Status updated!");
      fetchCandidates();
      setUpdate("");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }

  async function handleDelete(id) {
    try {
      const resp = await axios.delete(`${baseURL}/candidate/${id}`, {
        headers: {
          authorization: `Bearer ${accessToken}`,
          refreshtoken: `Bearer ${refreshToken}`,
        },
      });
      toast.success("Candidate deleted");
      fetchCandidates();
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
    }
  }

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto my-10 p-6 bg-white shadow-md rounded-lg">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-8 text-center text-blue-600">
          Refer a Candidate
        </h2>

        {/* Referral Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10"
        >
          {["name", "email", "mobile", "jobTitle"].map((field) => (
            <input
              key={field}
              type={
                field === "email"
                  ? "email"
                  : field === "mobile"
                  ? "number"
                  : "text"
              }
              placeholder={`Candidate ${
                field.charAt(0).toUpperCase() + field.slice(1)
              }`}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}

          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>

        {/* Candidates List */}
        <h3 className="text-xl font-semibold mb-4">Referred Candidates</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidatesReferred.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center">
              No candidates referred yet
            </p>
          ) : (
            candidatesReferred.map((candidate) => (
              <div
                key={candidate._id}
                className="bg-white shadow-lg rounded-lg p-5 flex flex-col justify-between border border-gray-100 hover:shadow-xl transition-all"
              >
                <div>
                  <h4 className="font-bold text-lg text-blue-700">
                    {candidate.name}
                  </h4>
                  <p className="text-gray-600 text-sm mt-1">
                    📧 {candidate.email}
                  </p>
                  <p className="text-gray-600 text-sm">📱 {candidate.mobile}</p>
                  <p className="text-gray-700 font-medium mt-2">
                    Position:{" "}
                    <span className="text-blue-600">{candidate.jobTitle}</span>
                  </p>
                </div>

                {/* Status Badge */}
                <div className="mt-3">
                  <span
                    className={`px-3 py-1 rounded text-sm font-semibold ${
                      candidate.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : candidate.status === "Reviewed"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {candidate.status}
                  </span>
                </div>

                {/* Update Section */}
                <div className="mt-4 flex gap-2 items-center">
                  <select
                    value={update}
                    onChange={(e) => setUpdate(e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1 w-full text-sm"
                  >
                    <option value="">Update status</option>
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Hired">Hired</option>
                  </select>

                  <button
                    onClick={() => handleUpdate(candidate._id)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Update
                  </button>
                </div>
                <button
                  onClick={() => handleDelete(candidate._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 m-2"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </>
  );
};
