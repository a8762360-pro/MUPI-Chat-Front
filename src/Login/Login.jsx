import React, { useState, useContext } from "react";
import {
    Eye,
    EyeOff,
    LogIn,
    Sparkles,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../AuthContext/AuthContext";
import { Bounce, toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
    const [show, setShow] = useState(false);
    const [error, setError] = useState("");
    const { EmailPassLogin } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(""); // রিসেট এরর

        const email = e.target.email.value;
        const password = e.target.password.value;

        if (!email || !password) {
            setError("Email and Password are required!");
            return;
        }

        EmailPassLogin(email, password)
            .then((res) => {
                const user = res.user;

                toast.success("Your login was successful!", {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "light",
                    transition: Bounce,
                });

                setTimeout(() => {
                    navigate("/inbox");
                }, 1500);
            })
            .catch((err) => {
                console.error(err);
                setError(err.message);
                toast.error(err.message || "Failed to log in!");
            });
    };

    return (
        <div
            className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-stone-50 to-emerald-50/30 p-4 text-stone-800"
            style={{ fontFamily: "'Hind Siliguri', system-ui, sans-serif" }}
        >
            {/* Login Card Container */}
            <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-stone-200/80 rounded-3xl shadow-xl shadow-stone-200/50 p-8 sm:p-10 transition-all">
                
                {/* Brand / Header Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                        <Sparkles size={13} className="animate-pulse" />
                        <span>Institute Portal</span>
                    </div>
                    
                    <h1 className="text-3xl font-black tracking-tight text-emerald-950">
                        Welcome Back
                    </h1>
                    <p className="mt-1.5 text-sm text-stone-500 font-medium">
                        আপনার institute account দিয়ে লগইন করুন।
                    </p>
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    
                    {/* Email Field */}
                    <div>
                        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-600">
                            Email Address
                        </label>
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            className="w-full rounded-2xl border border-stone-200 bg-stone-50/50 px-4 py-3.5 text-sm font-medium text-stone-800 outline-none transition-all duration-300 placeholder:text-stone-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-stone-600">
                                Password
                            </label>
                            <a
                                href="#"
                                className="text-xs font-semibold text-emerald-700 hover:underline transition-colors"
                            >
                                পাসওয়ার্ড ভুলে গেছেন?
                            </a>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={show ? "text" : "password"}
                                placeholder="Enter your password"
                                className="w-full rounded-2xl border border-stone-200 bg-stone-50/50 py-3.5 pl-4 pr-12 text-sm font-medium text-stone-800 outline-none transition-all duration-300 placeholder:text-stone-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"
                            />
                            <button
                                type="button"
                                onClick={() => setShow(!show)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
                            >
                                {show ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Error Alert Message */}
                    {error && (
                        <div
                            role="alert"
                            className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-xs font-semibold text-red-600 animate-shake"
                        >
                            {error}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-900 py-4 font-bold text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:bg-emerald-800 hover:shadow-xl hover:shadow-emerald-900/30 active:scale-[0.99] cursor-pointer"
                    >
                        <LogIn size={18} />
                        <span>Log In</span>
                    </button>
                </form>

                {/* Footer Register Link */}
                <p className="mt-8 text-center text-sm font-medium text-stone-500">
                    নতুন User?{" "}
                    <NavLink
                        to="/register"
                        className="font-bold text-emerald-700 hover:underline transition-colors"
                    >
                        Account খুলুন
                    </NavLink>
                </p>
            </div>

            {/* Toast Container */}
            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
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

export default Login;