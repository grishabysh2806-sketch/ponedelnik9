
import React from 'react';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onAbout?: () => void;
  onHome?: () => void;
  onShop?: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang, onAbout, onHome, onShop }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-4 py-5 md:px-12 md:py-8 flex justify-between items-center transition-all duration-500">
      <div className="flex flex-col">
        <h1
          onClick={onHome}
          className={`text-xl md:text-2xl font-unbounded font-black tracking-tighter leading-none text-white ${onHome ? 'cursor-pointer' : ''}`}
        >
          ПОНЕДЕЛЬНИК
        </h1>
        <span className="text-[7px] md:text-[8px] tracking-[0.35em] md:tracking-[0.4em] font-unbounded text-white/60 mt-1 uppercase">
          DIGITAL MAGAZINE
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-12 text-[10px] font-unbounded tracking-[0.2em]">
        <button onClick={onShop} className="hover:text-white/60 transition-colors">SHOP</button>
        <button onClick={onAbout} className="hover:text-white/60 transition-colors">ABOUT</button>
      </nav>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setLang(lang === 'RU' ? 'EN' : 'RU')}
          className="w-10 h-10 md:w-10 md:h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-white transition-all text-[10px] font-unbounded font-bold"
        >
          {lang}
        </button>
        <button className="md:hidden w-10 h-10 flex flex-col justify-center items-end gap-1 px-2">
            <span className="w-6 h-[1px] bg-white"></span>
            <span className="w-4 h-[1px] bg-white"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
