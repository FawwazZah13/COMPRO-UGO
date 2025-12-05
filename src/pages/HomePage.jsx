import HeroImage from '../assets/images/header.jpg'

const HomePage = () => {
  
  const iconHoverClasses = 
        "transition duration-300 ease-in-out " + // Untuk transisi yang halus
        "hover:scale-100 " + // Efek membesar (mengambang sedikit)
        "hover:-translate-y-1 " + // Efek naik (mengambang)
        "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; // Cahaya ungu (#9333ea)

  const hoverShadowClass = "hover:drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]"; // Menggunakan warna amber/kuning (sesuai tema) atau ungu yang lebih jelas
 
  return (
    <div className="homepage pt-20" id=''>
      {/* Hero Section */}
    <div
      className="hero relative w-full h-[calc(125vh-12rem)] bg-cover bg-center flex items-center justify-center rounded-b-[50px]"
      style={{ backgroundImage: `url(${HeroImage})` }}  >
      {/* Overlay tipis */}
      <div className="absolute inset-0 bg-black/45 rounded-b-[50px]"></div>
        <div className="relative z-50 text-center px-4">
          <h1 className="text-white md:text-6xl sm:text-6xl text-4xl font-bold mb-6">
            MENYAMBUNG KEBAHAGIAAN DARI SETIAP GIGITAN
          </h1>
          <a href="#product">
            <button
              type="button"
              className={`text-body bg-black/40  border-2 border-white hover:bg-purple-800 text-white font-bold rounded-full px-6 py-3 transition-all animate-float ${iconHoverClasses, hoverShadowClass}`}
            >
              JELAJAHI LEBIH JAUH
            </button>
          </a>
        </div>
      </div>
    </div>
  )
}

export default HomePage
