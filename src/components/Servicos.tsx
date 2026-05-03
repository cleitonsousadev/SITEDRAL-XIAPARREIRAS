import { motion } from 'framer-motion';
import { Heart, Activity, Baby, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

const servicos = [
  {
    icon: Heart,
    title: 'Reabilitação Pélvica',
    desc: 'Tratamento especializado para disfunções do assoalho pélvico, incontinência urinária e fecal com técnicas avançadas.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Activity,
    title: 'Dor Pélvica Crônica',
    desc: 'Avaliação e tratamento multidisciplinar de dores pélvicas persistentes com abordagem fisioterapêutica especializada.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Baby,
    title: 'Pós-Parto',
    desc: 'Reabilitação completa do assoalho pélvico após o parto, promovendo recuperação segura e eficaz.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: ShieldCheck,
    title: 'Prevenção',
    desc: 'Programas preventivos personalizados para manter a saúde pélvica em dia em todas as fases da vida.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Sparkles,
    title: 'Saúde Intima',
    desc: 'Cuidados especializados para disfunções sexuais e qualidade de vida íntima feminina e masculina.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: UserCheck,
    title: 'Gestantes',
    desc: 'Acompanhamento fisioterapêutico durante a gestação para preparação do parto e prevenção de disfunções.',
    color: 'bg-sky-50 text-sky-600',
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-text mb-6">
            Especialidades em{' '}
            <span className="text-primary">Fisioterapia Pélvica</span>
          </h2>
          <p className="text-text-light leading-relaxed">
            Oferecemos tratamentos especializados e individualizados para cada
            fase da sua vida, sempre com o cuidado e a excelência que você
            merece.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicos.map((s, index) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-bg rounded-3xl p-8 hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 border border-transparent hover:border-border"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <s.icon size={28} strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors">
                {s.title}
              </h3>

              <p className="text-text-light leading-relaxed text-sm">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

