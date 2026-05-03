import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, MessageCircle } from 'lucide-react';

const problemas = [
  {
    titulo: 'Incontinência Urinária',
    desc: 'Perda involuntária de urina ao tossir, espirrar, rir ou fazer esforço físico. Pode afetar a qualidade de vida e a autoestima.',
    sintomas: ['Vazamento ao espirrar', 'Urgência para urinar', 'Noctúria (acordar à noite)'],
  },
  {
    titulo: 'Incontinência Fecal',
    desc: 'Dificuldade em controlar a evacuação. Pode estar relacionada a fraqueza dos músculos do assoalho pélvico.',
    sintomas: ['Perda de gases', 'Urgência evacuatória', 'Sensação de incompleto'],
  },
  {
    titulo: 'Dor Pélvica Crônica',
    desc: 'Dor persistente na região pélvica que pode irradiar para lombar, pernas ou virilha. Afeta homens e mulheres.',
    sintomas: ['Dor durante relação', 'Desconforto ao sentar', 'Dor lombar associada'],
  },
  {
    titulo: 'Prolapso de Órgãos',
    desc: 'Queda de órgãos pélvicos (bexiga, útero, reto) devido à fraqueza do assoalho pélvico.',
    sintomas: ['Sensação de peso', 'Bolo na vagina', 'Dificuldade para urinar'],
  },
  {
    titulo: 'Disfunções Sexuais',
    desc: 'Dor durante a relação sexual (dispareunia), dificuldade de relaxamento ou falta de sensibilidade.',
    sintomas: ['Dispareunia', 'Vaginismo', 'Falta de lubrificação'],
  },
  {
    titulo: 'Constipação Crônica',
    desc: 'Dificuldade persistente para evacuar, muitas vezes relacionada à disfunção do assoalho pélvico.',
    sintomas: ['Evacuação incompleta', 'Esforço excessivo', 'Dor abdominal'],
  },
];

export default function Problemas() {
  const agendarWhatsApp = (problema: string) => {
    const mensagem = encodeURIComponent(
      `Olá! Tenho interesse em tratar ${problema.toLowerCase()}. Gostaria de agendar uma avaliação. Poderia me ajudar?`
    );
    window.open(`https://wa.me/5531999014912?text=${mensagem}`, '_blank');
  };

  return (
    <section id="problemas" className="py-24 lg:py-32 bg-bg relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Saúde Pélvica
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-text mb-6">
            Possíveis problemas no{' '}
            <span className="text-primary">assoalho pélvico</span>
          </h2>
          <p className="text-text-light leading-relaxed">
            Muitas pessoas sofrem em silêncio com disfunções pélvicas. Conheça
            os principais sinais e saiba que existe tratamento especializado.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {problemas.map((p, index) => (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 border border-transparent hover:border-border"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle size={20} className="text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors">
                  {p.titulo}
                </h3>
              </div>

              <p className="text-text-light text-sm leading-relaxed mb-4">
                {p.desc}
              </p>

              <div className="space-y-2 mb-6">
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
                  Principais sintomas:
                </p>
                <ul className="space-y-1">
                  {p.sintomas.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-text-light">
                      <ArrowRight size={12} className="text-primary flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => agendarWhatsApp(p.titulo)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary/5 hover:bg-primary text-primary hover:text-white font-medium rounded-xl transition-all duration-300 text-sm"
              >
                <MessageCircle size={16} />
                Agendar avaliação
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA geral */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-primary rounded-3xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Se identificou com algum desses sintomas?
            </h3>
            <p className="text-white/80 max-w-xl mx-auto mb-8">
              Não espere piorar. A fisioterapia pélvica pode te ajudar a
              recuperar sua qualidade de vida de forma natural e eficaz.
            </p>
            <button
              onClick={() => {
                const mensagem = encodeURIComponent(
                  'Olá! Gostaria de agendar uma avaliação de fisioterapia pélvica. Poderia me ajudar?'
                );
                window.open(`https://wa.me/5531999014912?text=${mensagem}`, '_blank');
              }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25"
            >
              <MessageCircle size={20} />
              Falar no WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

