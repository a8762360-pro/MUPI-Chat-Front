import { useEffect, useRef, useState } from 'react';
// import useAxiosSecure from '../../Hook/UseAxiosSeceure';
// import UseAuth from '../../Hook/UseAuth';
import { FaPaperPlane, FaRobot, FaBookOpen, FaTrash, FaCopy, FaCheck } from 'react-icons/fa';
import { Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import UseAuth from '../Hook/UseAuth';
import useAxiosSecure from '../Hook/UseAxiosSeceure';

const StudyBot = () => {
    const { user } = UseAuth();
    const axiosSecure = useAxiosSecure();

    const [messages, setMessages] = useState([
        {
            sender: 'ai',
            text: `আসসালামু আলাইকুম **${user?.name || 'Student'}**! 👋 আমি **MUPI Study AI**।\n\nপড়াশোনা, প্রোগ্রামিং বা ডিপ্লোমার যেকোনো জটিল টপিক সহজভাবে বুঝতে আমাকে প্রশ্ন করতে পারো। আজকে কোন বিষয় নিয়ে পড়বে?`,
            timestamp: new Date().toISOString()
        }
    ]);
    const [input, setInput] = useState("");
    const [subject, setSubject] = useState("General");
    const [isLoading, setIsLoading] = useState(false);
    const [copiedCode, setCopiedCode] = useState(null);
    const messagesEndRef = useRef(null);

    const subjects = [
        "General",
        "Programming (C / Python / JS)",
        "Web Development (MERN)",
        "Data Structure & Algorithm",
        "Database Management",
        "Computer Networking",
        "Mathematics & Physics"
    ];

    const quickPrompts = [
        "সহজ উদাহরণ দিয়ে বুঝিয়ে দাও 💡",
        "এই কোডের ভুল কোথায়? 🐛",
        "পরীক্ষার জন্য শর্ট নোট তৈরি করো 📝"
    ];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    const handleCopyCode = (codeText) => {
        navigator.clipboard.writeText(codeText);
        setCopiedCode(codeText);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const handleSend = async (e, customPrompt = null) => {
        if (e) e.preventDefault();
        const textToSend = customPrompt || input;
        if (!textToSend.trim() || isLoading) return;

        const userMsg = {
            sender: 'user',
            text: textToSend,
            timestamp: new Date().toISOString()
        };

        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        if (!customPrompt) setInput("");
        setIsLoading(true);

        try {
            const recentHistory = updatedMessages.slice(-6, -1);
            const res = await axiosSecure.post('/study-ai', {
                prompt: userMsg.text,
                subject: subject,
                history: recentHistory
            });

            const aiMsg = {
                sender: 'ai',
                text: res.data.reply,
                timestamp: new Date().toISOString()
            };

            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error("AI Error:", error);
            setMessages(prev => [...prev, {
                sender: 'ai',
                text: "দুঃখিত, নেটওয়ার্ক বা সার্ভার সমস্যার কারণে উত্তর দিতে পারছি না। একটু পর আবার চেষ্টা করো!",
                timestamp: new Date().toISOString()
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([{
            sender: 'ai',
            text: "চ্যাট ক্লিয়ার করা হয়েছে! নতুন কোনো টপিক নিয়ে প্রশ্ন করতে পারো। 📚",
            timestamp: new Date().toISOString()
        }]);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-5rem)] bg-gradient-to-b from-slate-50 to-slate-100/80 rounded-2xl shadow-xl overflow-hidden border border-slate-200/80">

            {/* Header */}
            <div className="bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3 z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
                            <FaRobot size={22} />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse"></span>
                    </div>
                    <div>
                        <h2 className="font-extrabold text-slate-800 text-base flex items-center gap-1.5">
                            MUPI Study AI
                            <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                                <Sparkles size={10} /> TUTOR
                            </span>
                        </h2>
                        <p className="text-xs text-slate-500 font-medium">Diploma Engineering Academic Assistant</p>
                    </div>
                </div>

                {/* Subject Selector & Clear Button */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-slate-100/90 hover:bg-slate-200/70 transition-colors px-3 py-2 rounded-xl border border-slate-200/80">
                        <FaBookOpen className="text-emerald-600" size={13} />
                        <select
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"
                        >
                            {subjects.map((sub, idx) => (
                                <option key={idx} value={sub}>{sub}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={clearChat}
                        title="Clear Conversation"
                        className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl border border-transparent hover:border-red-100 transition-all"
                    >
                        <FaTrash size={14} />
                    </button>
                </div>
            </div>

            {/* Chat Bubble Area */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
                {messages.map((msg, index) => {
                    const isMe = msg.sender === 'user';

                    return (
                        <div
                            key={index}
                            className={`flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                            {/* AI Avatar (Left) */}
                            {!isMe && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-sm mb-1">
                                    <FaRobot size={14} />
                                </div>
                            )}

                            {/* Message Bubble */}
                            <div className={`flex flex-col max-w-[82%] md:max-w-[72%] ${isMe ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`px-4 py-3 text-sm leading-relaxed shadow-sm ${
                                        isMe
                                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl rounded-br-xs shadow-emerald-600/15'
                                            : 'bg-white text-slate-800 border border-slate-200/80 rounded-2xl rounded-bl-xs'
                                    }`}
                                >
                                    {isMe ? (
                                        <p className="whitespace-pre-wrap break-words font-medium">{msg.text}</p>
                                    ) : (
                                        <div className="prose prose-sm max-w-none prose-p:my-1.5 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-slate-900">
                                            <ReactMarkdown
                                                components={{
                                                    code({ inline, className, children, ...props }) {
                                                        const codeString = String(children).replace(/\n$/, '');
                                                        return !inline ? (
                                                            <div className="my-3 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shadow-md">
                                                                <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-800/90 text-slate-300 text-[11px] font-mono">
                                                                    <span>Code Snippet</span>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleCopyCode(codeString)}
                                                                        className="flex items-center gap-1 hover:text-white transition-colors"
                                                                    >
                                                                        {copiedCode === codeString ? (
                                                                            <><FaCheck className="text-emerald-400" /> Copied</>
                                                                        ) : (
                                                                            <><FaCopy /> Copy</>
                                                                        )}
                                                                    </button>
                                                                </div>
                                                                <pre className="p-3.5 overflow-x-auto text-xs text-slate-100 font-mono leading-relaxed m-0">
                                                                    <code className={className} {...props}>
                                                                        {children}
                                                                    </code>
                                                                </pre>
                                                            </div>
                                                        ) : (
                                                            <code className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-md font-mono text-xs font-semibold" {...props}>
                                                                {children}
                                                            </code>
                                                        );
                                                    }
                                                }}
                                            >
                                                {msg.text}
                                            </ReactMarkdown>
                                        </div>
                                    )}
                                </div>

                                {/* Timestamp */}
                                <span className="text-[10px] text-slate-400 font-medium mt-1 px-1">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>

                            {/* User Avatar (Right) */}
                            {isMe && (
                                <div className="w-8 h-8 rounded-full overflow-hidden bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 shadow-sm mb-1">
                                    {user?.imageName || user?.photoURL ? (
                                        <img
                                            src={user?.imageName || user?.photoURL}
                                            alt="Me"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xs font-bold text-emerald-700">
                                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* AI Typing Bubble */}
                {isLoading && (
                    <div className="flex items-end gap-2.5 justify-start">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                            <FaRobot size={14} />
                        </div>
                        <div className="bg-white border border-slate-200/80 px-4 py-3.5 rounded-2xl rounded-bl-xs shadow-sm flex items-center gap-1.5">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions + Input Box */}
            <div className="bg-white border-t border-slate-200/80 px-4 pt-2.5 pb-3.5">
                {/* Quick Suggestion Bubbles */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2.5 scrollbar-none">
                    {quickPrompts.map((item, idx) => (
                        <button
                            key={idx}
                            type="button"
                            disabled={isLoading}
                            onClick={() => handleSend(null, item)}
                            className="shrink-0 text-xs font-medium bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200/80 hover:border-emerald-200 px-3 py-1.5 rounded-full transition-all disabled:opacity-50"
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Input Bar */}
                <form onSubmit={(e) => handleSend(e)} className="flex items-center gap-2.5">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Ask anything about ${subject}...`}
                        disabled={isLoading}
                        className="flex-1 bg-slate-100/90 border border-slate-200/80 outline-none py-3 px-4 rounded-2xl text-sm text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all disabled:opacity-60"
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 text-white p-3.5 rounded-2xl shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center shrink-0"
                    >
                        <FaPaperPlane size={15} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StudyBot;