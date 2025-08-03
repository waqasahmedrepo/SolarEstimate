// ✅ Full Combined App.jsx with Estimator Logic + Routing + Global Dark Mode & Language Toggle

import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon, FiArrowLeft } from "react-icons/fi";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import FAQs from "./pages/FAQs";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Footer from "./Footer";
import "./App.css";

const monthNames = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ur: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"],
};


const translations = {
    en: {
        title: "Enter 12 Monthly Units",
        submit: "Submit",
        unitsLabel: "Annual Units Consumption",
        capacityLabel: "Estimated Capacity",
        selectTitle: "Select Calculation Type",
        monthWise: "📅 Month-wise",
        applianceWise: "⚡ Appliance-based",
    },
    ur: {
        title: "ماہانہ یونٹس داخل کریں",
        submit: "جمع کریں",
        unitsLabel: "سالانہ یونٹس کا استعمال",
        capacityLabel: "تخمینی صلاحیت",
        selectTitle: "طریقہ انتخاب کریں",
        monthWise: "📅 ماہانہ حساب",
        applianceWise: "⚡ آلات کے حساب سے",
    },
};

function App() {
    const [darkMode, setDarkMode] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
    const [lang, setLang] = useState("en");
    const [mode, setMode] = useState(null);
    const [values, setValues] = useState(Array(12).fill(""));
    const [total, setTotal] = useState(null);
    const [capacity, setCapacity] = useState(null);
    const location = useLocation();

    useEffect(() => {
        document.body.className = darkMode ? "dark" : "";
        renderBackground();
    }, [darkMode]);

    const handleInput = (i, val) => {
        const updated = [...values];
        updated[i] = val;
        setValues(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const sum = values.reduce((acc, val) => acc + (parseFloat(val) || 0), 0);
        const cap = (sum / 1460).toFixed(2);
        setTotal(sum);
        setCapacity(cap);
    };

    const renderBackground = () => {
        const bg = document.getElementById("background");
        if (!bg) return;
        bg.innerHTML = "";
        for (let i = 0; i < 30; i++) {
            const el = document.createElement("div");
            el.className = darkMode ? "star" : "sun";
            el.style.top = `${Math.random() * 100}%`;
            el.style.left = `${Math.random() * 100}%`;
            el.style.animationDuration = `${10 + Math.random() * 20}s`;
            bg.appendChild(el);
        }
    };

    return (
        <div className="app">
            <div className="background" id="background" />

            <header className="header">
                <div className="header-left">
                    {mode && location.pathname === "/estimator" && (
                        <button className="back-btn" onClick={() => setMode(null)}>
                            <FiArrowLeft size={18} />
                        </button>
                    )}
                    <div className="title">SolPower</div>
                </div>

                <nav className="controls">
                    {/*<Link to="/" className="toggle-btn">Home</Link>*/}
                    <Link to="/estimator" className="toggle-btn">Estimator</Link>
                    <Link to="/how-it-works" className="toggle-btn">How It Works</Link>
                    {/*<Link to="/faqs" className="toggle-btn">FAQs</Link>*/}
                    {/*<Link to="/blog" className="toggle-btn">Blog</Link>*/}
                    <Link to="/contact" className="toggle-btn">Contact</Link>

                    <button
                        className="toggle-btn"
                        onClick={() => setLang(lang === "en" ? "ur" : "en")}
                    >
                        {lang === "en" ? "اردو" : "EN"}
                    </button>

                    <div
                        className="switch-wrapper"
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        <div className={`switch ${darkMode ? "on" : ""}`}>
                            {darkMode ? <FiMoon size={18} /> : <FiSun size={18} />}
                        </div>
                    </div>
                </nav>
            </header>

            <Routes>
                <Route path="/" element={<Home lang={lang} />} />

                <Route
                    path="/estimator"
                    element={
                        !mode ? (
                            <div className="mode-select">
                                <h2>{translations[lang].selectTitle}</h2>
                                <div className="mode-options">
                                    <button onClick={() => setMode("month")} className="mode-btn">
                                        {translations[lang].monthWise}
                                    </button>
                                    <button onClick={() => setMode("appliance")} className="mode-btn">
                                        {translations[lang].applianceWise}
                                    </button>
                                </div>
                            </div>
                        ) : mode === "month" ? (
                            <main className={`main ${lang === "ur" ? "rtl" : ""}`}>
                                <h2>{translations[lang].title}</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="inputs">
                                        {monthNames[lang].map((month, i) => (
                                            <input
                                                key={i}
                                                type="number"
                                                placeholder={month}
                                                value={values[i] || ""}
                                                onChange={(e) => handleInput(i, e.target.value)}
                                            />
                                        ))}
                                    </div>
                                    <button type="submit" className="submit-btn">
                                        {translations[lang].submit}
                                    </button>
                                </form>

                                {total !== null && (
                                    <div className="results">
                                        <div className="item">
                                            <span>⚡</span>
                                            <div>
                                                <div>{translations[lang].unitsLabel}</div>
                                                <div className="value">{total} units</div>
                                            </div>
                                        </div>
                                        <div className="item">
                                            <span>🔋</span>
                                            <div>
                                                <div>{translations[lang].capacityLabel}</div>
                                                <div className="value green">{capacity} kW</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </main>
                        ) : (
                            <main className="appliance-placeholder">
                                <h2>⚙ {translations[lang].applianceWise} calculator coming soon!</h2>
                            </main>
                        )
                    }
                />

                <Route path="/how-it-works" element={<HowItWorks lang={lang} />} />
                <Route path="/faqs" element={<FAQs lang={lang} />} />
                <Route path="/blog" element={<Blog lang={lang} />} />
                <Route path="/contact" element={<Contact lang={lang} />} />
            </Routes>

            <Footer />
        </div>
    );
}

export default App;
