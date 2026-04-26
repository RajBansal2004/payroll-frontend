import { Bell, Search } from "lucide-react";

export default function Topbar() {
  const role = localStorage.getItem("role");

  return (
    <div className="bg-white border-b px-6 py-4 flex justify-between items-center">

      {/* Title */}
      <div>
        <h1 className="text-lg font-semibold text-gray-800">
          Dashboard
        </h1>
        <p className="text-xs text-gray-500">
          Payroll & Attendance Management
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg">
          <Search size={16} className="text-gray-500" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 text-sm"
          />
        </div>

        <Bell size={18} className="text-gray-600 cursor-pointer" />

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700 capitalize">
            {role}
          </span>

          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
            {role?.[0]?.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}