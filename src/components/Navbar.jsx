import logo from '../assets/images/logo.png'
import language from '../assets/images/language.png'
import { useEffect, useState } from 'react';

const Navbar = () => {

const [show, setshow] = useState(false);
const [scroll, setScroll] = useState(false);

const handleClick = () => {
  setshow(!show);
}

let menuActive = show ? "left-0" : "-left-full";

useEffect(() => {
  window.addEventListener("scroll", () => {
    if(window.scrollY > 3) {
      setScroll(true);
      setshow(false);
    }else {
      setScroll(false);
    }
  });
});

let scrollActive = scroll ? "py-4 bg-white shadow" : "py-4 bg-purple-50";

 const iconHoverClasses = 
        "transition duration-300 ease-in-out " + // Untuk transisi yang halus
        "hover:drop-shadow-[0_0_15px_rgba(139,92,246,0.9)]";

  return (
    <div className={`navbar fixed w-full transition-all z-99 ${scrollActive}`}>
      <div className="container mx-auto px-4">
        <div className="navbar-box flex items-center justify-between">
          <div className="logo">
           <img src={logo} alt="" className='sm:w-full w-auto'/>
           </div>
            <ul className={`flex lg:gap-15 md:static md:flex-row md:shadow-none md:bg-transparent md:w-auto md:h-full md:translate-y-0 md:text-black md:p-0 md:m-0 md:transition-none gap-8 
            fixed ${menuActive} top-1/2 -translate-y-1/2 flex-col px-8 py-6 rounded shadow-slate-300 bg-purple-100 font-bold transition-all`}>
              <li className={`flex items-center gap-3 ${iconHoverClasses}`}>
                <i className="ri-home-2-line text-3cl md:hidden block"></i>
                <a href="" className='font-bold opacity-75'>BERANDA</a>
              </li>
                <li className={`flex items-center gap-3 ${iconHoverClasses}`}>
                <i className="ri-shopping-bag-line text-3cl md:hidden block"></i>
                <a href="#product" className='font-bold opacity-75'>PRODUK</a>
              </li>
                <li className={`flex items-center gap-3 ${iconHoverClasses}`}>
                <i className="ri-information-line text-3cl md:hidden block"></i>
                <a href="#testimoni" className='font-bold opacity-75'>TENTANG</a>
              </li>
               <li className={`flex items-center gap-3 ${iconHoverClasses}`}>
                <i className="ri-information-line text-3cl md:hidden block"></i>
                <a href="#faq" className='font-bold opacity-75'>FAQ</a>
              </li>
               <li className={`flex items-center gap-3 ${iconHoverClasses}`}>
                <i className="ri-phone-line text-3cl md:hidden block"></i>
                <a href="#footer" className='font-bold opacity-75'>HUBUNGI SAYA</a>
              </li>
            </ul>
            <div className="social flex items-center gap-2">
              {/* <img src={language} alt=""/> */}
              <a href="" className='bg-purple-600 px-5 py-2 rounded-full text-white font-normal hover:bg-purple-500 transition-all'><i className="ri-global-line"></i> INDONESIA</a>
              <i className="ri-menu-3-line text-3xl md:hidden block" onClick={handleClick}></i></div>
          </div>
        </div>
      </div>
  )
}

export default Navbar
