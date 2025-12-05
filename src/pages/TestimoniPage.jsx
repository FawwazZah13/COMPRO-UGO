import React, { useState, useEffect, useRef } from 'react'; // <--- PERBAIKAN DI SINI
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";


import Produk1 from '../assets/images/produk1.jpg';
import Produk2 from '../assets/images/produk2.jpg';
import Produk3 from '../assets/images/produk3.jpg';
import Produk4 from '../assets/images/produk3.jpg';

const testimoniData = [
  {
    img: Produk1,
    name: "Casandra",
    text: "“Nanti aku order lagi yaa harus ada pokoknya“",
    rating: "★★★★★"
  },
  {
    img: Produk2,
    name: "Rizky",
    text: "“Rasanya unik dan creamy, benar-benar memanjakan lidah.“",
    rating: "★★★★☆"
  },
  {
    img: Produk3,
    name: "Fawwaz",
    text: "“Lumpianya fresh dan enak, recommended banget!“",
    rating: "★★★★★"
  },
  {
    img: Produk4,
    name: "Zahran",
    text: "“Lumpianya enak, recommended banget dehh!“",
    rating: "★★★★★"
  },
];

// Pastikan useState, useEffect, dan useRef sudah diimpor
const useInView = (options) => { 
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        // Mendefinisikan Intersection Observer
        const observer = new IntersectionObserver(([entry]) => {
            // Ketika elemen terlihat (isIntersecting adalah true)
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Hentikan observasi setelah terlihat agar animasi tidak terulang
                observer.unobserve(entry.target); 
            }
        }, options); 

        const currentElement = elementRef.current;
        
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [options]); 

    return [elementRef, isVisible];
};

const TestimoniPage = () => {

  const [titleRef, titleInView] = useInView({ threshold: 0.1 });
    
    // Kelas animasi Fade-In: turun dari atas (translate-y-10) dan menjadi terlihat (opacity-100)
    const fadeClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10';

  return (
    <div ref={titleRef} className={`py-10 ${fadeClasses(titleInView)}`} id='testimoni'>
      {/* Title */}
      <div className="text-center px-4 mb-12">
        <h1 className="text-white md:text-4xl sm:text-2xl text-2xl font-bold mb-2">
          TESTIMONI <span className="text-amber-500">UGO</span>
        </h1>
        <p className="text-white text-sm font-light max-w-xl mx-auto">
          Kami selalu ingin menjadi lebih baik! Berikan testimoni, kritik, atau saran Anda agar UGO bisa terus menghadirkan rasa terbaik.
        </p>
      </div>

      {/* Swiper */}
      <div className="container mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 1500 }}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimoniData.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="relative flex flex-col items-center bg-white rounded-2xl px-8 pt-16 pb-8 shadow-lg border-4 border-amber-500 mt-15 mb-15"> 
                {/* Foto */}
                <div className="absolute -top-14">
                  <div className="w-28 h-28 rounded-full border-4 border-amber-500 overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover" />
                  </div>
                </div>

                <p className="text-center text-black text-sm font-medium mb-10 mt-4">
                  {item.text}
                </p>

                <div className="absolute -bottom-5">
                  <div
                    className="rounded-lg px-6 py-2 border-2 border-amber-500 text-white text-center"
                    style={{ background: "linear-gradient(to bottom, #7336A3,#512D6D, #683095)" }}
                  >
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs mt-1">{item.rating}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TestimoniPage;