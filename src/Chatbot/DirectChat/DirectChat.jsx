import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import useAxiosSecure from '../../Hook/UseAxiosSeceure';
import UseAuth from '../../Hook/UseAuth';
import { FaPaperPlane, FaImage, FaSmile } from 'react-icons/fa';
import Option from './Option/Option';

const DirectChat = () => {
    const { user } = UseAuth();
    // console.log(user._id)
    const axiosSecure = useAxiosSecure();
    const { chatId } = useParams();
    // console.log(chatId)

    const [ chatData, setChatData ] = useState(null);
    const [ messages, setMessages ] = useState([]);
    const [ newMessage, setNewMessage ] = useState("");
    const messagesEndRef = useRef(null)
    const [ friend, setFriend ] = useState([]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };



    useEffect(() => {
        scrollToBottom();
    }, [ messages ])

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const messageData = {
            senderEmail: user?.email,
            sms: newMessage,
            timestamp: new Date().toISOString()
        };

        axiosSecure.post(`/conversations/${chatId}/messages`, messageData)
            .then(res => {
                if (res.data.modifiedCount > 0 || res.status === 200) {
                    setMessages([ ...messages, messageData ]);
                    setNewMessage("");
                    window.dispatchEvent(new Event("inbox-updated"));
                    // console.log('data not post')
                }
            })
            .catch(err => {
                console.error("Error sending message:", err);
            });
    };

    // const handleDeleteMessage = (smsObj) => {
    //     setMessages(prev => prev.filter(m => m.timestamp !== smsObj.timestamp));
    //     console.log(smsObj)

    //     axiosSecure.delete(`/conversations/${chatData.chatId}/messages/${smsObj.timestamp}`)
    //         .then(res => {
    //             console.log("Message deleted successfully", res.data);
    //             window.dispatchEvent(new Event("inbox-updated"));
    //         })
    //         .catch(err => {
    //             console.error("Failed to delete message:", err);
    //         });
    // };

    useEffect(() => {
        axiosSecure.get(`/conversations/user/${chatId}`)
            .then(res => {
                console.log(res.data)
                setChatData(res.data);
                setMessages(res.data?.messages || []);
            })
            .catch(err => {
                console.error("Error fetching chat messages:", err);
            });

    }, [ chatId, axiosSecure ]);

    const otherUser = chatData?.participants?.find(p => p !== user?.idCard);
    console.log(otherUser)

    useEffect(() => {
        axiosSecure.get(`/users/friend/${otherUser}`)
            .then(res => {
                console.log(res.data);
                setFriend(res.data);
                // setMessages(res.data?.messages || []);
            })
            .catch(err => {
                console.error("Error fetching chat messages:", err);
            });
    }, [ otherUser, axiosSecure ])


    return (
        <div className="flex flex-col h-[calc(100vh-5rem)] bg-slate-50 rounded-2xl shadow-xl overflow-hidden border border-slate-200">

            {/* Chat Header */}
            <header className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full  text-white flex items-center justify-center font-bold text-lg shadow-inner">
                            <img onClick={() => document.getElementById('open_setting').showModal()} className='h-full w-full rounded-full' src={friend.imageName} alt={otherUser} />
                            <dialog id="open_setting" className=" modal">
                                <div className="modal-box bg-white">
                                    <Option friend={friend}></Option>
                                </div>
                            </dialog>

                        </div>
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800 text-sm md:text-base truncate max-w-xs">
                            {friend.name}
                        </h2>
                        <p className="text-xs text-emerald-600 font-medium">Active now</p>
                    </div>
                </div>
            </header>

            {/* Messages Body / Scroll Area */}
            <main className="flex-1 bg-gray-300 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
                {messages.length > 0 ? (
                    messages.map((msg, index) => {
                        const isMe = msg.senderEmail === user?.email;
                        // onchange(()=>())
                        return (
                            <div
                                key={index}
                                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                            >
                                {/* <div>
                                    {
                                        isMe && (
                                            <div>
                                                <button onClick={() => document.getElementById('smsRemove').showModal()} className='text-black m-2 text-2xl font-bold cursor-pointer  rounded-full'>:</button>
                                                <dialog id="smsRemove" className="modal">
                                                    <div className="modal-box flex flex-col">
                                                        <button onClick={() => handleDeleteMessage(msg)} className="font-bold cursor-pointer">Delete message everyone</button>
                                                        <button className="font-bold cursor-pointer">Remove message for you</button>
                                                    </div>
                                                    <form method="dialog" className="modal-backdrop">
                                                        <button>close</button>
                                                    </form>
                                                </dialog>
                                            </div>
                                        )
                                    }

                                </div> */}

                                <div className={`max-w-[70%] md:max-w-md px-4 py-3 rounded-2xl shadow-sm text-sm ${isMe
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
                                    }`}>
                                    <p className="break-words">{msg.sms}</p>
                                    <span className={`block text-[10px] mt-1 text-right ${isMe ? 'text-blue-100' : 'text-slate-400'}`}>
                                        {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                                    </span>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
                        <p className="text-sm font-semibold">No messages yet</p>
                        <p className="text-xs mt-1">Send a message to start conversation with {otherUser}</p>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </main>

            {/* Message Input Footer */}
            <form onSubmit={handleSendMessage} className="bg-white px-4 py-3 border-t border-slate-200 flex items-center gap-3">
                <button type="button" className="text-slate-400 hover:text-blue-600 transition-colors p-2">
                    <FaImage size={20} />
                </button>
                <button type="button" className="text-slate-400 hover:text-blue-600 transition-colors p-2 hidden sm:block">
                    <FaSmile size={20} />
                </button>

                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-100 border-none outline-none py-2.5 px-4 rounded-full text-sm text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all"
                />

                <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-full shadow-md transition-all flex items-center justify-center"
                >
                    <FaPaperPlane size={14} />
                </button>
            </form>
        </div>
    );
};

export default DirectChat;