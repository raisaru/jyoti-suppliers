import { useState, useEffect } from 'react';
import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/Count.css";

function CounterItem({ targetNumber, suffix, label }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = parseInt(targetNumber, 10);

        if (start === end) return;

        const totalDuration = 1500;
        const frameDuration = 1000 / 60; 
        const totalFrames = Math.round(totalDuration / frameDuration);
        let frame = 0;

        const counterInterval = setInterval(() => {
            frame++;

            const progress = frame / totalFrames;
            const currentCount = Math.round(end * progress);

            if (frame >= totalFrames) {
                setCount(end);
                clearInterval(counterInterval);
            } else {
                setCount(currentCount);
            }
        }, frameDuration);

        return () => clearInterval(counterInterval);
    }, [targetNumber]);

    return (
        <div className="count-item">
            <h3 className="count-number">
                {count}{suffix}
            </h3>
            <p>{label}</p>
        </div>
    );
}

function Count() {
    return (
        <div className="count-section">
            <div className="container">
                <h2 className="count-title">Our Achievements</h2>
                <div className="count-row">

                    <CounterItem targetNumber="7" suffix="+" label="Years of Experience" />
                    <CounterItem targetNumber="1000" suffix="+" label="Builders Trusted Us" />
                    <CounterItem targetNumber="100" suffix="+" label="Genuine Satisfaction" />

                </div>
            </div>
        </div>
    );
}

export default Count;