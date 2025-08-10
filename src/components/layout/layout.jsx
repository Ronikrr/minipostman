import { useState } from "react";
import Sidebar from "./Slidebar";
import TopNavbar from "./Header";
import Form from "../forms/form";

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar sidebarOpen={sidebarOpen} />

            {/* Main Content */}
            <div className="flex flex-1 flex-col">
                {/* Top Navbar */}
                <TopNavbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                {/* Content */}
                <main className="p-4 overflow-y-auto">
                  <Form />
                </main>
            </div>
        </div>
    );
}
