import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Menu, X, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../i18n';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t, toggle, lang } = useLang();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Inner pages have a white background, so keep the bar solid there
  const solid = isScrolled || pathname !== '/';

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsOpen(false);
      };

      window.addEventListener('keydown', onKey);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      return () => {
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = prevOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  // Opens a separate page instead of scrolling
  const go = (to: string) => {
    setIsOpen(false);
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      navigate(to);
      scrollTimerRef.current = null;
    }, 50);
  };

  const navItems = [
    { to: '/', icon: '🏠', label: t('होम', 'Home') },
    { to: '/about', icon: '🙏', label: t('परिचय', 'About') },
    { to: '/history', icon: '📜', label: t('इतिहास', 'History') },
    { to: '/temple', icon: '🛕', label: t('मंदिर', 'Temple') },
    { to: '/aarti', icon: '🪔', label: t('आरती', 'Aarti') },
    { to: '/panchang', icon: '🌙', label: t('पंचांग', 'Panchang') },
    { to: '/events', icon: '🎉', label: t('आयोजन', 'Events') },
    { to: '/gallery', icon: '🖼️', label: t('गैलरी', 'Gallery') },
    { to: '/location', icon: '📍', label: t('स्थान', 'Location') },
    { to: '/contact', icon: '📞', label: t('संपर्क', 'Contact') },
  ];

  return (
    <>
      <nav
        aria-label={t('मुख्य नेविगेशन', 'Primary navigation')}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          solid ? 'bg-white shadow-lg' : 'bg-gradient-to-b from-black/50 to-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <motion.a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                go('/');
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 text-left"
