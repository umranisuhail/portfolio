import { profile, contact } from '../data';
import Avatar from './common/Avatar';
import { Icon } from '../utils/icons';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-dark pt-16"
      style={
        profile.heroBackdrop
          ? { backgroundImage: `linear-gradient(rgba(11,29,46,.88),rgba(11,29,46,.95)), url(${profile.heroBackdrop})`, backgroundSize: 'cover' }
          : undefined
      }
    >
      {/* decorative glows */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-navy-light/40 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg,#fff 0 1px,transparent 1px 80px)' }}
      />

      <div className="container-x relative grid items-center gap-12 py-16 md:grid-cols-[1.3fr_1fr]">
        <div className="animate-fadeUp">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            {profile.tagline}
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-tight text-white md:text-7xl">
            {profile.creativeName}
          </h1>
          <p className="mt-2 text-sm text-white/50">({profile.fullName})</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.roles.map((r) => (
              <span
                key={r}
                className="rounded-full border border-gold/50 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-gold-light"
              >
                {r}
              </span>
            ))}
          </div>

          <p className="mt-8 max-w-xl text-lg text-white/75">
            {profile.yearsOfExperience} years of telling stories that give communities and unsung
            heroes a voice.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#portfolio" className="btn-gold">
              <Icon name="play" size={16} /> Watch My Work
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <Icon name="whatsapp" size={16} /> WhatsApp Me
            </a>
          </div>
        </div>

        <div className="relative mx-auto animate-fadeUp [animation-delay:.2s]">
          <div className="absolute -inset-3 rotate-3 rounded-md border-2 border-gold/60" />
          <Avatar
            src={profile.photo}
            name={profile.fullName}
            className="relative h-80 w-72 rounded-md shadow-2xl md:h-[26rem] md:w-80"
          />
          <div className="absolute -bottom-5 -left-5 animate-float rounded bg-gold px-4 py-3 text-navy-dark shadow-xl">
            <p className="font-display text-2xl font-bold leading-none">{profile.yearsOfExperience}+</p>
            <p className="text-xs font-semibold uppercase tracking-wide">Years in media</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/60"
        aria-label="Scroll down"
      >
        <Icon name="down" size={28} />
      </a>
    </section>
  );
}
