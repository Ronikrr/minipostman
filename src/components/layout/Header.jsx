import { Menu, Bell, User } from "lucide-react";

export default function TopNavbar({ sidebarOpen, setSidebarOpen }) {
    return (
        <header className="flex items-center justify-between bg-white p-4 shadow-md">
            <div className="flex items-center gap-2">
                <button
                    className="md:hidden p-2 rounded hover:bg-gray-200"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    <Menu size={20} />
                </button>
                <input
                    type="text"
                    placeholder="Search..."
                    className="border rounded px-3 py-1 focus:outline-none"
                />
            </div>
            <div className="flex items-center gap-4">
                <Bell className="cursor-pointer" />
                <User className="cursor-pointer" />
            </div>
        </header>
    );
}
