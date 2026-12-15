import React from "react";
import "./Promos.css";
import arrow_left from "../../../../assets/images/arrow_left.png";
import banner from "../../../../assets/images/promo_banner.jpg";
import arrow_right from "../../../../assets/images/arrow_right.png";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Promos = ({ translations }) => {
  const banners = [
    { id: 1, image: banner },
    { id: 2, image: banner },
    { id: 3, image: banner },
    { id: 4, image: banner },
    { id: 5, image: banner },
  ];
  return (
    <div id="container_promos">
      <h2>{translations.promotions}</h2>
      <div className="promo_slider_wrapper">
        <button className="promo_prev">
          <img src={arrow_left} alt="Previous" />
        </button>
        <Swiper
          id="swiper"
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          navigation={{
            prevEl: ".promo_prev",
            nextEl: ".promo_next",
          }}
          loop={true}
          speed={1000}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id} className="banner">
              <img src={banner.image} alt={`Banner ${banner.id}`} />
            </SwiperSlide>
          ))}
        </Swiper>
        <button className="promo_next">
          <img src={arrow_right} alt="Next" />
        </button>
      </div>
    </div>
  );
};

export default Promos;
