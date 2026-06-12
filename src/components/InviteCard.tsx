import { motion } from "motion/react";
import type { InviteData } from "../types";

interface InviteCardProps extends Partial<InviteData> {
  isPreview?: boolean;
}

export default function InviteCard({ 
  name, 
  age = "Twenty-Fifth", 
  inviterName = "Madison", 
  when = "5th July",
  where = "Skyloft Penthouse",
  rsvpBy = "July 1st",
  theme = "Slumber Party",
  primaryColor = "#7c3aed",
  accentColor = "#fbcfe8",
  nameY = 0,
  inviterY = 0,
  detailsY = 0,
  isPreview = false 
}: InviteCardProps) {
  const primaryStyle = { color: primaryColor };

  return (
    <div className={`flex items-center justify-center ${isPreview ? 'h-full' : 'min-h-screen bg-pink-50/30 p-12'}`} id="invite-card-container">
      <motion.div 
        initial={isPreview ? {} : { opacity: 0, y: 20 }}
        animate={isPreview ? {} : { opacity: 1, y: 0 }}
        className={`bg-white shadow-2xl rounded-sm p-8 md:p-12 border-[16px] border-white ring-1 ring-pink-100 relative ${isPreview ? 'w-full max-w-[450px] aspect-[5/7]' : 'w-full max-w-[500px] aspect-[5/7]'}`}
        id="invite-card"
      >
        <div className="h-full border border-pink-100 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden p-6">
          {/* Subtle decorative blurs */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-200/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-violet-200/20 rounded-full blur-3xl -z-10" />
          
          <div className="space-y-4" style={{ transform: `translateY(${nameY}px)` }}>
            <p className="text-xl sm:text-2xl font-serif italic" style={primaryStyle}>hii {name || "(guest name)"}</p>
            <p className="text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold" style={primaryStyle}>You are cordially invited to</p>
          </div>
          
          <div className="space-y-2" style={{ transform: `translateY(${inviterY}px)` }}>
            <h2 
              className="text-4xl sm:text-5xl font-bold tracking-tighter uppercase font-display"
              style={{ color: primaryColor }}
            >
              {inviterName}'s
            </h2>
            <p className="text-lg sm:text-xl font-light tracking-[0.2em] uppercase text-gray-500 italic font-serif" style={primaryStyle}>
              {age} Birthday
            </p>
            <div className="h-[1px] w-12 bg-pink-300 mx-auto" style={{ backgroundColor: accentColor }}></div>
          </div>

          <div className="space-y-3 pt-4" style={{ transform: `translateY(${detailsY}px)` }}>
            {theme && (
              <p className="text-sm sm:text-md font-serif text-gray-700">
                <span className="font-bold uppercase tracking-wider text-[10px]" style={primaryStyle}>Theme: </span>
                {theme}
              </p>
            )}
            
            <div className="flex flex-col gap-1 text-gray-600">
              <p className="text-sm">
                <span className="font-bold uppercase tracking-wider text-[9px]" style={primaryStyle}>Date: </span>
                {when}
              </p>
              <p className="text-sm">
                <span className="font-bold uppercase tracking-wider text-[9px]" style={primaryStyle}>Where: </span>
                {where}
              </p>
            </div>
          </div>

          <div className="pt-6 mt-auto border-t border-pink-50 w-full">
            <p className="text-[10px] uppercase font-bold tracking-widest mb-4" style={primaryStyle}>RSVP by {rsvpBy}</p>
            {!isPreview && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full text-[10px] font-semibold text-white uppercase tracking-widest shadow-lg transition-all"
                style={{ backgroundColor: primaryColor, boxShadow: `0 10px 15px -3px ${primaryColor}44` }}
                id="rsvp-button-curated"
              >
                Confirm Attendance
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
