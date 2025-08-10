import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import PostmanTabs from './Tabs';

const Form = () => {
    const { register, handleSubmit, watch, reset } = useForm({
        defaultValues: {
            url: "",
            method: "GET",
            body: ""
        }
    });
    const method = watch("method");
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const sendRequest = async (data) => {
        setLoading(true);
        setError(null);
        setResponse(null);

        try {
            const options = {
                method: data.method,
                headers: { "Content-Type": "application/json" }
            };

            if (data.method !== "GET" && data.body.trim()) {
                options.body = data.body;
            }

            const res = await fetch(data.url, options);
            const jsonData = await res.json();
            setResponse(jsonData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="w-[1600px] ml-auto h-screen bg-gray-100 p-4 flex flex-col">
            <form onSubmit={handleSubmit(sendRequest)} className="max-w-6xl w-full mx-auto flex flex-col gap-4 bg-white shadow rounded p-4">
                <div className="flex gap-2">
                    <select className="border rounded px-2 py-1" {...register("method")} >
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                        <option>PATCH</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Enter request URL"
                        {...register("url", { required: true })}
                        className="flex-1 border rounded px-3 py-1"
                    />
                    <button type='submit' disabled={loading} className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
                        {loading ? "Sending..." : "Send"}
                    </button>
                    {method !== "GET" && (
                        <textarea
                            placeholder='{"key": "value"}'
                            {...register("body")}
                            className="w-full border rounded px-3 py-2 font-mono text-sm"
                            rows={5}
                        />
                    )}
                </div>
                <PostmanTabs response={response} error={error} loading={loading} />

            </form>
        </div>
    )
}

export default Form