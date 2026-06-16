import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Hero from "../components/Home/Hero";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

// Updated imports mapping to the 9 Panchakanya Group products
import verticalTankImg from "../assets/img/product/1.jpg";
import horizontalTankImg from "../assets/img/product/2.jpg";
import grade304Img from "../assets/img/product/3.jpg";
import grade316Img from "../assets/img/product/4.jpg";
import tmtSteelImg from "../assets/img/product/5.jpg";
import hdpePipeImg from "../assets/img/product/6.jpg";
import cpvcPipeImg from "../assets/img/product/7.jpg";
import pprPipeImg from "../assets/img/product/8.jpg";
import pvcPipeImg from "../assets/img/product/9.jpg";

function PageProduct() {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Full product array synced with SingleProduct component IDs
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

  // Logic to show only the first 4 items initially, or all 9 items when toggled
  const visibleProducts = showAll ? products : products.slice(0, 6);

  return (
    <div>
      <Header />
      <Hero
        title="Our Products"
        description={
          <>
            Explore Panchakanya Group's premium infrastructure solutions—engineered for
            supreme durability, long operational lifespans, and high seismic resilience.
          </>
        }
        slides={[
          { id: 1, title: "" },
          { id: 2, title: "" }
        ]}
        // slides={[
        //   { id: 1, title: "Panchakanya Stainless Steel Water Tanks" },
        //   { id: 2, title: "Panchakanya Premium Piping & Steel Solutions" }
        // ]}
      />

      <div className="product-section">
        <div className="container" style={{ padding: "60px 20px" }}>
          <h2 className="product-title" style={{ textAlign: "center", marginBottom: "40px" }}>
            Our Product Range
          </h2>

          <div className="product-row" style={{
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "center"
          }}>
            {visibleProducts.map((product) => (
              <div
                className="product-item"
                key={product.id}
                style={{ width: "260px", marginBottom: "20px" }}
              >
                <div className="product-item-overlay">
                  <div className="product-image-wrapper" style={{ overflow: "hidden", borderRadius: "10px" }}>
                    <Link to={`/product/${product.id}`} className="product-image-overlay">
                      <img
                        src={product.image}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="product-image"
                        style={{
                          width: "100%",
                          height: "240px",
                          objectFit: "cover",
                          display: "block"
                        }}
                      />
                    </Link>
                  </div>
                  <h3 className="product-name" style={{
                    fontSize: "16px",
                    textAlign: "center",
                    marginTop: "15px",
                    fontWeight: "600",
                    lineHeight: "1.4"
                  }}>
                    {product.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Toggle Button for handling overflow of products */}
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "50px" }}>
            {products.length > 4 && (
              <button
                className="btn secondary-btn"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show Less" : "View All Products"}
              </button>
            )}

            <button
              className="btn"
              onClick={handleBackHome}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default PageProduct;