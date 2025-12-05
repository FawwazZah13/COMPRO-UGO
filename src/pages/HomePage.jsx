import React, { useState, useEffect, useRef } from 'react'; // Tambahkan hook jika nanti ada animasi
import HeroVideo from '../assets/images/header.mp4' // Ganti nama import agar lebih jelas

const HomePage = () => {
    
    // Gunakan useInView hook untuk memicu animasi jika Anda ingin konten muncul setelah di-scroll
    // Saya akan tambahkan kembali useInView agar konsisten dengan komponen lain
    
    // =========================================================
    // CUSTOM HOOK: useInView (Ditempatkan di dalam file yang sama)
    // =========================================================
    const useInView = (options) => {
        const [isVisible, setIsVisible] = useState(false);
        const elementRef = useRef(null);

        useEffect(() => {
            const observer = new IntersectionObserver(([entry]) => {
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

    const [contentRef, contentInView] = useInView({ threshold: 0.1 });

    const slideUpClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10'; // Geser 10 unit ke bawah saat tersembunyi

    const iconHoverClasses = 
        "transition duration-300 ease-in-out " + 
        "hover:scale-100 " + 
        "hover:-translate-y-1 " + 
        "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; 

    const hoverShadowClass = "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; 
    
    return (
        <div className="homepage pt-20" id=''>
            {/* Hero Section Container */}
            <div className="hero relative w-full h-[calc(125vh-12rem)] rounded-b-[50px] overflow-hidden">
                <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover" src={HeroVideo} type="video/mp4"/>
                <div className="absolute inset-0 bg-black/45 rounded-b-[50px]"></div>
                <div 
                    ref={contentRef}
                    className={`relative z-50 text-center px-4 h-full flex flex-col justify-center items-center ${slideUpClasses(contentInView)}`}>
                    <h1 className="text-white md:text-6xl sm:text-6xl text-4xl font-bold mb-6">
                        MENYAMBUNG KEBAHAGIAAN DARI SETIAP GIGITAN
                    </h1>
                    <a href="#product">
                        <button type="button" className={`text-body bg-black/40 border-2 border-white hover:bg-purple-800 text-white font-bold rounded-full px-6 py-3 transition-all animate-float ${iconHoverClasses} ${hoverShadowClass}`}>
                            JELAJAHI LEBIH JAUH
                        </button>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default HomePage