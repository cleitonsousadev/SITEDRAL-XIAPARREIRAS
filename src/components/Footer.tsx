import { motion } from 'framer-motion';
import { Heart, Instagram, Phone } from 'lucide-react';

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/img/logo.png" alt="Logo" className="h-12 w-auto" />
              <div>
                <p className="font-semibold text-lg">Dra. Aléxia Parreiras</p>
                <p className="text-white/60 text-sm">Fisioterapia Pélvica</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Cuidando da sua saúde íntima com excelência, humanização e
              base científica em Uberlândia/MG.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-3">
              {['Início', 'Sobre', 'História', 'Serviços', 'Contato'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-white/70 hover:text-secondary transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Phone size={16} className="text-secondary" />
                (31) 99901-4912
              </li>
              <li className="text-white/70 text-sm">
                R. Dr. Leopoldo de Castro, 500 - Sala 505
              </li>
              <li className="text-white/70 text-sm">
                Pres. Roosevelt, Uberlândia - MG, 38401-064
              </li>
              <li className="text-white/70 text-sm">
                Seg–Sex: 07:00–20:30 | Sáb: 07:00–12:00
              </li>
              <li className="text-white/70 text-sm">
                CREFITO-4/408066-F
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.instagram.com/fisioalexiapar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/5531999014912?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20de%20fisioterapia%20p%C3%A9lvica."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm flex items-center gap-1">
            © {ano} Dra. Aléxia Parreiras. Feito com
            <Heart size={14} className="text-secondary fill-secondary" />
            em Uberlândia
          </p>
          <p className="text-white/40 text-xs">
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

