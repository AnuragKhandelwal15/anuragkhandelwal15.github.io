import React, {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import { ArrowUpRight, ArrowRight, ArrowDown, Moon, Sun, Menu, X, Github, Linkedin, Mail, Users, Layers3, Target, Globe2, Award, Maximize2, ChevronDown, Check, Copy, FileText, Download, BriefcaseBusiness, Code2, MapPin } from 'lucide-react';
import {motion, useReducedMotion} from 'framer-motion';
import {profile as p} from './profile';
import './styles.css';

const nav=[['About','about'],['Experience','experience'],['Expertise','expertise'],['Projects','projects'],['Credentials','certifications'],['Résumé','resume'],['Contact','contact']];
const icons={users:Users,layers:Layers3,target:Target,globe:Globe2};
const asset=(file)=>window.__portfolioAssets?.[file]||import.meta.env.BASE_URL+file.replace(/^\/+/, '');
const social=[{label:'LinkedIn',url:p.linkedin,icon:Linkedin},{label:'GitHub',url:p.github,icon:Github},{label:'Email',url:'mailto:'+p.email,icon:Mail}];
function External({href,children,className='',...props}){return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}</a>}
function Reveal({children,className=''}) {const reduced=useReducedMotion();return <motion.div className={className} initial={reduced?false:{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.1}} transition={{duration:0.45}}>{children}</motion.div>}
function Heading({label,title,description}){return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{description&&<p className="muted">{description}</p>}</div>}
function Credential({c}) {
  const viewer = useRef(null);
  const image = c.file && !c.file.endsWith('.pdf') ? asset(c.file) : null;
  return <article className="surface credential-card">
    {image ? <>
      <button type="button" className="credential-image" aria-label={'Enlarge '+c.title}
        aria-haspopup="dialog" onClick={()=>viewer.current.showModal()}>
        <img loading="lazy" src={image} alt={c.title+' certificate'}/>
        <span className="enlarge-icon"><Maximize2 size={16}/></span>
      </button>
      <dialog ref={viewer} className="credential-viewer" aria-label={c.title}
        onClick={event=>{if(event.target===event.currentTarget) viewer.current.close()}}>
        <div>
          <header>
            <strong>{c.title}</strong>
            <button type="button" aria-label="Close preview" onClick={()=>viewer.current.close()}><X size={22}/></button>
          </header>
          <img loading="lazy" src={image} alt={c.title+' certificate'}/>
        </div>
      </dialog>
    </> : <div className="credential-symbol"><Award size={36}/></div>}
    <div className="credential-body">
      <p className="eyebrow">{[c.kind,c.year].filter(Boolean).join(' · ')}</p>
      <h3>{c.title}</h3>
      <p className="company">{c.issuer}</p>
      <p>{c.description}</p>
    </div>
  </article>
}
function Resume(){return <article className="print-resume">
  <h1>{p.name}</h1><h2>{p.role} · Engineering Leadership</h2><p>{p.email} · India</p><p>{p.linkedin}</p><p>{p.github}</p>
  <h3>Professional summary</h3><p>{p.about}</p>
  <h3>Experience</h3>{p.experience.map(e=><div className="resume-role" key={e.role}><strong>{e.role} — {e.company}</strong><p>{e.period}</p><p>{e.detail}</p><ul>{e.bullets.map(b=><li key={b}>{b}</li>)}</ul></div>)}
  <h3>Expertise</h3>{p.skills.map(s=><p key={s.title}><strong>{s.title}: </strong>{s.items.join(', ')}</p>)}
  <h3>Education</h3>{p.education.map(e=><p key={e.title}>{e.title} · {e.school} · {e.period}</p>)}<h3>Recognition</h3>{p.awards.map(a=><p key={a.title}>{a.title} · {a.issuer} {a.year}</p>)}<h3>Professional development</h3>{p.certifications.map(c=><p key={c.title}>{c.title} · {c.issuer} · {c.year}</p>)}
  <p className="resume-note">Career profile generated from my LinkedIn information. Internal business figures are excluded.</p>
</article>}
function App(){
 const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme||'light');
 const [menu,setMenu]=useState(false);
 const [copied,setCopied]=useState(false);
 const [filter,setFilter]=useState('All');
 const [expanded,setExpanded]=useState(null);
 const [photoError,setPhotoError]=useState(false);
 useEffect(()=>{document.documentElement.dataset.theme=theme; try {localStorage.setItem('ak-theme',theme)}catch{}},[theme]);
 useEffect(()=>{const onKey=(e)=>{if(e.key==='Escape')setMenu(false)};document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey)},[]);
 const copy=async()=>{try{await navigator.clipboard.writeText(p.email);setCopied(true)}catch{setCopied(false)}};
 const resumeAction=()=>window.print();
 const projectTypes=['All',...new Set(p.projects.map(x=>x.category))];
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="site-header">
  <div className="container header-inner">
   <a href="#home" className="brand" aria-label="Anurag Khandelwal home"><span className="brand-mark">AK</span><span>Anurag <b>Khandelwal</b></span></a>
   <nav aria-label="Main navigation" className={menu?'navigation open':'navigation'}>{nav.map(([name,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{name}</a>)}</nav>
   <div className="flex items-center gap-2"><button className="icon-button" aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} onClick={()=>setTheme(t=>t==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><button className="icon-button mobile-menu" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>{menu?<X/>:<Menu/>}</button></div>
  </div>
 </header>
 <main id="main">
  <section id="home" className="hero">
   <div className="container hero-grid">
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><span className="gold-line"/> ENGINEERING LEADERSHIP</p>
      <p className="hero-name">Anurag Khandelwal</p>
      <h1>Building teams.<br/>Driving <em>transformation.</em></h1>
      <p className="hero-intro">{p.intro}</p>
      <div className="current-role"><BriefcaseBusiness size={17}/><span>{p.role} <span className="role-sep">·</span> {p.company}</span></div>
      <div className="flex flex-wrap gap-3 mt-8"><a className="button primary" href="#experience">Explore my journey <ArrowDown size={17}/></a><a className="button outline" href="#resume">Résumé <FileText size={17}/></a></div>
      <div className="hero-social">{social.map(({label,url,icon:Icon})=>label==='Email'?<a key={label} href={url} aria-label={label}><Icon size={19}/></a>:<External key={label} href={url} aria-label={label}><Icon size={19}/></External>)}</div>
    </div>
    <div className="identity-panel">
      {p.photo&&!photoError?<img src={asset(p.photo)} alt={p.name} onError={()=>setPhotoError(true)} className="portrait"/>:<div className="monogram" aria-hidden="true"><div className="monogram-frame"><span>A</span><span>K</span></div></div>}
      <div className="identity-label"><div><p>{p.name}</p><span>{p.role}</span></div><div className="identity-location"><MapPin size={15}/> {p.location}</div></div>
    </div>
   </div>
   <div className="container metric-grid">{p.metrics.map(m=><div className="metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>
  </section>
  <section className="section container" id="about">
   <Reveal className="about-grid"><Heading label="About" title="Technology with a people-first approach."/><div className="about-body"><p>{p.about}</p><p>{p.aboutMore}</p><div className="region-line"><Globe2 size={20}/><div><strong>Global delivery experience</strong><span>{p.regions.join(' · ')}</span></div></div></div></Reveal>
   <div className="leadership-grid">{p.leadership.map(l=>{const Icon=icons[l.icon];return <Reveal className="surface leadership-card" key={l.title}><Icon size={25} className="accent"/><h3>{l.title}</h3><p>{l.description}</p></Reveal>})}</div>
  </section>
  <section id="experience" className="section tinted"><div className="container"><Heading label="Experience" title="A career built on progression." description="From hands-on software engineering to leading teams and digital platform transformations."/>
   <div className="timeline">{p.experience.map((e,i)=><Reveal className="timeline-row" key={e.role}><div className="timeline-period"><span className={'timeline-dot '+(!i?'active':'')}/>{e.period}</div><div className="surface timeline-content"><div className="flex flex-wrap items-start justify-between gap-3"><h3>{e.role}</h3>{!i&&<span className="current-badge">Current role</span>}</div><p className="company">{e.company}</p><p>{e.detail}</p><ul>{e.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></Reveal>)}</div>
  </div></section>
  <section id="expertise" className="section container"><Heading label="Expertise" title="Technical depth. Leadership breadth." description="Capabilities across people, platforms, architecture and delivery."/>
   <div className="skill-grid">{p.skills.map((s,i)=><Reveal className="surface skill-card" key={s.title}><div className="skill-icon">{[<Users/>,<Code2/>,<Layers3/>,<Globe2/>,<Target/>,<Award/>][i]}</div><h3>{s.title}</h3><div className="tags">{s.items.map(t=><span key={t}>{t}</span>)}</div></Reveal>)}</div>
  </section>
  <section id="projects" className="section tinted"><div className="container"><Heading label="Selected work" title="From strategy to execution." description="Examples of engineering and transformation work, with client-specific details kept confidential."/>
  <div className="filters" aria-label="Filter projects">{projectTypes.map(t=><button key={t} aria-pressed={filter===t} className={filter===t?'selected':''} onClick={()=>{setFilter(t);setExpanded(null)}}>{t}</button>)}</div>
  <div className="project-grid">{p.projects.filter(x=>filter==='All'||x.category===filter).map(x=><article key={x.title} className="surface project-card"><div className="project-top"><span className="eyebrow">{x.category}</span><div className="project-icon">{x.category==='Leadership'?<Users/>:x.category==='Architecture'?<Code2/>:<Layers3/>}</div></div><h3>{x.title}</h3><p className="project-meta">{x.company} · {x.period}</p><p>{x.description}</p><div className="tags">{x.tags.map(t=><span key={t}>{t}</span>)}</div><button className="text-button" aria-expanded={expanded===x.title} onClick={()=>setExpanded(v=>v===x.title?null:x.title)}>{expanded===x.title?'Hide details':'View approach'}<ChevronDown size={18} className={expanded===x.title?'rotate':''}/></button>{expanded===x.title&&<div className="project-detail"><strong>Approach</strong><p>{x.approach}</p><strong>Outcome</strong><p>{x.outcome}</p></div>}</article>)}</div>
  </div></section>
  <section className="section container" id="certifications"><Heading label="Honors & awards" title="Recognized for impact."/>
  <div className="award-grid">{p.awards.map(c=><Credential key={c.title} c={c}/>)}</div>
  <div className="section-subheading"><Heading label="Certifications & learning" title="Always learning." description="Leadership programs, technical credentials and professional development."/></div>
  <div className="credential-grid">{p.certifications.map(c=><Credential key={c.title} c={c}/>)}</div>
  </section>
  <section className="section tinted" id="recommendations"><div className="container"><Heading label="LinkedIn recommendations" title="What colleagues and clients say." description="Summaries of recommendations shared on LinkedIn."/>
  <div className="recommendation-grid">{p.recommendations.map((r,i)=><article className="surface recommendation" key={r.name}><p className="quote-mark" aria-hidden="true">“</p><p>{r.text}</p><div className="recommender"><div className="initials">{r.name.split(' ').slice(0,2).map(n=>n[0]).join('')}</div><div><strong>{r.name}</strong><span>{r.role}</span></div></div></article>)}</div>
  <div className="profile-links"><External href={p.linkedin}>Read original LinkedIn recommendations <ArrowUpRight size={17}/></External></div></div></section>
  <section className="section container" id="education"><Heading label="Education & community" title="A foundation for continuous growth."/><div className="education-grid"><div className="surface education-card"><h3>Education</h3>{p.education.map(e=><div className="education-row" key={e.title}><p className="eyebrow">{e.period}</p><h3>{e.title}</h3><p>{e.school}</p><p>{e.detail}</p></div>)}</div><div className="surface education-card"><h3>Volunteering</h3>{p.volunteering.map(e=><div className="education-row" key={e.title}><h3>{e.title}</h3><p>{e.school}</p><p>{e.detail}</p></div>)}<div className="education-row"><h3>Languages</h3><div className="tags">{p.languages.map(l=><span key={l}>{l}</span>)}</div></div></div></div></section>
  <section id="resume" className="container resume-section"><div className="resume-banner"><div><p className="eyebrow">Career profile</p><h2>A closer look at my experience.</h2><p>Download my updated two-page résumé covering engineering leadership, career history and technical expertise.</p></div>{p.resume?<a className="button primary" href={asset(p.resume)} download={p.resume.split('/').pop()}>Download résumé <Download size={18}/></a>:<button className="button primary" onClick={resumeAction}>Print / save career profile <FileText size={18}/></button>}</div></section>
  <section className="section container" id="contact"><div className="contact-grid"><Heading label="Contact" title="Let's connect." description="I welcome conversations about engineering leadership, platform modernization and technology collaboration."/><div className="surface contact-card"><p className="eyebrow">Email</p><div className="email-row"><a href={'mailto:'+p.email}>{p.email}</a><button className="icon-button" aria-label="Copy email address" onClick={copy}>{copied?<Check size={20}/>:<Copy size={20}/>}</button></div><span role="status" className="copy-status">{copied?'Email copied to clipboard.':''}</span><div className="contact-social"><External href={p.linkedin}><Linkedin size={20}/> LinkedIn <ArrowUpRight size={16}/></External><External href={p.github}><Github size={20}/> GitHub <ArrowUpRight size={16}/></External></div></div></div></section>
 </main>
 <footer className="footer"><div className="container flex flex-wrap justify-between items-center gap-4"><span>© {new Date().getFullYear()} {p.name}</span><a href="#home">Back to top ↑</a></div></footer>
 <Resume/>
 </>
}
createRoot(document.getElementById('root')).render(<App/>);
