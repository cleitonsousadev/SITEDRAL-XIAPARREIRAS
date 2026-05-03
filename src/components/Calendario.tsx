import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CalendarDays, MessageCircle } from 'lucide-react';

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// Dias disponíveis para agendamento (exemplo: segunda a sexta, exceto feriados)
function getDiasDoMes(ano: number, mes: number) {
  const primeiroDia = new Date(ano, mes, 1).getDay();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const dias: { dia: number; disponivel: boolean }[] = [];

  // Preencher dias vazios do início
  for (let i = 0; i < primeiroDia; i++) {
    dias.push({ dia: 0, disponivel: false });
  }

  for (let d = 1; d <= totalDias; d++) {
    const data = new Date(ano, mes, d);
    const diaSemana = data.getDay();
    // Disponível segunda(1) a sexta(5)
    const disponivel = diaSemana >= 1 && diaSemana <= 5;
    dias.push({ dia: d, disponivel });
  }

  return dias;
}

function formatarData(dia: number, mes: number, ano: number) {
  return `${String(dia).padStart(2, '0')}/${String(mes + 1).padStart(2, '0')}/${ano}`;
}

export default function Calendario() {
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());
  const [diaSelecionado, setDiaSelecionado] = useState<number | null>(null);

  const dias = getDiasDoMes(ano, mes);

  const mesAnterior = () => {
    if (mes === 0) {
      setMes(11);
      setAno(ano - 1);
    } else {
      setMes(mes - 1);
    }
    setDiaSelecionado(null);
  };

  const mesProximo = () => {
    if (mes === 11) {
      setMes(0);
      setAno(ano + 1);
    } else {
      setMes(mes + 1);
    }
    setDiaSelecionado(null);
  };

  const agendarWhatsApp = (dia: number) => {
    const dataStr = formatarData(dia, mes, ano);
    const mensagem = encodeURIComponent(
      `Olá! Gostaria de agendar uma consulta de fisioterapia pélvica para o dia ${dataStr}. Poderia me confirmar a disponibilidade?`
    );
    window.open(`https://wa.me/5531999014912?text=${mensagem}`, '_blank');
  };

  return (
    <section id="calendario" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Agendamento
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-text mb-4">
            Escolha sua <span className="text-primary">data</span>
          </h2>
          <p className="text-text-light leading-relaxed max-w-xl mx-auto">
            Selecione um dia disponível no calendário e agende sua consulta
            diretamente pelo WhatsApp de forma rápida e prática.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-bg rounded-3xl p-6 lg:p-8 shadow-lg shadow-primary/5 border border-border"
        >
          {/* Header do calendário */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={mesAnterior}
              className="w-10 h-10 rounded-xl bg-white border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              <CalendarDays size={20} className="text-primary" />
              <h3 className="text-lg font-semibold text-text">
                {MESES[mes]} <span className="text-text-light font-normal">{ano}</span>
              </h3>
            </div>
            <button
              onClick={mesProximo}
              className="w-10 h-10 rounded-xl bg-white border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dias da semana */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DIAS_SEMANA.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-text-muted py-2">
                {d}
              </div>
            ))}
          </div>

          {/* Dias do mês */}
          <div className="grid grid-cols-7 gap-1">
            {dias.map((item, idx) => (
              <div key={idx} className="aspect-square">
                {item.dia === 0 ? (
                  <div className="w-full h-full" />
                ) : (
                  <button
                    onClick={() => item.disponivel && setDiaSelecionado(item.dia)}
                    disabled={!item.disponivel}
                    className={`w-full h-full rounded-xl text-sm font-medium transition-all duration-200 ${
                      item.disponivel
                        ? diaSelecionado === item.dia
                          ? 'bg-primary text-white shadow-lg shadow-primary/25'
                          : 'bg-white text-text hover:bg-primary/10 hover:text-primary border border-border'
                        : 'text-text-muted/40 cursor-not-allowed bg-transparent'
                    }`}
                  >
                    {item.dia}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Legenda */}
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg bg-white border border-border" />
              <span className="text-xs text-text-light">Disponível</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg bg-primary" />
              <span className="text-xs text-text-light">Selecionado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-lg bg-transparent" />
              <span className="text-xs text-text-light">Indisponível</span>
            </div>
          </div>

          {/* Botão de agendamento */}
          {diaSelecionado && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <button
                onClick={() => agendarWhatsApp(diaSelecionado)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25"
              >
                <MessageCircle size={20} />
                Agendar para {formatarData(diaSelecionado, mes, ano)}
              </button>
              <p className="text-text-muted text-xs mt-2">
                Você será redirecionado para o WhatsApp
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

