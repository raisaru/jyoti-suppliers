import { useState } from 'react';
import Header from "../common/Header";
import "../../styles/header.css";
import "../../styles/SlideSwiper.css";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

const imageModules = import.meta.glob('../../assets/img/hero/*.{png,jpge}', { eager: true });
const images = Object.values(imageModules).map((mod) => mod.default);

function SlideSwiper() {
    return (
        <section className="slide-swiper">
            <style>
                {`
                    .slide-swiper .swiper-wrapper {
                        transition-timing-function: linear !important;
                    }
                        .slide-swiper .slide-swiper-wrapper {
                        pointer-events: none !important;
                        user-select: none !important;
                    }
                `}
            </style>

            <Swiper
                modules={[Autoplay, FreeMode]}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false
                }}
                loop={true}
                loopAddBlankSlides={true}
                freeMode={{
                    enabled: true,
                    momentum: false,
                }}
                speed={5000}
                allowTouchMove={false}
                className="slide-swiper-wrapper"


                slidesPerView={2.2}
                spaceBetween={8}

                breakpoints={{
                    576: {
                        slidesPerView: 3.2,
                        spaceBetween: 10,
                    },
                    992: {
                        slidesPerView: 4.5,
                        spaceBetween: 12,
                    }
                }}
            >
                {images.map((imgSrc, index) => (
                    <SwiperSlide key={index} className="slide-swiper-slide">
                        <img src={imgSrc} alt={`Slide ${index + 1}`} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default SlideSwiper;