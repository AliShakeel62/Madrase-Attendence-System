import { useEffect, useState } from 'react';
import img_01 from "../assets/images/img_01.png"
const Preloader = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50 shadow-[0_0_50px_20px_rgba(0,100,0,0.2)]">
      <div className="text-center">
        <p className="arabic-text text-2xl md:text-3xl font-bold mb-6 animate-fade-in-out">
          صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ
        </p>
        <div className="flex flex-col items-center">
          <div className="w-26 h-26 rounded-full bg-green-100 flex items-center justify-center mb-4">
         <img src={img_01} alt=""/>
          </div>
          <h1 className="arabic-text text-3xl font-bold text-green-800">مدرسہ رضویہ</h1>
          <p className="text-green-700 mt-2">Madrasa Razvia</p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;