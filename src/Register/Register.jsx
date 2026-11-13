import React, { useContext, useState } from "react";
import { FiEye, FiEyeOff, FiUserPlus, FiCheckCircle } from "react-icons/fi";
import { FaGraduationCap, FaChalkboardTeacher } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../AuthContext/AuthContext";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import mupiLogo from "../assets/mupi.webp";
import "react-toastify/dist/ReactToastify.css";

const DEPARTMENTS = [
    "Computer Science & Technology",
    "Civil Technology",
    "Electrical Technology",
    "Electronics Technology",
    "Mechanical Technology",
    "Power Technology",
    "Electro Medical Technology",
];

const SEMESTERS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

const inputCls =
    "w-full rounded-2xl border border-stone-200 bg-stone-50/50 px-4 py-3 text-sm font-medium text-stone-800 outline-none transition-all duration-300 placeholder:text-stone-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10";

const Field = ({ label, id, children }) => (
    <div>
        <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
            {label}
        </label>
        {children}
    </div>
);

const Register = () => {
    const [status, setStatus] = useState("student");
    const [show, setShow] = useState(false);
    const [agree, setAgree] = useState(false);
    const [error, setError] = useState("");
    const { createUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!agree) {
            const errMsg = "অবশ্যই নিয়মাবলীতে সম্মত হন।";
            setError(errMsg);
            toast.error(errMsg);
            return;
        }

        const role = status;
        const name = e.target.name.value;
        const idCard = e.target.id.value;
        const image = e.target.image.value;
        const department = e.target.department.value;
        const semester = status === "student" ? e.target.semester?.value : "";
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirmpassword = e.target.confirm.value;

        if (password !== confirmpassword) {
            const errMsg = "Password matching করেনি!";
            setError(errMsg);
            toast.error(errMsg);
            return;
        }

        const newUserData = {
            name,
            email,
            password,
            role,
            idCard,
            imageName: image,
            department,
            semester,
        };

        // Firebase account creation
        createUser(email, password)
            .then((res) => {
                const user = res.user;

                if (user) {
                    toast.success("Firebase account successfully created!");

                    const userFullData = {
                        uid: user.uid,
                        ...newUserData,
                        createdAt: new Date(),
                    };

                    // Send user data to backend database
                    axios
                        .post("http://localhost:3000/users", userFullData)
                        .then(() => {
                            toast.success("Data saved successfully!");
                            e.target.reset();
                            setAgree(false);
                            navigate("/inbox");
                        })
                        .catch((err) => {
                            console.error("Database Save Error:", err);
                            const errMsg = "Database error: " + err.message;
                            setError(errMsg);
                            toast.error(errMsg);
                        });
                }
            })
            .catch((err) => {
                console.error("Firebase Auth Error:", err);
                const errMsg = "Account creation failed: " + err.message;
                setError(errMsg);
                toast.error(errMsg);
            });
    };

    const roles = [
        { key: "student", label: "Student", icon: FaGraduationCap },
        { key: "teacher", label: "Teacher", icon: FaChalkboardTeacher },
    ];

    const perks = [
        "Department group এ সবার সাথে কথা বলুন",
        "Notice সবার আগে পান",
        "শিক্ষকদের সাথে সরাসরি যোগাযোগ",
    ];

    return (
        <div
            className="flex justify-center  to-emerald-50/30 text-stone-800"
            style={{ fontFamily: "'Hind Siliguri', system-ui, sans-serif" }}
        >
            

            {/* Right: Registration Form Container */}
            <section className="flex w-full items-center justify-center p-4 sm:p-8 lg:w-[560px] lg:shrink-0">
                <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-stone-200/80 rounded-3xl shadow-xl shadow-stone-200/50 p-6 sm:p-8">
                    
                    {/* Mobile Logo */}
                    <div className="mb-6 flex items-center gap-3 lg:hidden">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 font-bold text-amber-400 text-base shadow-sm">
                            M
                        </div>
                        <p className="font-bold leading-tight text-sm text-emerald-950">
                            Munshigonj Polytechnic
                            <span className="block text-xs font-normal text-stone-500">
                                Institute Chat
                            </span>
                        </p>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-emerald-950">
                        Account খুলুন
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm text-stone-500 font-medium">
                        কয়েকটা তথ্য দিলেই হয়ে যাবে।
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        {/* Role Toggle Selector */}
                        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-stone-100 p-1">
                            {roles.map(({ key, label, icon: Icon }) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setStatus(key)}
                                    className={`flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                                        status === key
                                            ? "bg-white text-emerald-900 shadow-sm"
                                            : "text-stone-500 hover:text-stone-700"
                                    }`}
                                >
                                    <Icon size={15} />
                                    {label}
                                </button>
                            ))}
                        </div>

                        <Field label="Full Name" id="name">
                            <input
                                id="name"
                                required
                                name="name"
                                autoComplete="name"
                                placeholder="Enter your full name"
                                className={inputCls}
                            />
                        </Field>

                        <Field
                            label={status === "student" ? "Roll Number" : "Teacher ID"}
                            id="id"
                        >
                            <input
                                id="id"
                                required
                                name="id"
                                placeholder={
                                    status === "student" ? "Enter your roll number" : "Enter your ID"
                                }
                                className={inputCls}
                            />
                        </Field>

                        <Field label="Photo URL" id="image">
                            <input
                                type="text"
                                placeholder="Enter photo URL"
                                required
                                id="image"
                                name="image"
                                className={inputCls}
                            />
                        </Field>

                        <div className={`grid gap-4 ${status === "student" ? "sm:grid-cols-2" : ""}`}>
                            <Field label="Department" id="department">
                                <select id="department" name="department" className={inputCls}>
                                    {DEPARTMENTS.map((d) => (
                                        <option key={d} value={d}>
                                            {d}
                                        </option>
                                    ))}
                                </select>
                            </Field>

                            {status === "student" && (
                                <Field label="Semester" id="semester">
                                    <select id="semester" name="semester" className={inputCls}>
                                        {SEMESTERS.map((s) => (
                                            <option key={s} value={s}>
                                                {s} Semester
                                            </option>
                                        ))}
                                    </select>
                                </Field>
                            )}
                        </div>

                        <Field label="Email Address" id="email">
                            <input
                                id="email"
                                required
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="Enter your email"
                                className={inputCls}
                            />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Password" id="password">
                                <div className="relative">
                                    <input
                                        required
                                        id="password"
                                        name="password"
                                        type={show ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Password"
                                        className={`${inputCls} pr-10`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShow(!show)}
                                        aria-label={show ? "Hide password" : "Show password"}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
                                    >
                                        {show ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                                    </button>
                                </div>
                            </Field>

                            <Field label="Confirm Password" id="confirm">
                                <input
                                    required
                                    id="confirm"
                                    name="confirm"
                                    type={show ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Confirm password"
                                    className={inputCls}
                                />
                            </Field>
                        </div>

                        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs font-medium text-stone-600">
                            <input
                                required
                                type="checkbox"
                                checked={agree}
                                onChange={(e) => setAgree(e.target.checked)}
                                className="mt-0.5 h-4 w-4 rounded border-stone-300 accent-emerald-900 cursor-pointer"
                            />
                            <span>আমি institute এর chat ব্যবহারের নিয়মাবলীতে সম্মত।</span>
                        </label>

                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl bg-red-50 border border-red-100 px-4 py-2.5 text-xs font-semibold text-red-600"
                            >
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-950 py-3.5 font-bold text-white shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:bg-emerald-900 hover:shadow-xl hover:shadow-emerald-950/30 active:scale-[0.99] cursor-pointer"
                        >
                            <FiUserPlus size={18} />
                            <span>Account খুলুন</span>
                        </button>
                    </form>

                    <p className="mt-6 text-center text-xs sm:text-sm font-medium text-stone-500">
                        আগে থেকেই account আছে?{" "}
                        <NavLink
                            to="/login"
                            className="font-bold text-emerald-800 hover:underline transition-colors"
                        >
                            Log in করুন
                        </NavLink>
                    </p>
                </div>
            </section>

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
            />
        </div>
    );
};

export default Register;