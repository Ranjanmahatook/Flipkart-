import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const offerBanners = [
  "/images/product-banners/offer1.jpg",
  "/images/product-banners/offer2.jpg",
  "/images/product-banners/offer3.jpg",
];

const OfferBanner = () => {
  return (
    <div className="max-w-7xl mx-auto mt-10 mb-6 px-4">
      <Swiper
        slidesPerView={1}
        loop
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className="rounded-xl overflow-hidden shadow-lg"
      >
        {offerBanners.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`offer-${index}`}
              className="
                w-full
                h-[150px] sm:h-[260px] md:h-[400px]
                object-cover
              "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default OfferBanner;
