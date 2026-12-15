import React from "react";
import "./Media.css";

import media_1 from "../../../../assets/images/media_1.jpg";
import media_2 from "../../../../assets/images/media_2.jpg";
import media_3 from "../../../../assets/images/media_3.jpg";
import arrow_left from "../../../../assets/images/arrow_left.png";
import arrow_right from "../../../../assets/images/arrow_right.png";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";

const Media = ({ translations }) => {
  const cards = [
    {
      id: 1,
      image: media_1,
      title: "mediaCardTitle",
      text: "mediaText",
      date: "22.10.2020",
    },
    {
      id: 2,
      image: media_2,
      title: "mediaCardTitle",
      text: "mediaText",
      date: "22.10.2020",
    },
    {
      id: 3,
      image: media_3,
      title: "mediaCardTitle",
      text: "mediaText",
      date: "22.10.2020",
    },
    {
      id: 4,
      image: media_2,
      title: "mediaCardTitle",
      text: "mediaText",
      date: "22.10.2020",
    },
    {
      id: 5,
      image: media_1,
      title: "mediaCardTitle",
      text: "mediaText",
      date: "22.10.2020",
    },
  ];
  return (
    <div className="media_section_wrapper">
      <div id="container_media">
        <h2 id="container_media_title">{translations.mediaTitle}</h2>
        <div id="media_cards_wrapper">
          <Swiper
            id="swiper_media"
            modules={[Navigation, Autoplay]}
            slidesPerView={3}
            spaceBetween={25}
            navigation={{
              prevEl: ".arrow_prev",
              nextEl: ".arrow_next",
            }}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
          >
            {cards.map((card) => (
              <SwiperSlide key={card.id}>
                <div className="media_card">
                  <img
                    className="img_media_card"
                    src={card.image}
                    width={358}
                    height={256}
                    alt={translations[card.title]}
                  />

                  <div className="media_card_content">
                    <h5 className="media_title">{translations[card.title]}</h5>

                    <div className="card__divider"></div>

                    <p className="media_text">{translations[card.text]}</p>

                    <p className="media_date">{card.date}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <button className="media_prev">
        <img
          src={arrow_left}
          className="arrow_prev"
          width={55}
          height={55}
          alt="ar"
        />
      </button>

      <button className="media_next">
        <img
          src={arrow_right}
          className="arrow_next"
          width={55}
          height={55}
          alt="ar"
        />
      </button>
    </div>
  );
};

export default Media;
