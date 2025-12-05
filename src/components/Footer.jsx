import React, { useState, useEffect, useRef } from 'react'; // <--- Import hook dasar React
import Tiktok from '../assets/images/tiktok.png'
import Instagram from '../assets/images/instagram.png'
import Whatsapp from '../assets/images/whatsapp.png'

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
// =========================================================

const Footer = () => {
    
    // Hook untuk seluruh konten footer (threshold 0.1 berarti muncul saat 10% terlihat)
    const [footerRef, footerInView] = useInView({ threshold: 0.1 });

    // Kelas animasi Slide-In dari Bawah (Mirip fade-in dari ProductPage)
    const slideUpClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10'; // Muncul dari bawah 10 unit

    // Definisi kelas untuk efek hover dan animasi (dipertahankan)
    const iconHoverClasses = 
        "transition duration-300 ease-in-out " + // Untuk transisi yang halus
        "hover:scale-120 " + // Efek membesar (mengambang sedikit)
        "hover:-translate-y-2 " + // Efek naik (mengambang)
        "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; // Cahaya ungu (#9333ea)

    return (
        // Tambahkan background ungu dan padding atas/bawah
        <div className="py-0 " id='footer'>
            {/* Terapkan ref dan animasi slide-up pada div container */}
            <div 
                ref={footerRef} 
                className={`container mx-auto px-4 ${slideUpClasses(footerInView)}`}
            >

                {/* Title */}
                <div className="text-center mb-10">
                    <h1 className="text-white md:text-4xl sm:text-2xl text-2xl font-bold mb-4">
                        HUBUNGI <span className="text-amber-500">SAYA</span>
                    </h1>
                    <p className="text-white text-sm font-light max-w-xl mx-auto">
                        Kami dengan senang hati membantu setiap kebutuhan Anda. 
                        Hubungi kami untuk pengalaman pelayanan yang lebih eksklusif, mulai dari pemesanan hingga konsultasi produk.
                    </p>
                </div>
            
                {/* Ikon Media Sosial */}
                <div className="flex justify-center items-center space-x-6 mb-16">
                    
                    {/* Tiktok */}
                    <a href="https://www.tiktok.com/@fwzzhrnn" className={`block ${iconHoverClasses}`} target='blank'>
                        <img src={Tiktok} alt="Tiktok" className='w-18 h-18 md:w-20 md:h-20 object-contain' />
                    </a>
                    
                    {/* Whatsapp */}
                    <a href="https://wa.me/6285894981176" className={`block ${iconHoverClasses}`}  target='blank'>
                        <img src={Whatsapp} alt="Whatsapp" className='w-18 h-18 md:w-20 md:h-20 object-contain' />
                    </a>
                    
                    {/* Instagram */}
                    <a href="https://www.instagram.com/fwzzhrnn/" className={`block ${iconHoverClasses}`}  target='blank'>
                        <img src={Instagram} alt="Instagram" className='w-18 h-18 md:w-20 md:h-20 object-contain' />
                    </a>
                </div>

                {/* Alamat */}
                <div className="text-center pt-8 mb-8 border-t border-white/20">
                    <p className="text-white text-sm font-light">
                        Alamat : Jl. Bitung Tengah, Desa Bitung Sari RT 03/RW 07 Kecamatan Ciawi, Kabupaten Bogor
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Footer;