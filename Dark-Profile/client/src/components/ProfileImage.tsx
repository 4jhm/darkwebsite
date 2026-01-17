import { motion } from "framer-motion";

export function ProfileImage() {
  return (
    <motion.div
      className="relative w-36 h-36 md:w-52 md:h-52 mx-auto mb-12"
      animate={{ 
        y: [0, -15, 0],
      }}
      transition={{ 
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut" 
      }}
    >
      {/* Glow effect behind the image */}
      <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl transform scale-110" />
      
      <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
        <img 
          src="https://cdn.discordapp.com/attachments/1449800192776736918/1461771953043148986/9ace460c22a744ab66c9c52eeafed996.jpg?ex=696bc4b8&is=696a7338&hm=0c2f44ce06a4374b684ada6cbdb1a23f305d4017cabf20426867a7bcbc433ca6&" 
          alt="Profile"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
}
