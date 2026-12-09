import { LangProvider } from './i18n';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Temple } from './components/Temple';
import { Events } from './components/Events';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';

export default function App() {
  return (
    <LangProvider>
      <div className="min-h-screen bg-white">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Temple />
          <Events />
          <Gallery />
          <Location />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </LangProvider>
  );
}
