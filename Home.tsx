import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from './SEO';

const galleryImages = [
  { src: "/gallery-1.jpg", alt: "Gallery Image 1", position: "object-top" },
  { src: "/gallery-2.jpg", alt: "Gallery Image 2" },
  { src: "/gallery-3.jpg", alt: "Gallery Image 3" },
  { src: "/gallery-4.jpg", alt: "Gallery Image 4", position: "object-top" },
  { src: "/gallery-5.jpg", alt: "Gallery Image 5" },
  { src: "/gallery-6.jpg", alt: "Gallery Image 6" },
];

export default function Home() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const carouselRef = React.useRef<HTMLDivElement>(null);

  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -carouselRef.current.offsetWidth, behavior: 'smooth' });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: carouselRef.current.offsetWidth, behavior: 'smooth' });
    }
  };

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
  };
  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length));
  };

  return (
    <>
      <SEO 
        title="Luxury African Safaris & Okavango Delta Tours" 
        description="Experience the untamed beauty of Botswana with Thaoge Safaris. We offer luxury, eco-friendly mobile safaris in the Okavango Delta and Khwai region." 
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-earth-brown">
          <motion.img 
            src="/hero-image.jpg" 
            alt="Mokoro Safari in Okavango Delta" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
            animate={{ scale: [1, 1.1, 1], x: [0, -15, 0], y: [0, 10, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Vibrant Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-sunset-red/50 via-night-blue/40 to-golden-candlelight/30 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-earth-brown via-earth-brown/20 to-transparent opacity-90"></div>
        </div>
        
        <div className="relative z-10 text-center text-sand-beige px-6 mt-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-sm md:text-base tracking-[0.3em] uppercase mb-6 text-golden-candlelight"
          >
            Okavango Delta & Khwai Region
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight"
          >
            Where the wild <br className="hidden md:block" /> whispers your name
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <a href="#discover" className="inline-flex flex-col items-center gap-2 text-sm tracking-widest uppercase hover:text-golden-candlelight transition-colors">
              <span>Discover</span>
              <ChevronDown className="animate-bounce mt-2" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section id="discover" className="py-24 md:py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-earth-brown mb-8">Untamed luxury in the heart of Africa</h2>
          <p className="text-lg md:text-xl leading-relaxed text-earth-brown/80 font-light max-w-3xl mx-auto">
            Thaoge Safaris invites you to an intimate connection with nature. Nestled in the untouched wilderness of Botswana, our eco-conscious lodges blend seamlessly into the environment. Here, luxury is defined by authenticity, sustainability, and the raw beauty of the African bush.
          </p>
        </motion.div>
      </section>

      {/* Experience Grid */}
      <section id="experience" className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h3 className="font-serif text-3xl md:text-4xl mb-6 text-sunset-red">Luxury Safari Tents</h3>
            <p className="text-lg leading-relaxed text-earth-brown/80 font-light mb-8">
              Wake up to the sounds of the floodplain. Our traditional canvas safari tents are elevated on raw wooden decks, offering panoramic views of the Khwai river. Designed with natural textures—linen, leather, and stone—each suite is a sanctuary of rustic elegance.
            </p>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm tracking-widest uppercase font-medium hover:text-sunset-red transition-colors border-b border-current pb-1">
              Explore the Camp <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 relative h-[60vh] w-full"
          >
            <img 
              src="/experience-1.jpg" 
              alt="Luxury Safari Tent" 
              className="w-full h-full object-cover rounded-t-full"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[60vh] w-full"
          >
            <img 
              src="/experience-2.jpg" 
              alt="Fire-lit dining" 
              className="w-full h-full object-cover object-top rounded-b-full"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif text-3xl md:text-4xl mb-6 text-golden-candlelight drop-shadow-sm">Under the Stars</h3>
            <p className="text-lg leading-relaxed text-earth-brown/80 font-light mb-8">
              As the sun dips below the acacia trees, the camp transforms. Experience fire-lit dining setups with glowing lanterns and candlelight. Share stories of the day's wildlife encounters while surrounded by the quiet symphony of the nocturnal bush.
            </p>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm tracking-widest uppercase font-medium hover:text-golden-candlelight transition-colors border-b border-current pb-1">
              Culinary Journey <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-earth-brown text-sand-beige">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-golden-candlelight">Glimpses of the Wild</h2>
            <p className="text-lg font-light opacity-80 max-w-2xl mx-auto">
              Immerse yourself in the breathtaking landscapes, majestic wildlife, and intimate lodge settings of Thaoge Safaris.
            </p>
          </div>

          <div className="relative group">
            <div 
              ref={carouselRef}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {galleryImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex-none w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.66rem)] aspect-[4/3] snap-center overflow-hidden rounded-xl cursor-pointer group/item"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-110 ${img.position || ''}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-night-blue/40 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize2 className="text-sand-beige w-8 h-8" />
                  </div>
                </motion.div>
              ))}
            </div>
            
            <button 
              onClick={scrollPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-earth-brown/90 text-sand-beige p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out hover:bg-sunset-red hover:scale-110 z-10 hidden md:block shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={scrollNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-earth-brown/90 text-sand-beige p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out hover:bg-sunset-red hover:scale-110 z-10 hidden md:block shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>
            
            <button 
              className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-50 p-2"
              onClick={prevImage}
            >
              <ChevronLeft size={48} />
            </button>

            <img
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-w-full max-h-full object-contain"
              referrerPolicy="no-referrer"
              loading="lazy"
              onClick={(e) => e.stopPropagation()}
            />

            <button 
              className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-50 p-2"
              onClick={nextImage}
            >
              <ChevronRight size={48} />
            </button>

            <div className="absolute bottom-6 left-0 right-0 text-center text-white/70 font-serif tracking-widest text-sm">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quote/Atmosphere Parallax */}
      <section className="relative py-32 overflow-hidden flex items-center justify-center min-h-[70vh]">
        <div className="absolute inset-0 z-0 bg-earth-brown">
          <img 
            src="https://picsum.photos/seed/okavango/2000/1200" 
            alt="Okavango Delta Landscape" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-night-blue/60"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto text-sand-beige">
          <Compass className="w-12 h-12 mx-auto mb-8 text-golden-candlelight opacity-80" />
          <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-8">
            "Experience nature, untouched."
          </h2>
          <p className="text-lg md:text-xl font-light tracking-wide opacity-90 mb-8">
            A premium, authentic safari destination where conservation meets nomadic luxury.
          </p>
          <Link to="/contact" className="inline-block border border-sand-beige px-8 py-3 tracking-widest uppercase text-sm hover:bg-sand-beige hover:text-earth-brown transition-colors">
            Enquire Now
          </Link>
        </div>
      </section>
    </>
  );
}
