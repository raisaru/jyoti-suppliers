// Inside components/Home/AboutSection.jsx
import React, { useState } from "react";
import "../../styles/aboutSection.css";

export default function AboutSection() {
    const [count, setCount] = useState(0);
    const MIN_LIMIT = 0;
    const MAX_LIMIT = 20;

    return (
        <div className="aboutsection">
            <h2 className="about__title">Simple Counter (with Boundaries)</h2>
            <div className="about__wrapper">
                <button
                    onClick={() => setCount(prev => Math.max(prev - 1, MIN_LIMIT))}
                    disabled={count <= MIN_LIMIT}
                    className="about__btn"
                >
                    Decrement
                </button>
                <span className="about__count">{count}</span>
                <button
                    onClick={() => setCount(prev => Math.min(prev + 1, MAX_LIMIT))}
                    disabled={count >= MAX_LIMIT}
                    className="about__btn"
                >
                    Increment
                </button>
            </div>
        </div>
    )
}