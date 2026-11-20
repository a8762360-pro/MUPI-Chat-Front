import { Search, MessageSquarePlus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import UseAuth from '../../Hook/UseAuth';
import useAxiosSecure from '../../Hook/UseAxiosSeceure';
import Profile from './Profile/Profile';

const Inbox = () => {
    const { user } = UseAuth();
    const [groups, setGroups] = useState([]);
    const [convers, setConvers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const axiosSeceure = useAxiosSecure();
    
    useEffect(() => {
        if (!user?.email) return;

         const fetchChats = () => {
            if (document.hidden) return;

            axiosSeceure.get(`/allGroups/user/${user?.email}`)
                .then(res => setGroups(res.data || []))
                .catch(err => console.error("Error fetching user groups:", err));

            if (user?.idCard) {
                axiosSeceure.get(`/conversations/${user?.idCard}`)
                    .then(res => setConvers(res.data || []))
                    .catch(err => console.error("Error fetching conversations:", err));
            }
        };

        fetchChats();
        // নিজের মেসেজ সাথে সাথে আপডেট হওয়ার জন্য
        window.addEventListener("inbox-updated", fetchChats);
      
        return () => {
            window.removeEventListener("inbox-updated", fetchChats);
        };
    }, [user?.email, user?.idCard, axiosSeceure]);
    useEffect(() => {
        axiosSeceure.get("/users")
            .then(res => {
                setAllUsers(res.data || []);
            })
            .catch(err => {
                console.error("Error fetching all users:", err);
            });
    }, [axiosSeceure]);

    const allChats = [...groups, ...convers].sort((a, b) => {
        const lastMsgA = a.messages?.[a.messages.length - 1];
        const lastMsgB = b.messages?.[b.messages.length - 1];

        const timeA = new Date(a.updatedAt || lastMsgA?.timestamp || a.createdAt || 0).getTime();
        const timeB = new Date(b.updatedAt || lastMsgB?.timestamp || b.createdAt || 0).getTime();

        return (isNaN(timeB) ? 0 : timeB) - (isNaN(timeA) ? 0 : timeA);
    });

    const filteredChats = allChats.filter(c => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) return true;

        if (c.groupId) {
            return c.name?.toLowerCase().includes(query);
        }

        const otherUserId = c.participants?.find(id => id !== user?.idCard);
        const otherUserObj = c.friendInfo || allUsers.find(u => u.idCard === otherUserId);
        const displayName = otherUserObj?.name || otherUserId || "";

        return (
            displayName.toLowerCase().includes(query) ||
            otherUserId?.toString().toLowerCase().includes(query)
        );
    });

    return (
        <aside className="h-[calc(100vh-5rem)] max-h-screen bg-white flex flex-col rounded-2xl backdrop-blur-xl p-4 shadow-xl shadow-slate-100 transition-all overflow-hidden">

            <div className="mb-4 flex items-center justify-between px-2 pt-1">
                <div>
                    <div className="flex items-center gap-1.5 text-emerald-600">
                        <Sparkles size={14} className="animate-pulse" />
                        <p className="text-[11px] font-bold uppercase tracking-widest">Campus Chat</p>
                    </div>
                    <h2 className="mt-0.5 text-2xl font-black tracking-tight text-slate-800">
                        Messages
                    </h2>
                </div>
                <Profile />
            </div>

            <div className="relative mb-5">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors" size={18} />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search chats or groups..."
                    className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 py-3 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 hover:scrollbar-thumb-slate-300 pr-1">
                {filteredChats.length > 0 ? (
                    filteredChats.map((c, index) => {
                        const isGroup = (c.groupId);
                        const lastMsgObj = c.messages?.[c.messages.length - 1];
                        const lastText = c.lastMessage || lastMsgObj?.sms;

                        if (isGroup) {
                            return (
                                <NavLink
                                    to={`chating/${encodeURIComponent(c.groupId)}`}
                                    key={c._id || index}
                                    className={({ isActive }) =>
                                        `group relative flex items-center gap-3.5 p-3 rounded-2xl transition-all duration-300 ${isActive
                                            ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg shadow-blue-600/25'
                                            : 'hover:bg-slate-50 text-slate-700 hover:shadow-sm'
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {isActive && (
                                                <span className="absolute -left-1 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-r-full" />
                                            )}

                                            <div className="relative shrink-0">
                                                <img className='h-11 w-11 rounded-full object-cover shadow-sm' src={c.photo} alt={c.name} />
                                                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <h1 className="font-bold text-sm truncate capitalize tracking-wide">
                                                        {c.name}
                                                    </h1>
                                                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md shrink-0 ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                                        Group
                                                    </span>
                                                </div>
                                                <p className={`text-xs truncate mt-0.5 ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                                                    {lastText || "Click to open conversation"}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </NavLink>
                            );
                        }

                        const otherUserId = c.participants?.find(idCard => idCard !== user?.idCard);
                        const otherUserObj = c.friendInfo || allUsers.find(u => u.idCard === otherUserId);
                        const displayName = otherUserObj?.name || otherUserId || "User";
                        const displayImage = otherUserObj?.imageName || otherUserObj?.image;

                        return (
                            <NavLink
                                to={`directChat/${encodeURIComponent(c.chatId)}`}
                                key={c._id || index}
                                className={({ isActive }) =>
                                    `group relative flex items-center gap-3.5 p-3 rounded-2xl transition-all duration-300 ${isActive
                                        ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg shadow-blue-600/25'
                                        : 'hover:bg-slate-50 text-slate-700 hover:shadow-sm'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <span className="absolute -left-1 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-r-full " />
                                        )}

                                        <div className="relative shrink-0">
                                            {displayImage ? (
                                                <img
                                                    src={displayImage}
                                                    alt={displayName}
                                                    className="h-11 w-11 rounded-full object-cover shadow-sm"
                                                />
                                            ) : (
                                                <div className={`h-11 w-11 rounded-full flex items-center justify-center font-bold text-base shadow-inner ${isActive ? 'bg-white/20 text-white backdrop-blur-md' : 'bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-800'}`}>
                                                    {displayName ? displayName.charAt(0).toUpperCase() : "U"}
                                                </div>
                                            )}
                                            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h1 className="font-bold text-sm truncate tracking-wide">
                                                {displayName}
                                            </h1>
                                            <p className={`text-xs truncate mt-0.5 ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                                                {lastText || "Click to chat"}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </NavLink>
                        );
                    })
                ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
                            <MessageSquarePlus size={22} />
                        </div>
                        <p className="text-sm font-semibold text-slate-600">No conversations found</p>
                        <p className="text-xs text-slate-400 mt-1">Try searching with a different name</p>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Inbox;