import {
  Film, Drama, Music, Newspaper, Video, Camera, Mic, Megaphone, Award, Languages,
  Mail, Phone, MessageCircle, Play, X, ExternalLink, FileText, Download, Menu,
  Clapperboard, Share2, ChevronDown, MapPin, Palette, Maximize2,
} from 'lucide-react';

const icons = {
  film: Film, drama: Drama, music: Music, newspaper: Newspaper, video: Video,
  camera: Camera, mic: Mic, megaphone: Megaphone, award: Award, languages: Languages,
  mail: Mail, phone: Phone, whatsapp: MessageCircle, play: Play, close: X,
  external: ExternalLink, file: FileText, download: Download, menu: Menu,
  clapper: Clapperboard, location: MapPin, palette: Palette, expand: Maximize2, share: Share2, down: ChevronDown,
};

export function Icon({ name, ...props }) {
  const Cmp = icons[name] || Film;
  return <Cmp {...props} />;
}
