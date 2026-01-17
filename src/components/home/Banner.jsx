import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const banners = [
  "/images/banners/banner1.jpg",
  "/images/banners/banner2.jpg",
  "/images/banners/banner3.jpg",
];

const Banner = () => {
  return (
    <div className="max-w-7xl mx-auto my-6 px-2">
      <Swiper
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className="rounded-xl overflow-hidden shadow-lg"
      >
        {banners.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              {/* Image */}
              <img
                src={img}
                alt={`banner-${index}`}
                className="
                  w-full
                  h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px]
                  object-cover
                  transition-transform duration-700 ease-out
                  hover:scale-[1.02]
                "
              />

              {/* Subtle overlay for premium feel */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
