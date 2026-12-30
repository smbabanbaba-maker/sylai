"use client";

import { useState } from "react";
import { Activity, ArrowLeft, BookOpen, Boxes, CalendarClock, Check, ChevronDown, CircleHelp, Code2, Folder, Image, Library, Plus, Puzzle, Search, Settings2, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";

const details: Record<string,{title:string;subtitle:string;icon:string;items:{title:string;description:string;status:string}[]}> = {
 artifacts:{title:"Artifacts",subtitle:"Create, organize and revisit documents, code and other work.",icon:"✧",items:[{title:"Documents",description:"Draft and edit working documents.",status:"Workspace ready"},{title:"Code",description:"Keep reusable code artifacts together.",status:"Workspace ready"},{title:"Spreadsheets",description:"Organize structured data and analysis.",status:"Workspace ready"}]},
 projects:{title:"Projects",subtitle:"Keep chats, files and instructions together for long-running work.",icon:"▣",items:[{title:"Create a project",description:"Start a workspace for a goal, team or product.",status:"Ready to create"},{title:"Project instructions",description:"Set context and rules for project conversations.",status:"Planned integration"},{title:"Project files",description:"Keep reference files with your project.",status:"Storage not connected"}]},
 scheduled:{title:"Scheduled tasks",subtitle:"Plan reminders and recurring AI tasks.",icon:"◷",items:[{title:"One-time reminder",description:"Schedule a reminder for a chosen date and time.",status:"Automation not connected"},{title:"Recurring task",description:"Set daily, weekly or monthly work.",status:"Automation not connected"},{title:"Task activity",description:"Review completed and upcoming runs.",status:"Automation not connected"}]},
 plugins:{title:"Plugins & Apps",subtitle:"Connect external services with clear permissions.",icon:"◇",items:[{title:"GitHub",description:"Connect repositories, issues and pull requests.",status:"Connection required"},{title:"Google Drive",description:"Search and work with your files.",status:"Connection required"},{title:"Email & Calendar",description:"Work with messages and scheduled events.",status:"Connection required"},{title:"Custom API",description:"Connect an approved external API.",status:"Not configured"}]},
 settings:{title:"Settings",subtitle:"Manage your SYBANO experience and account preferences.",icon:"⚙",items:[{title:"General",description:"Appearance, language and interface preferences.",status:"Preferences UI"},{title:"Privacy & Memory",description:"Control saved context and data preferences.",status:"Not connected"},{title:"Security",description:"Account security and active sessions.",status:"Authentication required"},{title:"Plan & billing",description:"Review plan, usage and payment details.",status:"Billing not connected"}]},
 images:{title:"Images",subtitle:"Your image creation and image workspace.",icon:"▧",items:[{title:"Create an image",description:"Describe an image you want SYBANO to generate.",status:"Image provider not connected"},{title:"Recent creations",description:"Generated images will appear here.",status:"No creations yet"}]},
 library:{title:"Library",subtitle:"Your saved files and reusable references.",icon:"▤",items:[{title:"Uploaded files",description:"PDFs, documents, spreadsheets and images.",status:"Storage not connected"},{title:"Saved items",description:"Keep useful outputs in one place.",status:"Workspace ready"}]},
 models:{title:"Free models",subtitle:"Choose an AI model when providers are configured.",icon:"✦",items:[{title:"Automatic",description:"Let SYBANO choose an available model.",status:"Default selection"},{title:"Fast model",description:"Prioritize quick responses.",status:"Provider setup required"},{title:"Reasoning model",description:"Use deeper reasoning for complex tasks.",status:"Provider setup required"}]},
 usage:{title:"Usage today",subtitle:"Monitor AI activity and usage limits.",icon:"◴",items:[{title:"Messages",description:"Track requests and responses.",status:"Usage tracking not connected"},{title:"Tokens",description:"Monitor input and output token usage.",status:"Usage tracking not connected"},{title:"Plan limits",description:"Review available quotas.",status:"Billing not connected"}]},
 help:{title:"Help & support",subtitle:"Find guidance and get help using SYBANO AI.",icon:"?",items:[{title:"Getting started",description:"Learn how to use the SYBANO workspace.",status:"Guide"},{title:"Report a problem",description:"Send a product or technical issue.",status:"Support channel not connected"},{title:"Privacy and safety",description:"Understand how your information is handled.",status:"Guide"}]},
 advertise:{title:"Advertise",subtitle:"Business and partnership opportunities.",icon:"✧",items:[{title:"Partner with SYBANO",description:"Explore partnership opportunities.",status:"Contact workflow not connected"}]}
};

export default function SectionWorkspace({section}:{section:string}) {
  const data=details[section] || details.help;
  const [query,setQuery]=useState("");
  const [selected,setSelected]=useState("");
  return <main className="section-shell">
    <aside className="section-sidebar">
      <a className="section-brand" href="/"><span className="section-brand-mark">S</span> SYBANO <span className="section-brand-ai">AI</span></a>
      <a className="section-back" href="/"><ArrowLeft size={16}/> Back to chat</a>
      <div className="section-nav-label">WORKSPACE</div>
      {details && Object.entries(details).map(([key,value])=><a key={key} className={key===section?"section-nav active":"section-nav"} href={"/"+key}><span>{value.icon}</span>{value.title}</a>)}
      <div className="section-sidebar-bottom"><ShieldCheck size={16}/> Your workspace is private</div>
    </aside>
    <section className="section-main">
      <header className="section-top"><div><span>SYBANO AI</span><span className="crumb"> / {data.title}</span></div><a href="/">New chat <Plus size={15}/></a></header>
      <div className="section-content">
        <div className="section-heading"><div className="section-heading-icon">{data.icon}</div><div><h1>{data.title}</h1><p>{data.subtitle}</p></div></div>
        <div className="section-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+data.title.toLowerCase()+"..."}/></div>
        <div className="section-grid">{data.items.filter(x=>(x.title+" "+x.description).toLowerCase().includes(query.toLowerCase())).map(item=><button className="section-card" key={item.title} onClick={()=>setSelected(item.title)}><div className="section-card-top"><span>{data.icon}</span><ChevronDown size={16}/></div><h2>{item.title}</h2><p>{item.description}</p><div className="section-card-status"><span/>{item.status}</div></button>)}</div>
        {selected && <div className="section-detail"><button onClick={()=>setSelected("")}>×</button><strong>{selected}</strong><p>This section is prepared in the SYBANO workspace. Its live service will be enabled when the required provider, account permissions and backend are configured.</p></div>}
        <p className="section-footnote">SYBANO AI · Workspace module</p>
      </div>
    </section>
  </main>;
}
