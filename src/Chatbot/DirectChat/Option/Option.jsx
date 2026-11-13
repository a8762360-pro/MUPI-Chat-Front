import { FaIdBadge, FaEnvelope, FaBuilding } from 'react-icons/fa';

const Option = ({ friend }) => {
    console.log("Friend Data in Option:", friend);

    if (!friend) {
        return (
            <div className="p-6 text-center text-stone-400 text-sm">
                Loading profile details...
            </div>
        );
    }

    return (
        <div className=" bg-white rounded-3xl p-5 shadow-sm  flex flex-col items-center text-center">
            <form method="dialog">
                <button className="btn text-black btn-sm btn-circle btn-ghost absolute right-8 top-8">✕</button>
            </form>
            {/* প্রোফাইল ছবি */}
            <div className="relative mb-3">

                <img
                    src={friend.imageName}
                    alt={friend.name}
                    className="w-20 h-20 rounded-full object-cover shadow-md border-4 border-white ring-2 ring-stone-100"
                />
                <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>

            {/* নাম এবং রোল/পেশা */}
            <h2 className="text-base font-black text-stone-800 capitalize tracking-tight leading-tight">
                {friend.name}
            </h2>
            <p className="text-xs font-semibold text-emerald-600 mt-0.5 capitalize">
                {friend.role} {friend.semester ? `• ${friend.semester} Semester` : ""}
            </p>

            {/* ডিটেইলস ইনফো সেকশন */}
            <div className="w-full mt-4 space-y-2.5 text-left border-t border-stone-100 pt-4">

                {/* Department */}
                <div className="flex items-center gap-3 p-2 rounded-xl bg-stone-50/80">
                    <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                        <FaBuilding size={14} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 leading-none">Department</p>
                        <p className="text-xs font-bold text-stone-700 truncate mt-0.5">{friend.department}</p>
                    </div>
                </div>

                {/* ID / Roll */}
                <div className="flex items-center gap-3 p-2 rounded-xl bg-stone-50/80">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-800 shrink-0">
                        <FaIdBadge size={14} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 leading-none">Roll / ID</p>
                        <p className="text-xs font-bold text-stone-700 mt-0.5">{friend.idCard}</p>
                    </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 p-2 rounded-xl bg-stone-50/80">
                    <div className="p-2 rounded-lg bg-purple-100 text-purple-800 shrink-0">
                        <FaEnvelope size={14} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 leading-none">Email</p>
                        <p className="text-xs font-bold text-stone-700 truncate mt-0.5">{friend.email}</p>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Option;