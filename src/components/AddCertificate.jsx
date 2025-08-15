// import React, { useState } from "react";
// import { db } from "./firebase";
// import { collection, addDoc } from "firebase/firestore";

// function AddCertificate() {
//   const [form, setForm] = useState({
//     college: "",
//     duration: "",
//     endDate: "",
//     internId: "",
//     name: "",
//     performance: "",
//     startDate: "",
//     title: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await addDoc(collection(db, "interns"), form);
//       alert("Certificate added successfully!");
//       setForm({
//         college: "",
//         duration: "",
//         endDate: "",
//         internId: "",
//         name: "",
//         performance: "",
//         startDate: "",
//         title: ""
//       });
//     } catch (error) {
//       console.error("Error adding certificate:", error);
//     }
//   };

//   return (
//     <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
//       <h2 className="text-2xl font-bold mb-4">Add Certificate</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {Object.keys(form).map((field) => (
//           <input placeholder="START DATE"
//             key={field}
//             type={
//               field === "startDate" || field === "endDate"
//                 ? "date"
//                 : "text"
//             }
//             name={field}
//             placeholder={field}
//             value={form[field]}
//             onChange={handleChange}
//             className="w-full p-2 border border-gray-300 rounded"
//           />
//         ))}
//         <button
//           type="submit"
//           className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
//         >
//           Save
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AddCertificate;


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
        <div>
          <label className="block mb-1 font-medium">Intern ID</label>
          <input
            type="text"
            name="internId"
            value={form.internId}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">College</label>
          <input
            type="text"
            name="college"
            value={form.college}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Performance</label>
          <input
            type="text"
            name="performance"
            value={form.performance}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Duration</label>
          <input
            type="text"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Start Date</label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">End Date</label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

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
