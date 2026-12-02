import { ACCENT } from "../accent";
import { OTHER_LANG, ROUTES, UI, type Lang, type PageKey } from "../i18n";
import HeaderMenu from "./HeaderMenu";
import LogoMark from "./LogoMark";

// Without JavaScript the menu button cannot open the menu, so show the links instead.
const NO_JS_MENU = "@media (max-width: 1179px) { .nb-menu { display: flex !important; } .nb-menu-btn { display: none !important; } }";

// Header shared by every page. The first three links are homepage sections: on the
// homepage they scroll, elsewhere they lead back to it. The rest are the service pages.
// The last link switches to the same page in the other language.
export function SiteHeader({ lang, page }: { lang: Lang; page: PageKey }) {
  const ui = UI[lang];
  const routes = ROUTES[lang];
  const section = (id: string) => (page === "home" ? `#${id}` : `${routes.home}#${id}`);
  const other = OTHER_LANG[lang];

  return (
    <header className="nb-header">
      <noscript><style dangerouslySetInnerHTML={{ __html: NO_JS_MENU }} /></noscript>
      <a href={page === "home" ? "#top" : routes.home} aria-label={ui.homeAria} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', fontFamily: "'Literata', Georgia, serif", fontSize: '26px', letterSpacing: '-0.01em' }}><LogoMark size={30} />Nimble</a>
      <HeaderMenu label={ui.menuAria} openLabel={ui.openMenu} closeLabel={ui.closeMenu}>
        <a href={section("automations")}>{ui.menu.automations}</a>
        <a href={section("services")}>{ui.menu.solutions}</a>
        <a href={section("integration")}>{ui.menu.integration}</a>
        <a href={routes.ai}>{ui.menu.ai}</a>
        <a href={routes.training}>{ui.menu.training}</a>
        <a href={routes.geo}>{ui.menu.geo}</a>
        <a href={section("contact")} data-consult className="nb-menu-cta" style={{ color: ACCENT }}>{ui.cta}</a>
        <a href={ROUTES[other][page]} hrefLang={other} lang={other} aria-label={ui.langSwitch.aria} className="nb-lang">{ui.langSwitch.label}</a>
      </HeaderMenu>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const ui = UI[lang];
  const routes = ROUTES[lang];
  return (
    <footer style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 32px', borderTop: '1px solid #1E1B16', display: 'flex', flexWrap: 'wrap', gap: '16px 32px', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', color: '#55504A' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><LogoMark size={20} />{ui.footerLegal}</span>
      <nav aria-label={ui.footerNavAria} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
        <a href={routes.ai} style={{ color: '#55504A' }}>{ui.pageLabel.ai}</a>
        <a href={routes.training} style={{ color: '#55504A' }}>{ui.pageLabel.training}</a>
        <a href={routes.geo} style={{ color: '#55504A' }}>{ui.pageLabel.geo}</a>
        <a href="mailto:office@getnimble.bg" style={{ color: '#55504A' }}>office@getnimble.bg</a>
      </nav>
    </footer>
  );
}
