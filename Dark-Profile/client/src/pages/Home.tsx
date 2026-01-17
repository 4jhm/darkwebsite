import { useSocials } from "@/hooks/use-socials";
import { TypingText } from "@/components/TypingText";
import { ProfileImage } from "@/components/ProfileImage";
import { SocialIcon } from "@/components/SocialIcon";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const { data: socials, isLoading } = useSocials();
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-black cursor-pointer"
      onClick={() => !hasEntered && setHasEntered(true)}
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50 grayscale brightness-75"
        >
          <source src="https://cdn.discordapp.com/attachments/1400523842702676119/1460498495080501248/tiktok_natssumi999_7577487550240214275.mp4?ex=696bbff7&is=696a6e77&hm=750fb11d33e86eefc1f4b778eefe285de5b45a4722acc8e6fcb24dcc973700fb&" type="video/mp4" />
        </video>
        <div className={`absolute inset-0 bg-black/40 transition-all duration-1000 ${hasEntered ? 'backdrop-blur-[2px]' : 'backdrop-blur-xl'}`} />
      </div>

      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-50 absolute inset-0 flex items-center justify-center bg-black/20"
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/60 font-mono tracking-[0.2em] text-sm uppercase"
            >
              Click to enter
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content Container */}
      <motion.main 
        className="z-10 w-full max-w-2xl text-center"
        animate={{ 
          filter: hasEntered ? "blur(0px)" : "blur(10px)",
          opacity: hasEntered ? 1 : 0.3,
          scale: hasEntered ? 1 : 0.95
        }}
        transition={{ duration: 1 }}
      >
        
        {/* Floating Profile */}
        <ProfileImage />

        {/* Typing Name */}
        <div className="mb-16 min-h-[80px]">
          <TypingText 
            text="4jhm" 
            typingSpeed={200}
            deletingSpeed={150}
            waitDuration={2000}
          />
        </div>

        {/* Social Links */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          {isLoading ? (
            // Skeleton loading state
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            socials?.map((link, index) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + (index * 0.1) }}
              >
                <SocialIcon 
                  platform={link.platform} 
                  url={link.url} 
                  iconName={link.icon} 
                />
              </motion.div>
            ))
          )}
        </motion.div>
      </motion.main>

      {/* Footer / Copyright */}
      <footer className="absolute bottom-6 text-center w-full text-white/20 text-xs font-mono">
        <p>&copy; {new Date().getFullYear()} 4jhm. All rights reserved.</p>
      </footer>
    </div>
  );
}
