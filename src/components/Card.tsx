import * as React from "react";
import { motion } from "motion/react";

interface CardProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  animate?: boolean;
  onClick?: () => void;
}

export function Card({ id, className = "", children, animate = true, onClick }: CardProps) {
  const baseStyle = "bg-white border border-[#E9E5DE] rounded-3xl shadow-md p-6 md:p-8 transition-shadow duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A373]/50";
  
  if (animate) {
    return (
      <motion.div
        id={id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`${baseStyle} ${className}`}
        onClick={onClick}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div id={id} className={`${baseStyle} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={`font-sans font-semibold text-lg md:text-xl text-[#3C3633] tracking-tight ${className}`}>
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-sans text-sm text-[#747264] mt-1 ${className}`}>
      {children}
    </p>
  );
}
