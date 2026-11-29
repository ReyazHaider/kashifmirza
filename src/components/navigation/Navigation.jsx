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

  const scrollTo = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`site-header nav-editorial`}>
      <button className="wordmark" onClick={() => scrollTo('#top')} aria-label="Kashif home">
        <img src={`${import.meta.env.BASE_URL}images/Logo.png`} alt="Kashif Mirza" />
      </button>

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
      <div className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}>
        {navigation.map((item) => (
          <button key={item.href} onClick={() => scrollTo(item.href)}>{item.label}</button>
        ))}
        <a href={`mailto:${profile.contactEmail}`}>Let’s connect <ArrowUpRight size={18} /></a>
      </div>
    </header>
  );
}
