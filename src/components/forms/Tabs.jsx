import { useState } from "react";

export default function PostmanTabs({ error, response, loading }) {
    const [activeTab, setActiveTab] = useState("header");

    const tabs = [
        { id: "header", label: "Header" },
        { id: "json", label: "JSON" },
        { id: "response", label: "Response" },
        { id: "contacts", label: "Contacts" }
    ];

    return (
        <div className="flex flex-col gap-4">
            {/* Tabs */}
            <ul className="flex flex-wrap text-sm font-medium text-center text-gray-500 border-b border-gray-200">
                {tabs.map((tab) => (
                    <li key={tab.id} className="me-2">
                        <button
                            onClick={() => setActiveTab(tab.id)}
                            className={`inline-block p-4 rounded-t-lg ${activeTab === tab.id
                                    ? "text-blue-600 bg-gray-100"
                                    : "hover:text-gray-600 hover:bg-gray-50"
                                }`}
                        >
                            {tab.label}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Tab Content */}
            {activeTab === "header" && (
                <div className="flex-1 border rounded p-3 bg-white ">
                    <h2 className="font-semibold text-gray-700 mb-2">Request Body</h2>
                    <textarea
                        placeholder='{"key": "value"}'
                        className="flex-1 border rounded p-2 font-mono text-sm w-full bg-gray-100"
                        rows={8}
                    ></textarea>
                </div>
            )}

            {activeTab === "json" && (
                <div className="flex-1 border rounded p-3 bg-white">
                    <h2 className="font-semibold text-gray-700 mb-2">Request Body</h2>
                    <textarea
                        placeholder='{"key": "value"}'
                        className="flex-1 border rounded p-2 font-mono text-sm bg-gray-100 w-full"
                        rows={8}
                    ></textarea>
                </div>
            )}

            {activeTab === "response" && (
                <div className="flex-1 border rounded p-3 bg-white">
                    <h2 className="font-semibold text-gray-700 mb-2">Response</h2>
                    <div className="bg-gray-100 p-3 rounded h-64 overflow-auto font-mono text-sm">
                        {error && <div className="text-red-600">Error: {error}</div>}
                        {!error && response && (
                            <pre>{JSON.stringify(response, null, 2)}</pre>
                        )}
                        {!error && !response && !loading && (
                            <div className="text-gray-500">No response yet</div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === "contacts" && (
                <div className="flex-1 border rounded p-3 bg-white">
                    <p className="text-gray-600">Contacts info goes here.</p>
                </div>
            )}
        </div>
    );
}
