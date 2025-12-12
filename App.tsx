import React, { useState, useEffect } from 'react';
import { 
  Brain, Globe, Menu, X, Database, Cpu, TrendingUp, CheckCircle, 
  ArrowRight, Activity, Layers 
} from './components/Icons';
import Background from './components/Background';
import { translations } from './constants';
import { Language } from './types';

// Helper Components
const SectionHeading = ({ title, subtitle, center = true }: { title: string; subtitle?: string; center?: boolean }) => (
  <div className={`mb-16 ${center ? 'text-center' : 'text-left'}`}>
    <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6 tracking-tighter uppercase">{title}</h2>
    {subtitle && <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">{subtitle}</p>}
  </div>
);

const InputGroup = ({ label, type, name }: { label: string; type: string; name: string }) => (
  <div>
    <label className="block text-xs font-mono font-medium text-cyan-500/80 mb-2 uppercase tracking-widest">{label}</label>
    <input type={type} name={name} className="w-full bg-slate-950/40 border border-slate-800 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-950/10 transition-all font-light" />
  </div>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('pt');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'en' ? 'pt' : 'en');
  
  const NavLink = ({ href, children }: { href: string; children?: React.ReactNode }) => (
    <a href={href} className="text-sm font-medium tracking-wide text-slate-400 hover:text-cyan-400 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
        {children}
    </a>
  );

  return (
    <div className="relative min-h-screen bg-black text-slate-200 font-sans selection:bg-cyan-900 selection:text-white">
      
      <Background />

      {/* Navigation (Glass Panel) */}
      <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-black/60 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
              
              {/* --- LOGO --- */}
              <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="relative w-10 h-10 flex items-center justify-center">
                      <div className="absolute inset-0 border border-cyan-500/20 rounded rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-out"></div>
                      <div className="absolute inset-0 border border-white/10 rounded -rotate-12 group-hover:-rotate-45 transition-transform duration-1000 ease-out scale-110"></div>
                      <Brain className="w-5 h-5 text-cyan-400 relative z-10" />
                  </div>
                  <div className="flex flex-col justify-center">
                      <span className="text-xl font-display font-bold tracking-[0.2em] text-white leading-none group-hover:text-cyan-200 transition-colors">HYDRA</span>
                      <div className="flex items-center gap-2 mt-1">
                          <div className="h-[1px] w-4 bg-emerald-500"></div>
                          <span className="text-[0.6rem] font-mono font-bold tracking-[0.4em] text-emerald-500 uppercase leading-none">ANALYTICS</span>
                      </div>
                  </div>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-10">
                  <NavLink href="#how">{t.nav.how}</NavLink>
                  <NavLink href="#platform">{t.nav.platform}</NavLink>
                  <NavLink href="#cases">{t.nav.cases}</NavLink>
                  <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-1.5 rounded-sm border border-white/10 hover:border-cyan-500/30 transition-all text-xs font-mono font-bold tracking-widest text-slate-400 hover:text-white bg-white/5 hover:bg-white/10">
                      <Globe className="w-3 h-3" /> {lang === 'en' ? 'EN' : 'PT'}
                  </button>
                  <a href="#contact" className="bg-white text-black px-6 py-2.5 rounded-sm font-bold text-xs tracking-widest hover:bg-cyan-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] font-display">{t.nav.contact}</a>
              </div>

              {/* Mobile Menu */}
              <div className="md:hidden flex items-center gap-4">
                  <button onClick={toggleLang} className="text-xs font-bold text-slate-300 font-mono">{lang === 'en' ? 'EN' : 'PT'}</button>
                  <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">{isMenuOpen ? <X /> : <Menu />}</button>
              </div>
          </div>

          {/* Mobile Dropdown */}
          {isMenuOpen && (
              <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-white/10 p-8 flex flex-col gap-6 backdrop-blur-xl">
                  <NavLink href="#how">{t.nav.how}</NavLink>
                  <NavLink href="#platform">{t.nav.platform}</NavLink>
                  <NavLink href="#cases">{t.nav.cases}</NavLink>
                  <NavLink href="#contact">{t.nav.contact}</NavLink>
              </div>
          )}
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-48 pb-32 container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-sm border border-cyan-500/20 bg-cyan-950/10 text-cyan-400 text-[10px] font-mono font-bold tracking-[0.2em] mb-10 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span> {t.hero.badge}
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white leading-none mb-8 tracking-tighter mix-blend-screen">
              {t.hero.title1} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-300 animate-pulse-slow">{t.hero.title2}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-16 leading-relaxed font-light">{t.hero.subtitle}</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20">
              <a href="#contact" className="group relative px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-black font-display font-bold text-sm tracking-widest rounded-sm transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] flex items-center justify-center gap-3">
                  {t.hero.ctaPrimary} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-10 py-5 bg-transparent border border-white/20 text-white font-display font-bold text-sm tracking-widest rounded-sm hover:bg-white/5 transition-all flex items-center justify-center backdrop-blur-sm">
                  {t.hero.ctaSecondary}
              </a>
          </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-32 border-y border-white/5 relative z-10 bg-black/40 backdrop-blur-sm">
          <div className="container mx-auto px-6">
              <SectionHeading title={t.how.title} subtitle={t.how.subtitle} />
              <div className="grid md:grid-cols-3 gap-10">
                  {t.how.steps.map((step, index) => (
                      <div key={index} className="relative group p-10 bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all duration-500 rounded-sm hover:-translate-y-2">
                          <div className="w-12 h-12 flex items-center justify-center mb-8 text-cyan-400 bg-cyan-950/20 rounded-sm group-hover:text-white transition-colors">
                              {index === 0 ? <Database /> : index === 1 ? <Cpu /> : <TrendingUp />}
                          </div>
                          <h3 className="text-xl font-display font-bold text-white mb-4">{step.title}</h3>
                          <p className="text-slate-400 leading-relaxed font-light text-sm">{step.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Platform (Glass Dashboard) */}
      <section id="platform" className="py-32 container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                  <div className="text-cyan-500 font-mono font-bold tracking-widest text-xs mb-6 uppercase flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span> SYSTEM_V.4.5_ULTRA
                  </div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 tracking-tight">{t.platform.title}</h2>
                  <p className="text-xl text-slate-400 mb-10 font-light leading-relaxed">{t.platform.desc}</p>
                  <div className="grid grid-cols-1 gap-4">
                      {t.platform.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-4 p-5 bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all rounded-sm">
                              <div className="text-emerald-400"><CheckCircle className="w-5 h-5" /></div>
                              <span className="text-slate-200 font-mono text-sm tracking-wide">{feature}</span>
                          </div>
                      ))}
                  </div>
              </div>
              
              {/* Dashboard Holográfico - Advanced Action Plan View */}
              <div className="relative group perspective-1000">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-sm blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <div className="relative bg-black/80 border border-white/10 rounded-sm p-8 backdrop-blur-xl transform transition-transform duration-700 hover:rotate-y-2 hover:scale-[1.02] shadow-2xl">
                      <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-6">
                          <div className="flex gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div><div className="w-2 h-2 rounded-full bg-slate-600"></div></div>
                          <div className="text-[10px] font-mono text-cyan-500 tracking-[0.2em] uppercase">HYDRA_ACTION_KERNEL</div>
                      </div>
                      <div className="space-y-6 font-mono text-xs">
                          <div className="flex justify-between items-center text-slate-500 border-b border-white/5 pb-3">
                              <span>&gt; Neural_Diagnosis_Scan</span>
                              <span className="text-emerald-500 font-bold">COMPLETED (0.04s)</span>
                          </div>
                          
                          {/* Complex Data Vis */}
                          <div className="grid grid-cols-3 gap-2 my-4">
                             <div className="h-1 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-cyan-500 w-[80%]"></div></div>
                             <div className="h-1 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-cyan-500 w-[60%]"></div></div>
                             <div className="h-1 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-cyan-500 w-[95%]"></div></div>
                          </div>

                          <div className="bg-cyan-950/20 border border-cyan-500/20 p-4 rounded-sm relative overflow-hidden">
                                <div className="absolute inset-0 bg-cyan-500/5 animate-pulse"></div>
                                <div className="relative z-10">
                                    <div className="text-cyan-400 font-bold mb-2 uppercase tracking-wider text-[10px]">High Capacity Action Plan #294</div>
                                    <div className="text-white text-sm font-display mb-1">Optimize Supplier Contracts</div>
                                    <div className="flex justify-between items-end mt-2">
                                        <span className="text-slate-400 text-[10px]">Impact Probability: <span className="text-white">99.1%</span></span>
                                        <span className="text-emerald-400 font-bold text-lg">+$2.4M</span>
                                    </div>
                                </div>
                          </div>
                          
                          <div className="flex justify-between items-center pt-2">
                              <span className="text-slate-500">&gt; Deployment Status:</span>
                              <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] border border-emerald-500/20 rounded-sm tracking-widest uppercase">Ready for Execution</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* NEW SECTION: Advanced Results / Impact */}
      <section className="py-24 bg-gradient-to-b from-cyan-950/10 to-black border-y border-white/5 relative z-10 overflow-hidden">
         {/* Decorative elements */}
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
         <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
         
         <div className="container mx-auto px-6">
            <SectionHeading title={t.impact.title} subtitle={t.impact.subtitle} center={true} />
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
                {t.impact.stats.map((stat, i) => (
                    <div key={i} className="relative p-8 bg-black/50 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 group rounded-sm overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-5xl md:text-6xl font-display font-bold text-white mb-2 tracking-tighter group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-emerald-400 transition-all">
                                {stat.value}
                            </h3>
                            <p className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-widest mb-4">{stat.label}</p>
                            <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">{stat.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* Use Cases */}
      <section id="cases" className="py-32 bg-white/5 relative z-10 backdrop-blur-md">
          <div className="container mx-auto px-6">
              <SectionHeading title={t.cases.title} />
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {t.cases.items.map((item, i) => (
                      <div key={i} className="bg-black/40 border border-white/5 p-8 rounded-sm hover:bg-black/60 transition-colors group hover:border-emerald-500/20">
                          <div className="w-10 h-10 flex items-center justify-center mb-6 text-emerald-500 bg-emerald-950/20 rounded-sm">
                              <Activity className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-display font-bold text-white mb-3">{item.title}</h3>
                          <p className="text-sm text-slate-400 leading-relaxed font-light">{item.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Why Hydra */}
      <section className="py-32 container mx-auto px-6 relative z-10">
          <SectionHeading title={t.why.title} />
          <div className="grid md:grid-cols-4 gap-12">
              {t.why.items.map((item, i) => (
                  <div key={i} className="text-center group">
                      <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center border border-white/10 mb-8 group-hover:border-cyan-500/40 transition-colors group-hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                          <Layers className="text-cyan-400 w-8 h-8 group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-3 uppercase tracking-wide">{item.title}</h3>
                      <p className="text-slate-400 text-sm font-light leading-relaxed">{item.desc}</p>
                  </div>
              ))}
          </div>
      </section>

      {/* Contact (Holographic Card) */}
      <section id="contact" className="py-32 container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto bg-black/60 backdrop-blur-2xl border border-white/10 rounded-sm p-12 md:p-16 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none"></div>
              <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />
              <form className="space-y-8 relative z-10" action="mailto:girardi@outlook.com" method="POST" encType="text/plain">
                  <div className="grid md:grid-cols-2 gap-8">
                      <InputGroup label={t.contact.form.name} type="text" name="name" />
                      <InputGroup label={t.contact.form.company} type="text" name="company" />
                  </div>
                  <InputGroup label={t.contact.form.email} type="email" name="email" />
                  <div>
                      <label className="block text-xs font-mono font-medium text-cyan-500/80 mb-2 uppercase tracking-widest">{t.contact.form.message}</label>
                      <textarea name="message" rows={4} className="w-full bg-slate-950/40 border border-slate-800 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-950/10 transition-all font-light"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-cyan-700 to-emerald-700 hover:from-cyan-600 hover:to-emerald-600 text-white font-display font-bold py-5 rounded-sm shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-all tracking-[0.2em] text-sm uppercase">
                      {t.contact.form.submit}
                  </button>
              </form>
              <div className="mt-12 pt-12 border-t border-white/5 text-center text-slate-500 text-xs flex items-center justify-center gap-2 font-mono tracking-wider">
                  <Globe className="w-3 h-3" /> {t.contact.location}
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-black border-t border-white/5 text-center relative z-10">
          <div className="container mx-auto px-6">
              <p className="text-slate-600 text-xs font-mono tracking-widest">© 2040 HYDRA ANALYTICS // NEURAL SYSTEMS ONLINE.</p>
          </div>
      </footer>
    </div>
  );
};

export default App;