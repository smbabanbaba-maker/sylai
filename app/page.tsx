"use client";

import { useState } from "react";
import { Activity, AudioLines, BookOpen, ChevronDown, CircleHelp, Folder, Image, Library, Menu, Mic, MoreHorizontal, Plus, Puzzle, Search, Send, Settings2, ShieldCheck, Sparkles, SquarePen, Upload, X } from "lucide-react";

const recent = ["SYBANO Knowledge Base Review", "Robotics project planning", "API integrations", "Smart power bank design"];

export default function Home() {
  const [sidebar, setSidebar] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [active, setActive] = useState("New chat");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setNotice("SYBANO AI is not connected to a live AI provider yet. The chat interface is ready for integration.");
  }

  return <main className="shell chatgpt-shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><span className="brand-word">SYBANO</span><button className="icon-btn sidebar-search" aria-label="Search chats"><Search size={20}/></button><button className="icon-btn sidebar-collapse" onClick={() => setSidebar(false)} aria-label="Collapse sidebar"><PanelIcon/></button><button className="icon-btn mobile-close" onClick={() => setSidebar(false)} aria-label="Close sidebar"><X size={18}/></button></div>
      <nav className="primary-nav">
        <button className="nav-item selected" onClick={() => {setActive("New chat");setPrompt("");setNotice("");}}><SquarePen size={19}/>New chat</button>
        <button className="nav-item" onClick={() => setActive("Images")}><Image size={19}/>Images</button>
        <button className="nav-item" onClick={() => setActive("Library")}><Library size={19}/>Library</button>
        <button className="nav-item" onClick={() => setActive("Plugins")}><Puzzle size={19}/>Plugins</button>
        <button className="nav-item" onClick={() => setActive("Health")}><ShieldCheck size={19}/>Health</button>
        <button className="nav-item" onClick={() => setActive("More")}><MoreHorizontal size={19}/>More</button>
      </nav>
      <div className="side-scroll">
        <div className="section-label">Pinned</div>
        <button className="history-item" onClick={() => setActive(recent[0])}>{recent[0]}</button>
        <div className="section-label projects-label">Projects</div>
        <button className="muted-side-item" onClick={() => setActive("Projects")}>No projects</button>
        <div className="section-label recents-label">Recents</div>
        {recent.slice(1).map(item => <button key={item} className="history-item" onClick={() => setActive(item)}>{item}</button>)}
      </div>
      <div className="sidebar-bottom"><div className="profile"><div className="avatar">S</div><div><strong>SYBANO User</strong><small>Free plan</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={() => setSidebar(!sidebar)} aria-label="Toggle sidebar"><Menu size={20}/></button></div><div className="top-actions"><button className="upgrade-link"><Sparkles size={17}/>Upgrade</button><button className="icon-btn" aria-label="Privacy"><ShieldCheck size={19}/></button></div></header>
      <div className="chat-home">
        <div className="home-center">
          <div className="floating-bot" aria-hidden="true"><span className="bot-spark bot-spark-a">✦</span><span className="bot-spark bot-spark-b">✧</span><span className="bot-body"><i/><i/></span></div>\n          <h1>What are we building?</h1>
          <form className="composer" onSubmit={submit}>
            <button type="button" className="composer-plus" aria-label="Attach file" onClick={() => setNotice("File attachment will be enabled when storage is connected.")}><Plus size={23}/></button>
            <textarea value={prompt} onChange={e=>{setPrompt(e.target.value);setNotice("");}} placeholder="Ask SYBANO" rows={1}/>
            <div className="composer-actions"><button type="button" className="think-control" onClick={()=>setNotice("Thinking mode will be connected with the AI model integration.")}><Sparkles size={20}/>Think</button><button type="button" className="round-tool" aria-label="Voice input" onClick={()=>setNotice("Voice input will be enabled in the voice integration step.")}><Mic size={20}/></button><button className="voice-send" type="submit" aria-label="Send"><AudioLines size={21}/></button></div>
          </form>
          {notice && <div className="notice"><span>{notice}</span><button onClick={()=>setNotice("")}><X size={14}/></button></div>}
          <div className="home-shortcuts">
            <button onClick={()=>setActive("Images")}><Image size={19}/>Create an image</button>
            <button onClick={()=>setActive("Writing")}><BookOpen size={19}/>Write or edit</button>
            <button onClick={()=>setActive("Search the web")}><Search size={19}/>Search the web</button>
          </div>
        </div>
        <p className="disclaimer">SYBANO AI can make mistakes. Verify important information.</p>
      </div>
    </section>
  </main>;
}

function PanelIcon(){return <span className="panel-icon"><i/><i/></span>}
