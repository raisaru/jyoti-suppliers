import { useState } from 'react';
import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/Feature.css";

import featureImage from "../../assets/img/feature/1.jpg";

function Feature() {
    return (
        <section className="feature-section">
            <div className="container">
                <h2 className="feature-title">Why Choose Jyoti Suppliers ?</h2>
                <div className="feature-row">
                    <div className="feature-left">
                        <img
                            src={featureImage}
                            alt="High-quality construction site materials layout"
                            className="feature-img"
                            width={500}
                            height={300}
                        />
                    </div>

                    <div className="feature-right">
                        <p className="feature-description">
                            We provide a full-service experience for genuine Panchakanya products, managing everything from high-grade material sourcing to expert installation for guaranteed durability.Whether for large-scale construction or home renovations, our extensive inventory of water tanks and piping systems ensures your project stays on schedule without delays.We collaborate with industry-leading sanitaryware and bathware brands to deliver high-performance, durable products designed to last a lifetime.Our team provides professional insights into plumbing and kitchen layouts, guiding you to select the most efficient materials for your specific project needs.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Feature;


