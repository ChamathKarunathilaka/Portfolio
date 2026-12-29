import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, Code2, Layers, Database, Wrench, Terminal, X, ExternalLink, Box, Leaf, Flower2, Check, Menu } from 'lucide-react';
import { portfolio as p } from './data/portfolio';
import './styles.css';
import './light-theme.css';

const icons = [Code2, Layers, Terminal, Database, Wrench];
function CodePortrait({ src, name }) {
  const frame = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    if (!loaded) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setActive(true);
        observer.disconnect();
      }
    }, { threshold: 0.45 });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [loaded]);
  const lines = [
    'const developer = {',
    `  name: "${name.split(' ')[0]}",`,
    '  curiosity: Infinity,',
    '  passion: "building",',
    '  learn() {',
    '    return this.create();',
    '  }',
    '};',
    '',
    'async function create() {',
    '  const idea = await learn();',
    '  return build(idea);',
    '}',
    '',
    'render(developer);',
  ];
  return <figure ref={frame} className="about-portrait code-portrait">
    <div className="portrait-toolbar" aria-hidden="true"><span><i/><i/><i/></span><span>the person behind the code</span><Code2 size={13}/></div>
    <div key={replay} className={`portrait-stage ${active ? 'portrait-playing' : ''}`}>
      <img src={src} alt={`Portrait of ${name}`} onLoad={() => setLoaded(true)} />
      <div className="portrait-code" aria-hidden="true">{lines.map((line, i) => <div key={i} style={{ '--line': i }}><span>{String(i + 1).padStart(2, '0')}</span><code>{line || ' '}</code></div>)}</div>
      <span className="portrait-scan" aria-hidden="true"/>
    </div>
    <button className="portrait-replay" onClick={() => setReplay(value => value + 1)} disabled={!loaded}><Code2 size={14}/> Replay reveal <ArrowRight size={13}/></button>
  </figure>;
}
function containDialogFocus(event) {
  if (event.key !== 'Tab') return;
  const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')];
  const first = controls[0];
  const last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault(); last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault(); first?.focus();
  }
}
function ProjectVisual({ project }) {
  if (project.screenshots.length) return <div className={`project-visual ${project.theme}`}><img className="actual-preview" src={project.screenshots[0].src} alt={project.screenshots[0].alt} loading="lazy" /></div>;
  return <div className={`project-visual ${project.theme}`} aria-label={`${project.name} concept illustration; not an application screenshot`}>
    <span className="preview-label">CONCEPT PREVIEW</span>
    <svg className="aurora-ribbon" viewBox="0 0 600 260" preserveAspectRatio="none" aria-hidden="true">
      <path className="aurora-haze" d="M-35 199 C35 161 100 225 196 275" />
      <path className="aurora-wave" d="M-35 199 C35 161 100 225 196 275" />
      <path className="aurora-edge" d="M-35 204 C38 168 102 230 195 279" />
      <path className="aurora-haze" d="M413 -25 C473 30 550 0 638 76" />
      <path className="aurora-wave" d="M413 -25 C473 30 550 0 638 76" />
      <path className="aurora-edge" d="M413 -19 C476 35 552 6 637 81" />
    </svg>
    {project.visual === 'dashboard' ? <div className="mini-app"><div className="mini-sidebar"><Box size={18}/><i/><i/><i/><i/></div><div className="mini-main"><div className="mini-top">{project.name} <span>Workspace ↗</span></div><strong>Project overview</strong><div className="mini-stats">{['Projects', 'Tasks', 'Team'].map(x=><div key={x}><small>{x}</small><span className="stat-line"/></div>)}</div><div className="mini-chart"><span>Project activity</span><div>{[35,55,42,75,58,88,72,98,82].map((n,i)=><i key={i} style={{height:n+'%'}}/>)}</div></div></div></div>
    : project.visual === 'network' ? <div className="network"><div className="node node-a"><Database size={24}/><span>NODE 01</span></div><div className="node node-b"><Database size={24}/><span>NODE 02</span></div><div className="network-center"><Box size={35}/><strong>{project.name}</strong><small>Connected. Coordinated.</small></div><div className="node node-c"><Database size={24}/><span>NODE 03</span></div><div className="network-orbit"/></div>
    : <div className={`shop-preview ${project.visual}`}><div className="shop-nav">{project.visual === 'grocery' ? <><Leaf size={16}/> {project.name}</> : <><Flower2 size={16}/> {project.name}</>}<span>Shop &nbsp; About &nbsp; ↗</span></div><div className="shop-body"><small>{project.visual === 'grocery' ? 'GOOD FOOD. EVERY DAY.' : 'A LITTLE JOY, DELIVERED.'}</small><strong>{project.visual === 'grocery' ? <>Fresh finds.<br/>Simple living.</> : <>Say it<br/>with flowers.</>}</strong><span className="shop-button">Explore collection ↗</span></div><div className="shop-art">{project.visual === 'grocery' ? <><div className="produce one"/><div className="produce two"/><Leaf className="produce-leaf" size={80}/></> : <><Flower2 className="flower-one"/><Flower2 className="flower-two"/><Flower2 className="flower-three"/></>}</div></div>}
  </div>;
}
function App() {
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const dialog = useRef(null);
  const projectTrigger = useRef(null);
  useEffect(() => { document.title = `${p.name} · ${p.role}`; }, []);
  useEffect(() => { if (selected) { dialog.current.showModal(); document.body.style.overflow='hidden'; } else { dialog.current?.close(); projectTrigger.current?.focus({ preventScroll: true }); document.body.style.overflow=''; } return () => { document.body.style.overflow=''; }; }, [selected]);
  useEffect(() => { if (!notice) return; const timer=setTimeout(()=>setNotice(''), 5000); return ()=>clearTimeout(timer); }, [notice]);
  useEffect(() => { const io = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); } } }, { threshold: 0.15 }); document.querySelectorAll('.reveal').forEach(el => io.observe(el)); return () => io.disconnect(); }, []);
  const missing = label => setNotice(`${label} hasn’t been added yet. Please check back soon.`);
  const contactLink = (url, label, Icon) => url ? <a href={url} target={url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={label}><Icon size={19}/><span>{label}</span><ArrowUpRight size={17}/></a> : <button onClick={()=>missing(label)}><Icon size={19}/><span>{label}</span><span className="not-added">Coming soon</span></button>;
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header shell"><a className="brand" href="#" aria-label={`${p.name} home`}>{p.initials}<span aria-hidden="true">.</span></a><nav onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);document.querySelector('.menu-toggle')?.focus();}}} id="main-navigation" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">{[['About','#about'],['Projects','#projects'],['Skills','#skills']].map(([label,link])=><a key={link} href={link} onClick={()=>setMenu(false)}>{label}</a>)}<a className="nav-contact" href="#contact" onClick={()=>setMenu(false)}>Let’s talk <ArrowUpRight size={16}/></a></nav><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu" aria-controls="main-navigation" aria-expanded={menu} onKeyDown={e=>{if(e.key==='Escape')setMenu(false);}}>{menu ? <X/> : <Menu/>}</button></header>
    <main id="main" tabIndex={-1}>
      <section className="hero shell"><div className="hero-copy"><div className="availability"><span/> {p.status}</div><p className="eyebrow hero-intro">HELLO, I’M {p.name.toUpperCase()} <span className="wave">✳</span></p><h1>{p.headline.split('\n').map((line,i)=><React.Fragment key={i}><span className={i === 1 ? 'accent-line' : ''}>{line}</span>{i < p.headline.split('\n').length-1 && <br/>}</React.Fragment>)}</h1>{p.heroCapabilities?.length > 0 && <ul className="hero-capabilities" aria-label="Development capabilities">{p.heroCapabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>}<p className="hero-summary">{p.summary}</p><div className="hero-actions"><a className="button primary" href="#projects">View projects <ArrowUpRight size={18}/></a>{p.cvUrl ? <a className="button secondary" href={p.cvUrl} download>Download CV <Download size={17}/></a> : <button className="button secondary" onClick={()=>missing('CV')}>Download CV <Download size={17}/></button>}<a className="text-link" href="#contact">Contact me <ArrowRight size={16}/></a></div></div>
      <div className="hero-art" aria-hidden="true" />
      <div className="hero-bottom"><span><span className="tiny-square"/> {p.education} <b>·</b> {p.institution}</span><a href="#projects">SCROLL TO EXPLORE <ArrowDown size={13}/></a></div></section>
      <section className="projects-section" id="projects"><div className="shell"><div className="section-top"><div><p className="eyebrow"><span>01 /</span> SELECTED WORK</p><h2>Ideas turned into<br/><span className="serif">working software.</span></h2></div><p>A few things I’ve worked on.<br/>Different challenges. The same curiosity.</p></div><div className="project-grid">{p.projects.map((project,index)=><button className="project-card group reveal" key={project.id} onClick={e=>{projectTrigger.current=e.currentTarget;setSelected(project);}} aria-label={`View ${project.name} project details`}><ProjectVisual project={project}/><div className="project-content"><div className="project-meta"><span>{String(index+1).padStart(2,'0')} / {project.category}</span><ArrowUpRight className="project-arrow" size={24}/></div><h3>{project.name}</h3><p>{project.description}</p><div className="chips">{project.technologies.slice(0,3).map(tech=><span key={tech}>{tech}</span>)}{project.technologies.length>3 && <span>+{project.technologies.length-3}</span>}</div></div></button>)}</div></div></section>
      <section className="about-section shell" id="about"><div><p className="eyebrow"><span>02 /</span> THE PERSON BEHIND THE CODE</p><h2>A curious mind.<br/>A <span className="serif">builder’s instinct.</span></h2>{p.portraitUrl && <CodePortrait src={p.portraitUrl} name={p.name} />}<div className="education-card"><div className="education-icon"><Code2 size={27}/></div><div><strong>{p.institution}</strong><span>{p.education}</span></div><ArrowUpRight size={20}/></div></div><div className="about-copy">{p.about.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}<div className="looking-for"><span className="tiny-square"/><div><h3>My next chapter</h3><p>{p.internship}</p></div></div><a className="text-link" href="#contact">Let’s build something together <ArrowUpRight size={18}/></a></div></section>
      <section className="skills-section shell" id="skills"><div className="section-top"><div><p className="eyebrow"><span>03 /</span> MY TOOLKIT</p><h2>The tools behind <span className="serif">the ideas.</span></h2></div><p>Always learning. Always adding.</p></div><div className="skill-grid">{p.skills.map((skill,i)=>{const Icon=icons[i%icons.length];return <div className="skill-group reveal" key={skill.name}><Icon size={22} strokeWidth={1.5}/><h3>{skill.name}</h3><ul>{skill.items.map(item=><li key={item}>{item}</li>)}</ul></div>;})}</div><p className="skills-note">A growing toolkit, shaped by the projects I build.</p></section>
      <section className="contact-section" id="contact"><div className="shell contact-inner"><div><p className="eyebrow"><span>04 /</span> LET’S CONNECT</p><h2>Good things start<br/>with a <span className="serif">hello.</span><span className="contact-star" aria-hidden="true">✳</span></h2><p>Have an internship opportunity or a project in mind?<br/>I’d love to hear from you.</p>{p.email ? <a className="button lime" href={`mailto:${p.email}`}>Let’s start a conversation <ArrowUpRight size={19}/></a> : <button className="button lime" onClick={()=>missing('Email')}>Let’s start a conversation <ArrowUpRight size={19}/></button>}</div><div className="contact-links">{contactLink(p.email ? `mailto:${p.email}` : '', p.email || 'Email', Mail)}{contactLink(p.github, 'GitHub', Github)}{contactLink(p.linkedin, 'LinkedIn', Linkedin)}<span className="contact-status"><span/> {p.status}</span></div></div><footer className="shell"><a href="#" className="footer-brand">{p.initials}<span aria-hidden="true">.</span></a><a href="#">Back to top ↑</a></footer></section>
    </main>
    <div className={`toast ${notice?'visible':''}`} role="status">{notice && <><Check size={18}/>{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss notification"><X size={16}/></button></>}</div>
    <dialog ref={dialog} onKeyDown={containDialogFocus} onCancel={()=>setSelected(null)} onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)setSelected(null);}} aria-labelledby="project-title">{selected && <div className="modal-content"><button autoFocus className="modal-close" aria-label="Close project details" onClick={()=>{dialog.current.close();setSelected(null);}}><X/></button><ProjectVisual project={selected}/><div className="modal-text"><p className="eyebrow">{selected.category}</p><h2 id="project-title">{selected.name}</h2>{selected.subtitle && <p className="project-subtitle">{selected.subtitle}</p>}<p>{selected.description}</p><div className="chips">{selected.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="detail-grid"><div><h3>The problem</h3><p>{selected.problem}</p></div><div><h3>The solution</h3><p>{selected.solution}</p></div></div>{selected.objective && <section className="project-objective"><h3>Project objective</h3><p>{selected.objective}</p></section>}<div className="contribution"><p className="eyebrow">MY CONTRIBUTION · {selected.role}</p><p>{selected.contribution}</p>{selected.contributions?.length > 0 && <ul className="contribution-list">{selected.contributions.map(item => <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>)}</ul>}</div>{selected.scope && <section className="project-scope"><h3>Engineering scope</h3><p>{selected.scope}</p></section>}{selected.features?.length > 0 && <section className="project-features"><h3>Overall system features</h3><ul>{selected.features.map(item => <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>)}</ul></section>}{selected.highlights?.length > 0 && <section className="project-highlights"><h3>Technical highlights</h3><dl>{selected.highlights.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></section>}{selected.demo && <section className="project-demo"><h3>Orders demo</h3><p>{selected.demo}</p>{selected.demoNotes && <p className="demo-note">{selected.demoNotes}</p>}</section>}{selected.learning && <section className="project-learning"><h3>{selected.learningTitle || 'What I learned & what comes next'}</h3><p>{selected.learning}</p></section>}<h3>Project screenshots</h3>{selected.screenshots.length ? <div className="screenshot-gallery">{selected.screenshots.map(s=><img key={s.src} src={s.src} alt={s.alt} loading="lazy"/>)}</div> : <div className="screenshot-placeholder"><Layers/><span>Screenshots coming soon</span><small>The illustration above is a concept preview.</small></div>}<div className="modal-links">{selected.github && <a className="button secondary" href={selected.github} target="_blank" rel="noreferrer"><Github size={17}/> View source <ArrowUpRight size={16}/></a>}{selected.live && <a className="button primary" href={selected.live} target="_blank" rel="noreferrer">Live project <ExternalLink size={16}/></a>}{!selected.github && !selected.live && <p className="link-placeholder">Repository and live demo links haven’t been added yet.</p>}</div></div></div>}</dialog>
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

