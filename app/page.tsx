"use client";

import { useState } from "react";
import { Activity, AudioLines, BookOpen, Bookmark, ChevronDown, CircleHelp, Code2, Folder, Github, Gauge, Menu, MessageSquare, Mic, Plus, Puzzle, Search, Send, Settings2, Sparkles, SquareDashed, Wrench, X } from "lucide-react";

const recent = ["SYBANO Knowledge Base Review", "Robotics project planning", "API integrations", "Smart power bank design"];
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
    setNotice("SYBANO AI is not connected to a live AI provider yet. The interface is ready for the AI integration step.");
  }

  return <main className="shell freeai-shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><div className="brand-mark">S</div><span>SYBANO</span><button className="icon-btn sidebar-search" aria-label="Search chats"><Search size={19}/></button><button className="icon-btn sidebar-collapse" onClick={() => setSidebar(false)} aria-label="Collapse sidebar"><PanelIcon/></button><button className="icon-btn mobile-close" onClick={() => setSidebar(false)} aria-label="Close sidebar"><X size={18}/></button></div>
      <div className="side-tabs"><button className="tab-active" onClick={()=>setActive("Chats")}>Chats</button><button onClick={()=>setActive("Artifacts")}>Artifacts</button></div>
      <nav className="primary-nav">
        <button className="nav-item selected" onClick={() => {setActive("New chat");setPrompt("");setNotice("");}}><Plus size={18}/>New Chat</button>
        <button className="nav-item" onClick={() => setActive("Projects")}><Folder size={18}/>Projects <span className="nav-count">0</span></button>
        <button className="nav-item" onClick={() => setActive("Scheduled")}><Gauge size={18}/>Scheduled <span className="nav-count">0</span></button>
        <button className="nav-item" onClick={() => setActive("Plugins")}><Puzzle size={18}/>Plugins</button>
        <button className="nav-item" onClick={() => setActive("Settings")}><Settings2 size={18}/>Settings</button>
      </nav>
      <div className="side-scroll">
        <div className="section-label">Previous 7 Days <span>⌃</span></div>
        {recent.map(item => <button key={item} className="history-item" onClick={() => setActive(item)}><MessageSquare size={14}/><span>{item}</span></button>)}
      </div>
      <div className="sidebar-bottom">
        <button className="bottom-link" onClick={()=>setActive("Free models")}><Activity size={16}/>Free models</button>
        <button className="bottom-link" onClick={()=>setActive("Usage today")}><Gauge size={16}/>Usage today</button>
        <button className="bottom-link" onClick={()=>setActive("Advertise")}><Sparkles size={16}/>Advertise</button>
        <button className="bottom-link" onClick={()=>setActive("How SYBANO works")}><CircleHelp size={16}/>How SYBANO works</button>
        <div className="profile"><div className="avatar">S</div><div><strong>SYBANO User</strong><small>Personal • Free</small></div><ChevronDown size={16}/></div>
      </div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={() => setSidebar(!sidebar)} aria-label="Toggle sidebar"><Menu size={20}/></button><span>{active === "New chat" ? "New chat" : active}</span></div><div className="top-actions"><button className="icon-btn" aria-label="Saved chats"><Bookmark size={18}/></button><button className="model-pill">Auto · Free <ChevronDown size={15}/></button><button className="help-pill"><CircleHelp size={15}/>Get help</button></div></header>
      <div className="freeai-home">
        <div className="freeai-content">
          <div className="freeai-hero">
            <div className="pixel-bot" aria-hidden="true"><span className="pixel-spark spark-left">✦</span><span className="pixel-spark spark-right">✧</span><span className="pixel-head"><i/><i/></span><span className="pixel-wing wing-left"/><span className="pixel-wing wing-right"/></div>
            <h1>What are we building?</h1>
            <p>Ask SYBANO to write, explain or fix code. Build ideas with your AI workspace.</p>
            <div className="hero-actions"><button className="github-cta" onClick={()=>setNotice("GitHub connection will be enabled in the integrations step.")}><Github size={16}/>Work on a GitHub repo</button><button className="temporary" onClick={()=>{setPrompt("");setNotice("Temporary chat started for this session.");}}><SquareDashed size={16}/>Temporary chat</button></div>
          </div>
          <div className="mode-tabs">{[{name:"Build",icon:<Code2 size={15}/>},{name:"Debug",icon:<Search size={15}/>},{name:"Refactor",icon:<Sparkles size={15}/>},{name:"Learn",icon:<BookOpen size={15}/>}].map(x=><button key={x.name} className={mode===x.name?"mode-active":""} onClick={()=>setMode(x.name)}>{x.icon}{x.name}</button>)}</div>
          <div className="suggestions">{suggestions.map(s=><button key={s} onClick={()=>setPrompt(s)}>{s}<span>↵</span></button>)}</div>
          <div className="workspace-banner"><span className="banner-label">SYBANO</span><strong>Your AI workspace</strong><span>Connect tools and turn ideas into working projects.</span><button onClick={()=>setActive("Plugins")}>Explore plugins ↗</button></div>
          <form className="composer" onSubmit={submit}>
            <div className="composer-status"><Activity size={14}/> Context ready · SYBANO AI <ChevronDown size={14}/><button type="button" aria-label="Dismiss status" onClick={()=>setNotice("The AI connection status will update when a provider is connected.")}><X size={14}/></button></div>
            <textarea value={prompt} onChange={e=>{setPrompt(e.target.value);setNotice("");}} placeholder="Ask anything, or describe what you want to build..." rows={3}/>
            <div className="composer-footer"><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("File upload will be enabled when storage is connected.")}><Plus size={18}/></button><button type="button" className="tool-btn" onClick={()=>setActive("Plugins")}><Wrench size={17}/><span>Tools</span></button><button type="button" className="tool-btn think-btn" onClick={()=>setNotice("Thinking mode will be connected with the AI model integration.")}><Sparkles size={16}/>Think <ChevronDown size={14}/></button></div><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("Voice mode will be enabled in the voice integration step.")}><Mic size={17}/></button><button type="button" className="tool-btn"><AudioLines size={17}/></button><button className="send-btn" type="submit" aria-label="Send message"><Send size={17}/></button></div></div>
          </form>
          {notice && <div className="notice"><span>{notice}</span><button onClick={()=>setNotice("")}><X size={14}/></button></div>}
        </div>
        <p className="disclaimer">SYBANO AI can make mistakes. Check important code before you ship it.</p>
      </div>
    </section>
  </main>;
}

function PanelIcon(){return <span className="panel-icon"><i/><i/></span>}
