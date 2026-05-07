/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Wrench, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X,
  Star,
  CheckCircle2,
  Car,
  Gauge,
  Tool
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Manutenção Preventiva",
      description: "Troca de óleo, filtros e revisão geral para garantir a longevidade do seu veículo.",
      icon: <Clock className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Injeção Eletrônica",
      description: "Diagnóstico computadorizado avançado para identificar e corrigir falhas de performance.",
      icon: <Settings className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Sistema de Freios",
      description: "Segurança em primeiro lugar. Revisão e troca de pastilhas, discos e fluido de freio.",
      icon: <ShieldCheck className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Suspensão e Direção",
      description: "Alinhamento, balanceamento e manutenção de amortecedores para um dirigir suave.",
      icon: <Wrench className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-700 p-2 rounded flex items-center justify-center text-white text-xl font-bold">
              P
            </div>
            <span className={`text-xl font-black tracking-tight uppercase ${scrolled ? "text-slate-800" : "text-white md:text-slate-800"}`}>
              PRECISION<span className="text-blue-700">AUTO</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Início", "Serviços", "Sobre", "Depoimentos"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-semibold transition-colors hover:text-blue-700 ${
                  scrolled ? "text-slate-600" : "text-slate-200 md:text-slate-600"
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-blue-700 text-white px-6 py-2.5 rounded-md font-bold text-sm hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/10 active:scale-95">
              AGENDAR AGORA
            </button>
          </div>

          <button className="md:hidden text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {["Início", "Serviços", "Sobre", "Contato"].map((item) => (
                <a key={item} href="#" className="text-lg font-medium text-slate-600 px-2 py-1" onClick={() => setIsMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <button className="bg-blue-600 text-white px-5 py-3 rounded-xl text-center font-semibold">
                Agendar Agora
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="início" className="relative h-screen flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?auto=format&fit=crop&q=80&w=2000" 
            alt="Oficina moderna"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-700/20 border border-blue-500/30 px-3 py-1 rounded-full text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4" />
                Tecnologia de Ponta & Confiança
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
                Cuidamos do seu carro com <span className="text-blue-500">precisão alemã</span> e tecnologia.
              </h1>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-lg italic opacity-80">
                Referência em mecânica especializada. Diagnóstico preciso, peças originais e profissionais certificados para garantir sua tranquilidade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button id="cta-hero" className="bg-blue-700 text-white px-8 py-4 rounded-md text-sm font-bold uppercase tracking-wide hover:bg-blue-800 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-900/20">
                  Agende sua Revisão
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex gap-4">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg flex gap-4 items-center">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-xl">⚙️</div>
                    <div>
                      <div className="text-white font-bold text-sm leading-tight">+15 Anos</div>
                      <div className="text-slate-400 text-[10px] italic">de experiência</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Badges Section */}
      <section className="relative z-20 -mt-16 sm:-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Anos de Experiência", value: "15+", icon: <Clock className="w-8 h-8 text-blue-600" /> },
              { label: "Clientes Satisfeitos", value: "5k+", icon: <ShieldCheck className="w-8 h-8 text-blue-600" /> },
              { label: "Garantia de Serviço", value: "100%", icon: <CheckCircle2 className="w-8 h-8 text-blue-600" /> }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 flex items-center gap-6 border border-slate-100"
              >
                <div className="bg-slate-50 p-4 rounded-xl">{stat.icon}</div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-blue-700 font-bold uppercase tracking-widest text-[10px] mb-2">Nossos Serviços</h2>
              <h3 className="text-3xl font-bold text-slate-800 leading-none mb-2 tracking-tight">Soluções Especializadas</h3>
              <p className="text-slate-500 text-sm">Soluções completas para veículos nacionais e importados.</p>
            </div>
            <div className="text-blue-700 font-bold text-xs cursor-pointer border-b-2 border-blue-700 pb-1 uppercase tracking-wider hidden sm:block hover:text-blue-800 hover:border-blue-800 transition-all">
              Ver catálogo completo →
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-slate-100 bg-slate-50/50 p-6 rounded-xl hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Split Layout */}
      <section id="sobre" className="bg-slate-900 py-24 sm:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1200" 
                alt="Equipe trabalhando" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            </div>
            {/* Decors */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-blue-700 rounded-full blur-[100px] opacity-20" />
            <div className="absolute -top-12 -left-12 bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hidden sm:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg"><Star className="text-white w-6 h-6 fill-current" /></div>
                <div>
                  <div className="text-white font-bold text-sm tracking-tight">4.9/5 Estrelas</div>
                  <div className="text-slate-400 text-[10px] uppercase font-bold tracking-widest leading-none">Avaliação Geral</div>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-blue-700 flex items-center justify-center text-[10px] text-white font-bold tracking-tight">+1.2k</div>
              </div>
            </div>
          </div>

          <div className="flex-1 text-white">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-[10px] mb-4">Por que Nós?</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">Inovação no atendimento e precisão mecânica.</h3>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed italic opacity-80">
              Diferente de oficinas tradicionais, unimos a paixão por carros com as mais modernas ferramentas de software e hardware do mercado automotivo.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: "Transparência Total", desc: "Checklist digital enviado para seu celular com fotos e vídeos das peças que precisam de atenção." },
                { title: "Peças Certificadas", desc: "Utilizamos apenas componentes de primeira linha com garantia estendida." },
                { title: "Especialistas Treinados", desc: "Nossos mecânicos passam por recertificações trimestrais nas principais montadoras." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-700/20 rounded-lg flex items-center justify-center text-blue-500 group-hover:bg-blue-700 group-hover:text-white transition-all">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-100 mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <button className="mt-12 bg-white text-slate-900 px-8 py-4 rounded-md font-bold uppercase text-xs tracking-widest hover:bg-blue-700 hover:text-white transition-all flex items-center gap-2 shadow-lg hover:shadow-blue-500/20">
              Conheça Nossa História <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-24 sm:py-32 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">O que dizem nossos clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Ricardo Santos", role: "Empresário", text: "Melhor oficina que já levei meu BMW. O diagnóstico foi super rápido e o atendimento é diferenciado.", rating: 5 },
              { name: "Mariana Costa", role: "Arquiteta", text: "Adorei o checklist digital! Me senti muito segura sabendo exatamente o que estava sendo trocado no meu carro.", rating: 5 },
              { name: "Julia Pereira", role: "Autônoma", text: "Preço justo e serviços impecáveis. Finalmente uma oficina que explica tudo sem enrolação.", rating: 5 }
            ].map((test, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-lg text-slate-700 italic mb-8 leading-relaxed">"{test.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center font-bold text-blue-700 text-xl border border-blue-100">
                    {test.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 leading-none mb-1">{test.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{test.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-slate-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="grid grid-cols-6 h-full border-x border-white/10">
             {[...Array(5)].map((_, i) => <div key={i} className="border-r border-white/10"></div>)}
           </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <span className="text-blue-500 font-bold uppercase tracking-widest text-[10px] mb-4 block">Segurança em Primeiro Lugar</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Agende sua revisão hoje mesmo!</h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto italic">
            Não espere um problema aparecer. A manutenção preventiva economiza tempo e dinheiro no longo prazo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-blue-700 text-white px-10 py-4 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Ligar Agora
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-all">
              Agendamento Online
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="h-auto md:h-24 bg-slate-900 border-t border-slate-800 flex items-center px-4 sm:px-6 lg:px-10 shrink-0 py-8 md:py-0">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1 leading-none">Endereço</p>
              <p className="text-white text-sm font-medium">Av. Industrial, 4500 - São Paulo, SP</p>
            </div>
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1 leading-none">Atendimento</p>
              <p className="text-white text-sm font-medium">Seg-Sex: 08:00 às 18:00</p>
            </div>
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1 leading-none">Contato</p>
              <p className="text-white text-sm font-medium">(11) 98888-7777</p>
            </div>
          </div>
          <div className="flex gap-4">
            {["FB", "IG", "WA"].map(soc => (
              <div key={soc} className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-white text-[10px] font-bold hover:border-blue-500 hover:text-blue-500 transition-all cursor-pointer">
                {soc}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

// Add a custom spin animation for the logo
// Usually this goes in index.css but I'll add it here for completeness if I can or in index.css later
// For now, Tailwind's animate-spin is enough or custom class.

