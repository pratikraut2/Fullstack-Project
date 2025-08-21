import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [credentials, setCredentials] = useState({
    name: '',
    email: '',
    password: '',
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setCredentials((old) => ({
      ...old,
      [name]: value
    }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/register', {
      name: credentials.name,
      email: credentials.email,
      password: credentials.password
    })
    .then(res => {
      if (res != null) {
        alert("Registration Successful ✅");
        setCredentials({ name: '', email: '', password: '' }); // reset
      } else {
        alert("Registration Failed ❌");
      }
    })
    .catch(error => {
      console.error("Registration failed:", error);
      alert("Registration Failed ❌");
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border border-gray-300 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form onSubmit={submitHandler}>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={credentials.name}
            onChange={inputHandler}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={credentials.email}
            onChange={inputHandler}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={inputHandler}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
      <p className="mt-4 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;
