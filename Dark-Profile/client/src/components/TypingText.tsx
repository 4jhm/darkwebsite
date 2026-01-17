import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypingTextProps {
  text: string;
  waitDuration?: number;
  typingSpeed?: number;
  deletingSpeed?: number;
}

export function TypingText({ 
  text, 
  waitDuration = 2000, 
  typingSpeed = 150, 
  deletingSpeed = 100 
}: TypingTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      const currentLength = displayText.length;
      
      if (!isDeleting) {
        // Typing
        if (currentLength < text.length) {
          setDisplayText(text.substring(0, currentLength + 1));
          timer = setTimeout(handleTyping, typingSpeed);
        } else {
          // Finished typing, wait before deleting
          timer = setTimeout(() => setIsDeleting(true), waitDuration);
        }
      } else {
        // Deleting
        if (currentLength > 0) {
          setDisplayText(text.substring(0, currentLength - 1));
          timer = setTimeout(handleTyping, deletingSpeed);
        } else {
          // Finished deleting, start typing again
          setIsDeleting(false);
          timer = setTimeout(handleTyping, typingSpeed);
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, text, waitDuration, typingSpeed, deletingSpeed]);

  return (
    <div className="font-mono text-4xl md:text-6xl font-bold tracking-tighter min-h-[1.5em] flex items-center justify-center">
      <span>{displayText}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
      />
    </div>
  );
}
