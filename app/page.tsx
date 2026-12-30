"use client";

import { useState } from "react";
import { Activity, AudioLines, Bot, ChevronDown, CircleHelp, Compass, FolderOpen, ImagePlus, Menu, MessageSquare, Mic, Plus, Search, Send, Settings2, Sparkles, SquarePen, Upload, X } from "lucide-react";

const recent = ["Welcome to SYBANO AI", "Robotics project planning", "Understanding API integrations", "Smart power bank design"];

export default function Home() {
  const [sidebar, setSidebar] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [active, setActive] = useState("New chat");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setNotice("Your message is ready. Connect an AI provider in the next development step to enable live responses.");
  }

  return <main className="shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><div className="brand-mark">S</div><span>SYBANO</span><button className="icon-btn mobile-close" onClick={() => setSidebar(false)} aria-label="Close sidebar"><X size={18}/></button></div>
      <button className="nav-item selected" onClick={() => {setActive("New chat");setNotice("");setPrompt("");}}><SquarePen size={18}/>New chat</button>
      <button className="nav-item" onClick={() => setActive("Search chats")}><Search size={18}/>Search chats</button>
      <button className="nav-item" onClick={() => setActive("Explore plugins")}><Compass size={18}/>Explore plugins</button>
      <button className="nav-item" onClick={() => setActive("Library")}><FolderOpen size={18}/>Library</button>
      <div className="section-label">WORKSPACE</div>
      <button className="nav-item" onClick={() => setActive("Projects")}><FolderOpen size={18}/>Projects</button>
      <button className="nav-item" onClick={() => setActive("Activity")}><Activity size={18}/>Activity</button>
      <div className="section-label">RECENT</div>
      {recent.map((item) => <button key={item} className="history-item" onClick={() => setActive(item)}><MessageSquare size={15}/><span>{item}</span></button>)}
      <div className="sidebar-bottom"><button className="nav-item" onClick={() => setActive("Settings")}><Settings2 size={18}/>Settings</button><button className="nav-item" onClick={() => setActive("Help")}><CircleHelp size={18}/>Help & support</button><div className="profile"><div className="avatar">S</div><div><strong>SYBANO User</strong><small>Personal workspace</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main-panel"><div className="scene" aria-hidden="true"><div className="stars"/><div className="moon-glow"/><div className="cloud cloud-left"/><div className="cloud cloud-right"/><div className="mountain mountain-back"/><div className="mountain mountain-front"/><div className="cabin"><span/></div><div className="fireflies"/></div>
      <header className="topbar"><button className="icon-btn menu-toggle" onClick={() => setSidebar(!sidebar)} aria-label="Toggle sidebar"><Menu size={20}/></button><button className="model-pill"><Sparkles size={15}/> SYBANO AI <ChevronDown size={15}/></button><div className="top-actions"><button className="icon-btn" aria-label="Activity"><Activity size={18}/></button><button className="icon-btn" aria-label="Settings" onClick={() => setActive("Settings")}><Settings2 size={18}/></button></div></header>
      <div className="content">
        <div className="welcome"><div className="hello-mark"><Sparkles size={25}/></div><p className="eyebrow">YOUR INTELLIGENT INNOVATION PARTNER</p><h1>What can I help you <span>build?</span></h1><p className="subheading">Think, create, research and solve problems with SYBANO AI.</p></div>
        <form className="composer" onSubmit={submit}>
          <textarea value={prompt} onChange={e => {setPrompt(e.target.value);setNotice("");}} placeholder="Message SYBANO AI..." rows={3}/>
          <div className="composer-footer"><div className="composer-tools"><button type="button" className="tool-btn" onClick={() => setNotice("File upload will be enabled when storage is connected.")}><Plus size={18}/><span>Attach</span></button><button type="button" className="tool-btn" onClick={() => setActive("Explore plugins")}><Sparkles size={17}/><span>Tools</span></button><button type="button" className="tool-btn" onClick={() => setNotice("Voice mode will be connected in the voice integration step.")}><Mic size={17}/><span>Voice</span></button></div><button className="send-btn" type="submit" aria-label="Send message"><Send size={17}/></button></div>
        </form>
        {notice && <div className="notice"><Bot size={17}/>{notice}</div>}
        <div className="quick-grid">
          <button className="quick-card" onClick={() => setPrompt("Help me research and plan an engineering project.")}><span className="quick-icon"><Compass size={19}/></span><strong>Research a topic</strong><small>Explore ideas and find answers</small></button>
          <button className="quick-card" onClick={() => setPrompt("Help me design and build a software application.")}><span className="quick-icon"><Bot size={19}/></span><strong>Build an application</strong><small>Plan software and architecture</small></button>
          <button className="quick-card" onClick={() => setPrompt("Help me write and debug some code.")}><span className="quick-icon"><Activity size={19}/></span><strong>Write some code</strong><small>Create, explain and debug</small></button>
          <button className="quick-card" onClick={() => setPrompt("Help me create an image concept for my project.")}><span className="quick-icon"><ImagePlus size={19}/></span><strong>Create an image</strong><small>Turn ideas into visuals</small></button>
        </div>
        <p className="disclaimer">SYBANO AI can make mistakes. Verify important information.</p>
      </div>
    </section>
  </main>;
}
