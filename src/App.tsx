import type { Dict, Lang, Page } from './i18n/types';
import { pt } from './i18n/pt';
import { en } from './i18n/en';
import { getLinks } from './routes';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Games } from './components/Games';
import { Studio } from './components/Studio';
import { Process } from './components/Process';
import { Team } from './components/Team';
import { Jobs } from './components/Jobs';
import { Contact } from './components/Contact';
import { Privacy } from './components/Privacy';
import { Footer } from './components/Footer';

const dictionaries: Record<Lang, Dict> = { pt, en };

export function App({ lang, page }: { lang: Lang; page: Page }) {
  const t = dictionaries[lang];
  const links = getLinks(lang, page);
  return (
    <>
      <Header t={t} links={links} />
      <main>
        {page === 'home' ? (
          <>
            <Hero t={t} />
            <Games t={t} />
            <Studio t={t} />
            <Process t={t} />
            <Team t={t} />
            <Jobs t={t} />
            <Contact t={t} lang={lang} links={links} />
          </>
        ) : (
          <Privacy t={t} />
        )}
      </main>
      <Footer t={t} links={links} />
    </>
  );
}
