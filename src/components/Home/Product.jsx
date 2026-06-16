import { useState, useEffect } from 'react';
import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/Product.css";
import { Link } from 'react-router-dom';

// Image imports mapping cleanly to the full 9 product catalog
import verticalTankImg from "../../assets/img/product/1.jpg";
import horizontalTankImg from "../../assets/img/product/2.jpg";
import grade304Img from "../../assets/img/product/3.jpg";
import grade316Img from "../../assets/img/product/4.jpg";
import tmtSteelImg from "../../assets/img/product/5.jpg";
import hdpePipeImg from "../../assets/img/product/6.jpg";
import cpvcPipeImg from "../../assets/img/product/7.jpg";
import pprPipeImg from "../../assets/img/product/8.jpg";
import pvcPipeImg from "../../assets/img/product/9.jpg";

function Product() {
    const [showAll, setShowAll] = useState(false);
    const [visibleLimit, setVisibleLimit] = useState(4); // Default to 4 for desktop

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;

            if (width <= 767) {
                // Mobile screens
                setVisibleLimit(4);
            } else if (width <= 991) {
                // Tablet screens (between 768px and 991px)
                setVisibleLimit(3);
            } else {
                // Desktop screens (992px and above)
                setVisibleLimit(4);
            }
        };

        // Run on initial mount
        handleResize();

        // Set up event listener for window resizing
        window.addEventListener('resize', handleResize);

        // Clean up event listener on component unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Authentic Panchakanya Group product list
    const products = [
        { id: 1, name: "Panchakanya Vertical Stainless Steel Tank", image: verticalTankImg },
        { id: 2, name: "Panchakanya Horizontal Stainless Steel Tank", image: horizontalTankImg },
        { id: 3, name: "Panchakanya SS 304 Grade Series", image: grade304Img },
        { id: 4, name: "Panchakanya Premium SS 316 Grade Series", image: grade316Img },
        { id: 5, name: "Panchakanya 500D TMT Steel Rebars", image: tmtSteelImg },
        { id: 6, name: "Panchakanya High-Density Polyethylene (HDPE) Pipes", image: hdpePipeImg },
        { id: 7, name: "Panchakanya Chlorinated Polyvinyl Chloride (CPVC) Pipes", image: cpvcPipeImg },
        { id: 8, name: "Panchakanya Polypropylene Random Copolymer (PPR) Piping", image: pprPipeImg },
        { id: 9, name: "Panchakanya Rigid PVC Pipes & Drainage Fittings", image: pvcPipeImg }
    ];

    return (
        <>
            <section className="product-section">
                <div className="container">
                    <h2 className="product-title">Our Products</h2>
                    <div className="product-row">
                        {products.map((product, index) => {
                            // Dynamically determine if this item should be hidden based on the current breakpoint limit
                            const isExtraItem = index >= visibleLimit;

                            return (
                                <div
                                    className={`product-item ${isExtraItem && !showAll ? 'hidden-product' : ''}`}
                                    key={product.id}
                                >
                                    <div className="product-item-overlay">
                                        <div className="product-item-overlay__image-wrapper">
                                            <Link to={`/product/${product.id}`} className="product-item-overlay__image-link">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    width={200}
                                                    height={200}
                                                    className="product-item-overlay__image"
                                                />
                                            </Link>
                                        </div>
                                        <h3 className="product-item-overlay__name">{product.name}</h3>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* The button only renders if there are more products than the current responsive layout limit */}
                    {products.length > visibleLimit && (
                        <div className="product-btn">
                            <button
                                className="btn"
                                onClick={() => setShowAll(!showAll)}
                            >
                                {showAll ? "Show Less" : "View More"}
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

export default Product;