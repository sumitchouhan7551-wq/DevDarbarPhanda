import { LangProvider } from './i18n';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { EventBanner } from './components/EventBanner';
import { Panchang } from './components/Panchang';
import { About } from './components/About';
import { History } from './components/History';
import { Temple } from './components/Temple';
import { Aarti } from './components/Aarti';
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
          <section className="py-10 bg-orange-50">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-6">
              <EventBanner />
              <Panchang />
            </div>
          </section>
          <About />
          <History />
          <Temple />
          <Aarti />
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
