import { profile, footer } from '../data';

export default function Footer() {
  return (
    <footer className="bg-black py-8 text-center text-sm text-white/50">
      <div className="container-x">
        © {new Date().getFullYear()} {profile.creativeName} · {footer.text}
      </div>
    </footer>
  );
}
