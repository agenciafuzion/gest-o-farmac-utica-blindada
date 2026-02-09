import React, { useState, useEffect, useRef } from 'react';
import { 
  AlertTriangle, 
  ShieldCheck, 
  TrendingUp, 
  DollarSign, 
  Scale, 
  Users,
  CheckCircle2,
  Menu,
  X,
  ChevronRight,
  Lock
} from 'lucide-react';
import Button from './components/Button';
import Accordion from './components/Accordion';
import { FAQItem } from './types';

// Simple hook to trigger animations when elements come into view
const useIntersectionObserver = (options = {}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return [elementRef, isVisible] as const;
};

const FadeInSection: React.FC<{ children: React.ReactNode, delay?: string, className?: string }> = ({ children, delay = '0s', className = '' }) => {
  const [ref, isVisible] = useIntersectionObserver();
  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToCheckout = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqData: FAQItem[] = [
    {
      question: "Este ebook é para qualquer tipo de farmácia?",
      answer: "Sim! Nosso guia é abrangente e aplicável a farmácias de todos os portes, desde pequenas drogarias até grandes redes, com foco em gestão jurídica preventiva e conformidade."
    },
    {
      question: "O que significa \"Prejuízo Oculto\"?",
      answer: "São perdas financeiras e riscos legais que muitas farmácias enfrentam sem perceber, como glosas indevidas, multas por falta de conformidade e impostos pagos a mais."
    },
    {
      question: "Como a \"Blindagem Jurídica\" pode ajudar minha farmácia?",
      answer: "A Blindagem Jurídica é um conjunto de estratégias e práticas que protegem sua farmácia contra multas, processos, fiscalizações e outros riscos legais, garantindo a segurança e a sustentabilidade do seu negócio."
    },
    {
      question: "O ebook aborda a LGPD?",
      answer: "Sim, o guia dedica uma seção importante à Lei Geral de Proteção de Dados (LGPD), explicando como sua farmácia pode se adequar e evitar sanções, protegendo os dados de seus clientes e colaboradores."
    },
    {
      question: "Consigo aplicar as estratégias sozinho?",
      answer: "O ebook foi desenvolvido para ser um guia prático e didático. Ele oferece o conhecimento necessário para você iniciar a implementação das estratégias."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-poppins text-gray-300 selection:bg-brand-red selection:text-white overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-brand-dark/90 backdrop-blur-md border-white/5 py-3' : 'bg-transparent border-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
             {/* Using filter to invert logo for dark mode if needed, or container */}
             <div className="bg-white/90 p-1 rounded px-2">
                <img 
                  src="https://i.imgur.com/vHqQ3B0.png" 
                  alt="Gustavo Mesquita Advogados" 
                  className="h-8 md:h-10 object-contain"
                />
             </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#problema" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white hover:text-glow transition-all">O Problema</a>
            <a href="#solucao" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white hover:text-glow transition-all">A Solução</a>
            <a href="#conteudo" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white hover:text-glow transition-all">Conteúdo</a>
            <Button variant="outline" className="!py-2 !px-6 text-sm" onClick={scrollToCheckout}>
              Comprar Agora
            </Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 py-6 px-6 flex flex-col gap-6 shadow-2xl">
             <a href="#problema" className="text-gray-300 text-lg" onClick={() => setIsMenuOpen(false)}>O Problema</a>
             <a href="#solucao" className="text-gray-300 text-lg" onClick={() => setIsMenuOpen(false)}>A Solução</a>
             <a href="#conteudo" className="text-gray-300 text-lg" onClick={() => setIsMenuOpen(false)}>Conteúdo</a>
             <Button variant="glow" fullWidth onClick={() => {scrollToCheckout(); setIsMenuOpen(false);}}>
              COMPRAR AGORA
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-32 overflow-hidden min-h-screen flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a] z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop"
              alt="Background" 
              className="w-full h-full object-cover opacity-30 grayscale"
            />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="md:w-1/2 space-y-8 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-red text-xs font-bold tracking-widest uppercase animate-fade-in-up">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
                Método Exclusivo
              </div>
              
              <h1 className="text-5xl md:text-7xl leading-[0.9] text-white animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                Sua Farmácia Está <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-400">Perdendo Dinheiro</span> <br/>
                Sem Você Saber?
              </h1>
              
              <p className="text-lg text-gray-400 font-light leading-relaxed max-w-xl mx-auto md:mx-0 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                Descubra o prejuízo oculto e proteja seu negócio. Evite multas, glosas e impostos indevidos com nosso guia definitivo de gestão jurídica preventiva.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                <Button variant="glow" withIcon onClick={scrollToCheckout}>
                  QUERO PROTEGER MEU NEGÓCIO
                </Button>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-4 pt-4 opacity-70 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gray-700 flex items-center justify-center text-xs overflow-hidden">
                      <img src={`https://randomuser.me/api/portraits/men/${20+i}.jpg`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-xs text-gray-400">
                  <span className="text-white font-bold block">1.500+ Farmácias</span>
                  já transformaram sua gestão.
                </div>
              </div>
            </div>
            
            {/* Dark/Glass Mockup */}
            <div className="md:w-1/2 w-full flex justify-center animate-fade-in-up" style={{animationDelay: '0.5s'}}>
               <div className="relative group perspective-1000">
                  <div className="absolute inset-0 bg-brand-red/20 blur-[80px] rounded-full group-hover:bg-brand-red/30 transition-all duration-700"></div>
                  
                  {/* Book Mockup CSS */}
                  <div className="relative w-72 md:w-96 aspect-[2/3] rounded-r-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform rotate-y-[-15deg] group-hover:rotate-y-0 transition-all duration-700 ease-out preserve-3d">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-r-xl border-l-4 border-l-gray-800 border-t border-t-white/10 border-b border-b-black overflow-hidden flex flex-col p-8 justify-between">
                         <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none"></div>
                         
                         <div>
                            <div className="flex items-center gap-2 mb-12 opacity-80">
                               <ShieldCheck className="text-brand-red" size={32} />
                               <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400">Guia Oficial</span>
                            </div>
                            <h2 className="text-6xl text-brand-red leading-none mb-2">BLINDAGEM</h2>
                            <h2 className="text-4xl text-white leading-none">JURÍDICA</h2>
                         </div>

                         <div className="mt-auto">
                            <div className="h-[1px] w-12 bg-brand-red mb-4"></div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">Para Farmácias e Drogarias</p>
                            <p className="text-[10px] text-gray-600 mt-2">Gustavo Mesquita Advogados</p>
                         </div>
                      </div>
                      
                      {/* Spine highlight */}
                      <div className="absolute left-0 top-0 bottom-0 w-2 bg-white/5 z-20"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gray-500 to-transparent"></div>
        </div>
      </header>

      {/* Section 1: The Problem (Grid Layout) */}
      <section id="problema" className="py-24 relative">
        <div className="container mx-auto px-6 relative z-10">
          <FadeInSection>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-brand-red text-sm font-bold tracking-widest uppercase mb-2 block">O Cenário Atual</span>
              <h2 className="text-4xl md:text-5xl text-white mb-6">
                O Prejuízo Oculto Que <br/><span className="text-gray-500 italic">Corrói Seu Lucro</span>
              </h2>
              <p className="text-gray-400 font-light text-lg">
                No complexo universo farmacêutico, desafios invisíveis podem estar drenando a rentabilidade do seu negócio silenciosamente.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <TrendingUp size={24} />, title: "Glosas Inesperadas", desc: "Perdas financeiras recorrentes na Farmácia Popular que poderiam ser evitadas." },
              { icon: <AlertTriangle size={24} />, title: "Multas da ANVISA", desc: "Sanções pesadas de órgãos reguladores por desconhecimento técnico." },
              { icon: <DollarSign size={24} />, title: "Tributação Excessiva", desc: "Pagamento de impostos indevidos que poderiam ser recuperados legalmente." },
              { icon: <Scale size={24} />, title: "Processos Jurídicos", desc: "Vulnerabilidade constante a ações trabalhistas e cíveis evitáveis." },
              { icon: <Users size={24} />, title: "Riscos Societários", desc: "Problemas com o 'Fracionamento Societário' (Resolução CGSN 183/2025)." },
            ].map((item, idx) => (
              <FadeInSection key={idx} delay={`${idx * 0.1}s`}>
                <div className="group h-full p-8 rounded-2xl glass-panel hover:bg-white/5 hover:border-brand-red/30 transition-all duration-300">
                  <div className="mb-6 w-12 h-12 rounded-lg bg-brand-red/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeInSection>
            ))}
            
            <FadeInSection delay="0.5s">
              <div className="h-full p-8 rounded-2xl bg-gradient-to-br from-brand-red to-brand-darkRed flex flex-col justify-center items-center text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  <h3 className="text-3xl text-white mb-2 relative z-10">Proteja-se Agora</h3>
                  <p className="text-white/80 text-sm mb-6 relative z-10 font-light">Não espere a notificação chegar.</p>
                  <button onClick={scrollToCheckout} className="relative z-10 bg-white text-brand-red px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center gap-2">
                    Comprar Ebook <ChevronRight size={16}/>
                  </button>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Section 2: The Solution (Dark Aesthetics with Center Focus) */}
      <section id="solucao" className="py-24 relative bg-[#050505]">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/50 to-transparent"></div>
        
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <FadeInSection>
                <div className="relative">
                   <div className="absolute -inset-4 bg-brand-red/20 blur-xl rounded-full opacity-50"></div>
                   <img 
                    src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
                    alt="Legal Strategy" 
                    className="relative rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border border-white/10"
                   />
                   <div className="absolute bottom-6 right-6 bg-brand-red p-6 rounded-lg shadow-xl hidden md:block">
                      <p className="text-3xl font-bebas text-white">Blindagem</p>
                      <p className="text-xs text-white/80 uppercase tracking-widest">Jurídica Completa</p>
                   </div>
                </div>
             </FadeInSection>

             <div className="space-y-8">
                <FadeInSection delay="0.2s">
                  <h2 className="text-4xl md:text-6xl text-white">
                    A Solução: <br/> <span className="text-brand-red">Estratégia & Proteção</span>
                  </h2>
                </FadeInSection>
                
                <FadeInSection delay="0.3s">
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    Desenvolvido por especialistas, este ebook é o seu arsenal completo para transformar riscos em oportunidades. Não é apenas teoria; é um mapa prático de sobrevivência e crescimento.
                  </p>
                </FadeInSection>

                <div className="space-y-4 pt-4">
                  {[
                    "Mitigação total de riscos regulatórios.",
                    "Otimização tributária (Recuperação PIS/COFINS).",
                    "Estruturação de governança corporativa.",
                    "Adequação completa à LGPD."
                  ].map((item, idx) => (
                    <FadeInSection key={idx} delay={`${0.4 + (idx * 0.1)}s`}>
                      <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-red">
                          <CheckCircle2 size={16} />
                        </div>
                        <span className="text-gray-300 font-light">{item}</span>
                      </div>
                    </FadeInSection>
                  ))}
                </div>

                <FadeInSection delay="0.8s">
                  <div className="pt-6">
                    <Button variant="glow" onClick={scrollToCheckout}>
                      GARANTIR ACESSO IMEDIATO
                    </Button>
                  </div>
                </FadeInSection>
             </div>
          </div>
        </div>
      </section>

      {/* Section 3: Content (Glass Cards) */}
      <section id="conteudo" className="py-24 relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 z-0 opacity-10" 
             style={{backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '30px 30px'}}>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <FadeInSection>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <span className="text-brand-red text-sm font-bold tracking-widest uppercase mb-2 block">O Conteúdo</span>
                <h2 className="text-4xl md:text-5xl text-white">O Que Você Encontrará</h2>
              </div>
              <p className="text-gray-400 max-w-sm text-sm font-light">
                Um guia passo-a-passo dividido em módulos estratégicos para fácil aplicação.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Natureza Jurídica", icon: <Scale size={20}/>, desc: "Entenda a base legal da atividade farmacêutica." },
              { title: "Farmácia Popular", icon: <Users size={20}/>, desc: "Como gerir parcerias com o poder público sem riscos." },
              { title: "E-commerce", icon: <TrendingUp size={20}/>, desc: "Regras específicas para canais digitais e manipulação." },
              { title: "Tributação", icon: <DollarSign size={20}/>, desc: "Onde estão os ganhos fiscais ocultos." },
              { title: "Regulatório", icon: <AlertTriangle size={20}/>, desc: "O que esperar do futuro e como se preparar." },
              { title: "Governança", icon: <ShieldCheck size={20}/>, desc: "Construindo uma organização sólida." },
            ].map((card, idx) => (
              <FadeInSection key={idx} delay={`${idx * 0.1}s`}>
                <div className="group relative overflow-hidden p-1 rounded-xl bg-gradient-to-b from-white/10 to-transparent hover:from-brand-red/50 hover:to-transparent transition-all duration-500">
                  <div className="relative bg-[#121212] p-8 rounded-lg h-full border border-white/5">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      {card.icon}
                    </div>
                    <div className="text-gray-400 mb-4 group-hover:text-brand-red transition-colors">{card.icon}</div>
                    <h3 className="text-xl text-white mb-2">{card.title}</h3>
                    <p className="text-gray-500 text-sm font-light group-hover:text-gray-300 transition-colors">{card.desc}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Social Proof (Dark Quote Cards) */}
      <section className="py-24 border-y border-white/5 bg-[#050505]">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <h2 className="text-4xl md:text-5xl text-center text-white mb-16">
              Resultados <span className="text-brand-red">Comprovados</span>
            </h2>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "O investimento se pagou em semanas! Identificamos glosas que nem sabíamos que existiam.",
                author: "Dr. Carlos Almeida",
                role: "Farmácia Bem Estar"
              },
              {
                text: "A seção sobre tributação abriu meus olhos. Minha farmácia está muito mais segura agora.",
                author: "Ana Paula Mendes",
                role: "Drogaria Saúde Plena"
              },
              {
                text: "O guia é claro, prático e nos deu a segurança jurídica que precisávamos para focar no crescimento.",
                author: "Fernando Costa",
                role: "Rede PharmaMais"
              }
            ].map((testimonial, idx) => (
              <FadeInSection key={idx} delay={`${idx * 0.2}s`}>
                <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-white/5 relative hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                  <div className="text-brand-red mb-6 opacity-50">★★★★★</div>
                  <p className="text-gray-300 font-light italic mb-8 relative z-10 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-500">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{testimonial.author}</p>
                      <p className="text-xs text-brand-red">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: FAQ */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">Dúvidas Frequentes</h2>
            <p className="text-gray-500">Esclareça os pontos principais antes de decidir.</p>
          </div>
          <FadeInSection>
            <Accordion items={faqData} />
          </FadeInSection>
        </div>
      </section>

      {/* Pricing / Final CTA */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-red/5"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <FadeInSection>
            <div className="glass-panel rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              
              <div className="md:w-1/2 p-12 bg-gradient-to-br from-brand-red to-brand-darkRed relative overflow-hidden flex flex-col justify-center">
                 <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                 <div className="relative z-10">
                   <div className="inline-block px-3 py-1 bg-black/30 rounded text-xs text-white mb-6 uppercase tracking-wider">Oferta Limitada</div>
                   <h3 className="text-4xl font-bebas text-white mb-2">Manual da Blindagem</h3>
                   <p className="text-white/80 font-light text-sm mb-8">Edição 2024 • Gustavo Mesquita Advogados</p>
                   
                   <div className="flex items-end gap-3 mb-8">
                      <span className="text-2xl text-white/50 line-through mb-2">R$ 197</span>
                      <span className="text-7xl font-bebas text-white">R$ 47<span className="text-3xl">,90</span></span>
                   </div>
                   
                   <ul className="space-y-3 text-white/90 text-sm">
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Acesso Vitalício</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Atualizações da Legislação</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={16} /> Bônus Exclusivos</li>
                   </ul>
                 </div>
              </div>

              <div className="md:w-1/2 p-12 bg-[#121212] flex flex-col justify-center items-center text-center">
                <ShieldCheck size={48} className="text-brand-red mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Pronto para Blindar sua Farmácia?</h3>
                <p className="text-gray-400 mb-8 font-light text-sm leading-relaxed max-w-xs">
                  Não espere a próxima multa ou glosa. Adquira o conhecimento que vai proteger seu patrimônio hoje.
                </p>
                
                <Button fullWidth variant="glow" onClick={() => alert("Redirecionando para checkout...")} className="text-lg py-4">
                  QUERO COMPRAR AGORA
                </Button>
                
                <div className="mt-6 flex items-center justify-center gap-4 opacity-50">
                   {/* Payment Icons Placeholder */}
                   <div className="flex gap-2">
                     <div className="w-8 h-5 bg-gray-700 rounded"></div>
                     <div className="w-8 h-5 bg-gray-700 rounded"></div>
                     <div className="w-8 h-5 bg-gray-700 rounded"></div>
                   </div>
                   <span className="text-xs text-gray-500 flex items-center gap-1"><Lock size={10}/> Pagamento Seguro</span>
                </div>
              </div>

            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="bg-white/90 p-2 rounded">
              <img 
                src="https://i.imgur.com/vHqQ3B0.png" 
                alt="Gustavo Mesquita Advogados" 
                className="h-12 object-contain"
              />
            </div>
            <div className="flex gap-8 text-sm text-gray-400">
               <a href="#" className="hover:text-white transition-colors">Sobre Nós</a>
               <a href="#" className="hover:text-white transition-colors">Contato</a>
               <a href="#" className="hover:text-white transition-colors">Termos</a>
            </div>
          </div>
          <div className="text-center md:text-left border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between text-xs text-gray-600">
             <p>&copy; {new Date().getFullYear()} Gustavo Mesquita Advogados. Todos os direitos reservados.</p>
             <p className="mt-2 md:mt-0">Design inspirado em grandes referências.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;