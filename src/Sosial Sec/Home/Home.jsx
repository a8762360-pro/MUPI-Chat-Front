import UseAuth from "../../Hook/UseAuth";


const Home = () => {
    const { user } = UseAuth();
    console.log(user)
  

    return (
        <div className="min-h-screen bg-stone-50 text-stone-800" style={{ fontFamily: "'Hind Siliguri', system-ui, sans-serif" }}>
            {/* Navbar */}

            {/* Hero */}
            <section className="mx-auto max-w-5xl px-5 py-20 text-center">
                <h1 className="text-4xl font-bold text-emerald-950 md:text-5xl">MUPI Circle এ স্বাগতম</h1>
                <p className="mx-auto mt-4 max-w-xl text-lg text-stone-600">
                    মুন্সীগঞ্জ পলিটেকনিক ইনস্টিটিউটের ছাত্র ও শিক্ষকদের নিজস্ব chat app।
                </p>
                <a href="/inbox" className="mt-8 inline-block rounded-xl bg-emerald-900 px-8 py-3 font-semibold text-white hover:bg-emerald-800">
                    শুরু করুন
                </a>
            </section>

           
        </div>
    );
};

export default Home;