import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import API from "../../services/api";
import { toast } from "react-hot-toast";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    basic: "",
    hra: "",
    allowance: "",
    deduction: ""
  });

  const fetchEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addEmployee = async () => {
    try {
      if (!form.name || !form.email || !form.password) {
        return toast.error("Fill all required fields");
      }

      await API.post("/employees", form);
      toast.success("Employee added");

      setOpen(false);
      setForm({
        name: "",
        email: "",
        password: "",
        role: "employee",
        basic: "",
        hra: "",
        allowance: "",
        deduction: ""
      });

      fetchEmployees();

    } catch {
      toast.error("Error");
    }
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Employees</h2>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Employee
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">

          <thead className="bg-gray-100 text-sm">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th>Email</th>
              <th>Salary</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => (
              <tr key={emp._id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-3">{emp.userId?.name}</td>
                <td>{emp.userId?.email}</td>
                <td className="text-blue-600 font-semibold">
                  ₹{(emp.basic || 0) + (emp.hra || 0) + (emp.allowance || 0) - (emp.deduction || 0)}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* 🔥 MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-full max-w-xl">

            <h2 className="text-lg font-semibold mb-4">
              Add Employee
            </h2>

            <div className="grid grid-cols-2 gap-3">

              <input name="name" placeholder="Name" onChange={handleChange} className="border p-2"/>
              <input name="email" placeholder="Email" onChange={handleChange} className="border p-2"/>
              <input name="password" placeholder="Password" onChange={handleChange} className="border p-2"/>

              <input name="basic" placeholder="Basic" type="number" onChange={handleChange} className="border p-2"/>
              <input name="hra" placeholder="HRA" type="number" onChange={handleChange} className="border p-2"/>
              <input name="allowance" placeholder="Allowance" type="number" onChange={handleChange} className="border p-2"/>
              <input name="deduction" placeholder="Deduction" type="number" onChange={handleChange} className="border p-2"/>

            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-3 mt-5">

              <button
                onClick={() => setOpen(false)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={addEmployee}
                className="bg-blue-600 text-white px-5 py-2 rounded"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

    </Layout>
  );
}