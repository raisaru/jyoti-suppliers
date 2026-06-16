import { useState } from 'react';
import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/Accordion.css";

function Accordion() {
    const [activeIndex, setActiveIndex] = useState(null);

    const handleToggle = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const faqData = [
        {
            question: "Do you offer professional installation services?",
            answer: "Yes, we provide expert installation insights and can recommend certified plumbers and technicians to ensure your piping and sanitaryware are installed correctly for long-term durability."
        },
        {
            question: "Can I get a customized quote for a large construction project?",
            answer: "Certainly! For large-scale residential or commercial projects, we offer special bulk pricing and personalized consultations. Please visit our showroom in Damak or contact us via phone for a detailed estimate."
        },
        {
            question: "What is the warranty period for your products?",
            answer: "Warranties vary by product and brand. For instance, Panchakanya water tanks and pipes come with their standard manufacturer warranty. We ensure all warranty cards are provided at the time of purchase."
        },
        {
            question: "Do you provide plumbing and kitchen layout consultation?",
            answer: "Yes, our team provides professional guidance on selecting the most efficient materials and designing layouts that optimize water pressure and space for your kitchen and bathroom."
        },
        {
            question: "What are your showroom's opening hours?",
            answer: "Our showroom in Damak-5, Amdaroad is open from 9:00 AM to 6:30 PM, Sunday through Friday. We are happy to assist you with all your hardware needs during these hours."
        }
    ];

    return (
        <section className="accordion-section">
            <div className="container">
                <h2 className="accordion-title">Frequently Asked Questions</h2>
                <div className="accordion">
                    {faqData.map((item, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div key={index} className={`accordion-item ${isOpen ? 'active' : ''}`}>
                                <button
                                    className="accordion-question"
                                    onClick={() => handleToggle(index)}
                                    aria-expanded={isOpen}
                                >
                                    {item.question}
                                    <span className="accordion-icon">
                                        {isOpen ? '−' : '+'}
                                    </span>
                                </button>
                                <div className={`accordion-ans ${isOpen ? 'open' : ''}`}>
                                    <div className="accordion-ans-content">
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Accordion;