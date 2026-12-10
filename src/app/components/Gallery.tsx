import { useState, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { collection, doc, onSnapshot, setDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { Lightbox } from './Lightbox';

const GALLERY_IMAGES = [
  { id: 'img_20251230_121935588', url: 'https://i.postimg.cc/DZsyYbhV/IMG_20251230_121935588.jpg' },
  { id: 'img_20260124_wa0107', url: 'https://i.postimg.cc/pTJLCy3v/IMG_20260124_WA0107.jpg' },
  { id: '0l1a0509_1', url: 'https://i.postimg.cc/sDNxYD7g/0L1A0509(1).jpg' },
  { id: 'img_20260124_114911887', url: 'https://i.postimg.cc/B6mTYkK6/IMG_20260124_114911887.jpg' },
  { id: 'img_9151_1', url: 'https://i.postimg.cc/8PntQMQ3/IMG_9151(1).jpg' },
  { id: 'screenshot_20250429_084525', url: 'https://i.postimg.cc/ryf9xxmW/Screenshot_20250429_084525_Whats_App.jpg' },
  { id: 'img_20251229_120700577', url: 'https://i.postimg.cc/Vv8LyLst/IMG_20251229_120700577_HDR_AE.jpg' },
  { id: '0l1a0631_1', url: 'https://i.postimg.cc/V6YjbkPr/0L1A0631(1).jpg' },
  { id: 'img_20251229_154545176', url: 'https://i.postimg.cc/LsG8T3rH/IMG_20251229_154545176_HDR_AE.jpg' },
  { id: 'img_20251227_150325175', url: 'https://i.postimg.cc/jdRdZ5kX/IMG_20251227_150325175_HDR_AE.jpg' },
  { id: 'img_20251230_131628766', url: 'https://i.postimg.cc/pLGT9HCY/IMG_20251230_131628766.jpg' },
  { id: 'img_20251231_112052193', url: 'https://i.postimg.cc/x1T8TCvc/IMG_20251231_112052193.jpg' },
  { id: 'img_20251231_140506041', url: 'https://i.postimg.cc/3wzxBFP1/IMG_20251231_140506041_AE.jpg' },
  { id: 'img_20251231_120442880', url: 'https://i.postimg.cc/XJF7Dyb9/IMG_20251231_120442880_HDR_AE.jpg' },
  { id: 'img_20251231_121735645', url: 'https://i.postimg.cc/hvBPFP4z/IMG_20251231_121735645.jpg' },
  { id: 'img_20251231_115637107', url: 'https://i.postimg.cc/43Y3VSFZ/IMG_20251231_115637107.jpg' },
  { id: 'img_20251230_150708624', url: 'https://i.postimg.cc/Fz4stsFt/IMG_20251230_150708624.jpg' },
  { id: 'img_20251227_150313381', url: 'https://i.postimg.cc/Qxjx0tnf/IMG_20251227_150313381.jpg' },
  { id: '20250504_115449', url: 'https://i.postimg.cc/7L136Td8/20250504_115449.jpg' },
  { id: 'img_20260124_wa0108', url: 'https://i.postimg.cc/j5bjyygy/IMG_20260124_WA0108.jpg' },
  { id: 'img_20260124_wa0088', url: 'https://i.postimg.cc/bvbJGmTx/IMG_20260124_WA0088.jpg' },
  { id: 'img_20260216_wa0076', url: 'https://i.postimg.cc/VNM6SKR5/IMG_20260216_WA0076.jpg' },
  { id: 'img_20260124_111427926', url: 'https://i.postimg.cc/gJH2sr1b/IMG_20260124_111427926_HDR_AE.jpg' },
  {
    id: 'img_base64_24',
    url: 'data:image/jpeg;base64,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',
  },
];

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [likes, setLikes] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('likedPhotos') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'likes'),
        (snap) => {
          const m: Record<string, number> = {};
          snap.forEach((d) => (m[d.id] = d.data().count));
          setLikes(m);
        },
        (err) => {
          console.error('Error listening to likes:', err);
        },
      ),
    [],
  );

  const like = async (e: MouseEvent, photoId: string) => {
    e.stopPropagation();
    if (mine.includes(photoId)) return;

    const next = [...mine, photoId];
    setMine(next);
    try {
      localStorage.setItem('likedPhotos', JSON.stringify(next));
    } catch {}

    const ref = doc(db, 'likes', photoId);
    try {
      await setDoc(ref, { count: increment(1) }, { merge: true });
    } catch (err) {
      console.error('Error updating like:', err);
    }
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            फोटो गैलरी
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            देवनारायण भगवान, मंदिर और धार्मिक आयोजनों की झलकियाँ
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
              className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group aspect-square"
              onClick={() => openLightbox(index)}
            >
              <img
                src={photo.url}
                alt={`गैलरी फोटो ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />

              <button
                type="button"
                onClick={(e) => like(e, photo.id)}
                aria-label="Like photo"
                className="absolute top-2 right-2 z-10 bg-white/90 rounded-full px-2.5 py-1 text-sm flex items-center gap-1 shadow"
              >
                <Heart
                  size={16}
                  className={mine.includes(photo.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                />
                {likes[photo.id] ?? 0}
              </button>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                <span className="text-white text-sm font-medium">क्लिक करके देखें</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-lg">
            कुल {GALLERY_IMAGES.length} फोटो • फोटो देखने के लिए क्लिक करें
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={GALLERY_IMAGES.map((p) => p.url)}
            currentIndex={currentIndex}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
