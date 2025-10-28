import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function UpdateEmployee() {
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { id } = useParams(); // Move useParams hook to component level

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setEmployee((old) => ({ ...old, [name]: value }));
  };

  useEffect(() => {
    // Remove useParams from here
    axios
      .get(`http://localhost:8080/getById?id=${id}`)
      .then((res) => {
        setEmployee(res.data);
      })
      .catch((error) => console.log(error));
  }, [id]); // Add id to dependency array

  const updateEmp = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:8080/update`, employee)
      .then((res) => {
        alert("Employee updated successfully");
        navigate('/dashboard'); // Add navigation after successful update
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-900">
            Update Employee Details
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Make changes to employee information below
          </p>
        </div>

        <form onSubmit={updateEmp} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Employee ID
              </label>
              <input
                type="text"
                name="id"
                value={employee.id}
                readOnly
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm
                  shadow-sm text-gray-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={employee.name}
                onChange={inputHandler}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm
                  shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500
                  focus:border-blue-500 transition duration-150 ease-in-out"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={employee.email}
                onChange={inputHandler}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm
                  shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500
                  focus:border-blue-500 transition duration-150 ease-in-out"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={employee.password}
                onChange={inputHandler}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm
                  shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500
                  focus:border-blue-500 transition duration-150 ease-in-out"
                required
              />
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm
                font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2
                focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              Update Employee
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-2.5 px-4 border border-gray-300 rounded-md shadow-sm text-sm
                font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2
                focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateEmployee;