/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Star, 
  Menu, 
  X, 
  Waves, 
  Utensils, 
  Users, 
  Bird, 
  Camera,
  Calendar,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="flex items-center">
          <img 
            src="https://drive.google.com/thumbnail?id=1hNTMQoNd5g-h8DEriml7CDyvOEstRUSr&sz=w1000" 
            alt="Kerio River Lodge Logo" 
            className="h-12 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium hover:text-primary-light transition-colors",
                isScrolled ? "text-slate-700" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-primary hover:bg-primary-light text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-primary-light/20"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-primary" : "text-white"} /> : <Menu className={isScrolled ? "text-primary" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-700 text-lg font-medium hover:text-primary"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-primary text-white px-6 py-3 rounded-xl text-center font-bold"
            >
              Book Your Stay
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("text-sm font-bold uppercase tracking-widest", light ? "text-secondary" : "text-primary")}
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={cn("text-3xl md:text-4xl font-bold mt-2", light ? "text-white" : "text-slate-900")}
    >
      {title}
    </motion.h2>
    <div className={cn("w-20 h-1 mx-auto mt-4 rounded-full", light ? "bg-secondary" : "bg-primary")} />
  </div>
);

const Lightbox = ({ images, isOpen, onClose, title }: { images: string[], isOpen: boolean, onClose: () => void, title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full z-[110]"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="relative w-full max-w-6xl aspect-video flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${title} - Image ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-3 bg-white/5 hover:bg-white/10 rounded-full"
            >
              <ChevronRight className="w-8 h-8 rotate-180" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-3 bg-white/5 hover:bg-white/10 rounded-full"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </>
        )}

        <div className="absolute bottom-[-40px] left-0 right-0 flex justify-center items-center space-x-4">
          <p className="text-white/80 font-medium">{title} <span className="text-white/40 mx-2">|</span> {currentIndex + 1} / {images.length}</p>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="absolute bottom-10 left-0 right-0 hidden md:flex justify-center space-x-2 px-4 overflow-x-auto">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={cn(
              "w-20 h-14 rounded-md overflow-hidden border-2 transition-all shrink-0",
              currentIndex === idx ? "border-primary scale-110" : "border-transparent opacity-50 hover:opacity-100"
            )}
          >
            <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
    </motion.div>
  );
};

