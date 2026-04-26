import { useEffect, useState } from "react";
import Layout from "../../components/layout/Layout";
import API from "../../services/api";

export default function ManagerDashboard() {
  const [stats, setStats] = useState({});
  const [team, setTeam] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [filter, setFilter] = useState("all");
  const [filteredTeam, setFilteredTeam] = useState([]);

  useEffect(() => {
    API.get("/manager/dashboard")
      .then(res => setStats(res.data));

    API.get("/manager/team-summary")
      .then(res => setTeam(res.data));

    // 🔥 approvals fetch
    API.get("/manager/approvals")
      .then(res => setApprovals(res.data));
  }, []);

  // 🔥 FILTER LOGIC
  useEffect(() => {
    if (filter === "all") {
      setFilteredTeam(team);
    }
    else if (filter === "present") {
      setFilteredTeam(team.filter(t => t.status === "Present"));
    }
    else if (filter === "late") {
      setFilteredTeam(team.filter(t => t.status === "Late"));
    }
  }, [filter, team]);
const pendingCount = approvals.filter(
  a => a.status === "Pending_Manager"
).length;
  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-6">
        Manager Dashboard
      </h1>

      {/* 🔹 CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

        <Card title="Team Size" value={stats.total} onClick={() => setFilter("all")} />
        <Card title="Present Today" value={stats.present} onClick={() => setFilter("present")} />
        <Card title="Late Today" value={stats.late} onClick={() => setFilter("late")} />

        {/* 🔥 FIXED Pending */}
        <Card
          title="Pending Approvals"
          value={pendingCount}
          onClick={() => setFilter("approvals")}
        />

      </div>

      {/* 🔥 CONDITION BASED UI */}
      {filter === "approvals" ? (
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold mb-4">
            Pending Approvals
          </h2>

          <table className="w-full text-center">
            <thead className="bg-gray-100">
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {approvals.map((a, i) => (
                <tr key={i} className="border-t">
                  <td>{a.employeeId?.name}</td>
                  <td>{a.type}</td>
                  <td>{new Date(a.fromDate).toLocaleDateString()}</td>
                  <td>{new Date(a.toDate).toLocaleDateString()}</td>
                  <td className="text-yellow-600">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold mb-4">
            {filter === "all" && "All Team"}
            {filter === "present" && "Present Today"}
            {filter === "late" && "Late Today"}
          </h2>

          <table className="w-full text-center">
            <thead className="bg-gray-100">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Check In</th>
                <th>Check Out</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeam.map((t, i) => (
                <tr key={i} className="border-t">
                  <td>{t.name}</td>
                  <td>{t.email}</td>

                  <td>
                    <span
                      className={
                        t.status === "Present"
                          ? "text-green-600"
                          : t.status === "Late"
                            ? "text-yellow-600"
                            : "text-red-600"
                      }
                    >
                      {t.status}
                    </span>
                  </td>

                  <td>
                    {t.checkIn
                      ? new Date(t.checkIn).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                      })
                      : "-"}
                  </td>

                  <td>
                    {t.checkOut
                      ? new Date(t.checkOut).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                      })
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
}

const Card = ({ title, value, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white p-5 rounded-xl border shadow-sm cursor-pointer hover:bg-gray-50 transition"
  >
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value || 0}</h2>
  </div>
);