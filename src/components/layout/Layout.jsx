import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#f6f8fb]">

      <Sidebar />

      <main className="flex-1 flex flex-col">

        <Topbar />

        <div className="p-6">
          {children}
        </div>

      </main>
    </div>
  );
}