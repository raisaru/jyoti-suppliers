import { useState, useEffect } from "react";

function Scroll({ children }) {
    const [showTopBtn, setShowTopBtn] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const hero = document.querySelector(".hero");

            const heroHeight = hero?.offsetHeight || 0;
            const triggerPoint = heroHeight * 0.3;

            if (window.scrollY > triggerPoint) {
                setShowTopBtn(true);
            } else {
                setShowTopBtn(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {children}

            {showTopBtn && (
                <button
                    className="floating-btn"
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                >
                    Top
                </button>
            )}
        </>
    );
}

export default Scroll;