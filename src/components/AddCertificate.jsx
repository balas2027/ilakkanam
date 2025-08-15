import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function AddCertificate() {
  const [form, setForm] = useState({
    college: "",
    duration: "",
    endDate: "",
    internId: "",
    name: "",
    performance: "",
    startDate: "",
    title: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "interns"), form);
      alert("Certificate added successfully!");
      setForm({
        college: "",
        duration: "",
        endDate: "",
        internId: "",
        name: "",
        performance: "",
        startDate: "",
        title: ""
      });
    } catch (error) {
      console.error("Error adding certificate:", error);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4">Add Certificate</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.keys(form).map((field) => (
          <input placeholder="START DATE"
            key={field}
            type={
              field === "startDate" || field === "endDate"
                ? "date"
                : "text"
            }
            name={field}
            placeholder={field}
            value={form[field]}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        ))}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default AddCertificate;
