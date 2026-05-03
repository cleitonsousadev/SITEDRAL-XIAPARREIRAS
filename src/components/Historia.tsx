import { motion } from 'framer-motion';
import { BookOpen, Quote } from 'lucide-react';

export default function Historia() {
  return (
    <section id="historia" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Minha Trajetória
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">
            Conheça a <span className="text-primary">Dra. Aléxia</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-bg rounded-3xl p-8 lg:p-12 shadow-lg shadow-primary/5 border border-border relative"
        >
          <div className="absolute -top-6 left-8">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
              <BookOpen size={24} className="text-white" />
            </div>
          </div>

          <div className="pt-4 space-y-6 text-text-light leading-relaxed text-base lg:text-lg">
            <p>
              Para quem ainda não me conhece, prazer, eu sou Aléxia, graduada em
              Fisioterapia pela Universidade Federal de Uberlândia, e
              completamente apaixonada pela área da saúde da mulher/fisioterapia
              pélvica.
            </p>

            <p>
              Descobri essa vocação desde o primeiro período de faculdade, em que
              conheci o poder da fisioterapia para tratamento de disfunções
              sexuais femininas.
            </p>

            <p>
              Ao longo da faculdade me dediquei por inteira a este tema, e também
              fui descobrindo outras atuações dentro da saúde da mulher, como
              tratamento para incontinência urinária, prolapsos, preparação para
              parto, entre outros. Foi nesse momento que tive a certeza de que é
              este o caminho que quero seguir em minha vida profissional.
            </p>
          </div>

          {/* Destaque especial para "Conhecimento é poder!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-10 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl" />
            <div className="relative flex flex-col items-center text-center p-8 lg:p-10">
              <Quote size={32} className="text-primary mb-4" />
              <p className="text-2xl lg:text-3xl font-bold text-primary tracking-tight">
                Lembrem-se sempre:
              </p>
              <p className="text-3xl lg:text-5xl font-extrabold text-primary mt-2 tracking-tight">
                Conhecimento é poder!
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

