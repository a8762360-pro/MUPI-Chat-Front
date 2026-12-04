import  { useEffect, useState } from "react";
import useAxiosSecure from "../../../Hook/UseAxiosSeceure";
import {  useNavigate } from "react-router";

const UserRequiest = () => {
    const [ requests, setRequests ] = useState([]);

    const axiosSeceure = useAxiosSecure();
    const navigate = useNavigate()

    useEffect(() => {
        axiosSeceure
            .get("https://mupicircle.vercel.app/userRequiest")
            .then((res) => setRequests(res.data))
            .catch((err) => console.log(err));
    }, [ axiosSeceure ]);

    

    const handleNavigateViewUser = (items) => {
        navigate("/dashbord/viewUser", {
            state: {selectUser: items}
        })
    }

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
                                <div className="flex justify-between gap-13">
                                    <div className="flex gap-3">
                                        <img className="h-10 w-10 rounded-full" src={item.imageName} alt="" />
                                        <h2 className="text-lg font-bold">{item.name}</h2>
                                    </div>
                                    <div>
                                        <button onClick={()=> handleNavigateViewUser(item)} className="btn h-7 bg-white text-black">View</button>
                                    </div>
                                </div>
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

                           
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserRequiest;