import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";

import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import HRDashboard from "../pages/hr/HRDashboard.jsx";
import Employees from "../pages/hr/Employees.jsx";
import Payroll from "../pages/hr/Payroll.jsx";
import LeaveApproval from "../pages/hr/LeaveApproval.jsx";

import ManagerDashboard from "../pages/manager/ManagerDashboard.jsx";

import EmployeeDashboard from "../pages/employee/EmployeeDashboard.jsx";
import Attendance from "../pages/employee/Attendance.jsx";
import Leave from "../pages/employee/Leave.jsx";
import Payslip from "../pages/employee/Payslip.jsx";
import Profile from "../pages/employee/Profile.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";
import TeamAttendance from "../pages/manager/TeamAttendance.jsx";
import Approvals from "../pages/manager/Approvals.jsx";
import CreateUser from "../pages/admin/CreateUser.jsx";
import AdminEmployees from "../pages/admin/AdminEmployees.jsx";
import AdminAttendance from "../pages/admin/Attendance.jsx";
import Leaves from "../pages/admin/Leaves.jsx";
import AdminPayroll from "../pages/admin/Payroll.jsx";
import Reports from "../pages/admin/Reports.jsx";
import Holidays from "../pages/admin/Holidays.jsx";
import EditSalary from "../pages/admin/EditSalary.jsx";
import HRAttendance from "../pages/hr/Attendance.jsx";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* ADMIN */}
      <Route path="/admin" element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/create-user" element={
        <ProtectedRoute role="admin">
          <CreateUser />
        </ProtectedRoute>
      } />

      <Route path="/admin/employees" element={
        <ProtectedRoute role="admin">
          <AdminEmployees />
        </ProtectedRoute>
      } />
      <Route path="/admin/attendance" element={
        <ProtectedRoute role="admin">
          <AdminAttendance />
        </ProtectedRoute>
      } />
       <Route path="/admin/holidays" element={
        <ProtectedRoute role="admin">
          <Holidays/>
        </ProtectedRoute>
      } />
         <Route path="/admin/salary/:id" element={
        <ProtectedRoute role="admin">
          <EditSalary/>
        </ProtectedRoute>
      } />

      <Route path="/admin/leaves" element={
        <ProtectedRoute role="admin">
          <Leaves />
        </ProtectedRoute>
      } />

      <Route path="/admin/payroll" element={
        <ProtectedRoute role="admin">
          <AdminPayroll />
        </ProtectedRoute>
      } />

      <Route path="/admin/reports" element={
        <ProtectedRoute role="admin">
          <Reports />
        </ProtectedRoute>
      } />
      {/* HR */}
      <Route path="/hr" element={
        <ProtectedRoute role="hr">
          <HRDashboard />
        </ProtectedRoute>
      } />

      <Route path="/hr/employees" element={
        <ProtectedRoute role="hr">
          <Employees />
        </ProtectedRoute>
      } />
      <Route path="/hr/attendance" element={
  <ProtectedRoute role="hr">
    <HRAttendance />
  </ProtectedRoute>
} />

      <Route path="/hr/payroll" element={
        <ProtectedRoute role="hr">
          <Payroll />
        </ProtectedRoute>
      } />

      <Route path="/hr/leave-approval" element={
        <ProtectedRoute role="hr">
          <LeaveApproval />
        </ProtectedRoute>
      } />

      {/* MANAGER */}
      <Route path="/manager" element={
        <ProtectedRoute role="manager">
          <ManagerDashboard />
        </ProtectedRoute>
      } />

      <Route path="/manager/attendance" element={
        <ProtectedRoute role="manager"><TeamAttendance /></ProtectedRoute>
      } />

      <Route path="/manager/approvals" element={
        <ProtectedRoute role="manager"><Approvals /></ProtectedRoute>
      } />

      {/* EMPLOYEE */}
      <Route path="/employee" element={
        <ProtectedRoute role="employee">
          <EmployeeDashboard />
        </ProtectedRoute>
      } />

      <Route path="/employee/attendance" element={
        <ProtectedRoute role="employee">
          <Attendance />
        </ProtectedRoute>
      } />

      <Route path="/employee/leave" element={
        <ProtectedRoute role="employee">
          <Leave />
        </ProtectedRoute>
      } />

      <Route path="/employee/payslip" element={
        <ProtectedRoute role="employee">
          <Payslip />
        </ProtectedRoute>
      } />

      <Route path="/employee/profile" element={
        <ProtectedRoute role="employee">
          <Profile />
        </ProtectedRoute>
      } />
    </Routes>
  );
}