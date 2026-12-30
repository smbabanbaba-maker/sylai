"use client";

import { useState } from "react";
import { Activity, AudioLines, Bot, Bookmark, ChevronDown, CircleHelp, Code2, Folder, Gauge, Github, Menu, MessageSquare, Mic, Plus, Puzzle, Search, Send, Settings2, Sparkles, SquareDashed, SquarePen, Upload, X, Wrench, BookOpen } from "lucide-react";

const recent = ["SYBANO AI setup", "Robotics project planning", "API integrations", "Smart power bank design"];
const suggestions = [
  "Write a debounced search input in React with TypeScript",
  "Add retry with exponential backoff to a fetch wrapper",
  "Create a SQL migration for a soft-deleted users table"
];

export default function Home() {
  const [sidebar, setSidebar] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Build");
  const [notice, setNotice] = useState("");
  const [active, setActive] = useState("New chat");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setNotice("SYBANO AI is not connected to a live AI provider yet. Your interface is ready for the AI integration step.");
  }

  return <main className="shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><div className="brand-mark">S</div><span>SYBANO</span><button className="icon-btn mobile-close" onClick={() => setSidebar(false)} aria-label="Close sidebar"><X size={18}/></button><button className="icon-btn sidebar-search" aria-label="Search"><Search size={18}/></button><button className="icon-btn sidebar-collapse" onClick={() => setSidebar(false)} aria-label="Collapse sidebar"><SquareDashed size={18}/></button></div>
      <div className="side-tabs"><button className="tab-active">Chats</button><button onClick={() => setActive("Artifacts")}>Artifacts</button></div>
      <button className="nav-item selected" onClick={() => {setActive("New chat");setNotice("");setPrompt("");}}><Plus size={18}/>New Chat</button>
      <button className="nav-item" onClick={() => setActive("Projects")}><Folder size={18}/>Projects <span className="nav-count">0</span></button>
      <button className="nav-item" onClick={() => setActive("Scheduled")}><Gauge size={18}/>Scheduled <span className="nav-count">0</span></button>
      <button className="nav-item" onClick={() => setActive("Plugins")}><Puzzle size={18}/>Plugins</button>
      <button className="nav-item" onClick={() => setActive("Settings")}><Settings2 size={18}/>Settings</button>
      <div className="section-label">Previous 7 Days <span>1⌃</span></div>
      {recent.slice(0,1).map(item => <button key={item} className="history-item" onClick={() => setActive(item)}><span>{item}</span></button>)}
      <div className="sidebar-bottom"><button className="nav-item" onClick={() => setActive("Free models")}><Activity size={17}/>Free models</button><button className="nav-item" onClick={() => setActive("Usage today")}><Gauge size={17}/>Usage today</button><button className="nav-item" onClick={() => setActive("How SYBANO works")}><BookOpen size={17}/>How SYBANO works</button><div className="profile"><div className="avatar">S</div><div><strong>SYBANO User</strong><small>Personal • Free</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={() => setSidebar(!sidebar)} aria-label="Toggle sidebar"><Menu size={20}/></button><span>{active}</span></div><div className="top-actions"><button className="icon-btn" aria-label="Saved"><Bookmark size={18}/></button><button className="model-pill">Auto · Free <ChevronDown size={15}/></button><button className="help-pill"><CircleHelp size={15}/>Get help</button></div></header>
      <div className="content">
        <div className="welcome"><div className="hello-mark"><Bot size={39}/><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span></div><h1>What are we building?</h1><p className="subheading">Ask SYBANO to write, explain or fix code. Your AI workspace for building ideas.</p><div className="hero-actions"><button className="github-cta" onClick={() => setNotice("GitHub workspace connection will be enabled in the integrations step.")}><Github size={17}/>Work on a GitHub repo</button><button className="temporary" onClick={() => {setPrompt("");setNotice("Temporary chat started for this session.");}}><SquareDashed size={17}/>Temporary chat</button></div></div>
        <div className="mode-tabs">{[{name:"Build",icon:<Code2 size={15}/>},{name:"Debug",icon:<Search size={15}/>},{name:"Refactor",icon:<Sparkles size={15}/>},{name:"Learn",icon:<BookOpen size={15}/>}].map(x=><button key={x.name} className={mode===x.name?"mode-active":""} onClick={()=>setMode(x.name)}>{x.icon}{x.name}</button>)}</div>
        <div className="suggestions">{suggestions.map(s=><button key={s} onClick={()=>setPrompt(s)}>{s}<span>↵</span></button>)}</div>
        <div className="workspace-hint"><span className="hint-tag">SYBANO</span><strong>Build with your ideas</strong><span>Connect your tools and start creating in one workspace.</span><button onClick={()=>setActive("Plugins")}>Explore tools <span>↗</span></button><button className="hint-close" onClick={e=>(e.currentTarget.parentElement as HTMLElement).style.display="none"}><X size={14}/></button></div>
        <form className="composer" onSubmit={submit}>
          <div className="composer-status"><Activity size={14}/> AI connection not configured · Workspace ready <ChevronDown size={14}/></div>
          <textarea value={prompt} onChange={e=>{setPrompt(e.target.value);setNotice("");}} placeholder="Ask anything, or describe what you want to build..." rows={3}/>
          <div className="composer-footer"><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("File upload will be enabled when storage is connected.")}><Plus size={18}/></button><button type="button" className="tool-btn" onClick={()=>setActive("Plugins")}><Wrench size={17}/><span>Tools</span></button><button type="button" className="tool-btn think-btn"><Sparkles size={16}/>Think <ChevronDown size={14}/></button></div><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("Voice mode will be enabled in the voice integration step.")}><Mic size={17}/></button><button type="button" className="tool-btn"><AudioLines size={17}/></button><button className="send-btn" type="submit" aria-label="Send message"><Send size={17}/></button></div></div>
        </form>
        {notice && <div className="notice"><Bot size={17}/>{notice}</div>}
        <p className="disclaimer">SYBANO AI can make mistakes. Check important code before you ship it.</p>
      </div>
    </section>
  </main>;
}
