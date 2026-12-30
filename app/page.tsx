"use client";

import { useState } from "react";
import { Activity, AudioLines, BookOpen, Bookmark, ChevronDown, CircleHelp, Code2, Folder, Github, Gauge, Menu, MessageSquare, Mic, Plus, Puzzle, Search, Send, Settings2, Sparkles, SquareDashed, Wrench, X, LoaderCircle } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };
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
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = prompt.trim();
    if (!text || busy) return;
    setPrompt("");
    setNotice("");
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Unable to connect to the AI provider.");
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          try {
            const chunk = JSON.parse(payload);
            answer += chunk.choices?.[0]?.delta?.content || "";
            setMessages([...next, { role: "assistant", content: answer }]);
          } catch { /* Ignore incomplete or non-JSON SSE frames. */ }
        }
      }
      if (!answer) setNotice("The AI provider returned an empty response.");
    } catch (error) {
      setMessages(next);
      setNotice(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function newChat() {
    setMessages([]);
    setPrompt("");
    setNotice("");
    setActive("New chat");
  }

  return <main className="shell freeai-shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><div className="brand-mark">S</div><span>SYBANO</span><button className="icon-btn sidebar-search" aria-label="Search chats"><Search size={19}/></button><button className="icon-btn sidebar-collapse" onClick={() => setSidebar(false)} aria-label="Collapse sidebar"><PanelIcon/></button><button className="icon-btn mobile-close" onClick={() => setSidebar(false)} aria-label="Close sidebar"><X size={18}/></button></div>
      <div className="side-tabs"><button className="tab-active" onClick={()=>setActive("Chats")}>Chats</button><button onClick={()=>setActive("Artifacts")}>Artifacts</button></div>
      <nav className="primary-nav">
        <button className="nav-item selected" onClick={newChat}><Plus size={18}/>New Chat</button>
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
      <div className={messages.length ? "freeai-home chat-active" : "freeai-home"}>
        {messages.length === 0 ? <div className="freeai-content">
          <div className="freeai-hero">
            <div className="pixel-bot" aria-hidden="true"><span className="pixel-spark spark-left">✦</span><span className="pixel-spark spark-right">✧</span><span className="pixel-head"><i/><i/></span><span className="pixel-wing wing-left"/><span className="pixel-wing wing-right"/></div>
            <h1>What are we building?</h1>
            <p>Ask SYBANO to write, explain or fix code. Build ideas with your AI workspace.</p>
            <div className="hero-actions"><button className="github-cta" onClick={()=>setNotice("GitHub repository integration is not connected yet.")}><Github size={16}/>Work on a GitHub repo</button><button className="temporary" onClick={()=>{newChat();setNotice("Temporary chat started for this session.");}}><SquareDashed size={16}/>Temporary chat</button></div>
          </div>
          <div className="mode-tabs">{[{name:"Build",icon:<Code2 size={15}/>},{name:"Debug",icon:<Search size={15}/>},{name:"Refactor",icon:<Sparkles size={15}/>},{name:"Learn",icon:<BookOpen size={15}/>}].map(x=><button key={x.name} className={mode===x.name?"mode-active":""} onClick={()=>setMode(x.name)}>{x.icon}{x.name}</button>)}</div>
          <div className="suggestions">{suggestions.map(s=><button key={s} onClick={()=>setPrompt(s)}>{s}<span>↵</span></button>)}</div>
          <div className="workspace-banner"><span className="banner-label">SYBANO</span><strong>Your AI workspace</strong><span>Connect tools and turn ideas into working projects.</span><button onClick={()=>setActive("Plugins")}>Explore plugins ↗</button></div>
        </div> : <div className="conversation">
          {messages.map((m,i)=><article className={m.role === "user" ? "message user-message" : "message assistant-message"} key={i}><div className="message-avatar">{m.role === "user" ? "S" : "✦"}</div><div className="message-body"><strong>{m.role === "user" ? "You" : "SYBANO"}</strong><p>{m.content || (busy ? "Thinking…" : "")}</p></div></article>)}
          {busy && <div className="streaming-indicator"><LoaderCircle size={15}/> SYBANO is thinking</div>}
        </div>}
        <div className="composer-wrap">
          <form className="composer" onSubmit={submit}>
            <div className="composer-status"><Activity size={14}/> {busy ? "Generating response…" : "SYBANO AI"} <ChevronDown size={14}/><button type="button" aria-label="Clear notice" onClick={()=>setNotice("")}><X size={14}/></button></div>
            <textarea value={prompt} onChange={e=>{setPrompt(e.target.value);setNotice("");}} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();e.currentTarget.form?.requestSubmit();}}} placeholder="Ask anything, or describe what you want to build..." rows={3}/>
            <div className="composer-footer"><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("File upload is not connected yet.")}><Plus size={18}/></button><button type="button" className="tool-btn" onClick={()=>setNotice("Tool and plugin integrations are not connected yet.")}><Wrench size={17}/><span>Tools</span></button><button type="button" className="tool-btn think-btn" onClick={()=>setNotice("Advanced reasoning mode selection is not connected yet.")}><Sparkles size={16}/>Think <ChevronDown size={14}/></button></div><div className="composer-tools"><button type="button" className="tool-btn" onClick={()=>setNotice("Voice input is not connected yet.")}><Mic size={17}/></button><button type="button" className="tool-btn" onClick={()=>setNotice("Voice output is not connected yet.")}><AudioLines size={17}/></button><button className="send-btn" type="submit" disabled={busy} aria-label="Send message"><Send size={17}/></button></div></div>
          </form>
          {notice && <div className="notice"><span>{notice}</span><button onClick={()=>setNotice("")}><X size={14}/></button></div>}
        </div>
        <p className="disclaimer">SYBANO AI can make mistakes. Check important information.</p>
      </div>
    </section>
  </main>;
}

function PanelIcon(){return <span className="panel-icon"><i/><i/></span>}
