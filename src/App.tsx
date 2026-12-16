import type { Dict, Lang } from './i18n/types';
import { pt } from './i18n/pt';
import { en } from './i18n/en';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Games } from './components/Games';
import { Studio } from './components/Studio';
import { Process } from './components/Process';
import { Team } from './components/Team';
import { Jobs } from './components/Jobs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const dictionaries: Record<Lang, Dict> = { pt, en };

export function App({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <>
      <Header t={t} />
      <main>
        <Hero t={t} />
        <Games t={t} />
        <Studio t={t} />
        <Process t={t} />
        <Team t={t} />
        <Jobs t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
