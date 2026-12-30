import SectionWorkspace from "./section-workspace";

const sections = ["artifacts","projects","scheduled","plugins","settings","images","library","models","usage","help","advertise"];

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const key = section.toLowerCase();
  if (!sections.includes(key)) {
    return <main style={{minHeight:"100vh",background:"#0b1424",color:"#eef3fb",display:"grid",placeItems:"center",fontFamily:"Arial,sans-serif"}}><div><h1>Page not found</h1><a style={{color:"#9bc5ff"}} href="/">Return to SYBANO AI</a></div></main>;
  }
  return <SectionWorkspace section={key} />;
}
