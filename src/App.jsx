import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const P1 = '9268592677', P2 = '9868592677';
const wa = (m = 'Hello Baba Automobile, I would like to enquire about your workshop services.') =>
  `https://wa.me/91${P1}?text=${encodeURIComponent(m)}`;

const stations = [
  ['A to Z car work', 'A wide range of car work for multiple brands, available under one workshop roof.'],
  ['Denting & painting', 'Denting and painting work to refresh your car’s exterior and finish.'],
  ['Mechanical & A/C work', 'Mechanical work and air-conditioning support for your vehicle.'],
  ['Insurance claim', 'Insurance claim work with cashless facility available. Contact us to know more.']
];

const img = {
  a: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1400&q=80',
  b: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1400&q=80',
  c: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=80',
  d: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1400&q=80',
  e: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1400&q=80',
  f: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80'
};
const stationImg = [img.a, img.b, img.c, img.d];
const BODY = 'M70 312V238Q70 222 94 216L232 200C268 196 296 124 384 118H560C622 120 684 168 748 198L885 212Q930 218 938 246L942 312H830A80 80 0 0 0 670 312H330A80 80 0 0 0 170 312Z';

function Wheel({ cx, spin }) {
  return <g transform={`translate(${cx} 290)`}>
    <circle r="56" className="tire" />
    <motion.g style={{ rotate: spin }}>
      <circle r="33" className="rim" />
      <path d="M0-30V30M-30 0H30M-21-21L21 21M21-21L-21 21" className="spokes" />
    </motion.g>
  </g>;
}

