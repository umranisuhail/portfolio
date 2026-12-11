import { useEffect, useState } from 'react';
import { navItems } from '../data';
import { profile } from '../data';
import { Icon } from '../utils/icons';

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const y = window.scrollY + 120;
      let current = 'home';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? 'bg-navy-dark/95 shadow-lg backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display text-xl font-bold text-white">
          {profile.logo && <img src={profile.logo} alt="" className="h-9 w-9 object-contain" />}
          {profile.creativeName}
          <span className="text-gold">.</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`px-3 py-2 text-sm transition ${
                active === n.id ? 'text-gold' : 'text-white/80 hover:text-white'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      {open && (
        <nav className="container-x flex flex-col pb-4 lg:hidden">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className={`border-b border-white/10 py-3 text-sm ${
                active === n.id ? 'text-gold' : 'text-white/85'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
