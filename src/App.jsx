import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Leaf, 
  MapPin, 
  Phone, 
  Instagram, 
  ChevronRight, 
  Star, 
  ArrowUpRight, 
  Flower2, 
  Wind, 
  Sparkles,
  Users,
  Search,
  MessageCircle
} from 'lucide-react';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

// Custom Hand-Drawn Arrow Ornament
const WavyArrow = ({ className = "" }) => (
  <svg className={className} width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 35C15 25 30 25 55 5M55 5H40M55 5V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const App = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initial reveal animation for hero
    gsap.to('.hero-reveal', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.3
    });

    // Reveal animations for all sections
    const reveals = gsap.utils.toArray('.reveal');
    reveals.forEach((el) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          onEnter: () => el.classList.add('active'),
        }
      });
    });

    // Subtle parallax for floating seixos/blobs
    gsap.to('.bg-seixo', {
      y: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-sand selection:bg-brand selection:text-white font-sans text-graphite overflow-hidden">
      
      {/* BACKGROUND DECORATIONS (Floating Seixos) */}
      <div className="bg-seixo w-96 h-96 -top-20 -right-20 opacity-30" />
      <div className="bg-seixo w-64 h-64 top-[150vh] -left-10 opacity-20" style={{ background: '#E6B2C1' }} />
      <div className="bg-seixo w-[40rem] h-[40rem] top-[300vh] -right-40 opacity-20" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 bg-white/80 backdrop-blur-md border-b border-graphite/5 transition-all">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white rotate-12 group-hover:rotate-0 transition-transform">
            <Leaf className="w-4 h-4" />
          </div>
          <span className="font-serif text-xl tracking-tight font-semibold text-brand">Ázula Narayama</span>
        </div>
        <div className="hidden lg:flex gap-10 text-[11px] uppercase tracking-widest font-semibold opacity-70">
          <a href="#abordagem" className="hover:text-brand transition-colors">Abordagem</a>
          <a href="#sobre" className="hover:text-brand transition-colors">A Profissional</a>
          <a href="#servicos" className="hover:text-brand transition-colors">Tratamentos</a>
          <a href="#contato" className="hover:text-brand transition-colors">Contato</a>
        </div>
        <a 
          href="https://wa.me/5531988095304" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-brand text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-dark shadow-lg shadow-brand/20 transition-all active:scale-95"
        >
          Agendar Consulta
        </a>
      </nav>

      {/* HERO SECTION */}
      <header className="relative min-h-screen flex items-center pt-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="space-y-8 z-10">
            <div className="hero-reveal opacity-0 translate-y-10 inline-flex items-center gap-3 px-4 py-2 bg-lavender rounded-full text-brand font-bold text-[10px] uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> Nutrição Integrativa em BH
            </div>
            
            <h1 className="hero-reveal opacity-0 translate-y-10 font-serif text-5xl md:text-[5.5rem] leading-[1.05] text-graphite">
              Onde a <span className="italic text-brand">saúde</span> e a 
              <span className="block wavy-underline">consciência</span> se encontram.
            </h1>
            
            <p className="hero-reveal opacity-0 translate-y-10 text-lg md:text-xl font-light leading-relaxed max-w-xl text-graphite/70">
              Cura através do alimento e da presença. Atendimentos integrados que unem a ciência nutricional com o equilíbrio energético do Reiki e Barras de Access.
            </p>
            
            <div className="hero-reveal opacity-0 translate-y-10 flex flex-col sm:flex-row gap-5 pt-4">
              <a 
                href="https://wa.me/5531988095304" 
                className="bg-brand text-white text-center px-10 py-4 rounded-blob-1 font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform"
              >
                Começar Jornada
              </a>
              <a 
                href="#sobre" 
                className="flex items-center justify-center gap-3 text-graphite font-bold text-xs uppercase tracking-widest hover:text-brand transition-colors"
              >
                Conheça meu Método <ArrowUpRight className="w-4 h-4 text-soft-pink" />
              </a>
            </div>

            <div className="hero-reveal opacity-0 translate-y-10 flex items-center gap-4 pt-8 border-t border-graphite/10">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-sand-deep flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-1 text-soft-pink">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold">+800 Vidas Transformadas em BH</p>
              </div>
            </div>
          </div>

          <div className="relative hero-reveal opacity-0 translate-y-10">
            <div className="absolute -top-10 -right-10 bg-seixo w-64 h-64 bg-lavender opacity-40 blur-3xl z-0" />
            <div className="relative z-10 w-full h-[70vh] rounded-blob-1 overflow-hidden shadow-2xl border-white border-[12px]">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000" 
                alt="Zen environment" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-4 animate-float border border-graphite/5">
              <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand">Fluidez</p>
                <p className="text-xs font-serif italic text-graphite/70">Equilíbrio Energético</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SEÇÃO ABORDAGEM: EDITORIAL Z-LAYOUT */}
      <section id="abordagem" className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto space-y-40">
          
          {/* BLOCO 1 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="reveal relative">
              <div className="w-full h-[60vh] rounded-blob-2 overflow-hidden shadow-xl">
                <img src="/fotos/Azula2.png" alt="Ázula Narayama - Abordagem" className="w-full h-full object-cover" />
              </div>
              <WavyArrow className="absolute -bottom-10 -right-10 text-soft-pink rotate-[45deg] scale-150" />
            </div>
            <div className="reveal space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-soft-pink font-bold">Início do Caminho</span>
              <h2 className="font-serif text-4xl md:text-6xl text-graphite italic">Verdade antes do conforto.</h2>
              <p className="text-lg font-light leading-relaxed text-graphite/70">
                A nutrição real exige coragem para olhar para dentro. Meu trabalho é guiar você por esse processo de clareza, removendo os bloqueios que impedem sua vitalidade física e emocional.
              </p>
              <ul className="grid grid-cols-2 gap-4 pt-4">
                {['Análise Holística', 'Plano Realista', 'Foco na Presença', 'Cuidado Gentil'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand">
                    <div className="w-1.5 h-1.5 rounded-full bg-soft-pink" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* BLOCO 2 */}
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="reveal order-2 md:order-1 space-y-6 text-right">
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand font-bold">O Método Integrativo</span>
              <h2 className="font-serif text-4xl md:text-6xl text-graphite">Integração Total.</h2>
              <p className="text-lg font-light leading-relaxed text-graphite/70">
                Sua saúde é um ecossistema. Harmonizamos o corpo físico através do alimento, a mente através da consciência e o espírito através de terapias que dissolvem padrões antigos.
              </p>
              <div className="flex justify-end pt-4">
                <a href="#servicos" className="inline-flex items-center gap-2 px-8 py-3 bg-brand text-white rounded-full text-[10px] uppercase tracking-widest font-bold">
                  Conheça os Tratamentos <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="reveal order-1 md:order-2 relative">
              <div className="w-full h-[60vh] rounded-blob-3 overflow-hidden shadow-xl">
                <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000" alt="Meditation" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-lavender rounded-full -z-10 mix-blend-multiply opacity-50 blur-xl" />
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO SOBRE: ESTILO ALEXANDRA DIET */}
      <section id="sobre" className="py-32 px-6 md:px-12 bg-sand-deep relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-1 shadow-vertical text-[10px] uppercase tracking-[1em] font-bold text-graphite/10 vertical-text hidden lg:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
            ÁZULA NARAYAMA
          </div>
          <div className="md:col-span-5 reveal">
            <div className="relative">
              <div className="absolute inset-0 bg-brand/5 rounded-blob-1 rotate-6 -z-10" />
              <img 
                src="/fotos/Azula1.png" 
                alt="Ázula Narayama" 
                className="w-full h-auto rounded-blob-1 shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border-8 border-white" 
              />
            </div>
          </div>
          <div className="md:col-span-6 reveal space-y-8">
            <div className="inline-block py-2 border-b-2 border-soft-pink">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 italic">A Essência</span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl text-graphite leading-tight">Um convite à <span className="text-brand italic underline decoration-soft-pink/30 decoration-8 underline-offset-8">presença</span>.</h2>
            <div className="space-y-6 text-graphite/70 font-light leading-relaxed text-lg">
              <p>
                Minha missão é ajudar você a se reconectar com sua verdade interior através do que nutre — não apenas no prato, mas na vida. 
              </p>
              <p>
                Com formação em nutrição integrativa e especialização em terapias complementares, acredito que a cura acontece quando olhamos para todos os corpos: físico, mental e energético.
              </p>
            </div>
            <div className="flex gap-10 pt-8">
              <div className="text-center">
                <Sparkles className="w-8 h-8 text-brand mx-auto mb-2" />
                <p className="font-bold text-brand font-serif text-2xl">Reiki</p>
              </div>
              <div className="text-center">
                <Leaf className="w-8 h-8 text-brand mx-auto mb-2" />
                <p className="font-bold text-brand font-serif text-2xl">Nutrição</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-brand mx-auto mb-2" />
                <p className="font-bold text-brand font-serif text-2xl">Access</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO SERVIÇOS: CARDS SPAÇADOS E ORGANICOS */}
      <section id="servicos" className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
          {[
            {
              title: "Nutrição Consciente",
              desc: "Planos alimentares que respeitam sua biologia e rotina. Sem restrições severas, com foco na educação e liberdade.",
              color: "bg-lavender",
              shape: "rounded-blob-1"
            },
            {
              title: "Terapias Energéticas",
              desc: "Reiki e Barras de Access para desbloquear traumas e ansiedades, criando espaço para hábitos novos e saudáveis.",
              color: "bg-sand-deep",
              shape: "rounded-blob-2"
            },
            {
              title: "Acompanhamento Premium",
              desc: "Suporte completo presencial e online, garantindo que você nunca se sinta sozinho em sua caminhada de cura.",
              color: "bg-brand/5",
              shape: "rounded-blob-3"
            }
          ].map((item, i) => (
            <div key={i} className={`reveal p-16 ${item.color} ${item.shape} group hover:-translate-y-2 transition-all duration-500`}>
              <h3 className="font-serif text-3xl mb-6 text-graphite">{item.title}</h3>
              <p className="font-light text-graphite/60 leading-relaxed mb-10">{item.desc}</p>
              <a href="https://wa.me/5531988095304" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-brand group-hover:gap-4 transition-all">
                Saber Mais <ChevronRight className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* DEPOIMENTOS: MINIMALISTA */}
      <section className="py-32 bg-lavender/30">
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <div className="flex justify-center gap-1 mb-10 text-brand">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
          </div>
          <h2 className="font-serif text-4xl md:text-6xl text-graphite mb-12">O que floresce no cuidado.</h2>
          <div className="relative">
             <span className="absolute -top-10 -left-10 text-9xl font-serif text-brand/10">“</span>
             <p className="font-serif text-2xl md:text-3xl text-graphite/70 italic leading-relaxed">
               "A consulta com a Ázula mudou minha vida. Não foi apenas sobre comida, foi sobre entender o porquê de eu estar me sabotando. O Reiki ajudou muito na minha ansiedade e me sinto mais presente hoje."
             </p>
             <p className="mt-12 text-[11px] uppercase tracking-widest font-bold text-soft-pink">— Mariana S., Paciente Integrativa</p>
          </div>
        </div>
      </section>

      {/* FOOTER & CONTATO: CLEAN */}
      <footer id="contato" className="py-32 bg-sand-deep/50 px-6 md:px-12 border-t border-graphite/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8 reveal">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-brand" />
              <span className="font-serif text-2xl font-bold text-brand">Ázula Narayama</span>
            </div>
            <p className="text-graphite/50 max-w-sm leading-relaxed text-sm">
              Nutrição Integrativa em Belo Horizonte. <br />
              Um espaço de cuidado para quem busca saúde com alma e consciência.
            </p>
            <div className="flex gap-4 pt-4">
               {[Instagram, MessageCircle].map((Icon, i) => (
                 <a key={i} href="#" className="w-12 h-12 rounded-full border border-graphite/10 flex items-center justify-center hover:bg-brand hover:text-white transition-all">
                   <Icon className="w-5 h-5" />
                 </a>
               ))}
            </div>
          </div>

          <div className="reveal space-y-6">
            <h4 className="font-serif text-xl border-b border-graphite/10 pb-2">Onde estou</h4>
            <div className="flex gap-4 text-sm text-graphite/60 font-light">
              <MapPin className="w-5 h-5 shrink-0 text-brand" />
              <p>R. Dep. José Raimundo, Dona Clara — Belo Horizonte, MG</p>
            </div>
            <div className="flex gap-4 text-sm text-graphite/60 font-light">
              <Phone className="w-5 h-5 shrink-0 text-brand" />
              <p>(31) 98809-5304</p>
            </div>
          </div>

          <div className="reveal space-y-6">
            <h4 className="font-serif text-xl border-b border-graphite/10 pb-2">Atalhos</h4>
            <ul className="text-[10px] uppercase tracking-widest font-bold space-y-4 text-graphite/40">
              <li><a href="#abordagem" className="hover:text-brand transition-colors">Abordagem</a></li>
              <li><a href="#sobre" className="hover:text-brand transition-colors">História</a></li>
              <li><a href="#servicos" className="hover:text-brand transition-colors">Serviços</a></li>
              <li><a href="https://wa.me/5531988095304" className="hover:text-brand transition-colors">Agendamentos</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-graphite/5 text-center text-[9px] uppercase tracking-[0.6em] text-graphite/30">
          © 2026 Ázula Narayama — Design por Construtor Cinematográfico
        </div>
      </footer>
    </div>
  );
};

export default App;
