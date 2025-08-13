import React, { useEffect, useState } from "react";

export default function Course() {
  const [coursedata, setCourseData] = useState([]);
  const [cid, setcId] = useState("");
  const [cname, setcName] = useState("");

  const viewURL = "http://localhost:4400/viewcourse";
  const addURL = "http://localhost:4400/addcourse";

  // Fetch all course data
  async function getData() {
    try {
      const response = await fetch(viewURL);
      const finalresult = await response.json();
      setCourseData(finalresult);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "title") {
      setcId(value);
    } else if (name === "name") {
      setcName(value);
    }
  }

  // Save new course
  async function saveData() {
    let response = await fetch(addURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cid: cid, cname: cname }),
    });

    let res = await response.json();
    if (res.result?.affectedRows === 1) {
      getData();
    }
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveData();
    getData();
    setcId("");
    setcName("");
  };

  return (
    <>
      <h1 className="text-center text-2xl font-bold mt-6 mb-4 text-gray-800">
        Course Management
      </h1>
      <div className="flex justify-between items-start mx-4 gap-20">
        {/* Table Container */}
        <div className="w-1/2">
          <table className="table-auto border-collapse border border-gray-400 w-full">
            <thead>
              <tr className="bg-gray-200 text-lg font-semibold">
                <th className="border border-gray-400 px-4 py-2">Course ID</th>
                <th className="border border-gray-400 px-4 py-2">Course Name</th>
              </tr>
            </thead>
            <tbody>
              {coursedata.map((item) => (
                <tr key={item.cid} className="text-center hover:bg-gray-100">
                  <td className="border border-gray-400 px-4 py-2">{item.cid}</td>
                  <td className="border border-gray-400 px-4 py-2">{item.cname}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Form Container */}
        <div className="w-1/2 bg-gray-100 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Add New Course
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="title"
                placeholder="Course ID"
                value={cid}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <input
                type="text"
                name="name"
                placeholder="Course Name"
                value={cname}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-blue-500 text-white font-semibold px-6 py-2 rounded hover:bg-blue-600 transition"
              >
                Add Course
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
