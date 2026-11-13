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
    // console.log(allUsers)
    const [searchTerm, setSearchTerm] = useState("");
    const axiosSeceure = useAxiosSecure();
    const [freiendId, setFriendID] = useState("");

    useEffect(() => {
        if (!user?.email) return;

        // Fetch Groups
        axiosSeceure.get(`/allGroups/user/${user?.email}`)
            .then(res => {
                setGroups(res.data);
            })
            .catch(err => {
                console.error("Error fetching user groups:", err);
            });

        // Fetch Direct Conversations
        axiosSeceure.get(`/conversations/${user?.idCard}`)
            .then(res => {
                setConvers(res.data);
                console.log(res.data)
            })
            .catch(err => {
                console.error("Error fetching conversations:", err);
            });

        axiosSeceure.get("/users")
            .then(res => {
                setAllUsers(res.data);
                console.log(res.data)
            })
            .catch(err => {
                console.error("Error fetching all users:", err);
            });
    }, [user,  axiosSeceure]);

    const filteredGroups = groups.filter(group =>
        group.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredConversations = convers.filter(c => {
        const otherUserEmail = c.participants?.find(email => email !== user?.email);
      
        // setFriendID(otherUserEmail)
        const otherUserObj = allUsers.find(u => u.email === otherUserEmail);
        const displayName = otherUserObj?.name || otherUserEmail || "";
        
        return displayName.toLowerCase().includes(searchTerm.toLowerCase()) || 
               otherUserEmail?.toLowerCase().includes(searchTerm.toLowerCase());
    });
    // console.log(otherUserEmail)

    return (
        <aside className="h-[calc(100vh-5rem)] max-h-screen bg-white flex flex-col rounded-2xl backdrop-blur-xl p-4 shadow-xl shadow-slate-100 transition-all overflow-hidden">

            {/* Header Section */}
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
                <Profile></Profile>
            </div>

            {/* Search Box */}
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

            {/* List Container (Groups & Direct Chats combined in scroll) */}
            <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 hover:scrollbar-thumb-slate-300 pr-1">

                {/* 1. Groups Section */}
                {filteredGroups.length > 0 && (
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Groups</p>
                        <div className="space-y-2">
                            {filteredGroups.map((d, index) => (
                                <NavLink
                                    to={`chating/${encodeURIComponent(d.groupId)}`}
                                    key={d._id || index}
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
                                                <span className="absolute -left-1 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-r-full shadow-sm" />
                                            )}

                                            <div className="relative shrink-0">
                                                <div>
                                                    <img className='h-10 w-10 rounded-full object-cover' src={d.photo} alt="" />
                                                </div>
                                                <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h1 className="font-bold text-sm truncate capitalize tracking-wide">
                                                    {d.name}
                                                </h1>
                                                <p className={`text-xs truncate mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                                                    Click to open conversation
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                )}

                {/* 2. Direct Messages (DM) Section */}
                {filteredConversations.length > 0 && (
                    <div className="mt-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Direct Messages</p>
                        <div className="space-y-2">
                            {filteredConversations.map((c, index) => {
                                // নিজের ইমেইল বাদ দিয়ে অপর ইউজারের ইমেইল বের করা
                                const otherUserEmail = c.participants?.find(idCard => idCard !== user?.idCard);
                                
                                const otherUserObj = allUsers.find(u => u.idCard === otherUserEmail);
                                const displayName = otherUserObj?.name || otherUserObj?.name || otherUserEmail?.split('@')[0];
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
                                                    <span className="absolute -left-1 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-r-full shadow-sm" />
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
                                                        Click to chat
                                                    </p>
                                                </div>
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Empty State if nothing found */}
                {filteredGroups.length === 0 && filteredConversations.length === 0 && (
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