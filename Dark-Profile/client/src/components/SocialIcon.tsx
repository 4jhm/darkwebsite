import { 
  FaTwitter, 
  FaGithub, 
  FaInstagram, 
  FaLinkedin, 
  FaDiscord, 
  FaYoutube, 
  FaTwitch,
  FaGlobe 
} from "react-icons/fa";
import { motion } from "framer-motion";

interface SocialIconProps {
  platform: string;
  url: string;
  iconName: string;
}

const iconMap: Record<string, React.ElementType> = {
  twitter: FaTwitter,
  x: FaTwitter,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  discord: FaDiscord,
  youtube: FaYoutube,
  twitch: FaTwitch,
  website: FaGlobe,
};

export function SocialIcon({ platform, url, iconName }: SocialIconProps) {
  // Normalize icon name or platform to find a match
  const key = (iconName || platform).toLowerCase().replace(/[^a-z0-9]/g, '');
  const IconComponent = iconMap[key] || FaGlobe;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-white transition-all p-3 rounded-full hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <IconComponent className="w-6 h-6 md:w-7 md:h-7" />
      <span className="sr-only">{platform}</span>
    </motion.a>
  );
}