const RoomCard = ({ title, features, images, price }: { title: string, features: string[], images: string[], price: string }) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <>
      <motion.div 
        whileHover={{ y: -10 }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col h-full"
      >
        <div className="h-64 overflow-hidden relative group cursor-pointer" onClick={() => setIsGalleryOpen(true)}>
          <img src={images[0]} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-white/20 backdrop-blur-md border border-white/30 p-3 rounded-full text-white">
              <Camera className="w-6 h-6" />
            </div>
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-primary font-bold text-sm">
            {price}
          </div>
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg text-white text-xs font-medium flex items-center">
            <Camera className="w-3 h-3 mr-1" /> {images.length} Photos
          </div>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
          <ul className="space-y-2 mb-6 flex-grow">
            {features.map((f, i) => (
              <li key={i} className="flex items-center text-slate-600 text-sm">
                <CheckCircle2 className="w-4 h-4 text-primary-light mr-2 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setIsGalleryOpen(true)}
              className="py-3 rounded-xl border-2 border-slate-200 text-slate-600 font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center text-sm"
            >
              Gallery
            </button>
            <button className="py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-light transition-colors flex items-center justify-center text-sm group">
              Book <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isGalleryOpen && (
          <Lightbox 
            images={images} 
            isOpen={isGalleryOpen} 
            onClose={() => setIsGalleryOpen(false)} 
            title={title} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

const FacilityItem = ({ icon: Icon, title, description, image }: { icon: any, title: string, description: string, image?: string }) => (
  <div className="flex flex-col h-full rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
    {image ? (
      <div className="h-56 w-full overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          referrerPolicy="no-referrer" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </div>
    ) : null}
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex items-center space-x-3 mb-3">
        {!image && (
          <div className="bg-secondary/20 p-2 rounded-lg text-primary">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      </div>
      <p className="text-slate-600 text-base leading-relaxed">{description}</p>
    </div>
  </div>
);

const TestimonialCard = ({ name, role, content, rating }: { name: string, role: string, content: string, rating: number }) => (
  <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 relative hover:bg-white/15 transition-colors">
    <div className="flex mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
      ))}
    </div>
    <p className="text-white/90 italic mb-6 leading-relaxed">"{content}"</p>
    <div className="flex items-center">
      <div className="w-10 h-10 bg-secondary rounded-full mr-3 flex items-center justify-center font-bold text-primary">
        {name.charAt(0)}
      </div>
      <div>
        <h4 className="font-bold text-white text-sm">{name}</h4>
        <p className="text-white/60 text-xs">{role}</p>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    requests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', checkIn: '', checkOut: '', requests: '' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-secondary/20 selection:text-primary">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2000" 
            alt="Kerio Valley Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/40" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-secondary text-sm font-bold mb-6 uppercase tracking-widest">
              Welcome to Paradise
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              A Serene Riverside Retreat in <span className="text-accent">Kerio Valley</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the perfect blend of luxury and untamed nature. Nestled along the banks of the Kerio River, our lodge offers an immersive escape into the heart of Kenya's scenic beauty.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#contact" 
                className="w-full sm:w-auto bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/20 flex items-center justify-center group"
              >
                Book Your Stay Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#about" 
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-2xl font-bold text-lg transition-all"
              >
                Explore More
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <ChevronRight className="rotate-90 w-8 h-8" />
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://drive.google.com/thumbnail?id=1xmxD-yUXVFkthPu21BEFWy0TLc0r51Ub&sz=w1000" 
                  alt="Lodge View" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-white hidden md:block shadow-xl">
                <p className="text-4xl font-bold mb-1">15+</p>
                <p className="text-primary/80 text-sm font-medium uppercase tracking-widest">Years of Hospitality</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h2 className="text-4xl font-bold mt-2 mb-6 text-slate-900 leading-tight">
                Where Nature Meets <span className="text-primary italic">Unmatched Comfort</span>
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Strategically located between the world-renowned high-altitude training hub of Iten and the majestic Rimoi Game Reserve, The Kerio River Lodge stands as a beacon of tranquility overlooking the winding Kerio River.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Our mission is simple: to offer our guests a sanctuary where comfort, warm Kenyan hospitality, and an immersive nature experience converge. Whether you're here for adventure on our trails or a peaceful retreat, we provide the perfect backdrop for unforgettable memories.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Scenic Views', desc: 'Panoramic vistas of the Kerio Valley landscape.' },
                  { title: 'Wildlife Access', desc: 'Proximity to Rimoi Game Reserve and local fauna.' },
                  { title: 'Adventure Trails', desc: 'Hiking and exploration paths for all levels.' },
                  { title: 'Relaxing Vibe', desc: 'A quiet environment away from the city bustle.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="mt-1 bg-secondary/20 p-1 rounded-full text-primary">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms & Accommodation */}
      <section id="rooms" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            subtitle="Accommodation" 
            title="Luxury Rooms & Suites" 
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <RoomCard 
              title="Deluxe River Suite"
              price="From $150/night"
              images={[
                "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800"
              ]}
              features={['King Size Bed', 'Private River Balcony', 'Air Conditioning', 'Ensuite Bathroom', 'Smart TV']}
            />
            <RoomCard 
              title="Valley View Double"
              price="From $120/night"
              images={[
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800"
              ]}
              features={['Two Queen Beds', 'Valley Panorama', 'Room Service', 'Ensuite Bathroom', 'Work Desk']}
            />
            <RoomCard 
              title="Executive Nature Cabin"
              price="From $200/night"
              images={[
                "https://images.unsplash.com/photo-1449156001437-3a1442737a31?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800"
              ]}
              features={['Secluded Location', 'Outdoor Shower', 'Mini Bar', 'Premium Linens', 'Lounge Area']}
            />
          </div>

          <div className="mt-16 bg-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Standard Amenities</h3>
                <p className="text-primary/80 mb-8">Every stay at Kerio River Lodge includes premium features designed for your absolute comfort.</p>
                <div className="grid grid-cols-2 gap-4">
                  {['High-speed Wi-Fi', '24/7 Room Service', 'Daily Housekeeping', 'Complimentary Breakfast', 'Eco-friendly Toiletries', 'Security Parking'].map((item, i) => (
                    <div key={i} className="flex items-center text-sm">
                      <CheckCircle2 className="w-4 h-4 text-secondary mr-2" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-32 object-cover" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-32 object-cover" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-32 object-cover" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-32 object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-light/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Facilities & Services */}
      <section id="facilities" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            subtitle="Experience" 
            title="Facilities & World-Class Services" 
          />
          
          <div className="grid md:grid-cols-2 gap-6">
            <FacilityItem 
              icon={Waves}
              title="Infinity Pool & Leisure"
              description="Relax in our crystal-clear swimming pool overlooking the valley, or lounge in our sun-drenched leisure areas with a refreshing drink."
              image="https://drive.google.com/thumbnail?id=1_3ZvPd4DaKwMzhfKcX2jZAVGPoX4u2Oc&sz=w1000"
            />
            <FacilityItem 
              icon={Utensils}
              title="Riverside Dining"
              description="Our on-site restaurant serves a delightful fusion of local Kenyan flavors and international cuisine, prepared with fresh, organic ingredients."
              image="https://drive.google.com/thumbnail?id=1GUXuPZrvwk1wS2K37gqU3rlucmCPA0lg&sz=w1000"
            />
            <FacilityItem 
              icon={Users}
              title="Events & Conferences"
              description="State-of-the-art meeting spaces equipped for business gatherings, workshops, or private celebrations in a tranquil setting."
              image="https://drive.google.com/thumbnail?id=1q1gPar5x6XMUhplqq2M_PlDbUb5ygPTA&sz=w1000"
            />
            <FacilityItem 
              icon={Bird}
              title="Nature & Wildlife"
              description="Guided bird watching tours and nature exploration trails. Discover the unique biodiversity of the Kerio Valley with our expert guides."
              image="https://drive.google.com/thumbnail?id=1IRqtQK--F2myPfintSK-3_GNayNVfaI0&sz=w1000"
            />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            subtitle="Visual Journey" 
            title="Capture the Moment" 
          />
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800', cap: 'Golden hour over the Kerio Valley' },
              { url: 'https://drive.google.com/thumbnail?id=1_3ZvPd4DaKwMzhfKcX2jZAVGPoX4u2Oc&sz=w1000', cap: 'Infinity Pool & Leisure' },
              { url: 'https://drive.google.com/thumbnail?id=1GUXuPZrvwk1wS2K37gqU3rlucmCPA0lg&sz=w1000', cap: 'Riverside Dining' },
              { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800', cap: 'Executive cabin exterior' },
              { url: 'https://drive.google.com/thumbnail?id=1IRqtQK--F2myPfintSK-3_GNayNVfaI0&sz=w1000', cap: 'Wildlife in Rimoi Reserve' },
              { url: 'https://drive.google.com/thumbnail?id=1q1gPar5x6XMUhplqq2M_PlDbUb5ygPTA&sz=w1000', cap: 'Events & Conferences' }
            ].map((img, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group rounded-2xl overflow-hidden shadow-md"
              >
                <img src={img.url} alt={img.cap} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-medium text-sm flex items-center">
                    <Camera className="w-4 h-4 mr-2" /> {img.cap}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading subtitle="Reviews" title="What Our Guests Say" light />
          
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Sarah Johnson"
              role="Nature Enthusiast"
              rating={5}
              content="The most peaceful place I've ever stayed. Waking up to the sound of the Kerio River and the valley views is something I'll never forget."
            />
            <TestimonialCard 
              name="David Kipchoge"
              role="Business Traveler"
              rating={5}
              content="Excellent conference facilities and even better service. The staff went above and beyond to ensure our corporate retreat was a success."
            />
            <TestimonialCard 
              name="Elena Rossi"
              role="Tourist"
              rating={5}
              content="A hidden gem in Kenya! The proximity to Rimoi Reserve made our safari trips so easy. The food at the restaurant is world-class."
            />
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 border-2 border-secondary/30 rounded-full" />
          <div className="absolute bottom-20 right-10 w-96 h-96 border-2 border-secondary/30 rounded-full" />
        </div>
      </section>

      {/* Location & Directions */}
      <section id="location" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm">Find Us</span>
              <h2 className="text-4xl font-bold mt-2 mb-6 text-slate-900">Location & Directions</h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Located in Kaptarakwa, Kerio Valley, our lodge is easily accessible from major towns. We are nestled in one of Kenya's most dramatic landscapes.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-secondary/20 p-3 rounded-xl text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Travel Tips</h4>
                    <ul className="mt-2 space-y-3 text-slate-600 text-sm">
                      <li className="flex items-center"><ChevronRight className="w-4 h-4 text-primary mr-2" /> From Nairobi: Approx. 6-7 hours drive via Nakuru and Eldoret.</li>
                      <li className="flex items-center"><ChevronRight className="w-4 h-4 text-primary mr-2" /> From Eldoret: A scenic 1.5-hour drive through the highlands.</li>
                      <li className="flex items-center"><ChevronRight className="w-4 h-4 text-primary mr-2" /> From Iten: Just 45 minutes down the winding valley road.</li>
                    </ul>
                  </div>
                </div>
                
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-2">Pro Tip</h4>
                  <p className="text-slate-600 text-sm">The drive from Iten offers some of the most spectacular viewpoints in Kenya. Have your camera ready!</p>
                </div>
              </div>
            </div>

            <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              {hasValidKey ? (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={{ lat: 0.5528, lng: 35.5114 }} // Kaptarakwa area
                    defaultZoom={12}
                    mapId="KERIO_LODGE_MAP"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker position={{ lat: 0.5528, lng: 35.5114 }}>
                      <Pin background="#004d26" glyphColor="#fff" borderColor="#002d16" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center p-8 text-center">
                  <div>
                    <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-500 font-medium">Google Maps API Key required to view the interactive map.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Booking */}
      <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-accent font-bold uppercase tracking-widest text-sm">Get In Touch</span>
              <h2 className="text-4xl font-bold mt-2 mb-8">Ready to Start Your <span className="text-accent">Adventure?</span></h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 p-3 rounded-xl text-accent">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-secondary text-xs uppercase font-bold tracking-widest">Phone</p>
                    <p className="text-xl font-bold">+254 776 000 985</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 p-3 rounded-xl text-accent">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-secondary text-xs uppercase font-bold tracking-widest">Email</p>
                    <p className="text-xl font-bold">info@kerioriverlodge.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/10 p-3 rounded-xl text-accent">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-secondary text-xs uppercase font-bold tracking-widest">Address</p>
                    <p className="text-xl font-bold">Kaptarakwa, Kerio Valley, Kenya</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-primary/20 rounded-3xl border border-primary/30">
                <h4 className="text-xl font-bold mb-4">Why Book Directly?</h4>
                <ul className="space-y-3">
                  <li className="flex items-center text-primary/80 text-sm"><CheckCircle2 className="w-4 h-4 text-secondary mr-2" /> Best Price Guaranteed</li>
                  <li className="flex items-center text-primary/80 text-sm"><CheckCircle2 className="w-4 h-4 text-secondary mr-2" /> Flexible Cancellation Policy</li>
                  <li className="flex items-center text-primary/80 text-sm"><CheckCircle2 className="w-4 h-4 text-secondary mr-2" /> Complimentary Room Upgrade (Subject to availability)</li>
                </ul>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-10 text-slate-900 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Book Your Stay</h3>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-primary/5 border border-primary/10 p-8 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-2">Inquiry Sent!</h4>
                  <p className="text-primary/80">Thank you for your interest in Kerio River Lodge. We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-1">Check-In Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        required
                        type="date" 
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        value={formData.checkIn}
                        onChange={e => setFormData({...formData, checkIn: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-1">Check-Out Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        required
                        type="date" 
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        value={formData.checkOut}
                        onChange={e => setFormData({...formData, checkOut: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5 ml-1">Special Requests</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about any special requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    value={formData.requests}
                    onChange={e => setFormData({...formData, requests: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-light text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center group"
                >
                  Confirm Booking Inquiry <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <div className="mb-4">
                <img 
                  src="https://drive.google.com/thumbnail?id=1hNTMQoNd5g-h8DEriml7CDyvOEstRUSr&sz=w1000" 
                  alt="Kerio River Lodge Logo" 
                  className="h-12 w-auto object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-sm max-w-xs">Your serene riverside retreat in the heart of the Kerio Valley, Kenya.</p>
            </div>
            <div className="flex space-x-8 text-sm font-medium">
              <a href="#about" className="hover:text-secondary transition-colors">About</a>
              <a href="#rooms" className="hover:text-secondary transition-colors">Rooms</a>
              <a href="#facilities" className="hover:text-secondary transition-colors">Facilities</a>
              <a href="#location" className="hover:text-secondary transition-colors">Location</a>
            </div>
            <div className="text-sm">
              © 2026 Kerio River Lodge. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
