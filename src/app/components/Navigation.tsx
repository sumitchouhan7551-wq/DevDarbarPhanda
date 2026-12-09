import { useState, useEffect } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../i18n';
 
export function Navigation() { 
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t, toggle, lang } = useLang();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on Escape and stop the page scrolling behind the open menu
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    // wait for the body scroll-lock to release before scrolling
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const navItems = [
    { id: 'home', icon: '🏠', label: t('होम', 'Home') },
    { id: 'about', icon: '🙏', label: t('परिचय', 'About') },
    { id: 'history', icon: '📜', label: t('इतिहास', 'History') },
    { id: 'temple', icon: '🛕', label: t('मंदिर', 'Temple') },
    { id: 'aarti', icon: '🪔', label: t('आरती', 'Aarti') },
    { id: 'events', icon: '🎉', label: t('आयोजन', 'Events') },
    { id: 'gallery', icon: '🖼️', label: t('गैलरी', 'Gallery') },
    { id: 'location', icon: '📍', label: t('स्थान', 'Location') },
    { id: 'contact', icon: '📞', label: t('संपर्क', 'Contact') },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-gradient-to-b from-black/50 to-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">ॐ</span>
              </div>
              <div>
                <p className={`text-xl font-bold ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
                  {t('देव दरबार फंदा', 'Dev Darbar Phanda')}
                </p>
                <p className={`text-sm ${isScrolled ? 'text-orange-500' : 'text-orange-200'}`}>
                  {t('देवनारायण भगवान', 'Devnarayan Bhagwan')}
                </p>
              </div>
            </motion.div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Switch language"
                className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border transition-colors ${
                  isScrolled
                    ? 'border-orange-500 text-orange-600 hover:bg-orange-50'
                    : 'border-white/70 text-white hover:bg-white/20'
                }`}
              >
                <Languages size={16} />
                {lang === 'hi' ? 'English' : 'हिन्दी'}
              </button>

              <button
                onClick={() => setIsOpen(true)}
                aria-label={t('मेनू खोलें', 'Open menu')}
                aria-expanded={isOpen}
                className={`p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Slide-in menu (all screen sizes) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-5 h-20 flex items-center justify-between">
                <span className="text-lg font-bold">{t('मेनू', 'Menu')}</span>
                <button onClick={() => setIsOpen(false)} aria-label={t('मेनू बंद करें', 'Close menu')}>
                  <X size={26} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center gap-3 w-full text-left px-6 py-3.5 text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                  >
                    <span className="text-xl">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="p-4 border-t text-center text-sm text-orange-600">
                {t('जय देवनारायण भगवान की 🙏', 'Jai Devnarayan Bhagwan Ki 🙏')}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
