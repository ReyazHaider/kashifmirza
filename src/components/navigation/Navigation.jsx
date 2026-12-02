import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../../data/navigation';
import { profile } from '../../data/profile';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observers = navigation.map((item) => {
      const section = document.querySelector(item.href);
      if (!section) return null;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActive(item.href);
      }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
      observer.observe(section);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  return (
    <header className="site-header nav-editorial">
      <a className="wordmark" href="#top" aria-label="Kashif home">
        <img src={`${import.meta.env.BASE_URL}images/Logo.png`} alt="Kashif Mirza" />
      </a>

      <nav className="desktop-navigation" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className={active === item.href ? 'active' : ''} aria-current={active === item.href ? 'location' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="header-contact" href={`mailto:${profile.contactEmail}`}>Let’s connect <ArrowUpRight size={15} /></a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
        ))}
        <a href={`mailto:${profile.contactEmail}`} onClick={() => setMenuOpen(false)}>Let’s connect <ArrowUpRight size={18} /></a>
      </nav>
    </header>
  );
}
