import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Historia from './components/Historia';
import Servicos from './components/Servicos';
import Problemas from './components/Problemas';
import Calendario from './components/Calendario';
import Contato from './components/Contato';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAFAFA' }}>
      <Navbar />
      <Hero />
      <Sobre />
      <Historia />
      <Servicos />
      <Problemas />
      <Calendario />
      <Contato />
      <Footer />
    </div>
  );
}

