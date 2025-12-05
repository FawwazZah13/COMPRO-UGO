import React, { useState, useEffect, useRef } from 'react';
import Produk1 from '../assets/images/produk1.jpg'
import Produk2 from '../assets/images/produk2.jpg'
import Produk3 from '../assets/images/produk3.jpg'

// CUSTOM HOOK: useInView (Dipertahankan untuk animasi scroll)
const useInView = (options) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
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

// Komponen Pembungkus Item Produk (untuk mengelola state klik individual)
const ProductItem = ({ image, title, price, sizeClass }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Fungsi untuk memicu toggle pada klik
    const toggleInfo = () => {
        setIsOpen(!isOpen);
    };

    // Kelas untuk mengontrol visibilitas overlay/teks
    const overlayClass = isOpen 
        ? 'opacity-100' // Tampilkan jika diklik
        : 'opacity-0';  // Sembunyikan jika tidak diklik (default)

    // Gabungkan kelas hover (untuk desktop) dengan kelas klik (untuk mobile)
    const combinedOverlayClass = `${overlayClass} group-hover:opacity-100`;

    return (
        <div
            className={`group relative ${sizeClass} bg-cover bg-center overflow-hidden cursor-pointer rounded-lg transition duration-300 transform hover:scale-[1.02]`}
            style={{ backgroundImage: `url(${image})` }}
            onClick={toggleInfo} // Tambahkan event handler onClick
        >
            {/* Overlay */}
            <div className={`absolute inset-0 bg-black/50 transition-all duration-300 ${combinedOverlayClass}`}></div>

            {/* Text on click/hover */}
            <div className={`absolute bottom-4 left-4 flex flex-col text-white transition-all duration-300 ${combinedOverlayClass}`}>
                <h2 className={`font-bold ${sizeClass.includes('md:min-h') ? 'text-xl' : 'text-lg'}`}>{title}</h2>
                <p className="text-sm">{price}</p>
                {/* Tambahkan hint untuk mobile */}
                {!isOpen && (
                     <p className="text-xs mt-1 bg-white/20 px-2 py-0.5 rounded-full lg:hidden">Ketuk untuk detail</p>
                )}
            </div>
        </div>
    );
};


const ProductPage = () => {
    const [titleRef, titleInView] = useInView({ threshold: 0.1 });
    const [gridRef, gridInView] = useInView({ threshold: 0.1 });

    const fadeClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10';


    return (
        <div className="py-10 bg-purple-900" id='product'>

            <div 
                ref={titleRef} 
                className={`text-center px-4 ${fadeClasses(titleInView)}`}
            >
                <h1 className="text-white md:text-4xl sm:text-2xl text-2xl font-bold mb-2">
                    PRODUK DAN <span className="text-amber-500">LAYANAN</span>
                </h1>
                <p className="text-white text-sm font-light max-w-xl mx-auto">
                    Lumpia dengan isian ubi ungu creamy yang diolah tanpa pengawet,
                    menghadirkan cita rasa yang unik dan memanjakan
                </p>
            </div>

            {/* Grid Produk Section (Terapkan Fade-In) */}
            <div 
                ref={gridRef} 
                className={`container mx-auto px-4 mt-10 ${fadeClasses(gridInView)}`}
            >
                <div className="grid md:grid-cols-2 grid-cols-1 gap-6">

                    {/* LEFT SIDE (2 ITEMS) */}
                    <div className="flex flex-col gap-6">

                        {/* PRODUK 1 */}
                        <ProductItem 
                            image={Produk1}
                            title="LUMPIA UBI UNGU ORIGINAL"
                            price="RP. 10.000 / 4PCS"
                            sizeClass="h-66"
                        />

                        {/* PRODUK 2 */}
                        <ProductItem 
                            image={Produk2}
                            title="LUMPIA UBI UNGU COKLAT"
                            price="RP. 10.000 / 4PCS"
                            sizeClass="h-66"
                        />
                    </div>

                    {/* RIGHT SIDE (BIG ITEM) */}
                    <ProductItem 
                        image={Produk3}
                        title="LUMPIA UBI UNGU KEJU"
                        price="RP. 10.000 / 4PCS"
                        sizeClass="h-66 md:h-full md:min-h-[360px]"
                    />
                </div>
            </div>
        </div>
    );
}

export default ProductPage;
