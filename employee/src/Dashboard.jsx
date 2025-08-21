import React, { useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [employees, setEmployees] = React.useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/getAll")
      .then((res) => {
        console.log(res.data);
        setEmployees(res.data);
      })
      .catch((error) => console.log(error));
  }, []);

  const deleteEmployee = (id) => {
    axios.delete(`http://localhost:8080/delete?id=${id}`)
    .then((res)=>{
      if(res.data){ 
        alert("Employee Deleted Successfully ✅");
        let updated = employees.filter((emp) => id !== emp.id)
        setEmployees(updated);
      }else{
        alert("Employee not exists ❌");
      }
    })
    .catch((error)=>console.log(error))
  }

  const showEmp = (id) => {
    navigate(`/show/${id}`)
  }

  return (
    <>
    <header className="header">
      <div className="logo">
        <h1>Employee Portal</h1>
      </div>
    </header>

    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Password
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emp.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emp.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emp.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{emp.password}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => showEmp(emp.id)} className="text-blue-600 hover:text-blue-900 mr-3">Show</button>
                    <button onClick={() => deleteEmployee(emp.id)} className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </>
    
  )
}

export default Dashboard