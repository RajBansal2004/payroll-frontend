import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardList,
  Wallet,
  FileText,
  User,
  LogOut,
  UserPlus,
  Calendar
} from "lucide-react";

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const location = useLocation();

  const menus = {
    admin: [
      { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
      { name: "Create Employee", path: "/admin/create-user", icon: UserPlus },
      { name: "Employees", path: "/admin/employees", icon: Users },
      { name: "Attendance", path: "/admin/attendance", icon: CalendarDays },
      { name: "Leaves", path: "/admin/leaves", icon: ClipboardList },
      { name: "Holidays", path: "/admin/holidays", icon: Calendar },
      { name: "Payroll", path: "/admin/payroll", icon: Wallet },
      { name: "Reports", path: "/admin/reports", icon: FileText },
    ],
    hr: [
      { name: "Dashboard", path: "/hr", icon: LayoutDashboard },
      { name: "Employees", path: "/hr/employees", icon: Users },
      { name: "Attendance", path: "/hr/attendance", icon: CalendarDays },
      { name: "Leave Approval", path: "/hr/leave-approval", icon: ClipboardList },
      { name: "Payroll", path: "/hr/payroll", icon: Wallet },
    ],
    manager: [
      { name: "Dashboard", path: "/manager", icon: LayoutDashboard },
      { name: "Team Attendance", path: "/manager/attendance", icon: CalendarDays },
      { name: "Approvals", path: "/manager/approvals", icon: ClipboardList },
    ],
    employee: [
      { name: "Dashboard", path: "/employee", icon: LayoutDashboard },
      { name: "My Attendance", path: "/employee/attendance", icon: CalendarDays },
      { name: "Leave", path: "/employee/leave", icon: ClipboardList },
      { name: "Payslip", path: "/employee/payslip", icon: Wallet },
      { name: "Profile", path: "/employee/profile", icon: User },
    ],
  };

  const isActive = (path) => {
    if (path === `/${role}`) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };
  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between">

      {/* Logo */}
      <div>
        <div className="px-6 py-5 border-b">
          <h2 className="text-xl font-semibold text-gray-800">HRMS</h2>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-1">
          {menus[role]?.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition
                ${active
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="p-4 border-t">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded-lg text-sm hover:bg-red-600"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}