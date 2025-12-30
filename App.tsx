
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MessageSquare, 
  ChevronRight, 
  ExternalLink,
  Code2,
  Cpu,
  Globe,
  Smartphone,
  Send,
  X,
  Languages
} from 'lucide-react';
import { TRANSLATIONS, Language, TranslationSchema } from './constants';

// --- Components ---

const m = motion as any;

const Navbar = ({ 
  onContactClick, 
  currentLang, 
  setLang,
  t 
}: { 
  onContactClick: () => void;
  currentLang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSchema['nav'];
}) => {
  const [showLangs, setShowLangs] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'zh', label: '中文' },
    { code: 'pt', label: 'Português' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2C3333]/50 backdrop-blur-md border-b border-[#E7F6F2]/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <m.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold bg-gradient-to-r from-[#A5C9CA] to-[#E7F6F2] bg-clip-text text-transparent cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          FM.Dev
        </m.div>

        <div className="hidden md:flex gap-8 text-sm font-medium text-[#A5C9CA]">
          <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">{t.about}</button>
          <button onClick={() => scrollToSection('skills')} className="hover:text-white transition-colors">{t.skills}</button>
          <button onClick={() => scrollToSection('experience')} className="hover:text-white transition-colors">{t.experience}</button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setShowLangs(!showLangs)}
              className="p-2 text-[#A5C9CA] hover:text-white flex items-center gap-2 text-sm font-bold bg-[#395B64]/20 rounded-lg border border-[#A5C9CA]/10"
            >
              <Languages size={18} />
              <span className="uppercase">{currentLang}</span>
            </button>
            <AnimatePresence>
              {showLangs && (
                <m.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 py-2 w-32 bg-[#395B64] border border-[#A5C9CA]/20 rounded-xl shadow-2xl z-50"
                >
                  {languages.map(l => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setShowLangs(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-[#A5C9CA] hover:text-[#2C3333] transition-colors ${currentLang === l.code ? 'text-[#A5C9CA] font-bold' : 'text-white'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={onContactClick}
            className="px-4 py-2 bg-[#A5C9CA] text-[#2C3333] text-sm font-bold rounded-full hover:bg-[#E7F6F2] transition-colors"
          >
            {t.contact}
          </button>
        </div>
      </div>
    </nav>
  );
};

const ContactModal = ({ isOpen, onClose, t }: { isOpen: boolean; onClose: () => void; t: TranslationSchema['modal'] }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto de ${formData.name}`);
    const body = encodeURIComponent(`Nombre: ${formData.name}\nEmail: ${formData.email}\n\nMensaje:\n${formData.message}`);
    window.location.href = `mailto:fmbalza1@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#2C3333]/90 backdrop-blur-sm"
        >
          <m.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-[#395B64] border border-[#A5C9CA]/20 p-8 rounded-2xl w-full max-w-md relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 text-[#E7F6F2]/60 hover:text-white"><X size={24} /></button>
            <h2 className="text-2xl font-bold mb-6 text-[#E7F6F2]">{t.title}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-[#A5C9CA] mb-1">{t.labelName}</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#2C3333] border border-[#A5C9CA]/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#A5C9CA] outline-none text-white" />
              </div>
              <div>
                <label className="block text-sm text-[#A5C9CA] mb-1">{t.labelEmail}</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-[#2C3333] border border-[#A5C9CA]/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#A5C9CA] outline-none text-white" />
              </div>
              <div>
                <label className="block text-sm text-[#A5C9CA] mb-1">{t.labelMessage}</label>
                <textarea required rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-[#2C3333] border border-[#A5C9CA]/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#A5C9CA] outline-none resize-none text-white"></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-[#395B64] hover:bg-[#A5C9CA] hover:text-[#2C3333] text-white font-bold rounded-lg transition-colors border border-[#A5C9CA]/20 flex items-center justify-center gap-2">
                {t.send} <Send size={18} />
              </button>
            </form>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
};

const SectionHeading = ({ children, subtitle }: { children?: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[#E7F6F2]">{children}</h2>
    {subtitle && <p className="text-[#A5C9CA] text-lg">{subtitle}</p>}
    <div className="h-1 w-20 bg-[#A5C9CA] mt-4 rounded-full" />
  </div>
);

const FloatingSocials = ({ onOpenMail }: { onOpenMail: () => void }) => (
  <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40">
    <m.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} href="https://wa.me/584246568510" target="_blank"
      className="p-4 bg-[#A5C9CA] text-[#2C3333] rounded-full shadow-lg shadow-black/20"><MessageSquare size={24} /></m.a>
    <m.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onOpenMail}
      className="p-4 bg-[#395B64] text-white rounded-full shadow-lg shadow-black/20"><Mail size={24} /></m.button>
  </div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [isMailOpen, setIsMailOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-[#2C3333]">
      <Navbar 
        onContactClick={() => setIsMailOpen(true)} 
        currentLang={lang} 
        setLang={setLang}
        t={t.nav}
      />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#A5C9CA]/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#395B64]/20 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <m.div key={lang} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <m.span className="inline-block px-4 py-1.5 rounded-full bg-[#395B64]/30 text-[#A5C9CA] text-xs font-bold tracking-wider uppercase mb-6 border border-[#A5C9CA]/20">
              {t.hero.status}
            </m.span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-white">
              {t.hero.greeting.split(' Mendoza')[0]} <br />
              <span className="bg-gradient-to-r from-[#A5C9CA] to-[#E7F6F2] bg-clip-text text-transparent">
                Mendoza Balza
              </span>
            </h1>
            <p className="text-[#A5C9CA]/80 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">{t.hero.description}</p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => setIsMailOpen(true)} className="px-8 py-4 bg-[#395B64] hover:bg-[#A5C9CA] hover:text-[#2C3333] text-white font-bold rounded-xl transition-all flex items-center gap-2 group border border-[#A5C9CA]/20">
                {t.hero.cta} <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              <a href="https://github.com/fmbalza" target="_blank" className="px-8 py-4 bg-[#E7F6F2]/5 hover:bg-[#E7F6F2]/10 text-white font-bold rounded-xl border border-[#E7F6F2]/10 transition-all flex items-center gap-2">
                <Github size={20} /> {t.hero.github}
              </a>
            </div>
          </m.div>

          <m.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#395B64] to-[#2C3333] rounded-3xl border border-[#A5C9CA]/10 shadow-2xl overflow-hidden relative group">
              <img src="https://picsum.photos/seed/tech/800/800" alt="Tech" className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-[#2C3333] to-transparent">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-xl bg-[#A5C9CA] flex items-center justify-center"><Code2 className="text-[#2C3333]" /></div>
                  <div>
                    <div className="text-[#E7F6F2] font-bold">{t.hero.years}</div>
                    <div className="text-[#A5C9CA] text-xs uppercase tracking-widest font-semibold">{t.hero.experience_label}</div>
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="about" className="py-20 px-6 bg-[#2C3333] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: t.stats.projects, value: '15+', icon: <Globe className="text-[#A5C9CA]" /> },
              { label: t.stats.automation, value: '40%', icon: <Cpu className="text-[#A5C9CA]" /> },
              { label: t.stats.mobile, value: '5+', icon: <Smartphone className="text-[#A5C9CA]" /> },
              { label: t.stats.satisfaction, value: '100%', icon: <ExternalLink className="text-[#A5C9CA]" /> },
            ].map((stat, i) => (
              <m.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-[#395B64]/10 border border-[#A5C9CA]/10 text-center">
                <div className="mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-3xl font-bold mb-1 text-[#E7F6F2]">{stat.value}</div>
                <div className="text-[#A5C9CA]/60 text-sm uppercase tracking-widest">{stat.label}</div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 relative overflow-hidden scroll-mt-20 bg-[#2C3333]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle={t.skills.subtitle}>{t.skills.title}</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.skillCategories.map((cat, i) => (
              <m.div key={cat.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-[#395B64]/5 border border-[#A5C9CA]/10 hover:border-[#A5C9CA]/40 transition-all group">
                <h3 className="text-xl font-bold mb-6 text-[#A5C9CA] group-hover:text-white transition-colors">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-[#2C3333] border border-[#A5C9CA]/10 rounded-full text-xs text-[#E7F6F2]/70 group-hover:text-white">{skill}</span>
                  ))}
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-[#2C3333] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle={t.experience.subtitle}>{t.experience.title}</SectionHeading>
          <div className="space-y-12">
            {t.experiences.map((exp, i) => (
              <m.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row gap-6 md:gap-12 group">
                <div className="md:w-32 pt-2 text-[#A5C9CA] font-bold text-xl">{exp.year}</div>
                <div className="flex-1 pb-12 border-l-2 border-[#395B64] pl-8 relative">
                  <div className="absolute top-0 -left-[9px] w-4 h-4 bg-[#A5C9CA] rounded-full group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(165,201,202,0.5)]" />
                  <h3 className="text-2xl font-bold mb-1 text-white">{exp.role}</h3>
                  <div className="text-[#A5C9CA] font-medium mb-4 flex items-center gap-2">{exp.company} <ChevronRight size={16} /></div>
                  <ul className="space-y-3">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="text-[#E7F6F2]/70 flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A5C9CA] mt-2 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#395B64] px-6 bg-[#2C3333]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-[#A5C9CA] to-[#E7F6F2] bg-clip-text text-transparent mb-2">Francisco Mendoza</div>
            <p className="text-[#A5C9CA]/60 text-sm">© 2025 {t.footer.location}</p>
          </div>
          <div className="flex gap-6">
            <a href="https://github.com/fmbalza" target="_blank" className="p-3 bg-[#395B64]/20 rounded-full hover:bg-[#395B64]/40 transition-all text-[#A5C9CA] hover:text-white border border-[#A5C9CA]/10"><Github size={20} /></a>
            <a href="https://linkedin.com/in/francisco-mendoza-674468373" target="_blank" className="p-3 bg-[#395B64]/20 rounded-full hover:bg-[#395B64]/40 transition-all text-[#A5C9CA] hover:text-white border border-[#A5C9CA]/10"><Linkedin size={20} /></a>
            <button onClick={() => setIsMailOpen(true)} className="p-3 bg-[#395B64]/20 rounded-full hover:bg-[#395B64]/40 transition-all text-[#A5C9CA] hover:text-white border border-[#A5C9CA]/10"><Mail size={20} /></button>
          </div>
        </div>
      </footer>

      <FloatingSocials onOpenMail={() => setIsMailOpen(true)} />
      <ContactModal isOpen={isMailOpen} onClose={() => setIsMailOpen(false)} t={t.modal} />
    </div>
  );
}
