import { motion } from 'framer-motion';
import { GraduationCap, Stethoscope, Heart, Shield } from 'lucide-react';

const diferenciais = [
  {
    icon: GraduationCap,
    title: 'Formação Especializada',
    desc: 'Graduada em Fisioterapia com múltiplas especializações na área pélvica.',
  },
  {
    icon: Stethoscope,
    title: 'Atendimento Individualizado',
    desc: 'Cada paciente recebe um plano de tratamento único e personalizado.',
  },
  {
    icon: Heart,
    title: 'Acolhimento Humanizado',
    desc: 'Ambiente acolhedor e seguro para discutir sua saúde com tranquilidade.',
  },
  {
    icon: Shield,
    title: 'Base Científica',
    desc: 'Tratamentos fundamentados nas mais recentes evidências científicas.',
  },
];

export default function Sobre() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl" />
              <img
                src="/img/ALEXIA PARREIRAS IMG.png"
                alt="Dra. Aléxia Parreiras"
                className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl object-cover"
              />

              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl p-5 shadow-xl">
                <p className="text-3xl font-bold">+2</p>
                <p className="text-sm text-white/80">Anos de experiência</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
              Sobre a Profissional
            </span>

            <h2 className="text-3xl lg:text-4xl font-bold text-text mb-2 leading-tight">
              Dra. Aléxia Parreiras
              <span className="text-primary">.</span>
            </h2>
            <p className="text-sm text-text-light mb-6">
              CREFITO-4/408066-F
            </p>

            <div className="space-y-4 text-text-light leading-relaxed mb-8">
              <p>
                Fisioterapeuta apaixonada pela saúde pélvica e pelo bem-estar de
                seus pacientes. Com anos de experiência dedicados à reabilitação
                do assoalho pélvico, ajudo homens e mulheres a recuperarem sua
                qualidade de vida.
              </p>
              <p>
                Meu compromisso é oferecer um atendimento acolhedor, sem
                julgamentos, onde cada paciente se sinta à vontade para cuidar
                da sua saúde íntima com dignidade e respeito.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {diferenciais.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-text-light text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

