import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
              <Award size={16} className="text-secondary" />
              Especialista em Fisioterapia Pélvica
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Cuidando da sua{' '}
              <span className="text-secondary">saúde íntima</span> com
              excelência
            </h1>

            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              Atendimento especializado e humanizado em Fisioterapia Pélvica em
              Uberlândia. Recupere sua qualidade de vida com tratamentos baseados
              em evidências científicas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="https://wa.me/5531999014912?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20de%20fisioterapia%20p%C3%A9lvica."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-green-500/25 group"
              >
                Agende pelo WhatsApp
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="#problemas"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full transition-all duration-300 backdrop-blur-sm"
              >
                Conheça os sintomas
              </a>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Users size={18} className="text-secondary" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">+200</p>
                  <p className="text-white/60 text-xs">Pacientes atendidos</p>
                </div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Clock size={18} className="text-secondary" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">+2 anos</p>
                  <p className="text-white/60 text-xs">De experiência</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 border-2 border-secondary/30 rounded-3xl" />
              <div className="absolute -inset-8 border border-white/10 rounded-3xl" />

              <img
                src="/img/imagem alexia.png"
                alt="Dra. Aléxia Parreiras"
                className="relative w-80 h-96 lg:w-96 lg:h-[28rem] object-cover rounded-3xl shadow-2xl"
              />

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Award size={24} className="text-primary" />
                  </div>
              <div>
                <p className="font-semibold text-text text-sm">CREFITO-4</p>
                <p className="text-text-light text-xs">408066-F</p>
              </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#FAFAFA"
          />
        </svg>
      </div>
    </section>
  );
}

