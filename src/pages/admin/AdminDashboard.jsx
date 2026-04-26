import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import API from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get("/admin/dashboard").then(res => setStats(res.data));
  }, []);

  const cards = [
    {
      title: "Total Employees",
      value: stats.total || 0,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Present Today",
      value: stats.present || 0,
      color: "bg-green-50 text-green-600"
    },
    {
      title: "On Leave",
      value: stats.leaves || 0,
      color: "bg-red-50 text-red-600"
    },
  ];

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Admin Dashboard
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {cards.map((c, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-xl border hover:shadow-md transition"
          >
            <p className="text-sm text-gray-500">{c.title}</p>

            <h3 className={`text-2xl font-bold mt-2 ${c.color}`}>
              {c.value}
            </h3>
          </div>
        ))}

      </div>
    </Layout>
  );
}