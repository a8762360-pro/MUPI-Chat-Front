import React, { useState } from 'react';

const DeleteSms = ({ messages, user, handleDeleteMessage, otherUser, messagesEndRef }) => {
    const [selectedMsg, setSelectedMsg] = useState(null);

    const openModal = (msg) => {
        setSelectedMsg(msg);
        document.getElementById('smsRemove')?.showModal();
    };

    const closeModal = () => {
        document.getElementById('smsRemove')?.close();
        setSelectedMsg(null);
    };

    const onConfirmDeleteEveryone = () => {
        if (!selectedMsg) return;
        handleDeleteMessage(selectedMsg);
        closeModal();
    };

    return (
        <main className="flex-1 bg-gray-300 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
            {messages.length > 0 ? (
                messages.map((msg, index) => {
                    const isMe = msg.senderEmail === user?.email;

                    return (
                        <div
                            key={msg._id || msg.timestamp || index}
                            className={`flex items-center ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                            {isMe && (
                                <button
                                    type="button"
                                    onClick={() => openModal(msg)}
                                    className="text-black m-2 text-2xl font-bold cursor-pointer rounded-full px-2 hover:bg-black/10"
                                >
                                    :
                                </button>
                            )}

                            <div
                                className={`max-w-[70%] md:max-w-md px-4 py-3 rounded-2xl shadow-sm text-sm ${
                                    isMe
                                        ? 'bg-blue-600 text-white rounded-br-none'
                                        : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
                                }`}
                            >
                                <p className="break-words">{msg.sms}</p>
                                <span
                                    className={`block text-[10px] mt-1 text-right ${
                                        isMe ? 'text-blue-100' : 'text-slate-400'
                                    }`}
                                >
                                    {msg.timestamp
                                        ? new Date(msg.timestamp).toLocaleTimeString([], {
                                              hour: '2-digit',
                                              minute: '2-digit'
                                          })
                                        : 'Just now'}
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

            {/* Single Modal outside the map loop */}
            <dialog id="smsRemove" className="modal">
                <div className="modal-box flex flex-col gap-3">
                    <h3 className="font-bold text-base text-gray-800">Delete message?</h3>
                    {selectedMsg && (
                        <p className="">
                            {/* "{selectedMsg.sms}" */}
                        </p>
                    )}
                    <button
                        type="button"
                        onClick={onConfirmDeleteEveryone}
                        className="btn btn-sm btn-error text-white font-bold cursor-pointer"
                    >
                        Delete message everyone
                    </button>
                    <button
                        type="button"
                        onClick={closeModal}
                        className="btn btn-sm btn-ghost font-bold cursor-pointer"
                    >
                        Remove message for you
                    </button>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button type="submit" onClick={() => setSelectedMsg(null)}>close</button>
                </form>
            </dialog>

            <div ref={messagesEndRef} />
        </main>
    );
};

export default DeleteSms;