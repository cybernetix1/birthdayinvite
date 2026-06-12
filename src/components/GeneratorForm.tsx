import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, Home, PenTool, Calendar, User, Link as LinkIcon, Sparkles } from "lucide-react";
import InviteCard from "./InviteCard";

export default function GeneratorForm() {
  const [name, setName] = useState("");
  const [inviterName, setInviterName] = useState("Madison");
  const [age, setAge] = useState("Twenty-Fifth");
  const [when, setWhen] = useState("Oct 24th, 7:00 PM");
  const [where, setWhere] = useState("Skyloft Penthouse");
  const [rsvpBy, setRsvpBy] = useState("Oct 12th");
  const [theme, setTheme] = useState("Slumber Party");
  const [primaryColor, setPrimaryColor] = useState("#7c3aed");
  const [accentColor, setAccentColor] = useState("#f9a8d4");
  const [nameY, setNameY] = useState(0);
  const [inviterY, setInviterY] = useState(0);
  const [detailsY, setDetailsY] = useState(0);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const url = new URL(window.location.href);
    url.searchParams.set("name", name.trim());
    url.searchParams.set("inviter", inviterName.trim());
    url.searchParams.set("age", age.trim());
    url.searchParams.set("when", when.trim());
    url.searchParams.set("where", where.trim());
    url.searchParams.set("rsvp", rsvpBy.trim());
    url.searchParams.set("theme", theme.trim());
    url.searchParams.set("color1", primaryColor);
    url.searchParams.set("color2", accentColor);
    url.searchParams.set("ny", nameY.toString());
    url.searchParams.set("iy", inviterY.toString());
    url.searchParams.set("dy", detailsY.toString());
    setGeneratedLink(url.toString());
    setCopied(false);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const handleThemeChange = (p: string, a: string) => {
    setPrimaryColor(p);
    setAccentColor(a);
  };

  return (
    <div className="h-screen w-full flex bg-white font-sans overflow-hidden" id="editor-layout">
      {/* Left Sidebar: Navigation */}
      <div className="w-16 md:w-20 border-r border-pink-100 flex flex-col items-center py-8 justify-between shrink-0">
        <div className="w-10 h-10 bg-violet-600 rounded-full flex items-center justify-center text-white font-bold text-xl">B</div>
        <div className="space-y-8 flex flex-col items-center text-violet-300">
          <Home className="w-6 h-6 hover:text-violet-600 cursor-pointer transition-colors" />
          <PenTool className="w-6 h-6 text-violet-600 cursor-pointer" />
          <Calendar className="w-6 h-6 hover:text-violet-600 cursor-pointer transition-colors" />
        </div>
        <div className="w-8 h-8 rounded-full bg-pink-100 shrink-0"></div>
      </div>

      {/* Main Content: Invitation Preview */}
      <div className="flex-1 bg-pink-50/30 flex flex-col min-w-0">
        <header className="p-4 md:p-8 flex justify-between items-center shrink-0">
          <div>
            <h1 className="text-xs md:text-sm font-bold uppercase tracking-widest text-violet-900">Invite Editor</h1>
            <p className="text-[10px] md:text-xs text-pink-400 font-medium whitespace-nowrap">25th Birthday Celebration</p>
          </div>
          <div className="flex space-x-2 md:space-x-4">
            <button className="hidden sm:block px-4 md:px-6 py-2 border border-pink-200 rounded-full text-[10px] md:text-xs font-semibold text-pink-500 uppercase tracking-wider hover:bg-white transition-colors">
              Save Draft
            </button>
            <button 
              onClick={handleGenerate}
              className="px-4 md:px-6 py-2 bg-violet-600 rounded-full text-[10px] md:text-xs font-semibold text-white uppercase tracking-wider shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all"
            >
              Share Invite
            </button>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-4 md:p-12 overflow-auto">
          <InviteCard 
            name={name} 
            inviterName={inviterName} 
            age={age} 
            when={when} 
            where={where} 
            rsvpBy={rsvpBy} 
            theme={theme}
            primaryColor={primaryColor}
            accentColor={accentColor}
            nameY={nameY}
            inviterY={inviterY}
            detailsY={detailsY}
            isPreview={true} 
          />
        </div>
      </div>

      {/* Right Sidebar: Controls */}
      <div className="hidden lg:flex w-80 border-l border-pink-100 p-8 flex-col shrink-0 bg-white shadow-[-10px_0_15px_-3px_rgba(0,0,0,0.01)] overflow-y-auto">
        <h3 className="text-xs font-bold uppercase tracking-widest text-violet-900 mb-8 font-sans">Personalization</h3>
        
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">
              <User className="w-3 h-3" />
              Guest Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Guest Name..."
              className="w-full border-b border-pink-100 py-1 focus:border-violet-600 outline-none text-slate-800 transition-colors font-serif italic text-lg placeholder:text-gray-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">Inviter</label>
              <input type="text" value={inviterName} onChange={(e) => setInviterName(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">Age</label>
              <input type="text" value={age} onChange={(e) => setAge(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">Party Theme</label>
            <input type="text" value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">When (Date)</label>
              <input type="text" value={when} onChange={(e) => setWhen(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">Where (Venue)</label>
              <input type="text" value={where} onChange={(e) => setWhere(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-1">RSVP By</label>
            <input type="text" value={rsvpBy} onChange={(e) => setRsvpBy(e.target.value)} className="w-full border-b border-pink-100 py-1 text-sm outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
             <div>
               <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-2">Primary Color</label>
               <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-full h-10 rounded cursor-pointer border-none p-0 bg-transparent" />
             </div>
             <div>
               <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-2">Accent Color</label>
               <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-full h-10 rounded cursor-pointer border-none p-0 bg-transparent" />
             </div>
          </div>

          <div className="pt-4 border-t border-slate-50 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Layout Positions</h4>
            <div>
              <label className="flex justify-between text-[10px] uppercase font-bold text-pink-400 mb-1">
                Name Offset <span>{nameY}px</span>
              </label>
              <input type="range" min="-100" max="100" value={nameY} onChange={(e) => setNameY(parseInt(e.target.value))} className="w-full accent-violet-600" />
            </div>
            <div>
              <label className="flex justify-between text-[10px] uppercase font-bold text-pink-400 mb-1">
                Inviter Offset <span>{inviterY}px</span>
              </label>
              <input type="range" min="-100" max="100" value={inviterY} onChange={(e) => setInviterY(parseInt(e.target.value))} className="w-full accent-violet-600" />
            </div>
            <div>
              <label className="flex justify-between text-[10px] uppercase font-bold text-pink-400 mb-1">
                Details Offset <span>{detailsY}px</span>
              </label>
              <input type="range" min="-100" max="100" value={detailsY} onChange={(e) => setDetailsY(parseInt(e.target.value))} className="w-full accent-violet-600" />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-2">
              <LinkIcon className="w-3 h-3" />
              Generated Link
            </label>
            <div className="flex items-center space-x-2 bg-pink-50/50 p-3 rounded group overflow-hidden">
              <p className="text-[11px] text-violet-600 truncate flex-1">
                {generatedLink || "party.invite/..."}
              </p>
              <button 
                onClick={copyToClipboard}
                disabled={!generatedLink}
                className="w-5 h-5 text-violet-400 hover:text-violet-600 cursor-pointer disabled:opacity-30 flex items-center justify-center transition-colors"
                title="Copy Link"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="pt-4">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-pink-400 mb-4">Accent Themes</label>
            <div className="flex space-x-3">
              <button 
                onClick={() => handleThemeChange("#7c3aed", "#f9a8d4")}
                className={`w-8 h-8 rounded-full bg-violet-600 transition-all ${primaryColor === "#7c3aed" ? "ring-2 ring-offset-2 ring-violet-200 scale-110" : "opacity-50 hover:opacity-100"}`}
              />
              <button 
                onClick={() => handleThemeChange("#db2777", "#fce7f3")}
                className={`w-8 h-8 rounded-full bg-pink-600 transition-all ${primaryColor === "#db2777" ? "ring-2 ring-offset-2 ring-pink-200 scale-110" : "opacity-50 hover:opacity-100"}`}
              />
              <button 
                onClick={() => handleThemeChange("#312e81", "#93c5fd")}
                className={`w-8 h-8 rounded-full bg-indigo-900 transition-all ${primaryColor === "#312e81" ? "ring-2 ring-offset-2 ring-indigo-200 scale-110" : "opacity-50 hover:opacity-100"}`}
              />
              <button 
                onClick={() => handleThemeChange("#e11d48", "#ffedd5")}
                className={`w-8 h-8 rounded-full bg-rose-600 transition-all ${primaryColor === "#e11d48" ? "ring-2 ring-offset-2 ring-rose-200 scale-110" : "opacity-50 hover:opacity-100"}`}
              />
            </div>
          </div>

          <div className="pt-8">
            <div className="bg-violet-50 p-6 rounded-xl border border-violet-100 relative overflow-hidden">
              <Sparkles className="absolute -top-1 -right-1 w-8 h-8 text-violet-100/50" />
              <p className="text-xs text-violet-900 font-bold mb-1">Pro Tip</p>
              <p className="text-[11px] text-violet-600 leading-relaxed font-sans">
                Personalized links automatically track RSVPs to your guest list dashboard.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-pink-300 border-t border-pink-100 pt-6">
            <span>Status</span>
            <span className="text-green-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Live
            </span>
          </div>
        </div>
      </div>
      
      {/* Mobile Input (visible only when LG is hidden) */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="bg-white p-5 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-pink-100 max-h-[60vh] overflow-y-auto">
           <div className="space-y-4">
             <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Guest Name..."
                className="w-full border-b border-pink-100 py-2 focus:border-violet-600 outline-none text-gray-800 font-serif italic text-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={inviterName}
                  onChange={(e) => setInviterName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full border-b border-pink-100 py-1 focus:border-violet-600 outline-none text-sm"
                />
                <input 
                  type="text" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Age/Occasion"
                  className="w-full border-b border-pink-100 py-1 focus:border-violet-600 outline-none text-sm"
                />
              </div>
            </div>
            {generatedLink && (
              <div className="mt-4 flex items-center justify-between bg-pink-50/50 p-3 rounded text-[11px] text-violet-600">
                <span className="truncate flex-1 font-mono">{generatedLink}</span>
                <button onClick={copyToClipboard} className="ml-3 text-violet-400 shrink-0">
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            )}
            <button 
              onClick={handleGenerate}
              disabled={!name}
              className="w-full mt-4 py-3 bg-violet-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest disabled:opacity-50"
            >
              Generate link
            </button>
        </div>
      </div>
    </div>
  );
}
