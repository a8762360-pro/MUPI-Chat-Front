import  { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hook/UseAxiosSeceure';
import {  FaCommentDots, FaSearch } from 'react-icons/fa';
import UseAuth from '../../Hook/UseAuth';
import { useNavigate } from 'react-router';

const Friends = () => {
    const navigation = useNavigate();
    const { user } = UseAuth();
    const useAxious = useAxiosSecure();

    const [allUsers, setAllUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const handlePeopleMassege = async (people) => {
        console.log(people.email)
        if (!user?.email || !people) return;

        //  const sortedEmails = [user.email, people.email].sort();
        const chatId =  `${user?.email}_${people?.email}`;
        console.log(chatId)

        const data = {
            chatId: chatId,
            participants: [user.idCard, people.idCard],
            messages: [] // প্রথমে খালি রাখা ভালো, অথবা প্রথম মেসেজ রাখতে পারেন
        };

        try {
            const res = await useAxious.post("/conversations", data);
            console.log("Chat response:", res.data);

            
            navigation(`/inbox/directChat/${data.chatId}`);
            console.log(`inbox/directChat/${chatId}`)
        } catch (err) {
            console.error("Error opening chat:", err);
        }
    };

    useEffect(() => {
        useAxious.get("/users")
            .then(res => {
                setAllUsers(res.data);
            })
            .catch(err => console.error("Error fetching users:", err));
    }, [useAxious]);

    const filteredUsers = allUsers.filter(u =>
        u.email !== user?.email && ( // নিজের প্রোফাইল ফ্রেন্ডস লিস্টে যেন না দেখায়
            u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email?.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            {/* Top Bar: Title & Search */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800">People You May Know</h1>

                <div className="relative w-full sm:w-80">
                    <input
                        type="text"
                        placeholder="Search People..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input text-black input-sm input-bordered w-full rounded-full pl-9 bg-gray-100 focus:bg-white transition-all text-sm"
                    />
                    <FaSearch className="absolute left-3 top-2.5 text-gray-400 text-xs" />
                </div>
            </div>

            {/* Facebook Style Grid Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => (
                        <div
                            key={u._id || u.email}
                            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200 overflow-hidden flex flex-col justify-between"
                        >
                            {/* Profile Image */}
                            <div className="h-40 w-full bg-gray-200 relative overflow-hidden">
                                <img
                                    src={u.imageName || u.image || "https://i.ibb.co/mR4qBvb/user.png"}
                                    alt={u.name || "User"}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Info & Buttons Body */}
                            <div className="p-3 flex flex-col justify-between flex-grow gap-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm truncate">
                                        {u.name || u.displayName || u.email?.split('@')[0]}
                                    </h3>
                                    <p className="text-xs text-gray-500 truncate">
                                        {u.email}
                                    </p>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col gap-1.5 mt-2">
                                    {/* <button
                                        onClick={() => console.log("Add friend:", u.email)}
                                        className="btn btn-xs bg-blue-100 hover:bg-blue-200 text-blue-700 border-none rounded-md font-semibold gap-1.5 w-full lowercase first-letter:uppercase"
                                    >
                                        <FaUserPlus className="text-xs" /> Add Friend
                                    </button> */}

                                    <button
                                        onClick={() => handlePeopleMassege(u)}
                                        className="btn btn-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border-none rounded-md font-semibold gap-1.5 w-full lowercase first-letter:uppercase"
                                    >
                                        <FaCommentDots className="text-xs" /> Message
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-400">
                        No users found!
                    </div>
                )}
            </div>
        </div>
    )
}


export default Friends;