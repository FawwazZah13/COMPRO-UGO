import React, { useState, useEffect, useRef } from 'react'; // <--- Import hook dasar React
import Faq from '../assets/images/faq.png';
import { ChevronDown } from 'lucide-react'; 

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

const initialQuestions = [
    {
        question: "Apa produk atau layanan utama yang ditawarkan UGO?",
        answer: "UGO menyediakan produk makanan ringan (dessert) kekinian dengan fokus pada rasa yang unik, creamy, dan segar, seperti lumpia manis dengan berbagai isian.",
        isOpen: false,
    },
    {
        question: "Apa yang membuat UGO unik?",
        answer: "Keunikan UGO terletak pada kombinasi resep tradisional dengan inovasi rasa modern, serta penggunaan bahan-bahan premium yang menjamin kualitas dan tekstur creamy yang disukai pelanggan.",
        isOpen: false,
    },
    {
        question: "Bagaimana cara melakukan pemesanan?",
        answer: "Anda dapat melakukan pemesanan melalui kontak kami (WhatsApp/Instagram/TikTok) atau mengunjungi toko fisik/stand terdekat kami. Detail pemesanan tersedia di halaman kontak.",
        isOpen: false,
    },
];

const QuestionPage = () => {
    const [faqs, setFaqs] = useState(initialQuestions);

    const [pageRef, pageInView] = useInView({ threshold: 0.1 }); 

    const toggleFaq = (index) => {
        setFaqs(faqs.map((faq, i) => {
            if (i === index) {
                return { ...faq, isOpen: !faq.isOpen };
            } else {
                return { ...faq, isOpen: false };
            }
        }));
    };

    const hoverShadowClass = "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; 
    
    const slideUpClasses = (isInView) => 
        isInView 
        ? 'opacity-100 translate-y-0 transition-all duration-1000 ease-out' 
        : 'opacity-0 translate-y-10'; // Geser 10 unit ke bawah saat tersembunyi

    return (
        <div className="py-10" id='faq'>
            <div 
                ref={pageRef} 
                className={`container mx-auto px-4 ${slideUpClasses(pageInView)}`}>
                <div className="flex flex-col lg:flex-row gap-10 items-start">
                    <div className="lg:w-3/5 w-full">
                        <h1 className="text-white md:text-4xl sm:text-4xl text-3xl font-bold mb-6 max-w-xl">
                            PERTANYAAN <span className="text-amber-500">PELANGGAN</span>
                        </h1>
                        <p className="text-white text-sm font-light max-w-xl mb-12">
                            Masih bingung tentang produk atau cara pemesanan? Kami sudah merangkum pertanyaan yang paling sering ditanyakan pelanggan UGO.
                        </p>
                        <div className="space-y-4">
                            {faqs.map((item, index) => (
                                <div key={index} className="py-4 border-b border-white/30">
                                    <div 
                                        className="flex justify-between items-center cursor-pointer"
                                        onClick={() => toggleFaq(index)}>
                                        <p className="text-white text-base font-medium">
                                            {item.question}
                                        </p>
                                        <ChevronDown 
                                            className={`text-white w-5 h-5 transition-transform duration-300 ${item.isOpen ? 'rotate-180' : 'rotate-0'}`} 
                                        />
                                    </div>
                                    {item.isOpen && (
                                        <div className="text-white/70 text-sm mt-2 pt-2 transition-all duration-300">
                                            {item.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`lg:w-2/5 hidden lg:block flex justify-center lg:justify-end mt-10 lg:mt-5`}>
                        <img 
                            src={Faq} 
                            alt="FAQ Icon" 
                            className={`w-full h-max-w-sm transition duration-300 ${hoverShadowClass} animate-float cursor-pointer`} 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QuestionPage;