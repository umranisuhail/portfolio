import { profile, footer } from '../data';

export default function Footer() {
  return (
    <footer className="bg-black py-8 text-center text-sm text-white/50">
      <div className="container-x">
        {profile.logo && <img src={profile.logo} alt="" className="mx-auto mb-3 h-14 w-14 object-contain" />}
        © {new Date().getFullYear()} {profile.creativeName} · {footer.text}
      </div>
    </footer>
  );
}
