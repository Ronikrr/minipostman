export default function Sidebar({ sidebarOpen }) {
    return (
        <aside
            className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                } fixed z-20 h-full w-64 bg-gray-800 text-white p-4 transition-transform duration-200 md:translate-x-0`}
        >
            <div className="text-2xl font-bold mb-6">AdminPanel</div>
            <nav className="space-y-2">
                <a href="#" className="block p-2 rounded hover:bg-gray-700">Dashboard</a>
                <a href="#" className="block p-2 rounded hover:bg-gray-700">Users</a>
                <a href="#" className="block p-2 rounded hover:bg-gray-700">Reports</a>
                <a href="#" className="block p-2 rounded hover:bg-gray-700">Settings</a>
            </nav>
        </aside>
    );
}
