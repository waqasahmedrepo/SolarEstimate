import React, { useState, useEffect } from "react";
import { FiSun, FiMoon, FiArrowLeft } from "react-icons/fi";
import "./App.css";

const monthNames = { /* your existing month names */ };
const translations = { /* your existing translations */ };

// Move your existing `App()` function here but rename it:
function EstimatorTool({ darkMode, setDarkMode, lang, setLang }) {

    const [lang, setLang] = useState("en");
    const [darkMode, setDarkMode] = useState(
        () => window.matchMedia("(prefers-color-scheme: dark)").matches
    );


    const [mode, setMode] = useState(null);
    const [values, setValues] = useState(Array(12).fill(""));
    const [total, setTotal] = useState(null);
    const [capacity, setCapacity] = useState(null);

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




            {/* ✅ Always show header */}
            <header className="header">
                <div className="header-left">
                    {mode && (
                        <button className="back-btn" onClick={() => setMode(null)}>
                            <FiArrowLeft size={18} />
                        </button>
                    )}
                    <div className="title">SolPower</div>
                </div>
                <div className="controls">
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
                </div>
            </header>

            {/* ✅ Start screen (no mode selected) */}
            {!mode && (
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
            )}

            {mode === "month" && (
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
            )}

            {mode === "appliance" && (
                <main className="appliance-placeholder">
                    <h2>⚙ {translations[lang].applianceWise} calculator coming soon!</h2>
                </main>
            )}

            {/* ✅ Always show footer */}
            <footer className="footer">© 2025 SolPower. All rights reserved.</footer>
        </div>
    );
}

export default EstimatorTool;
