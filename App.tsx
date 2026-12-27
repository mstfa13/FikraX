
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { ProcessFlowDiagram, TechStackDiagram, GrowthMetricDiagram } from './components/Diagrams';
import { ArrowDown, Menu, X, Code, Layout, Database, Globe, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import techbytesImg from './images/work/techbytes.png';
import mariamsgalleryImg from './images/work/mariamsgallery.png';
import giHome from './giammco-home.jpg';
import giCatalog from './giammco-catalog.jpg';
import ascensionImg from './images/work/phoenix.png';

// First frame is SVG. Only the projected vertices change during animation.
const phi = (1 + Math.sqrt(5))/2;
const vertices:number[][] = [];
for (const a of [-1,1]) for(const b of [-phi,phi]) vertices.push([0,a,b],[a,b,0],[b,0,a]);
const adjacent=(i:number,j:number)=>Math.abs(vertices[i].reduce((s,v,k)=>s+(v-vertices[j][k])**2,0)-4)<0.001;
const edges:number[][]=[];
const midpoints=new Map<string,number>();
function mid(i:number,j:number){
 const key=i+'-'+j;
 if(!midpoints.has(key)){
  const p=vertices[i].map((v,k)=>v+vertices[j][k]);
  vertices.push(p.map(v=>v*Math.hypot(1,phi)/Math.hypot(...p)));
  midpoints.set(key,vertices.length-1);
 }
 return midpoints.get(key)!;
}
for(let i=0;i<12;i++) for(let j=i+1;j<12;j++) if(adjacent(i,j)){
 const a=mid(i,j); edges.push([i,a],[a,j]);
 for(let k=j+1;k<12;k++) if(adjacent(i,k)&&adjacent(j,k)){
  const b=mid(i,k),c=mid(j,k); edges.push([a,b],[b,c],[c,a]);
 }
}
function project(t:number){
 const a=t*.28+.32,b=t*.19+.4,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const points=vertices.map(([x,y,z])=>{
  const u=x*ca+z*sa,v=z*ca-x*sa,f=1280/(10-y*sb-v*cb);
  return (u*f).toFixed(1)+' '+((y*cb-v*sb)*f).toFixed(1);
 });
 return edges.map(([a,b])=>'M'+points[a]+'L'+points[b]).join('');
}
const firstFrame=project(0);
const solutions = [
  [
    "reporting",
    "Business Intelligence & Automated Reporting",
    "See what changed before the meeting.",
    "When finance and sales report different totals, we reconcile their sources, agree on metric definitions and schedule a checked dashboard or email report.",
    "Sales + invoices",
    "Check refunds",
    "Weekly dashboard",
    "Review my reports"
  ],
  [
    "automation",
    "Business Process Automation",
    "Move approvals out of crowded inboxes.",
    "We extract details from incoming documents, route exceptions to the right person and sync approved records with your existing tools where possible.",
    "Invoice received",
    "Manager approves",
    "Accounts updated",
    "Map my workflow"
  ],
  [
    "knowledge",
    "AI Knowledge & Assistance Systems",
    "Find the current policy in one search.",
    "When answers are scattered across folders, we connect approved documents to a searchable knowledge base. Staff can check an AI answer against the original source.",
    "Staff question",
    "Search policies",
    "Answer with source",
    "Explore internal search"
  ],
  [
    "software",
    "Custom Business Software",
    "Give every order a clear owner.",
    "When shared spreadsheets hide handoffs, we build a web or mobile workspace around your process, with inventory checks, task assignments and customer updates.",
    "Order entered",
    "Stock reserved",
    "Dispatch assigned",
    "Discuss my software"
  ],
  [
    "integration",
    "Data Infrastructure & Integration",
    "Keep figures consistent across systems.",
    "We connect disconnected databases and files through monitored pipelines. A shared warehouse and quality checks help teams catch missing records before reports go out.",
    "CRM + billing",
    "Validate records",
    "Shared warehouse",
    "Connect my systems"
  ],
  [
    "web",
    "Web Platforms & Digital Experiences",
    "Help buyers find the right product.",
    "When customers need to call for basic details, we build searchable catalogs, websites and online stores where they can compare options and request a quote or buy.",
    "Browse catalog",
    "Compare specs",
    "Request a quote",
    "Plan my platform"
  ]
] as const;
const assessment = 'Free Business Assessment';
const Scene = React.lazy(()=>import('./components/QuantumScene').then(m=>({default:m.HeroScene})));
class SceneGuard extends React.Component<React.PropsWithChildren, {failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed ? null : this.props.children}
}
function WireFallback(){
 const ref=React.useRef<SVGPathElement>(null);
 useEffect(()=>{
 const node=ref.current!,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let id=0,last=0,time=0,shown=true;
 function tick(now:number){if(now-last>=40){time+=Math.min(now-last,80)/1000;last=now;node.setAttribute('d',project(time));node.setAttribute('transform','translate(0 '+(21*Math.sin(1.5*time))+') rotate('+(time*5.73)+')');} id=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(id);if(shown&&!document.hidden&&!reduce.matches)id=requestAnimationFrame(tick)}
 const observer=new IntersectionObserver(([e])=>{shown=e.isIntersecting;sync()});observer.observe(node.ownerSVGElement!);document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
 return ()=>{cancelAnimationFrame(id);observer.disconnect();document.removeEventListener('visibilitychange',sync);reduce.removeEventListener('change',sync)};
 },[]);
 return <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-900 -500 1800 1000" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#C5A059">
<defs><path id="fx-wire" ref={ref} d={firstFrame}/></defs>
<g opacity=".48"><circle r="544" strokeWidth="2"/><circle r="659" stroke="#999"/><use href="#fx-wire" strokeWidth="1.6"/><use href="#fx-wire" transform="translate(-520 -255) scale(.22)"/><use href="#fx-wire" transform="translate(488 247) scale(.28)" stroke="#aaa"/><use href="#fx-wire" transform="translate(235 -386) scale(.14)"/><use href="#fx-wire" transform="translate(-380 375) scale(.21)"/></g>
<path stroke="white" opacity=".36" strokeLinecap="round" strokeWidth="1.25" d={Array.from({length:920},(_,i)=>'M'+(i*353%1801-900)+' '+(i*i*37%997-500)+'h.1').join('')}/>
</svg>;
}
function HeroScene(){
  const host=React.useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(false), [loaded,setLoaded]=useState(false), [ready,setReady]=useState(false);
  useEffect(()=>{
    document.querySelector('meta[name="description"]')?.remove();const meta=document.createElement("meta");meta.name="description";meta.content="FikraX is an IT and Data Firm building automated reports, connected business software, AI search and web platforms. Request a free business assessment.";document.head.appendChild(meta);
    const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap';document.head.appendChild(font);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen=true, supported:boolean|undefined;
    function canPlay(){if(supported!==undefined)return supported;try{const gl=document.createElement('canvas').getContext('webgl2');supported=!!gl;gl?.getExtension('WEBGL_lose_context')?.loseContext()}catch{supported=false}return supported}
    function sync(){const play=onScreen&&!document.hidden&&!reduce.matches;setActive(play);if(play&&canPlay())setLoaded(true)}
    const observer=new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;sync()});
    observer.observe(host.current!); reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync();
    return ()=>{meta.remove();font.remove();observer.disconnect();reduce.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)};
  },[]);
  return <div aria-hidden="true" ref={host} className="absolute inset-0 pointer-events-none">
   {!ready && <WireFallback/>}
   {loaded && <SceneGuard><React.Suspense fallback={null}><Scene active={active} ready={()=>setReady(true)}/></React.Suspense></SceneGuard>}
  </div>
}


const TeamCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: parseFloat(delay) }}
      className="flex flex-col group items-center p-10 bg-white rounded-2xl border border-stone-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl transition-all duration-500 w-full hover:-translate-y-2"
    >
      <div className="w-20 h-20 bg-stone-50 rounded-full mb-6 flex items-center justify-center text-stone-300 group-hover:text-nobel-gold transition-colors duration-500">
        <div className="w-12 h-12 border border-current rounded-full flex items-center justify-center font-serif text-xl italic">{name.charAt(0)}</div>
      </div>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-2 tracking-tight">{name}</h3>
      <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em] text-center leading-relaxed">{role}</p>
    </motion.div>
  );
};

const CaseStudyCard = ({ title, category, description, image, link }: { title: string, category: string, description: string, image: string, link: string }) => {
    return (
        <motion.a 
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
className="group block min-w-0 cursor-pointer focus-visible:outline-2 outline-offset-8 outline-amber-700" href={link} target="_blank" rel="noopener noreferrer" aria-label={'Visit '+title+' (opens in a new tab)'}
        >
            <div className="aspect-[4/5] bg-stone-100 rounded-2xl overflow-hidden mb-8 border border-stone-100 relative shadow-sm group-hover:shadow-2xl transition-all duration-700">
                {image===giHome ? <div className="absolute inset-0 flex flex-col items-center justify-center gap-[2%] bg-[#072d46] px-[8%]">
                  <img loading="lazy" src={giHome} alt="GIAMMCO homepage" className="w-full max-h-[47%] object-contain rounded-md shadow-xl" />
                  <img loading="lazy" src={giCatalog} alt="GIAMMCO equipment catalog" className="w-full max-h-[47%] object-contain rounded-md shadow-xl" />
                </div> : <img loading="lazy" decoding="async" src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />}
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="px-6 py-3 bg-white text-stone-900 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        {link ? 'Visit Website' : 'View Case Study'}
                    </div>
                </div>
            </div>
            <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.3em] text-nobel-gold uppercase">{category}</div>
            <h3 className="font-serif text-3xl text-stone-900 mb-4 group-hover:text-nobel-gold transition-colors tracking-tight">{title}</h3>
            <p className="text-stone-500 text-base leading-relaxed font-light line-clamp-3">{description}</p>
        </motion.a>
    );
}

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: assessment, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzi8-PH3GJs5cm1kI40HeP2MZsjrMR31nuSIlAclHcbXm0n77KrKQ0k2GqvabguprPayA/exec';
      
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Crucial for bypassing strict CORS policies on Google Apps Script
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });
      
      // Because we use 'no-cors', the response type is 'opaque', making response.ok always 'false'.
      // If the fetch doesn't throw a network error, we have to assume the request was successfully dispatched.
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: assessment, message: '' }); // Reset form
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };
const inquire=(subject:string)=>(e:React.MouseEvent)=>{setFormData(prev=>({...prev,subject}));setSubmitStatus('idle');scrollToSection('contact')(e);};
  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100 md:text-white'}`}>
              FIKRAX <span className="font-normal text-nobel-gold">FIRM</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600" style={{color:scrolled?undefined:"#eee"}}>
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">About</a>
            <a href="#services" onClick={scrollToSection('services')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Solutions</a>
            <a href="#work" onClick={scrollToSection('work')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Work</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Contact</a>
            <a 
              href="#contact" 
              onClick={scrollToSection('contact')}
              className="px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
            >
              Start a Project
            </a>
          </div>

          <button className="md:hidden p-2" aria-label="Toggle navigation" aria-expanded={menuOpen} style={{color:scrolled||menuOpen?'#1c1917':'white'}} data-nav="menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">About</a>
            <a href="#services" onClick={scrollToSection('services')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Solutions</a>
            <a href="#work" onClick={scrollToSection('work')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Work</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Contact</a>
            <a 
              href="#contact" 
              onClick={scrollToSection('contact')}
              className="px-6 py-3 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer"
            >
              Start a Project
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative min-h-[100svh] pt-28 pb-16 flex items-center justify-center overflow-hidden bg-stone-950">
        <HeroScene />
        
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/80" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
<div className="inline-block mb-6 px-4 py-2 border border-nobel-gold/40 text-nobel-gold text-[11px] tracking-[0.19em] uppercase font-bold rounded-full">FikraX — IT &amp; Data Firm</div>
<h1 className="font-serif text-[clamp(2rem,6vw,5.65rem)] leading-[1.07] mb-6 text-white tracking-tight text-balance">Less manual work. <br/>Better decisions. <br/><span className="italic text-nobel-gold">More room to grow.</span></h1>
<p className="max-w-2xl mx-auto text-base md:text-xl text-stone-200 leading-relaxed mb-8 text-balance">We build software, data and automation systems that help businesses operate more efficiently without increasing administrative overhead.</p>
<div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
<a href="#contact" onClick={inquire(assessment)} className="rounded-full bg-white text-stone-950 px-6 py-4 text-sm font-semibold hover:bg-nobel-gold transition-colors">Get a Free Business Assessment</a>
<a href="#services" onClick={scrollToSection('services')} className="rounded-full border border-white/60 text-white hover:text-nobel-gold px-6 py-4 text-sm">See Our Solutions</a></div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="about" className="py-32 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-5">
              <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">THE FIRM</div>
              <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-[1.1] text-stone-900 tracking-tight">Software and data <br/><span className="italic text-nobel-gold">built around your work</span></h2>
              <div className="w-24 h-[1px] bg-nobel-gold mb-8"></div>
              <p className="text-stone-500 font-mono text-xs uppercase tracking-widest">Established 2024</p>
            </div>
            <div className="lg:col-span-7 text-xl text-stone-600 leading-relaxed space-y-8 font-light">
              <p className="text-2xl text-stone-900 font-serif leading-relaxed">
                <span className="text-7xl float-left mr-4 mt-[-4px] font-serif text-nobel-gold leading-[0.8]">F</span>ikraX is an IT and Data Firm. We work with the people who run your operations to understand where information gets lost, which tasks repeat and what slows decisions down.
              </p>
              <p>
                That might mean connecting sales and inventory data, building a searchable product catalog or turning a weekly spreadsheet into a report that arrives on schedule.
              </p>
              <div className="pt-8 grid grid-cols-3 gap-3">
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">6</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Solutions</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">4</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Project examples</div>
                </div>
                <div>
                  <div className="text-3xl font-serif text-stone-900 mb-1">4</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Delivery stages</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-[#F9F8F4] border-y border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20 items-start">
                    <div>
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white text-stone-500 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8 border border-stone-200 shadow-sm">
                            <Layout size={14} className="text-nobel-gold"/> WHAT WE SOLVE
                        </div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-10 text-stone-900 tracking-tight">Our <span className="italic text-nobel-gold">Solutions</span></h2>
                        
<div className="space-y-3">
{solutions.map(([id,title,outcome,description,from,via,to,cta],i)=>{
 const Icon=[Database,Code,Layout,Phone,Database,Globe][i];
 return <details key={id} id={id} open={i===0} className="group rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 scroll-mt-28">
 <summary className="flex gap-4 cursor-pointer list-none items-center"><span className="w-10 h-10 shrink-0 grid place-items-center bg-stone-900 rounded-lg text-nobel-gold"><Icon size={19}/></span>
 <span className="flex-1 min-w-0"><span className="block text-stone-900 text-xl font-serif leading-tight">{title}</span><span className="block text-sm text-stone-600 mt-2">{outcome}</span></span><span aria-hidden="true" className="text-xl group-open:rotate-45">+</span></summary>
 <p className="text-stone-600 leading-relaxed mt-5">{description}</p>
 <figure className="mt-5 p-4 bg-stone-50 rounded-xl"><figcaption className="uppercase tracking-widest text-[10px] text-stone-600 mb-3">Example workflow</figcaption>
 <ol className="flex flex-wrap items-center gap-2 text-xs font-medium">{[from,via,to].map((name,i)=><li key={name} className="flex items-center gap-2">{i>0&&<span aria-hidden="true" className="text-amber-800">→</span>}<span className={i===2?'bg-stone-900 text-white p-2 rounded-md':'bg-white border border-stone-200 rounded-md p-2'}>{name}</span></li>)}</ol></figure>
 <a className="inline-block mt-5 font-semibold text-sm underline underline-offset-4 decoration-nobel-gold" href="#contact" onClick={inquire(title)}>{cta} →</a></details>
})}</div>
                    </div>
<div className="relative lg:sticky lg:top-24 min-w-0">
                        <div className="absolute -inset-4 bg-nobel-gold/5 blur-3xl rounded-full"></div>
                        <ProcessFlowDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                    <div className="lg:col-span-4">
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">TECHNOLOGY</div>
                        <h2 className="font-serif text-5xl mb-8 text-stone-900 tracking-tight">Our Modern <br/><span className="italic text-nobel-gold">Tech Stack</span></h2>
                        <p className="text-stone-500 text-lg font-light leading-relaxed">Our capabilities span web and mobile development, AI, data engineering and cloud infrastructure. We choose tools that fit your current systems and the people who will maintain them.</p>
                    </div>
                    <div className="lg:col-span-8">
                        <TechStackDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Impact Section */}
        <section className="py-32 bg-stone-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-nobel-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4"></div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-24 items-center">
                    <div>
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-nobel-gold uppercase">GROWTH & IMPACT</div>
                        <h2 className="font-serif text-5xl md:text-6xl mb-10 leading-tight tracking-tight">Measuring <br/><span className="italic text-nobel-gold">business impact</span></h2>
                        <p className="text-stone-300 text-xl font-light leading-relaxed mb-12">We agree on what to measure before development begins, from the time it takes to prepare a report to the number of orders processed each day.</p>
                        
                        <div className="grid grid-cols-2 gap-12">
                            <div>
                                <div className="text-4xl font-serif text-nobel-gold mb-2">Before</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Record a baseline</p>
                            </div>
                            <div>
                                <div className="text-4xl font-serif text-nobel-gold mb-2">After</div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">Check the same task</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-3 min-w-0 rounded-3xl border border-white/10 shadow-2xl">
                        <GrowthMetricDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">SELECTED WORK</div>
                        <h2 className="font-serif text-5xl md:text-6xl text-stone-900 tracking-tight">Explore our <br/><span className="italic text-nobel-gold">projects</span></h2>
                    </div>
                    <div className="pb-2">
<a href="#projects" className="uppercase text-xs tracking-widest underline underline-offset-4">View all projects ↓</a>
                    </div>
                </div>
                
                <div id="projects" className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    <CaseStudyCard 
                        title="TechBytes Academy"
                        category="Featured Case Study"
                        description="Explore training programs, compare course options and register for a software project management cohort."
                        image={techbytesImg}
                        link="https://techbytesacademy.com"
                    />
                    <CaseStudyCard 
                        title="Mariam's Gallery"
                        category="Web Experience"
                        description="A minimalist, high-end digital gallery showcasing contemporary art with a focus on immersive visual storytelling."
                        image={mariamsgalleryImg}
                        link="https://mariams-gallery.vercel.app/"
                    />
                    <CaseStudyCard 
                        title="GIAMMCO"
                        category="Industrial Website & Product Catalog"
                        description="We built a bilingual website for a water treatment equipment supplier. Engineers can browse equipment by application, filter installations by sector and review plant capacities in English or Arabic."
                        image={giHome}
                        link="https://giammco.com/"
                    />
                    <CaseStudyCard 
                        title="Ascension Landing"
                        category="Coaching Website"
                        description="A coaching website where visitors can explore training programs and choose how to work with their coach."
                        image={ascensionImg}
                        link="https://ascension-landing.vercel.app/"
                    />
                </div>
            </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-32 bg-[#111] text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-nobel-gold/20 via-transparent to-transparent"></div>
            </div>
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block mb-10 text-[10px] font-bold tracking-[0.4em] text-nobel-gold uppercase">OUR PHILOSOPHY</div>
                    <h2 className="font-serif text-5xl md:text-7xl mb-12 leading-[1.1] tracking-tight">Design Meets <br/><span className="italic text-nobel-gold">Engineering</span></h2>
                    <p className="text-stone-400 text-2xl font-light leading-relaxed mb-16 italic">
                        "Good software starts with a question. What should someone be able to do more easily tomorrow?"
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-nobel-gold rounded-full mb-6 flex items-center justify-center text-stone-900 font-serif text-2xl italic">M</div>
                        <div className="text-lg font-serif mb-1 tracking-wide">Mostafa Akram</div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">Founder & CEO, FikraX</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-[#F9F8F4] border-t border-stone-100">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
              <div className="lg:col-span-5">
                <div className="inline-block mb-6 text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase">GET IN TOUCH</div>
                <h2 className="font-serif text-5xl md:text-6xl mb-10 text-stone-900 tracking-tight">Let's Build Your <br/><span className="italic text-nobel-gold">Next Fikra</span></h2>
                <p className="text-stone-500 text-lg font-light leading-relaxed mb-12">For a free business assessment, describe one task that takes too long. We’ll review the workflow with you and recommend a first step, what it would involve and how to measure progress.</p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-stone-400 group-hover:text-nobel-gold group-hover:shadow-lg transition-all duration-500 border border-stone-100">
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">Call Us</div>
                      <div className="text-xl font-serif text-stone-900">+201557525158</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-7 min-w-0">
                <div className="bg-white p-5 md:p-12 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-stone-100">
                  <form className="space-y-8" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label htmlFor="FullName" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Full Name</label>
<input id="FullName" 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="John Doe" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-amber-700 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="EmailAddress" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Email Address</label>
<input id="EmailAddress" 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="john@example.com" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-amber-700 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label htmlFor="PhoneNumber" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Phone Number</label>
<input id="PhoneNumber" 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="+20 123 456 7890" 
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-amber-700 transition-all outline-none text-stone-900 placeholder:text-stone-300" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="Subject" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Subject</label>
<select id="Subject" 
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-amber-700 transition-all outline-none text-stone-900 appearance-none cursor-pointer"
                        >
<option>{assessment}</option>{solutions.map(([key,name])=><option key={key}>{name}</option>)}<option>Web Development</option>
                          <option>Mobile App</option>
                          <option>Data & AI Product</option>
                          <option>Other Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="Message" className="text-[10px] font-bold uppercase tracking-widest text-stone-400 ml-1">Message</label>
<textarea id="Message" 
                        rows={5} 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="What takes too long today? What would you like to change?" 
                        className="w-full bg-stone-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-amber-700 transition-all outline-none text-stone-900 placeholder:text-stone-300 resize-none"
                      ></textarea>
                    </div>
                    
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 text-green-700 rounded-xl text-sm border border-green-100">
                        Message sent successfully! We will get back to you soon.
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-100">
                        Failed to send message. Please try again later.
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-stone-900 text-white font-bold text-[10px] tracking-[0.4em] uppercase py-6 rounded-xl hover:bg-nobel-gold transition-all duration-500 shadow-xl hover:shadow-nobel-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-stone-950 text-stone-500 py-16 border-t border-stone-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2 tracking-widest">FIKRAX</div>
                <p className="text-sm max-w-xs">IT and Data Firm • Software, automation and analytics.</p>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
                <a href="https://www.linkedin.com/company/fikrax/posts/?feedView=all&viewAsMember=true" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="https://www.instagram.com/fikrax.agency/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
        </div>
        <div className="text-center mt-12 text-[10px] text-stone-700 uppercase tracking-[0.2em]">
            © 2024 FikraX. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

function SizeCheck(){return <div style={{display:'flex',alignItems:'flex-start'}}>{[360,768].map(width=><div key={width}><iframe title={'Preview '+width} width={width} height={820} src="/" style={{width,height:820}} onLoad={e=>{const f=e.currentTarget;const report=()=>{const doc=f.contentDocument!; f.nextElementSibling!.textContent=JSON.stringify({width,scroll:doc.documentElement.scrollWidth,sections:Array.from(doc.querySelectorAll('section')).map(x=>[x.id,x.scrollWidth]),buttons:doc.querySelectorAll('header a').length,links:doc.querySelectorAll('#projects a').length})};setTimeout(report,2500);setTimeout(report,8000)}}/><output/></div>)}</div>}
export default location.search.includes('check-sizes') && window===window.top ? SizeCheck : App;
