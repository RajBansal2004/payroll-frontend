import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import API from "../../services/api";

export default function HRDashboard() {
  const [data, setData] = useState({
    total: 0,
    present: 0,
    pendingLeaves: 0,
    onLeave: 0
  });

  const fetch = async () => {
    try {
      const res = await API.get("/hr/dashboard");
      setData(res.data);
    } catch {
      console.log("Dashboard error");
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">HR Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Card title="Total Employees" value={data.total} />
        <Card title="Present Today" value={data.present} />
        <Card title="On Leave" value={data.onLeave} />
        <Card title="Pending Leaves" value={data.pendingLeaves} />

      </div>
    </Layout>
  );
}

const Card = ({ title, value }) => (
  <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
    <p className="text-sm text-gray-500">{title}</p>
    <h3 className="text-2xl font-bold mt-2 text-blue-600">
      {value}
    </h3>
  </div>
);