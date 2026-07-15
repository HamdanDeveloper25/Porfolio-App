import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectCoverflow, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/keyboard';

import { useInView } from '../../hooks/useInView';
import { useWindowSize } from '../../hooks/useWindowSize';
import { certificates } from '../../data/certificates';
import { CertificateCard } from '../certification/CertificateCard';

export function Certifications() {
  const { ref, isInView } = useInView(0.1);
  const { width } = useWindowSize();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const slidesPerView = width < 640 ? 1.15 : width < 1024 ? 1.6 : 2.2;

  // Reset progress animation when slide changes
  useEffect(() => {
    setProgressKey(k => k + 1);
  }, [activeIndex]);

  return (
    <section id="certifications" className="relative py-24 lg:py-32 bg-[var(--bg-secondary)] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-100px] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-sm font-mono text-amber-500 mb-4 tracking-widest">
            <span className="section-line" />
            04 / ACHIEVEMENTS
          </span>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">🏆</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)]">
              <span className="gradient-text-gold">{certificates.length}</span> Certifications
            </h2>
            <span className="text-4xl">⭐</span>
          </div>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
            A growing collection of industry-recognized credentials validating expertise across game development,
            web technologies, AI, cloud, and more. Hover/click cards to flip for details.
          </p>
        </motion.div>

        {/* Swiper Carousel */}
        <div
          className="relative pb-20"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <Swiper
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={slidesPerView}
            spaceBetween={30}
            keyboard={{ enabled: true }}
            coverflowEffect={{
              rotate: 25,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: false,
            }}
            autoplay={isPaused ? false : {
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              el: '.cert-pagination',
              bulletClass: 'cert-bullet',
              bulletActiveClass: 'cert-bullet-active',
              renderBullet: (index, className) => {
                return `<button class="${className}" aria-label="Go to slide ${index + 1}"></button>`;
              },
            }}
            navigation={{
              nextEl: '.cert-next',
              prevEl: '.cert-prev',
            }}
            modules={[Autoplay, Pagination, Navigation, EffectCoverflow, Keyboard]}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="!pb-4"
          >
            {certificates.map((cert) => (
              <SwiperSlide key={cert.id} className="!h-auto py-6">
                <CertificateCard cert={cert} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation arrows */}
          <button
            className="cert-prev absolute left-0 sm:left-2 top-[40%] z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--text-primary)] hover:bg-blue-500 hover:text-white transition-all hover:scale-110 shadow-lg group hidden sm:flex"
            aria-label="Previous certificate"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          <button
            className="cert-next absolute right-0 sm:right-2 top-[40%] z-20 w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--text-primary)] hover:bg-blue-500 hover:text-white transition-all hover:scale-110 shadow-lg group hidden sm:flex"
            aria-label="Next certificate"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>

        {/* Counter + dots + progress bar */}
        <div className="flex flex-col items-center gap-6 max-w-xl mx-auto">
          {/* Counter */}
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-3xl gradient-text">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-[var(--text-muted)] font-mono text-xl">/</span>
            <span className="font-mono text-[var(--text-muted)] text-lg">
              {String(certificates.length).padStart(2, '0')}
            </span>
          </div>

          {/* Custom pagination dots */}
          <div className="cert-pagination flex items-center justify-center gap-2 flex-wrap" />

          {/* Progress bar */}
          <div className="w-full h-1 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
            <motion.div
              key={progressKey + (isPaused ? '-paused' : '')}
              initial={{ width: '0%' }}
              animate={{ width: isPaused ? undefined : '100%' }}
              transition={{ duration: isPaused ? 0 : 4, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 rounded-full"
            />
          </div>

          {isPaused && (
            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              Autoplay paused
            </span>
          )}
        </div>
      </div>

      {/* Custom pagination styles */}
      <style>{`
        .cert-bullet {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: var(--text-muted);
          opacity: 0.3;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          margin: 0 3px;
        }
        .cert-bullet:hover {
          opacity: 0.7;
        }
        .cert-bullet-active {
          width: 24px;
          opacity: 1;
          background: linear-gradient(90deg, #F59E0B, #FBBF24);
          box-shadow: 0 0 12px rgba(245, 158, 11, 0.5);
        }
        .swiper-slide {
          transition: all 0.4s ease;
        }
      `}</style>
    </section>
  );
}
