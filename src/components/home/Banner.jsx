import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const banners = [
  "/images/banners/banner1.jpg",
  "/images/banners/banner2.jpg",
  "/images/banners/banner3.jpg",
];

const Banner = () => {
  return (
    <div className="max-w-7xl mx-auto my-4">
      <Swiper
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
      >
        {banners.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`banner-${index}`}
              className="w-full h-[500px] object-cover rounded"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
