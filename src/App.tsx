/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, Mail, MapPin, GraduationCap, 
  Users, Award, BookOpen, ChevronRight, Facebook, 
  Instagram, Send, Clock, Calendar, CheckCircle2,
  Trophy, Heart, Globe, Building
} from 'lucide-react';

// --- Components ---

const BackgroundShapes = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <motion.div 
      animate={{ 
        x: [0, 100, 0], 
        y: [0, 50, 0],
        rotate: [0, 45, 0] 
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-24 -left-24 w-96 h-96 bg-sky-200/20 blur-3xl rounded-full"
    />
    <motion.div 
      animate={{ 
        x: [0, -80, 0], 
        y: [0, 100, 0],
        rotate: [0, -30, 0] 
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/2 -right-24 w-[30rem] h-[30rem] bg-blue-100/30 blur-3xl rounded-full"
    />
    <motion.div 
      animate={{ 
        x: [0, 50, 0], 
        y: [0, -70, 0] 
      }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-24 left-1/4 w-80 h-80 bg-sky-100/40 blur-3xl rounded-full"
    />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Bosh sahifa', href: '#' },
    { name: 'Maktab haqida', href: '#about' },
    { name: 'Yangiliklar', href: '#news' },
    { name: "O'qituvchilar", href: '#teachers' },
    { name: "Galereya", href: '#gallery' },
    { name: "Bog'lanish", href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-white/20 py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className={`p-2.5 rounded-xl transition-all duration-300 ${scrolled ? 'bg-sky-500 shadow-lg shadow-sky-200' : 'bg-white/20 backdrop-blur-md group-hover:scale-110'}`}>
              <GraduationCap className="text-white" size={28} />
            </div>
            <span className={`text-xl font-extrabold tracking-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              2-Maktab
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-all hover:-translate-y-0.5 ${scrolled ? 'text-gray-600 hover:text-sky-500' : 'text-white/90 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 ${scrolled ? 'bg-sky-500 text-white shadow-lg shadow-sky-100 hover:bg-sky-600' : 'bg-white text-sky-600 hover:bg-sky-50 shadow-xl shadow-black/5'}`}>
              Ariza topshirish
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-2xl border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-4 text-lg font-semibold text-gray-800 hover:bg-sky-50 hover:text-sky-600 rounded-2xl transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-4">
                <button className="w-full bg-sky-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-sky-100">
                  Ariza topshirish
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Mesh Gradient and Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/school-2/1920/1080"
          alt="School"
          className="w-full h-full object-cover opacity-60 mix-blend-overlay scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-sky-900/90 to-blue-900" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-sky-400/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 relative inline-block"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/30 p-1 backdrop-blur-sm shadow-2xl relative z-10 overflow-hidden">
              <img 
                src="https://drive.google.com/uc?export=view&id=1WiAHlnrAh1p0FqorrK7bCJX3HulkZBsQ" 
                alt="Abdullayeva Nodira" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg z-20 whitespace-nowrap uppercase tracking-widest border border-white/20">
              Loyiha rahbari
            </div>
          </motion.div>

          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black tracking-[0.2em] uppercase mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Guliston Shahar 2-sonli Maktabi
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Bilimlar <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-white">Maskaniga</span> Xush Kelibsiz
          </h1>
          <p className="text-lg md:text-2xl text-sky-50/80 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Biz bilan zamonaviy ta'lim va cheksiz imkoniyatlar dunyosiga qadam qo'ying. Kelajakni bugun biz bilan quring.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative px-10 py-5 bg-white text-sky-600 rounded-[1.25rem] font-black text-lg hover:shadow-2xl hover:shadow-white/20 transition-all hover:scale-105 active:scale-95 overflow-hidden">
              <span className="relative z-10">Biz bilan tanishing</span>
              <div className="absolute inset-0 bg-sky-50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="px-10 py-5 bg-white/5 backdrop-blur-xl border border-white/20 text-white rounded-[1.25rem] font-black text-lg hover:bg-white/10 transition-all hover:-translate-y-1">
              Bog'lanish
            </button>
          </div>
        </motion.div>
      </div>

      {/* Hero Stats */}
      <div className="absolute bottom-12 left-0 w-full hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between gap-12">
          {[
            { label: "O'qituvchilar malakasi", text: "85% Oliy toifali", icon: GraduationCap },
            { label: "Yangi texnologiyalar", text: "100% Jihozlangan", icon: Globe },
            { label: "Qabul davom etmoqda", text: "2024-2025 o'quv yili", icon: CheckCircle2 }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + idx * 0.1 }}
              className="flex items-center gap-4 text-white/90"
            >
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center">
                <item.icon size={24} className="text-sky-300" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-white/50 mb-0.5">{item.label}</p>
                <p className="font-bold text-sm tracking-tight">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => (
  <section className="py-20 relative px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {[
          { label: "O'quvchilar", value: "1,200+", icon: Users },
          { label: "O'qituvchilar", value: "85+", icon: GraduationCap },
          { label: "Sinfxonalar", value: "48", icon: BookOpen },
          { label: "Yutuqlar", value: "150+", icon: Trophy },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-[2rem] shadow-xl shadow-sky-900/5 text-center group hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-sky-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-sky-600 group-hover:bg-sky-500 group-hover:text-white group-hover:rotate-12 transition-all">
              <stat.icon size={32} />
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-1 tracking-tight">{stat.value}</h3>
            <p className="text-gray-500 font-semibold text-sm uppercase tracking-wider">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    {
      title: "Raqamli Dunyo",
      desc: "IT-akademiyamizda dasturlash va robototexnika sirlarini o'rganing.",
      icon: Globe,
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "Cheksiz Sport",
      desc: "Olimpiya standartidagi sport majmuasida sog'lom turmush tarzini boshlang.",
      icon: Trophy,
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Bilimlar Xazinasi",
      desc: "Media-kutubxonamiz va xalqaro adabiyotlar bazasidan foydalaning.",
      icon: BookOpen,
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "San'at va Ijod",
      desc: "Sizdagi yashirin iste'dodlarni professional ustozlar bilan kashf eting.",
      icon: Heart,
      gradient: "from-rose-500 to-pink-500"
    }
  ];

  return (
    <section id="about" className="py-32 relative px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sky-500 font-black tracking-[0.3em] uppercase text-xs mb-6"
          >
            Bizning Ustunliklarimiz
          </motion.h2>
          <h3 className="text-5xl md:text-6xl font-black text-gray-900 mb-8 tracking-tighter leading-tight">
            Zamonaviy ta'limning <br /> yangi darajasi
          </h3>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
            Biz an'anaviy ta'limni eng so'nggi innovatsiyalar bilan birlashtirib, o'quvchilarga dunyodagi eng yaxshi tajribalarni taqdim etamiz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="glass p-10 rounded-[3rem] shadow-2xl shadow-sky-900/5 hover:scale-[1.03] transition-all duration-500 group border-none"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-sky-500/10 group-hover:rotate-6 transition-transform`}>
                <f.icon size={30} className="text-white" />
              </div>
              <h4 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{f.title}</h4>
              <p className="text-gray-500 font-medium leading-relaxed mb-6">
                {f.desc}
              </p>
              <div className="w-12 h-1 bg-gray-100 rounded-full group-hover:w-full group-hover:bg-sky-500 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const News = () => (
  <section id="news" className="py-24 relative px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-4">MAMLAKAT VA MAKTAB</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">So'nggi yangiliklar va tadbirlar</h3>
          </motion.div>
        </div>
        <button className="px-8 py-4 glass rounded-2xl text-sky-600 font-bold flex items-center gap-2 hover:bg-sky-500 hover:text-white transition-all shadow-lg shadow-sky-900/5 group">
          Barcha yangiliklar <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "Maktabimiz o'quvchisi viloyat olimpiadasida 1-o'rinni egalladi", date: "24-Aprel, 2024", img: "https://picsum.photos/seed/award/600/400", category: "Muvaffaqiyat" },
          { title: "Yangi IT markazining tantanali ochilish marosimi bo'lib o'tdi", date: "20-Aprel, 2024", img: "https://picsum.photos/seed/tech/600/400", category: "Yangilik" },
          { title: "Ota-onalar uchun 'Ochiq eshiklar' kuni tashkil etildi", date: "15-Aprel, 2024", img: "https://picsum.photos/seed/meeting/600/400", category: "Tadbir" }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass rounded-[2.5rem] overflow-hidden shadow-2xl shadow-sky-900/5 group h-full flex flex-col"
          >
            <div className="relative overflow-hidden h-64">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-xl text-xs font-black text-sky-600 shadow-sm uppercase tracking-tighter">
                {item.category}
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex items-center gap-2 text-gray-400 font-medium text-sm mb-4">
                <Calendar size={16} className="text-sky-400" /> {item.date}
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-sky-500 transition-colors line-clamp-2 leading-tight">
                {item.title}
              </h4>
              <div className="mt-auto">
                <button className="text-sky-600 font-black text-sm flex items-center gap-2 border-b-2 border-sky-100 pb-1 hover:border-sky-500 transition-all uppercase tracking-widest">
                  Batafsil <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Teachers = () => {
  const teachers = [
    { name: "Nilufar Ahmedova", subject: "Matematika", experience: "15 yil", img: "https://images.unsplash.com/photo-1544717297-fa15c399642f?auto=format&fit=crop&q=80&w=400" },
    { name: "Javohir Toshpo'latov", subject: "Informatika", experience: "8 yil", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Dilnoza Karimovna", subject: "Ingliz tili", experience: "12 yil", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
    { name: "Mansur Shokirov", subject: "Fizika", experience: "20 yil", img: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <section id="teachers" className="py-24 bg-sky-50/30 relative px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sky-500 font-black tracking-[0.3em] uppercase text-xs mb-4"
          >
            Bizning Jamoa
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Oliy toifali ustozlar</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-[2.5rem] text-center group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-[2rem]">
                <img 
                  src={t.img} 
                  alt={t.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{t.name}</h4>
              <p className="text-sky-600 font-bold text-sm mb-3">{t.subject}</p>
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-widest">
                <Clock size={14} className="text-sky-400" /> {t.experience} tajriba
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { title: "Maktab binosi", img: "https://picsum.photos/seed/school-front/800/600" },
    { title: "Tadbir", img: "https://picsum.photos/seed/event/800/600" },
    { title: "Kutubxona", img: "https://picsum.photos/seed/library/800/600" },
    { title: "IT Xona", img: "https://picsum.photos/seed/it-lab/800/600" },
    { title: "Sport zali", img: "https://picsum.photos/seed/gym/800/600" },
    { title: "Oshxona", img: "https://picsum.photos/seed/canteen/800/600" }
  ];

  return (
    <section id="gallery" className="py-24 relative px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-4">GALEREYA</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">Bizning maktab foto lavhalarda</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden group cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-bold text-xl">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white relative px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-sky-500 rounded-[4rem] overflow-hidden shadow-2xl relative">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20 text-white relative z-10">
              <h2 className="text-5xl font-black mb-10 tracking-tighter">Biz bilan bog'laning</h2>
              <div className="space-y-10">
                <div className="flex gap-8 items-start">
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Manzil</h4>
                    <p className="text-sky-50 text-lg opacity-80">Guliston shahar, Navoiy shoh ko'chasi, 12-uy</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Telefon</h4>
                    <p className="text-sky-50 text-lg opacity-80">+998-88-023-20-27</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Elektron pochta</h4>
                    <p className="text-sky-50 text-lg opacity-80">info@maktab2.uz</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 flex flex-wrap gap-4">
                {[
                  { Icon: Facebook, name: "Facebook", href: "#" },
                  { Icon: Instagram, name: "Instagram", href: "#" },
                  { Icon: Send, name: "Telegram", href: "#" }
                ].map((social, idx) => (
                  <a key={idx} href={social.href} className="flex items-center gap-3 px-6 py-4 bg-white/10 hover:bg-white text-white hover:text-sky-500 rounded-2xl transition-all shadow-lg hover:-translate-y-1 group">
                    <social.Icon size={20} />
                    <span className="font-black text-xs uppercase tracking-widest">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white p-12 lg:p-20">
              <form className="space-y-8">
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-3 uppercase tracking-widest">To'liq ismingiz</label>
                  <input
                    type="text"
                    className="w-full px-6 py-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-sky-100 focus:bg-white transition-all text-lg font-medium"
                    placeholder="Ism Familiya"
                  />
                </div>
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-3 uppercase tracking-widest">Telefon raqamingiz</label>
                  <input
                    type="tel"
                    className="w-full px-6 py-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-sky-100 focus:bg-white transition-all text-lg font-medium"
                    placeholder="+998"
                  />
                </div>
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-3 uppercase tracking-widest">Xabaringiz</label>
                  <textarea
                    rows={4}
                    className="w-full px-6 py-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-sky-100 focus:bg-white transition-all text-lg font-medium resize-none"
                    placeholder="Savolingizni yozing..."
                  />
                </div>
                <button className="w-full py-6 bg-sky-500 text-white rounded-[1.5rem] font-black text-xl hover:bg-sky-600 shadow-2xl shadow-sky-100 active:scale-95 transition-all">
                  Yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-white to-sky-500 opacity-20" />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-3 bg-sky-500 rounded-2xl shadow-lg shadow-sky-500/20">
                <GraduationCap size={32} />
              </div>
              <span className="text-3xl font-black tracking-tighter">2-Maktab</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-10 text-lg font-medium leading-relaxed">
              Guliston shahar 2-sonli umumiy o'rta ta'lim maktabi o'quvchilarga dunyo standartlariga mos ta'lim berishni o'z oldiga maqsad qilib qo'ygan.
            </p>
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors cursor-pointer font-bold">
                <Globe size={20} className="text-sky-500" /> <span>UZBEKISTAN</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black mb-8 tracking-tight">Foydali havolalar</h4>
            <ul className="space-y-5 text-gray-400 font-medium text-lg">
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Bosh sahifa</a></li>
              <li><a href="#about" className="hover:text-white hover:translate-x-2 inline-block transition-all">Maktab haqida</a></li>
              <li><a href="#news" className="hover:text-white hover:translate-x-2 inline-block transition-all">Yangiliklar</a></li>
              <li><a href="#teachers" className="hover:text-white hover:translate-x-2 inline-block transition-all">O'qituvchilar</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Galereya</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-8 tracking-tight">Tuzilmalar</h4>
            <ul className="space-y-5 text-gray-400 font-medium text-lg">
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Kasaba uyushmasi</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Ota-onalar kengashi</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Kutubxona</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-2 inline-block transition-all">Oshxona</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-gray-500 font-bold">
              © {new Date().getFullYear()} Guliston shahar 2-maktab. Barcha huquqlar himoyalangan.
            </p>
            <p className="text-sky-400 font-black text-sm uppercase tracking-widest">
              Loyiha rahbari: Abdullayeva Nodira
            </p>
          </div>
          <div className="flex gap-10 text-gray-500 font-bold">
            <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Page Wrapper ---

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-gray-900 selection:bg-sky-100 selection:text-sky-700 relative overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
          
          :root {
            --font-sans: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;
          }
          
          html {
            scroll-behavior: smooth;
          }

          .glass {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.3);
          }
        `}
      </style>
      
      <BackgroundShapes />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Stats />
        <Features />
        <News />
        <Teachers />
        <Gallery />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
