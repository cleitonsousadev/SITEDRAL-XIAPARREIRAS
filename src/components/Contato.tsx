import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const contatos = [
  {
    icon: MapPin,
    title: 'Endereço',
    info: 'R. Dr. Leopoldo de Castro, 500 - Sala 505',
    desc: 'Pres. Roosevelt, Uberlândia - MG, 38401-064',
  },
  {
    icon: Phone,
    title: 'Telefone / WhatsApp',
    info: '(31) 99901-4912',
    desc: 'Atendimento via WhatsApp',
  },
  {
    icon: Mail,
    title: 'E-mail',
    info: 'alexia-parreiras@hotmail.com',
    desc: 'Resposta em até 24h',
  },
  {
    icon: Clock,
    title: 'Horário de Atendimento',
    info: 'Seg a Sex: 07:00–20:30 | Sáb: 07:00–12:00',
    desc: 'Atendimento com hora marcada',
  },
];

export default function Contato() {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <section id="contato" className="py-24 lg:py-32 bg-bg relative overflow-hidden">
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
            Entre em Contato
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-text mb-6">
            Agende sua <span className="text-primary">consulta</span>
          </h2>
          <p className="text-text-light leading-relaxed">
            Estou aqui para ajudar você a recuperar sua qualidade de vida. Entre
            em contato e vamos conversar sobre o melhor tratamento para você.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {contatos.map((c, index) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <c.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-text mb-1">{c.title}</h4>
                  <p className="text-text font-medium text-sm">{c.info}</p>
                  <p className="text-text-muted text-xs mt-1">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-lg shadow-primary/5">
              <h3 className="text-xl font-bold text-text mb-6">
                Envie uma mensagem
              </h3>

              {enviado ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-text mb-2">
                    Mensagem enviada!
                  </h4>
                  <p className="text-text-light">
                    Entrarei em contato em breve.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Nome completo
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text placeholder:text-text-muted"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text placeholder:text-text-muted"
                        placeholder="(34) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-bg rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text placeholder:text-text-muted"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Como posso ajudar?
                    </label>
                    <textarea
                      rows={4}
                      required
                      className="w-full px-4 py-3 bg-bg rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-text placeholder:text-text-muted resize-none"
                      placeholder="Descreva seus sintomas ou dúvidas..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                  >
                    <Send size={18} />
                    Enviar mensagem
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

