import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/Hero.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Hero = ({ title, description, slides }) => {
    const imageModules = import.meta.glob('../../assets/img/bg/*.{png,jpg}', { eager: true });
    const images = Object.values(imageModules).map((mod) => mod.default);

    return (
        <section className="hero">

            <div className="hero-content">
                <p className="hero-title">{title}</p>
                <p className="hero-description">{description}</p>
            </div>

            <div className="hero-swiper-wrapper">
                <Swiper
                    modules={[Pagination, Autoplay, Navigation]}
                    className="hero-swiper"
                    spaceBetween={50}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 1000000, disableOnInteraction: false }}
                    loop={true}
                    navigation={true}
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide key={slide.id}>
                            <div
                                style={{
                                    backgroundColor: '#222',
                                    height: '70vh',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    color: '#fff',
                                    fontSize: '24px',
                                    fontWeight: 'bold',
                                    borderRadius: '0',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {images[index] && (
                                    <img
                                        src={images[index]}
                                        alt={slide.title}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            zIndex: 1,
                                            filter: 'brightness(0.7)',
                                            maskImage: 'linear-gradient(to left, black 30%, transparent 100%)',
                                        }}
                                    />
                                )}

                                <span style={{ position: 'relative', zIndex: 2 }}>
                                    {slide.title}
                                </span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </section>
    );
};

export default Hero;