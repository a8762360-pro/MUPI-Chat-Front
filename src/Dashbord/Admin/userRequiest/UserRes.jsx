import React, { useEffect, useState } from "react";
import axios from "axios";
import useAxiosSecure from "../../../Hook/UseAxiosSeceure";

const UserRequiest = () => {
    const [ requests, setRequests ] = useState([]);

    const axiosSeceure = useAxiosSecure();

    // সব request লোড করা
    useEffect(() => {
        axiosSeceure
            .get("http://localhost:3000/userRequiest")
            .then((res) => setRequests(res.data))
            .catch((err) => console.log(err));
    }, []);

    // Accept করলে user create হবে এবং list থেকে সরে যাবে
    const handleAccept = (item) => {
        axiosSeceure
            .post(`http://localhost:3000/userRequiest/approve/${item._id}`)
            .then(() => {
                alert("User Approved!");
                setRequests(requests.filter((r) => r._id !== item._id));
            })
            .catch((err) => console.log(err));
    };

    // Reject করলে request delete হয়ে যাবে
    const handleReject = (id) => {
        axiosSeceure
            .delete(`http://localhost:3000/userRequiest/reject/${id}`)
            .then(() => {
                alert("Request Rejected!");
                setRequests(requests.filter((r) => r._id !== id));
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className="max-w-5xl mx-auto p-6 text-white">
            <h1 className="text-2xl font-bold mb-6">
                User Requests ({requests.length})
            </h1>

            {requests.length === 0 ? (
                <p className="text-gray-400">কোনো request নেই।</p>
            ) : (
                <div className="h-30 w-100 grid gap-4 md:grid-cols-1">
                    {requests.map((item) => (
                        <div
                            key={item._id}
                            className="p-4 rounded-xl bg-slate-800 border border-slate-700 flex flex-col justify-between gap-4"
                        >
                            <div>
                                <div className="flex gap-3">
                                    <img className="h-10 w-10 rounded-full" src={item.imageName} alt="" />
                                    <h2 className="text-lg font-bold">{item.name}</h2>
                                </div>
                                <p className="text-sm text-gray-300">{item.email}</p>
                                <p className="text-xs text-emerald-400 mt-1">
                                    Role: {item.role} 
                                </p>
                                <p className="text-xs text-emerald-400 mt-1">
                                     ID: {item.idCard}
                                </p>
                                <p className="text-xs text-gray-400">
                                    Dept: {item.department} {item.semester && `(${item.semester})`}
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleAccept(item)}
                                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 py-2 rounded-lg font-semibold cursor-pointer"
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={() => handleReject(item._id)}
                                    className="flex-1 bg-red-600 hover:bg-red-500 py-2 rounded-lg font-semibold cursor-pointer"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserRequiest;