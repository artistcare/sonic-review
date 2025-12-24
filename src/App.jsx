import React, { useState, useRef, useEffect } from 'react';
import { Upload, Music, Mic2, Activity, Play, Pause, AlertCircle, FileAudio, CheckCircle2, Sparkles, FileText, Type, AlignLeft, Lightbulb, ArrowDownCircle, BookOpen, List, X, ChevronDown, Wand2, Flame } from 'lucide-react';

// --- Utility Components ---

const FileUpload = ({ onFileSelect, disabled, compact = false }) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div 
      className={`relative group overflow-hidden rounded-2xl transition-all duration-500 ease-out text-center flex flex-col justify-center border border-white/5 backdrop-blur-sm
        ${dragActive ? 'bg-orange-500/10 border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.2)]' : 'bg-neutral-900/40 hover:bg-neutral-800/60 hover:border-white/10'} 
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} 
        ${compact ? 'p-4 h-32' : 'p-8 h-full min-h-[300px]'}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept="audio/mp3,audio/wav,audio/mpeg"
        onChange={handleChange}
        disabled={disabled}
      />
      
      {/* Subtle Grid Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="relative z-10 flex flex-col items-center gap-4 transition-transform duration-300 group-hover:scale-105">
        <div className={`rounded-full flex items-center justify-center transition-all duration-500
          ${compact ? 'p-3' : 'p-6'} 
          ${dragActive ? 'bg-orange-500 text-black scale-110' : 'bg-neutral-800/80 text-orange-500 group-hover:bg-orange-500 group-hover:text-black shadow-lg shadow-black/40'}`}>
          <Upload size={compact ? 20 : 36} strokeWidth={1.5} />
        </div>
        {!compact && (
          <div>
            <h3 className="text-lg font-medium text-neutral-200 tracking-wide">Audio Drop Zone</h3>
            <p className="text-neutral-500 text-sm mt-2 font-light">Drag & Drop oder <span className="text-orange-500 border-b border-orange-500/30 pb-0.5 group-hover:text-orange-400 transition-colors">Datei auswählen</span></p>
            <p className="text-neutral-600 text-xs mt-2 uppercase tracking-wider opacity-60">MP3 • WAV • Max 9MB</p>
          </div>
        )}
        {compact && <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">Datei ersetzen</span>}
      </div>
    </div>
  );
};

const TextArea = ({ label, icon: Icon, placeholder, value, onChange, disabled, height = "h-32" }) => (
  <div className="flex flex-col gap-3 h-full group">
    <label className="text-xs font-bold text-neutral-500 group-focus-within:text-orange-500 uppercase tracking-widest flex items-center gap-2 transition-colors duration-300">
      <Icon size={14} className="opacity-70 group-focus-within:opacity-100" />
      {label}
    </label>
    <div className="relative h-full">
      <textarea
        className={`w-full h-full bg-neutral-900/40 border border-white/5 rounded-xl p-4 text-neutral-300 text-sm font-light leading-relaxed placeholder:text-neutral-700 focus:outline-none focus:border-orange-500/50 focus:bg-neutral-900/80 focus:shadow-[0_0_20px_rgba(249,115,22,0.05)] transition-all duration-300 resize-none backdrop-blur-sm ${height}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10 rounded-tr-xl pointer-events-none group-focus-within:border-orange-500/80 transition-colors duration-300"></div>
    </div>
  </div>
);

const AudioPlayer = ({ file }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      audioRef.current = new Audio(url);
      
      audioRef.current.addEventListener('loadedmetadata', () => {
        setDuration(audioRef.current.duration);
      });
      
      audioRef.current.addEventListener('timeupdate', () => {
        setCurrentTime(audioRef.current.currentTime);
      });

      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false);
      });

      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          URL.revokeObjectURL(url);
        }
      };
    }
  }, [file]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-black/40 rounded-xl p-3 flex items-center gap-4 border border-white/5 w-full backdrop-blur-md shadow-inner">
      <button 
        onClick={togglePlay}
        className="p-3 bg-gradient-to-br from-orange-500 to-orange-700 hover:from-orange-400 hover:to-orange-600 rounded-full text-white shadow-lg shadow-orange-500/20 transition-all hover:scale-105 active:scale-95 flex-shrink-0 border border-orange-400/20"
      >
        {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
      </button>
      
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
         <div className="h-1.5 bg-neutral-800/50 rounded-full overflow-hidden w-full">
          <div 
            className="h-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 shadow-[0_0_10px_rgba(249,115,22,0.5)] transition-all duration-100 ease-linear relative"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          >
             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100"></div>
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-neutral-500 font-mono tracking-wider">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

// --- Analysis Components ---

const AnalysisCard = ({ title, content, icon: Icon, delay, categoryKey, onDeepDive, onLineByLine, isExpanding }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`flex flex-col h-full transform transition-all duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="group relative bg-neutral-900/40 border border-white/5 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-500 flex-1 flex flex-col backdrop-blur-xl shadow-xl hover:shadow-2xl hover:shadow-orange-500/5 hover:-translate-y-1 overflow-hidden">
        
        {/* Ambient Glow on Hover */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-5 border-b border-white/5 pb-4 relative z-10">
          <div className="p-2.5 bg-neutral-800/50 rounded-xl text-orange-500 shadow-inner ring-1 ring-white/5 group-hover:text-orange-400 transition-colors">
            <Icon size={18} strokeWidth={2} />
          </div>
          <h3 className="font-medium text-lg text-neutral-200 tracking-tight group-hover:text-white transition-colors">{title}</h3>
        </div>
        
        <div className="text-neutral-300/90 font-light leading-7 text-sm whitespace-pre-wrap flex-1 mb-8 relative z-10 selection:bg-orange-500/30">
          {content}
        </div>
        
        {/* Action Area */}
        <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap gap-3 relative z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
           <button
             onClick={() => onDeepDive(categoryKey, title)}
             disabled={isExpanding}
             className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800/80 hover:bg-orange-600 text-neutral-400 hover:text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all border border-white/5 hover:border-transparent hover:shadow-lg hover:shadow-orange-500/20 disabled:opacity-50 disabled:cursor-wait"
           >
             {isExpanding ? <Activity size={14} className="animate-spin"/> : <BookOpen size={14} />}
             <span>Deep Dive</span>
           </button>

           {categoryKey === 'lyrics_analysis' && (
             <button
               onClick={() => onLineByLine()}
               disabled={isExpanding}
               className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800/80 hover:bg-amber-500 text-neutral-400 hover:text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all border border-white/5 hover:border-transparent hover:shadow-lg hover:shadow-amber-500/20 disabled:opacity-50 disabled:cursor-wait"
             >
               {isExpanding ? <Activity size={14} className="animate-spin"/> : <List size={14} />}
               <span>Lines</span>
             </button>
           )}
        </div>
      </div>
    </div>
  );
};

const DetailedReport = ({ report }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 mb-12">
       <div className="flex items-center gap-3 mb-3 ml-2">
          <div className="h-px bg-gradient-to-r from-orange-500/0 via-orange-500 to-orange-500/0 w-12"></div>
          <span className="text-orange-500 text-[10px] font-bold uppercase tracking-[0.2em] shadow-black drop-shadow-sm">Sonic Analysis Report #{report.id.toString().slice(-4)}</span>
       </div>
       
       <div className="bg-[#0a0a0a]/90 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
          {/* Decorative Top Gradient */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
          
          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10 border-b border-white/5 pb-8">
             <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-500 ring-1 ring-inset ring-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
                <Wand2 size={32} strokeWidth={1.5} />
             </div>
             <div>
                <h2 className="text-3xl font-light text-white tracking-tight mb-2">{report.title}</h2>
                <div className="flex items-center gap-2 text-neutral-500 text-sm">
                   <Sparkles size={14} className="text-orange-400" />
                   <span>Generated by Gemini 2.5 Pro Model</span>
                   <span className="w-1 h-1 bg-neutral-700 rounded-full mx-1"></span>
                   <span className="font-mono text-xs opacity-70">{new Date().toLocaleDateString()}</span>
                </div>
             </div>
          </div>

          <div className="prose prose-invert prose-orange max-w-none">
             <div className="text-neutral-300 leading-8 whitespace-pre-wrap font-sans font-light text-lg tracking-wide selection:bg-orange-500/30 selection:text-white">
               {report.content}
             </div>
          </div>

          {/* Footer Signature */}
          <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-end opacity-50">
             <div className="text-[10px] uppercase tracking-widest text-neutral-500">Pikay Productions • Sonic Analysis Suite</div>
             <Flame size={16} className="text-orange-900/50" />
          </div>
       </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [file, setFile] = useState(null);
  const [lyrics, setLyrics] = useState('');
  const [stylePrompt, setStylePrompt] = useState('');
  const [contextInfo, setContextInfo] = useState('');
  
  const [analyzing, setAnalyzing] = useState(false);
  const [expandingCategory, setExpandingCategory] = useState(null);
  
  const [initialResult, setInitialResult] = useState(null);
  const [detailedReports, setDetailedReports] = useState([]); 
  const [error, setError] = useState(null);
  
  const reportsEndRef = useRef(null);
  // HINWEIS: Für das Deployment auf Vercel nutze: const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
  // Für die Vorschau hier nutzen wir einen leeren String:
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

  useEffect(() => {
    if (detailedReports.length > 0) {
      reportsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [detailedReports]);

  const handleFileSelect = (selectedFile) => {
    if (selectedFile.size > 9 * 1024 * 1024) {
      setError("Die Datei ist zu groß für die Browser-Analyse. Bitte verwende Clips unter 9MB.");
      return;
    }
    setFile(selectedFile);
    setError(null);
    setInitialResult(null);
    setDetailedReports([]);
  };

  const blobToBase64 = (blob) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const startInitialAnalysis = async () => {
    if (!file) return;
    setAnalyzing(true);
    setError(null);
    setDetailedReports([]);

    try {
      const base64Data = await blobToBase64(file);
      const systemPrompt = `
        Du bist ein weltklasse Musikproduzent (PIKAY PRODUCTIONS Niveau).
        Analysiere die Audiodatei basierend auf den Inputs (Style, Vision, Lyrics).
        Erstelle ein JSON Objekt:
        {
          "genre_style": "Kurze Analyse: Wurde der Stil getroffen?",
          "production_mix": "Kurze Analyse: Mix, Frequenzen, Raum.",
          "musicality_arrangement": "Kurze Analyse: Struktur, Harmonie.",
          "vocal_delivery": "Kurze Analyse: Performance, Emotion.",
          "lyrics_analysis": "Kurze Analyse: Inhalt, Reime.",
          "market_vibe": "Fazit & Potenzial."
        }
        Fasse dich in diesem Schritt kurz (ca. 3-4 Sätze pro Box), da der User später Details anfordern kann.
        Antworte auf DEUTSCH.
      `;
      const userMessage = `Audio attached. Style: ${stylePrompt}. Vision: ${contextInfo}. Lyrics: ${lyrics}`;
      
      const data = await callGemini(systemPrompt, userMessage, base64Data, true);
      setInitialResult(JSON.parse(data));
    } catch (err) {
      console.error(err);
      setError("Analyse fehlgeschlagen.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDeepDive = async (categoryKey, categoryTitle, isLineByLine = false) => {
    if (!file) return;
    setExpandingCategory(categoryKey + (isLineByLine ? '_lbl' : ''));
    
    try {
      const base64Data = await blobToBase64(file);
      
      let specializedPrompt = "";
      let reportTitle = "";

      if (isLineByLine) {
        reportTitle = "Line-by-Line Lyrics Breakdown";
        specializedPrompt = `
          Du bist ein erfahrener Songwriter und Literaturkritiker.
          AUFGABE: Führe eine "Line-by-Line" Analyse des Songs durch.
          
          Gehe die Lyrics (die du hörst oder die gegeben sind) Zeile für Zeile durch.
          
          WICHTIGE FORMATIERUNGS-REGELN:
          1. Antworte in REINEM TEXT (Plain Text). 
          2. Verwende KEINE Markdown-Syntax. KEINE Rauten (##), KEINE Sternchen (** oder *), KEINE Unterstriche.
          3. Nutze für Überschriften oder Betonungen einfach Großbuchstaben oder neue Zeilen.
          4. Strukturiere nur durch Absätze und einfache Bindestriche (-) für Listen.
          
          Format für jede Zeile:
          "Zitat der Zeile"
          -> Interpretation: Was bedeutet das? Wie ist die Vocal Delivery?
          
          Achte extrem auf die Verbindung von Text und Musik.
          Antworte auf DEUTSCH.
        `;
      } else {
        reportTitle = `Deep Dive: ${categoryTitle}`;
        specializedPrompt = `
          Du bist ein weltklasse Musikproduzent. Wir brauchen jetzt einen EXTREM DETAILLIERTEN Bericht (Deep Dive) NUR zur Kategorie: "${categoryTitle}".
          
          Ignoriere andere Aspekte, es sei denn, sie sind relevant für "${categoryTitle}".
          
          WICHTIGE FORMATIERUNGS-REGELN:
          1. Antworte in REINEM TEXT (Plain Text). 
          2. Verwende KEINE Markdown-Syntax. KEINE Rauten (##), KEINE Sternchen (** oder *), KEINE Unterstriche.
          3. Nutze für Überschriften einfach Großbuchstaben oder neue Zeilen.
          4. Strukturiere den Text gut durch Absätze.
          
          Analysiere jede Nuance. Verwende Fachbegriffe.
          Beziehe dich stark auf die Inputs des Users:
          - Vision: "${contextInfo}"
          - Style: "${stylePrompt}"
          
          Antworte auf DEUTSCH.
        `;
      }

      const userMessage = `Führe die angeforderte Detail-Analyse durch. Hier sind noch die Lyrics falls nötig: ${lyrics}`;
      
      const textResult = await callGemini(specializedPrompt, userMessage, base64Data, false);
      
      setDetailedReports(prev => [
        ...prev, 
        { 
          id: Date.now(), 
          title: reportTitle, 
          content: textResult 
        }
      ]);

    } catch (err) {
      setError("Deep Dive fehlgeschlagen.");
    } finally {
      setExpandingCategory(null);
    }
  };

  const callGemini = async (sysPrompt, userMsg, b64, jsonMode) => {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: sysPrompt },
              { text: userMsg },
              { inlineData: { mimeType: file.type, data: b64 } }
            ]
          }],
          generationConfig: jsonMode ? { responseMimeType: "application/json" } : {}
        })
      }
    );
    if (!response.ok) throw new Error(response.statusText);
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-200 font-sans selection:bg-orange-500/30 pb-32 relative overflow-x-hidden">
      
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-orange-900/10 rounded-full blur-[140px] mix-blend-screen animate-pulse duration-[8s]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-red-900/10 rounded-full blur-[140px] mix-blend-screen animate-pulse duration-[12s]"></div>
      </div>

      {/* Header */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-300">
        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/5 rounded-2xl px-6 h-16 flex items-center justify-between shadow-2xl shadow-black/80">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-1.5 rounded-lg text-white shadow-lg shadow-orange-500/20">
              <Activity size={18} />
            </div>
            <div className="flex flex-col">
               <span className="font-bold text-lg text-white tracking-tight leading-none">SonicReview <span className="text-orange-500 font-light">AI</span></span>
               <span className="text-[9px] text-neutral-500 uppercase tracking-[0.2em] font-medium leading-none mt-1">Pikay Productions</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button 
                onClick={() => { setFile(null); setInitialResult(null); setDetailedReports([]); }}
                className="text-xs font-semibold uppercase tracking-wider text-neutral-500 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/5"
             >
               Reset
             </button>
             <div className="hidden sm:flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <span className="text-[10px] font-mono text-neutral-400">System Ready</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-28 relative z-10">
        
        {/* --- SECTION 1: FLOATING INPUTS --- */}
        <div className="bg-[#0a0a0a]/60 border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl mb-12 relative overflow-hidden">
           {/* Section Gradient Line */}
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Audio Upload Area */}
              <div className="lg:col-span-3">
                 {!file ? (
                   <FileUpload onFileSelect={handleFileSelect} disabled={analyzing} compact={false} />
                 ) : (
                   <div className="h-full bg-neutral-900/60 rounded-2xl border border-orange-500/30 p-5 flex flex-col justify-between relative group shadow-lg shadow-black/40 overflow-hidden">
                      <div className="absolute inset-0 bg-orange-500/5 opacity-50"></div>
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl text-orange-500 border border-white/5 shadow-inner"><FileAudio size={28}/></div>
                        <div className="overflow-hidden">
                          <h4 className="font-semibold text-sm text-white truncate">{file.name}</h4>
                          <span className="text-xs font-mono text-neutral-500">{(file.size / 1024 / 1024).toFixed(1)} MB • 48kHz</span>
                        </div>
                      </div>
                      
                      <div className="mt-6 relative z-10">
                        <AudioPlayer file={file} />
                      </div>

                      <button 
                        onClick={() => setFile(null)} 
                        disabled={analyzing}
                        className="absolute top-2 right-2 p-2 text-neutral-600 hover:text-white hover:bg-red-500/20 rounded-lg transition-all z-20"
                      >
                        <X size={16} />
                      </button>
                   </div>
                 )}
              </div>

              {/* Text Inputs Area */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-6">
                 <TextArea 
                    label="Style Prompt" 
                    icon={Type} 
                    height="h-36"
                    placeholder="Definiere den gewünschten Vibe, Genre-Referenzen und klangliche Ästhetik..."
                    value={stylePrompt}
                    onChange={setStylePrompt}
                    disabled={analyzing}
                 />
                 <TextArea 
                    label="Vision & Kontext" 
                    icon={Lightbulb} 
                    height="h-36"
                    placeholder="Wofür ist dieser Track? Film, Werbung, persönliches Release? Emotionale Intention..."
                    value={contextInfo}
                    onChange={setContextInfo}
                    disabled={analyzing}
                 />
              </div>

              {/* Lyrics & Action Area */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                 <div className="flex-1">
                    <TextArea 
                        label="Lyrics & Prompts" 
                        icon={AlignLeft} 
                        height="h-full min-h-[140px]"
                        placeholder="Füge hier Lyrics und Regieanweisungen (z.B. [Chorus]) ein..."
                        value={lyrics}
                        onChange={setLyrics}
                        disabled={analyzing}
                    />
                 </div>
                 <button
                    onClick={startInitialAnalysis}
                    disabled={!file || analyzing}
                    className={`
                      w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-2xl hover:-translate-y-0.5
                      ${!file || analyzing 
                        ? 'bg-neutral-800/50 text-neutral-600 cursor-not-allowed border border-white/5' 
                        : 'bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white shadow-orange-500/30 hover:shadow-orange-500/50 border border-white/10'
                      }
                    `}
                  >
                    {analyzing ? <Activity className="animate-spin" size={18} /> : <Sparkles size={18} />}
                    {initialResult ? "Refresh Analysis" : "Start Deep Scan"}
                  </button>
              </div>
           </div>
           
           {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} />
                {error}
              </div>
            )}
        </div>


        {/* --- SECTION 2: INITIAL ANALYSIS GRID --- */}
        {initialResult && (
          <div className="mb-20 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="flex items-center justify-center gap-4 mb-8 opacity-70">
               <div className="h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent w-32"></div>
               <span className="text-neutral-400 text-[10px] uppercase tracking-[0.3em] font-semibold flex items-center gap-2">
                 <ChevronDown size={12} /> Initial Assessment
               </span>
               <div className="h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent w-32"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <AnalysisCard 
                  title="Genre & Style" 
                  content={initialResult.genre_style} 
                  icon={Music} delay={50}
                  categoryKey="genre_style"
                  onDeepDive={handleDeepDive}
                  isExpanding={expandingCategory === 'genre_style'}
               />
               <AnalysisCard 
                  title="Production & Mix" 
                  content={initialResult.production_mix} 
                  icon={Activity} delay={150}
                  categoryKey="production_mix"
                  onDeepDive={handleDeepDive}
                  isExpanding={expandingCategory === 'production_mix'}
               />
               <AnalysisCard 
                  title="Arrangement" 
                  content={initialResult.musicality_arrangement} 
                  icon={CheckCircle2} delay={250}
                  categoryKey="musicality_arrangement"
                  onDeepDive={handleDeepDive}
                  isExpanding={expandingCategory === 'musicality_arrangement'}
               />
               <AnalysisCard 
                  title="Vocal Delivery" 
                  content={initialResult.vocal_delivery} 
                  icon={Mic2} delay={350}
                  categoryKey="vocal_delivery"
                  onDeepDive={handleDeepDive}
                  isExpanding={expandingCategory === 'vocal_delivery'}
               />
               <AnalysisCard 
                  title="Lyrics & Story" 
                  content={initialResult.lyrics_analysis} 
                  icon={FileText} delay={450}
                  categoryKey="lyrics_analysis"
                  onDeepDive={handleDeepDive}
                  onLineByLine={() => handleDeepDive('lyrics_analysis', 'Lyrics & Story', true)}
                  isExpanding={expandingCategory?.startsWith('lyrics_analysis')}
               />
               <AnalysisCard 
                  title="Market & Vision" 
                  content={initialResult.market_vibe} 
                  icon={Sparkles} delay={550}
                  categoryKey="market_vibe"
                  onDeepDive={handleDeepDive}
                  isExpanding={expandingCategory === 'market_vibe'}
               />
            </div>
          </div>
        )}

        {/* --- SECTION 3: DETAILED REPORTS STACK --- */}
        {detailedReports.length > 0 && (
          <div className="border-t border-white/5 pt-12">
             <div className="flex items-center justify-center gap-4 mb-12">
               <span className="text-orange-500 text-xs uppercase tracking-[0.3em] font-bold flex items-center gap-3 bg-[#0a0a0a] px-6 py-2 rounded-full border border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                 <ArrowDownCircle size={16} /> Deep Dive Reports
               </span>
            </div>

            <div className="space-y-8 max-w-5xl mx-auto pb-20">
              {detailedReports.map((report) => (
                <DetailedReport key={report.id} report={report} />
              ))}
              <div ref={reportsEndRef} />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}