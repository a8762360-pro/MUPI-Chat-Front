import { useLocation, useNavigate } from "react-router";
import useAxiosSecure from "../../../../Hook/UseAxiosSeceure";
import { useEffect, useState } from "react";

const UserData = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(location.state?.selectUser || null);
    const [loading, setLoading] = useState(false);

    const axiosSecure = useAxiosSecure();

    console.log(user)

    useEffect(() => {
        setUser(location.state?.selectUser || null);
    }, [location.state?.selectUser]);

    const handleAccept = async () => {
        if (!user?._id || loading) return;
        setLoading(true);

        const newUser = {
            uid: `${user.idCard}${user.email}${user.semester}${user.name}`,
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role,
            idCard: user.idCard,
            imageName: user.imageName,
            department: user.department,
            semester: user.semester,
            status: "approved",
            createdAt: new Date().toLocaleString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
            }),
        };

        console.log(newUser)

        try {
            await axiosSecure.post(
                `https://mupicircle.vercel.app/userRequiest/approve/${user._id}`,
                newUser
            );
            setUser(null);
            alert("User Approved!");
            navigate(-1);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReject = async () => {
        if (!user?._id || loading) return;
        setLoading(true);

        try {
            await axiosSecure.delete(
                `https://mupicircle.vercel.app/userRequiest/reject/${user._id}`
            );
            setUser(null);
            alert("Request Rejected!");
            navigate(-1);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="p-6 text-white">
                <p>No user data found.</p>
                <button
                    onClick={() => navigate(-1)}
                    className="mt-3 rounded bg-emerald-700 px-4 py-2 text-sm cursor-pointer"
                >
                    Back
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-5 sm:px-6 sm:py-8">
        <button
            onClick={() => navigate(-1)}
            className="mb-4 inline-flex items-center gap-2 rounded-lg border border-stone-700 bg-stone-800/90 px-4 py-2 text-sm font-medium text-stone-200 transition hover:bg-stone-700 hover:text-white cursor-pointer"
        >
            <span>←</span>
            <span>Back</span>
        </button>
    
        <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/95 text-white shadow-xl">
       
            <div className="flex flex-col gap-5 border-b border-stone-800 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                {/* Avatar + Basic Info */}
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-4 min-w-0">
                    <img
                        src={user.imageName}
                        alt={user.name}
                        className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-full border-2 border-stone-700 object-cover shadow-md"
                    />
    
                    <div className="min-w-0 space-y-1.5">
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white break-words">
                            {user.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-stone-400 break-all">
                            {user.email}
                        </p>
    
                      
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                            <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-medium capitalize text-emerald-300 border border-emerald-500/30">
                                Role: {user.role}
                            </span>
                            <span className="inline-flex items-center rounded-full bg-amber-500/15 px-3 py-0.5 text-xs font-medium capitalize text-amber-300 border border-amber-500/30">
                                Status: {user.status}
                            </span>
                        </div>
                    </div>
                </div>
    
                <div className="flex w-full sm:w-auto flex-row gap-3 pt-1 sm:pt-0 shrink-0">
                    <button
                        onClick={handleAccept}
                        disabled={loading}
                        className="flex-1 sm:flex-initial rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? "Processing..." : "Accept"}
                    </button>
                    <button
                        onClick={handleReject}
                        disabled={loading}
                        className="flex-1 sm:flex-initial rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? "Processing..." : "Reject"}
                    </button>
                </div>
            </div>
    
            <div className="grid grid-cols-1 gap-3.5 p-5 sm:grid-cols-2 sm:p-6 text-sm">
                <div className="rounded-xl border border-stone-800/90 bg-stone-950/60 p-3.5">
                    <p className="text-xs text-stone-400">Department</p>
                    <p className="mt-1 font-medium text-stone-100">{user.department}</p>
                </div>
    
                <div className="rounded-xl border border-stone-800/90 bg-stone-950/60 p-3.5">
                    <p className="text-xs text-stone-400">Semester</p>
                    <p className="mt-1 font-medium text-stone-100">{user.semester}</p>
                </div>
    
                <div className="rounded-xl border border-stone-800/90 bg-stone-950/60 p-3.5">
                    <p className="text-xs text-stone-400">ID Card</p>
                    <p className="mt-1 font-medium text-stone-100">{user.idCard}</p>
                </div>
    
                <div className="rounded-xl border border-stone-800/90 bg-stone-950/60 p-3.5">
                    <p className="text-xs text-stone-400">Requested At</p>
                    <p className="mt-1 font-medium text-stone-100">{user.createdAt}</p>
                </div>
    
               
            </div>
        </div>
    </div>
    );
};

export default UserData;