import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import API from "../../services/api";

export default function EmployeeDashboard() {
  const [stats, setStats] = useState({
    present: 0,
    leaves: 0,
    salary: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await API.get("/dashboard/employee");
      setStats(res.data);
    } catch (err) {
      alert("Error loading dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Employee Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Overview of your performance & salary
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">

          <Card
            title="Days Present"
            value={stats.present}
            color="green"
          />

          <Card
            title="Leaves Taken"
            value={stats.leaves}
            color="yellow"
          />

          <Card
            title="Monthly Salary"
            value={`₹${stats.salary}`}
            color="blue"
          />

        </div>
      )}
    </Layout>
  );
}

/* 🔥 Premium Card */
const Card = ({ title, value, color }) => {
  const colors = {
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-700",
    blue: "bg-blue-100 text-blue-700",
  };

  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>

      <div className="flex items-center justify-between mt-3">
        <h2 className="text-2xl font-bold">{value}</h2>

        <span className={`px-3 py-1 rounded text-xs ${colors[color]}`}>
          {title}
        </span>
      </div>
    </div>
  );
};