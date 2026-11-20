import { useEffect, useState } from 'react';
import useAxiosSecure from '../../Hook/UseAxiosSeceure';
import { FaCommentDots, FaSearch, FaUserPlus, FaUserCheck, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router';
import UseAuth from '../../Hook/UseAuth';
import { Bounce, toast, ToastContainer } from 'react-toastify';

const Friends = () => {
    const navigation = useNavigate();
    const { user } = UseAuth();
    const useAxious = useAxiosSecure();

    const [ allUsers, setAllUsers ] = useState([]);
    const [ searchTerm, setSearchTerm ] = useState("");
    const [ myFriend, setMyFriend ] = useState([]);
    const [ fndRequests, setFndRequests ] = useState([]);
    const [ busyId, setBusyId ] = useState(null);
    const [ meReq, setMeReq ] = useState([]);


    // চেক করবে এই ইউজারটা আমার friend list-এ আছে কি না
    const isAlreadyFriend = (targetUser) => {
        return myFriend.some((f) => {
            if (typeof f === "string") {
                return (
                    (Boolean(targetUser.email) && f === targetUser.email) ||
                    (Boolean(targetUser.idCard) && f === targetUser.idCard)
                );
            }
            return (
                (Boolean(targetUser.email) && (f.email === targetUser.email || f.friendEmail === targetUser.email)) ||
                (Boolean(targetUser.idCard) && f.idCard === targetUser.idCard) ||
                (Array.isArray(f.participants) && Boolean(targetUser.idCard) && f.participants.includes(targetUser.idCard))
            );
        });
    };

    // আমি এই ইউজারকে রিকোয়েস্ট পাঠিয়েছি কি না (পাঠালে ওই request অবজেক্টটা রিটার্ন করবে)
    const getSentRequestItem = (targetUser) => {
        if (!targetUser?.idCard && !targetUser?.email) return null;

        return meReq.find((reqItem) => {
            const matchesId =
                Array.isArray(reqItem.participants) &&
                Boolean(targetUser.idCard) &&
                reqItem.participants.includes(targetUser.idCard);

            const matchesEmail =
                Boolean(reqItem.chatId) &&
                Boolean(targetUser.email) &&
                reqItem.chatId.includes(targetUser.email);

            return matchesId || matchesEmail;
        }) || null;
    };

    // request অবজেক্ট থেকে অপর ইউজারের তথ্য বের করা
    const getRequestUser = (reqItem) => {
        const otherIdCard = Array.isArray(reqItem.participants)
            ? reqItem.participants.find((id) => id && id !== user?.idCard)
            : null;

        const foundUser = allUsers.find(
            (u) =>
                (otherIdCard && u.idCard === otherIdCard) ||
                (reqItem.chatId && reqItem.chatId.includes(u.email) && u.email !== user?.email)
        );

        return (
            foundUser || {
                name: otherIdCard || "User",
                email: reqItem.chatId || "",
                idCard: otherIdCard || "",
                imageName: "https://i.ibb.co/mR4qBvb/user.png",
            }
        );
    };

    const handleAddFriend = async (targetUser) => {
        if (!targetUser || !user?.idCard || !targetUser?.idCard) return;

        const chatID = `${user.email}_${targetUser.email}`;
        const newConvers = {
            chatId: chatID,
            participants: [ user.idCard, targetUser.idCard ],
            messages: []
        };

        try {
            setBusyId(targetUser.idCard);
            const res = await useAxious.post("http://localhost:3000/friendRequest", newConvers);
            const createdItem = res.data?._id
                ? res.data
                : { ...newConvers, _id: res.data?.insertedId || Date.now() };
            console.log(createdItem)
            setMeReq((prev) => [ ...prev, createdItem ]);

        } catch (err) {
            console.error("Error sending friend request:", err);
        } finally {
            setBusyId(null);
        }
    };

    // আমি যে রিকোয়েস্ট পাঠিয়েছি সেটা বাতিল (Cancel) করা
    const handleCancelSentRequest = async (reqItem, targetIdCard) => {
        console.log(reqItem)
        if (!reqItem?._id) return;

        try {
            setBusyId(targetIdCard || reqItem._id);
            await useAxious.delete(`http://localhost:3000/friendRequest/${user?.idCard}`);
            setMeReq((prev) => prev.filter((r) => r._id !== reqItem._id));
        } catch (err) {
            console.error("Error cancelling sent request:", err);
        } finally {
            setBusyId(null);
        }
    };

    // Request Accept করলে friend/conversation তৈরি হবে এবং incoming request লিস্ট থেকে সরে যাবে
    const handleAcceptRequest = async (reqItem) => {
        const reqUser = getRequestUser(reqItem);
        if (!user?.idCard || !reqUser?.idCard) return;

        const chatID = reqItem.chatId || `${user.email}_${reqUser.email}`;
        const convPayload = {
            chatId: chatID,
            participants: [ reqUser.idCard, user.idCard ],
            messages: []
        };

        try {
            setBusyId(reqItem._id);
            await useAxious.post("http://localhost:3000/conversations", convPayload);
            await useAxious.delete(`http://localhost:3000/friendRequest/${reqItem._id}`);

            setMyFriend((prev) => [ ...prev, convPayload ]);
            setFndRequests((prev) => prev.filter((r) => r._id !== reqItem._id));
            setMeReq((prev) => prev.filter((r) => r._id !== reqItem._id));
        } catch (err) {
            console.error("Error accepting friend request:", err);
        } finally {
            setBusyId(null);
        }
    };

    // Incoming Request Cancel / Reject করলে ডিলিট হয়ে লিস্ট থেকে সরে যাবে
    const handleCancelRequest = async (reqId) => {
        try {
            setBusyId(reqId);
            await useAxious.delete(`http://localhost:3000/friendRequest/${reqId}`);
            setFndRequests((prev) => prev.filter((r) => r._id !== reqId));
        } catch (err) {
            console.error("Error cancelling friend request:", err);
        } finally {
            setBusyId(null);
        }
    };

    const handlePeopleMassege = async (people) => {
        if (!user?.email || !people) return;

        // friend লিস্টে না থাকলে sms পাঠানো যাবে না
        if (!isAlreadyFriend(people)) {
            alert("আগে Friend লিস্টে রাখো, তারপর মেসেজ পাঠাতে পারবে!");
            return;
        }

        const chatId = `${user?.email}_${people?.email}`;

        const data = {
            chatId: chatId,
            participants: [ user.idCard, people.idCard ],
            messages: []
        };

        try {
            const res = await useAxious.post("/conversations", data);
            console.log("Chat response:", res.data);
            navigation(`/inbox/directChat/${data.chatId}`);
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

        if (user?.idCard) {
            useAxious.get(`/conversations/${user?.idCard}`)
                .then(res => {
                    if (Array.isArray(res.data)) {
                        setMyFriend(res.data);
                    }
                })
                .catch(err => console.error("Error fetching conversations:", err));

            useAxious.get(`http://localhost:3000/friendRequest/${user.idCard}`)
                .then(res => {
                    if (Array.isArray(res.data)) {
                        setFndRequests(res.data);
                    }
                })
                .catch(err => console.error("Error fetching friend requests:", err));

            useAxious.get(`http://localhost:3000/friendRequest/me/${user.idCard}`)
                .then(res => {
                    if (Array.isArray(res.data)) {
                        setMeReq(res.data);
                    }
                })
                .catch(err => console.error("Error fetching sent requests:", err));
        }
    }, [ useAxious, user?.idCard ]);

    const filteredUsers = allUsers.filter(u =>
        u.email !== user?.email &&
        (
            u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email?.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            {/* Top Bar: Title & Search */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-3xl py-3 font-bold text-gray-800">
                        All  Peoples
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-medium">
                            {myFriend.length} Friends
                        </span>
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-full font-medium">
                            {meReq.length} Sent Requests
                        </span>
                        <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full font-medium">
                            {fndRequests.length} Incoming Requests
                        </span>
                    </div>
                </div>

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

            {/* Facebook Style Incoming Friend Requests Section */}
            {fndRequests.length > 0 && (
                <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800">
                            Friend Requests <span className="text-blue-600">({fndRequests.length})</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {fndRequests.map((reqItem) => {
                            const reqUser = getRequestUser(reqItem);
                            const isBusy = busyId === reqItem._id;

                            return (
                                <div
                                    key={reqItem._id}
                                    className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                                >
                                    <div className="h-36 w-full bg-gray-200 overflow-hidden relative">
                                        <img
                                            src={reqUser.imageName || reqUser.image || "https://i.ibb.co/mR4qBvb/user.png"}
                                            alt={reqUser.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                                            Request
                                        </span>
                                    </div>

                                    <div className="p-3 flex flex-col flex-grow justify-between gap-3">
                                        <div>
                                            <h3 className="font-semibold text-gray-900 text-sm truncate">
                                                {reqUser.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 truncate">
                                                {reqUser.email}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-1.5">
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() => handleAcceptRequest(reqItem)}
                                                className="btn btn-xs bg-blue-600 hover:bg-blue-700 text-white border-none rounded-md font-semibold w-full"
                                            >
                                                {isBusy ? "Processing..." : "Confirm"}
                                            </button>

                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() => handleCancelRequest(reqItem._id)}
                                                className="btn btn-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border-none rounded-md font-semibold w-full"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Grid Cards */}
            <h1 className='text-2xl font-bold py-2 text-gray-800'>All People</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => {
                        const isFriend = isAlreadyFriend(u);
                        const sentReqItem = !isFriend ? getSentRequestItem(u) : null;
                        const isBusy = busyId === u.idCard || (sentReqItem && busyId === sentReqItem._id);

                        return (
                            <div
                                key={u._id || u.email}
                                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200 overflow-hidden flex flex-col justify-between group"
                            >
                                {/* Profile Image */}
                                <div className="h-40 w-full bg-gray-200 relative overflow-hidden">
                                    <img
                                        src={u.imageName || u.image || "https://i.ibb.co/mR4qBvb/user.png"}
                                        alt={u.name || "User"}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                    />
                                    {/* {isFriend && (
                                        <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                                            Friend
                                        </span>
                                    )} */}
                                    {/* {!isFriend && sentReqItem && (
                                        <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                                            Requested
                                        </span>
                                    )} */}
                                </div>

                                {/* Info & Buttons Body */}
                                <div className="p-3 flex flex-col justify-between flex-grow gap-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-sm truncate">
                                            {u.name || u.email?.split('@')[ 0 ]}
                                        </h3>
                                        <p className="text-xs text-gray-500 truncate">
                                            {u.email}
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-col gap-1.5 mt-2">
                                        {isFriend ? (
                                            <button
                                                type="button"
                                                disabled
                                                className="btn btn-xs bg-gray-100 text-black border-none rounded-md font-semibold gap-1.5 w-full"
                                            >
                                                <FaUserCheck className="text-xs" /> Friends
                                            </button>
                                        ) : sentReqItem ? (
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() => handleCancelSentRequest(sentReqItem, u.idCard)}
                                                className="btn btn-xs bg-rose-100 hover:bg-rose-200 text-rose-700 border-none rounded-md font-semibold gap-1.5 w-full"
                                            >
                                                {/* <FaTimes className="text-xs" /> */}
                                                {isBusy ? "Cancelling..." : "Cancel Request"}
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={isBusy}
                                                onClick={() => handleAddFriend(u)}
                                                className="btn btn-xs bg-blue-600 hover:bg-blue-200 hover:text-black border-none rounded-md font-semibold gap-1.5 w-full"
                                            >
                                                <FaUserPlus className="text-xs" />
                                                {isBusy ? "Sending..." : "Add Friend"}
                                            </button>
                                        )}

                                        <button
                                            type="button"
                                            disabled={!isFriend}
                                            onClick={() => handlePeopleMassege(u)}
                                            className={`btn btn-xs border-none rounded-md font-semibold gap-1.5 w-full ${isFriend
                                                ? "bg-gray-200 hover:bg-gray-300 text-gray-800"
                                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                }`}
                                        >
                                            <FaCommentDots className="text-xs" />
                                            Message
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-400">
                        No users found!
                    </div>
                )}
            </div>
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
        </div>
    );
};

export default Friends;