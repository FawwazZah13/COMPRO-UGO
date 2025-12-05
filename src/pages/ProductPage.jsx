import React, { useState, useEffect, useRef } from 'react';
import Produk1 from '../assets/images/produk1.jpg'
import Produk2 from '../assets/images/produk2.jpg'
import Produk3 from '../assets/images/produk3.jpg'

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

const ProductPage = () => {
    const [titleRef, titleInView] = useInView({ threshold: 0.1 });
    
    const [gridRef, gridInView] = useInView({ threshold: 0.1 });

    const fadeClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10';


    return (
        <div className="py-10" id='product'>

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
                        <div
                            className="group relative h-66 bg-cover bg-center overflow-hidden cursor-pointer rounded-lg" // Tambahkan rounded-lg
                            style={{ backgroundImage: `url(${Produk1})` }}
                        >
                            {/* Efek Hover */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                            {/* Text on hover */}
                            <div className="absolute bottom-4 left-4 flex flex-col text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <h2 className="text-lg font-bold">LUMPIA UBI UNGU ORIGINAL</h2>
                                <p className="text-sm">RP. 10.000 / 4PCS</p>
                            </div>
                        </div>

                        {/* PRODUK 2 */}
                        <div
                            className="group relative h-66 bg-cover bg-center overflow-hidden cursor-pointer rounded-lg" // Tambahkan rounded-lg
                            style={{ backgroundImage: `url(${Produk2})` }}
                        >
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                            <div className="absolute bottom-4 left-4 flex flex-col text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <h2 className="text-lg font-bold">LUMPIA UBI UNGU COKLAT</h2>
                                <p className="text-sm">RP. 10.000 / 4PCS</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE (BIG ITEM) */}
                    <div
                        className="group relative h-66 md:h-full md:min-h-[360px] bg-cover bg-center overflow-hidden cursor-pointer rounded-lg" // Tambahkan rounded-lg
                        style={{ backgroundImage: `url(${Produk3})` }}
                    >
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                        <div className="absolute bottom-4 left-4 flex flex-col text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h2 className="text-xl font-bold">LUMPIA UBI UNGU KEJU</h2>
                            <p className="text-sm">RP. 10.000 / 4PCS</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ProductPage;