function Car({ v = {}, line = false }) {
  const { draw = 1, dent = 0, paint = 0, lens = 0, shield = 0, stamp = 0, spin = 0, fan = 0, stampScale = 1 } = v;
  return <svg className={`car ${line ? 'car-line' : ''}`} viewBox="50 100 900 250" role="img" aria-label="Illustration of a car">
    <motion.path d={BODY} className="body" style={{ pathLength: draw }} />
    <path d="M318 192C338 142 370 128 400 126H548C596 128 640 160 690 192Z" className="glass" />
    <path d="M498 128V270M352 196V270M655 192V270M425 214h28M575 214h28M340 268H700" className="seam" />
    <motion.rect x="352" y="196" width="303" height="72" rx="8" className="paint" style={{ scaleX: paint, originX: 0 }} />
    <motion.g style={{ opacity: dent }}>
      <path d="M548 236L562 224L575 238L590 226L606 242" className="dent" />
    </motion.g>
    <path d="M900 226h26M64 246h10" className="lamp" />
    <Wheel cx={250} spin={spin} /><Wheel cx={750} spin={spin} />
    <g transform="translate(850 236)">
      <motion.g style={{ scale: lens, opacity: lens }}>
        <circle r="84" className="lens" />
        <motion.g style={{ rotate: fan }}>
          {[0, 90, 180, 270].map(a => <path key={a} transform={`rotate(${a})`} d="M0 0C14-6 22-30 0-44C-22-30-14-6 0 0" className="blade" />)}
        </motion.g>
        <path d="M-60 52q15-12 30 0t30 0t30 0t30 0" className="cold" />
      </motion.g>
    </g>
    <g transform="translate(500 215)">
      <motion.g style={{ scale: shield, opacity: shield }}>
        <path d="M0-80L62-56V8C62 52 30 74 0 88C-30 74-62 52-62 8V-56Z" className="shield" />
        <path d="M-28 6L-8 28L30-18" className="tick" />
      </motion.g>
    </g>
    <g transform="translate(640 270) rotate(-8)">
      <motion.g style={{ scale: stampScale, opacity: stamp }}>
        <rect x="-90" y="-24" width="180" height="48" rx="4" className="stamp" />
        <text textAnchor="middle" y="9" className="stamp-t">CASHLESS</text>
      </motion.g>
    </g>
  </svg>;
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const carX = useTransform(p, [0, 1], ['0%', '75%']);
  const textX = useTransform(p, [0, 1], ['0%', '-14%']);
  const road = useTransform(p, [0, 1], ['0px', '-900px']);
  const spin = useTransform(p, [0, 1], [0, 1100]);
  const badge = useTransform(p, [0, 1], [0, 300]);
  return <section className="hero" id="home" ref={ref}>
    <motion.div className="hero-text" style={{ x: textX }}>
      <h1>Care for<br />every drive.</h1>
    </motion.div>
    <div className="hero-side">
      <p>A multibrand car workshop. Essential car care, bodywork, mechanical and A/C work in one place.</p>
      <div className="row">
        <a className="btn dark" href={`tel:${P1}`}>Call {P1}</a>
        <a className="btn line" href={wa()} target="_blank" rel="noreferrer">WhatsApp us</a>
      </div>
    </div>
    <motion.svg className="badge" viewBox="0 0 200 200" style={{ rotate: badge }} aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#000" />
      <path id="bc" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0" fill="none" />
      <text className="badge-t"><textPath href="#bc" textLength="446" lengthAdjust="spacing">Cashless insurance claim work •</textPath></text>
      <path d="M100 60L132 72V100C132 122 116 134 100 142C84 134 68 122 68 100V72Z" fill="#FFBE0B" /><path d="M86 100L96 111L116 88" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
    <div className="plate">Dwarka Sec-12</div>
    <motion.div className="road" style={{ backgroundPositionX: road }} />
    <motion.div className="hero-car" initial={{ x: '-110%' }} animate={{ x: 0 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}>
      <motion.div style={{ x: carX }}><Car v={{ spin }} /></motion.div>
    </motion.div>
  </section>;
}

function Station({ i, p, title, text }) {
  const a = i * 0.25, b = a + 0.25;
  const input = [a, a + 0.04, b - 0.04, b];
  const opacity = useTransform(p, input, [i ? 0 : 1, 1, 1, i < 3 ? 0 : 1]);
  const y = useTransform(p, input, [i ? 30 : 0, 0, 0, i < 3 ? -30 : 0]);
  return <motion.div className="station" style={{ opacity, y }}>
    <h3>{title}</h3><p>{text}</p>
    <a className="btn yellow" href={wa(`Hello Baba Automobile, I would like to enquire about ${title}.`)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
  </motion.div>;
}

function Bg({ i, p, src }) {
  const a = i * 0.25, b = a + 0.25;
  const o = useTransform(p, [a, a + 0.04, b - 0.04, b], [i ? 0 : 1, 1, 1, i < 3 ? 0 : 1]);
  return <motion.div className="bg" style={{ opacity: o }}><img src={src} alt="" loading="lazy" /></motion.div>;
}

const railLabels = ['All work', 'Body & paint', 'Mechanical', 'Claim'];
function Chip({ i, p, go }) {
  const w = useTransform(p, [i * 0.25, (i + 1) * 0.25], ['0%', '100%']);
  return <button className="chip-rail" onClick={() => go(i)}><span>{railLabels[i]}</span><motion.i style={{ width: w }} /></button>;
}

const words = ['A to Z car work', 'Denting & painting', 'Mechanical & A/C work', 'Insurance claim', 'Cashless work available'];
function Marquee() {
  const { scrollY } = useScroll();
  const l = useTransform(scrollY, v => `${-(v * 0.45) % 1600}px`);
  const r = useTransform(scrollY, v => `${-1600 + ((v * 0.45) % 1600)}px`);
  const row = k => Array.from({ length: 12 }, (_, i) => <span key={k + i}>{words[i % 5]}</span>);
  return <div className="marq" aria-hidden="true">
    <div className="mrow y"><motion.div style={{ x: l }}>{row('a')}</motion.div></div>
    <div className="mrow k"><motion.div style={{ x: r }}>{row('b')}</motion.div></div>
  </div>;
}

function Story() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const T = (inp, out) => useTransform(p, inp, out);
  const v = {
    draw: T([0, 0.1], [0, 1]), dent: T([0.2, 0.26, 0.4, 0.44], [0, 1, 1, 0]), paint: T([0.3, 0.45], [0, 1]),
    lens: T([0.5, 0.56, 0.72, 0.76], [0, 1, 1, 0]), shield: T([0.78, 0.84], [0, 1]),
    stamp: T([0.86, 0.9], [0, 1]), stampScale: T([0.86, 0.92], [2.2, 1]),
    spin: T([0, 1], [0, 1440]), fan: T([0.5, 0.75], [0, 1080])
  };
  return <section className="story" id="services" ref={ref}>
    <div className="stage">
      <h2 className="sr">Our workshop services</h2>
      {stationImg.map((s, i) => <Bg key={i} i={i} p={p} src={s} />)}
      <div className="stations">{stations.map(([t, d], i) => <Station key={t} i={i} p={p} title={t} text={d} />)}</div>
      <div className="rail">{railLabels.map((_, i) => <Chip key={i} i={i} p={p} go={n => { const el = ref.current; window.scrollTo({ top: el.offsetTop + (n * 0.25 + 0.04) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' }); }} />)}</div>
      <div className="story-car"><Car line v={v} /></div>
    </div>
  </section>;
}

function Word({ w, i, n, p }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.34, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

function About() {
  const ref = useRef(null), sec = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] });
  const { scrollYProgress: q } = useScroll({ target: sec, offset: ['start end', 'end start'] });
  const py = useTransform(q, [0, 1], ['-8%', '8%']);
  const words = 'Baba Automobile is a multibrand car workshop in Dwarka, Sector-12. We bring essential car care together under one roof, from A to Z car work to denting, painting, mechanical and A/C work. Insurance claim work is available with a cashless facility.'.split(' ');
  return <section className="about" id="about" ref={sec}>
    <p className="big" ref={ref}>{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />)}</p>
    <div className="side">
      <div className="photo"><motion.img style={{ y: py }} src={img.e} alt="Car being serviced in a workshop" loading="lazy" /></div>
      <ul className="jobcard">
        {['Multibrand car workshop', 'Multiple car care services', 'Cashless claim work available'].map(t => <li key={t}>{t}</li>)}
      </ul>
    </div>
  </section>;
}

function Gallery() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(p, [0, 1], ['6%', '-48%']);
  const items = [[img.f, 'Multibrand car care'], [img.b, 'Denting & painting'], [img.c, 'A to Z car work'], [img.a, 'Mechanical & A/C'], [img.d, 'Cashless insurance claim']];
  return <section className="gallery" ref={ref}>
    <motion.div className="strip" style={{ x }}>
      {items.map(([s, l]) => <figure key={l}><img src={s} alt={l} loading="lazy" /><figcaption>{l}</figcaption></figure>)}
    </motion.div>
  </section>;
}

const svcs = ['A to Z car work', 'Denting & painting', 'Mechanical & A/C work', 'Insurance claim'];
function JobCard() {
  const [f, setF] = useState({ name: '', car: '', svc: [], note: '' });
  const set = k => e => setF(x => ({ ...x, [k]: e.target.value }));
  const tog = s => setF(x => ({ ...x, svc: x.svc.includes(s) ? x.svc.filter(i => i !== s) : [...x.svc, s] }));
  const msg = `Hello Baba Automobile, my name is ${f.name || '-'}. Car: ${f.car || '-'}. Service needed: ${f.svc.join(', ') || 'not sure yet'}.${f.note ? ' Note: ' + f.note : ''}`;
  return <section className="job" id="job">
    <div className="job-in"><h2>Tell us about your car</h2><p>Fill in this job card and send it to us on WhatsApp. We will get back to you.</p></div>
    <div className="paper">
      <div className="tape-top" />
      <label>Your name<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <label>Car make and model<input value={f.car} onChange={set('car')} placeholder="For example, Swift VXi" /></label>
      <fieldset><legend>What does it need?</legend>
        {svcs.map(s => <button type="button" key={s} className={`pick ${f.svc.includes(s) ? 'on' : ''}`} aria-pressed={f.svc.includes(s)} onClick={() => tog(s)}>{s}</button>)}
      </fieldset>
      <label>Anything else we should know<textarea rows="2" value={f.note} onChange={set('note')} /></label>
      <a className="btn dark" href={wa(msg)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
    </div>
  </section>;
}

function Contact() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const y = useTransform(p, [0.08, 0.7], ['0%', '-100%']);
  return <section className="contact" id="contact" ref={ref}>
    <div className="stage">
      <div className="behind">
        <img className="cbg" src={img.f} alt="" loading="lazy" />
        <h2>Visit the workshop</h2>
        <address>Dwarka, Sector-12<br />Near City Centre Mall, Delhi</address>
        <div className="row">
          <a className="btn yellow" href={`tel:${P1}`}>Call {P1}</a>
          <a className="btn yellow" href={`tel:${P2}`}>Call {P2}</a>
          <a className="btn line-y" href={wa()} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn line-y" href="https://www.google.com/maps/search/?api=1&query=Dwarka+Sector+12+Near+City+Centre+Mall+Delhi" target="_blank" rel="noreferrer">Get directions</a>
        </div>
        <iframe className="map" title="Baba Automobile on Google Maps" loading="lazy" src="https://maps.google.com/maps?q=Dwarka+Sector+12+Near+City+Centre+Mall+Delhi&output=embed" />
      </div>
      <motion.div className="shutter" style={{ y }} aria-hidden="true">
        <div className="paint-sign"><b>Baba Automobile</b><span>{P1} / {P2}</span></div>
        <div className="handle">Scroll to open</div>
      </motion.div>
    </div>
  </section>;
}

export default function App() {
  return <>
    <header className="top">
      <a href="#home"><img src="/logo.webp" alt="Baba Automobile" /></a>
      <nav><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a className="btn yellow call" href={`tel:${P1}`}>Call now</a>
    </header>
    <main><Hero /><Marquee /><Story /><About /><Gallery /><JobCard /><Contact /></main>
    <footer><div className="tape" /><div className="mark" aria-hidden="true">Baba Automobile</div><div className="foot"><span>© {new Date().getFullYear()} Baba Automobile</span><span>Dwarka, Sector-12, New Delhi</span><a href="#home">Back to top</a></div></footer>
    <div className="bar"><a href={`tel:${P1}`}>Call</a><a href={wa()} target="_blank" rel="noreferrer">WhatsApp</a></div>
  </>;
}
