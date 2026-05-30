import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════════════════
   ESTILOS GLOBALES
══════════════════════════════════════════════════════════ */
function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,600&family=JetBrains+Mono:wght@400;600&display=swap');
      *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
      html{scroll-behavior:smooth}
      body,#root{background:#08080A;color:#FAF8F5;font-family:'Cormorant Garamond',serif;overflow-x:hidden}

      /* ── INTRO VIDEO ── */
      .intro-video{position:fixed;inset:0;z-index:9999;background:#000;display:flex;
        justify-content:center;align-items:center;transition:opacity 1.2s ease}
      .intro-video.fade-out{opacity:0;pointer-events:none}
      .intro-video video{width:100%;height:100%;object-fit:cover;display:block}
      .skip-btn{position:absolute;bottom:36px;right:36px;background:rgba(8,8,10,.7);
        border:1px solid rgba(201,168,76,.5);color:#C9A84C;font-family:'JetBrains Mono',monospace;
        font-size:10px;letter-spacing:.2em;text-transform:uppercase;padding:10px 22px;
        cursor:pointer;transition:all .3s;backdrop-filter:blur(8px)}
      .skip-btn:hover{background:rgba(201,168,76,.15);border-color:#C9A84C}
      .progress-bar{position:absolute;bottom:0;left:0;height:2px;background:#C9A84C;
        transition:width .1s linear;box-shadow:0 0 8px #C9A84C}

      /* ── NEON SIGN TRANSITION (del usuario) ── */
      #transicion-final-neon{
        position:fixed;top:0;left:0;width:100vw;height:100vh;
        background-color:#050505;display:flex;justify-content:center;align-items:center;
        z-index:9998;opacity:0;pointer-events:none;transition:opacity 1.5s ease-in-out}
      #transicion-final-neon.visible{opacity:1;pointer-events:auto}
      #transicion-final-neon.fade-out-neon{opacity:0;pointer-events:none}
      .texto-neon{
        font-family:'Playfair Display',serif;font-size:clamp(3rem,8vw,7rem);
        color:#fff;text-align:center;text-transform:uppercase;line-height:1.1;
        text-shadow:
          0 0 7px #fff,0 0 10px #fff,0 0 21px #fff,
          0 0 42px #0ff,0 0 82px #0ff,0 0 92px #0ff,
          0 0 102px #0ff,0 0 151px #0ff;
        animation:parpadeo-neon 2s infinite alternate}
      @keyframes parpadeo-neon{
        0%,19%,21%,23%,25%,54%,56%,100%{
          text-shadow:0 0 7px #fff,0 0 10px #fff,0 0 21px #fff,
            0 0 42px #0ff,0 0 82px #0ff,0 0 92px #0ff,
            0 0 102px #0ff,0 0 151px #0ff;color:#fff}
        20%,24%,55%{text-shadow:none;color:#111}}
      .neon-tagline{font-family:'JetBrains Mono',monospace;font-size:clamp(.7rem,1.5vw,1rem);
        letter-spacing:.4em;color:rgba(0,255,255,.4);text-transform:uppercase;margin-top:20px;
        text-align:center}

      /* ── MAIN SITE ── */
      .site-root{opacity:0;transition:opacity 1.5s ease}
      .site-root.in{opacity:1}

      /* ── KEYFRAMES SITE ── */
      @keyframes nP{0%,19%,21%,23%,25%,54%,56%,100%{color:#fff;text-shadow:0 0 4px #fff,0 0 11px #fff,0 0 19px #FF1177,0 0 40px #FF1177,0 0 80px #FF1177,0 0 100px #FF1177}20%,55%{color:rgba(255,17,119,.1);text-shadow:none}24%{color:rgba(255,17,119,.4);text-shadow:0 0 3px #FF1177}}
      @keyframes nC{0%,39%,41%,43%,100%{color:#fff;text-shadow:0 0 4px #fff,0 0 11px #fff,0 0 19px #00F5FF,0 0 40px #00F5FF,0 0 80px #00F5FF}40%,42%{color:rgba(0,245,255,.1);text-shadow:none}}
      @keyframes nB{0%,100%{box-shadow:0 0 6px #FF1177,0 0 14px #FF1177,0 0 28px rgba(255,17,119,.3);border-color:#FF1177}50%{box-shadow:0 0 14px #FF1177,0 0 32px #FF1177,0 0 60px rgba(255,17,119,.5)}}
      @keyframes nBu{0%,19%,21%,23%,25%,54%,56%,100%{background:#FF1177;box-shadow:0 0 6px #FF1177,0 0 14px #FF1177}20%,55%{background:rgba(255,17,119,.1);box-shadow:none}}
      @keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
      @keyframes hI{from{opacity:0;transform:translateY(50px);filter:blur(5px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
      @keyframes pole{from{background-position:0 0}to{background-position:0 -80px}}
      @keyframes cD{0%,100%{transform:translateY(0) rotate(5deg)}50%{transform:translateY(10px) rotate(7deg)}}
      @keyframes cU{0%,100%{transform:translateY(0) rotate(5deg)}50%{transform:translateY(-10px) rotate(3deg)}}
      @keyframes cI{0%,100%{transform:rotate(3deg)}50%{transform:rotate(7deg)}}
      @keyframes fuA{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
      @keyframes dp{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(1.4)}}
      @keyframes sc{from{top:-2px}to{top:100%}}
      @keyframes mS{0%{background-position:200% center}100%{background-position:-100% center}}
      .gm{background:linear-gradient(105deg,#2E1A00 0%,#7A5010 8%,#C9A84C 17%,#E8CC70 24%,#FFF8D0 30%,#F5E060 36%,#C9A84C 44%,#8B5A10 53%,#5A3808 61%,#A07820 70%,#E0BC60 79%,#8B5E14 89%,#2E1A00 100%);background-size:300% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;filter:drop-shadow(0 2px 8px rgba(0,0,0,.7)) drop-shadow(0 0 12px rgba(201,168,76,.3));animation:mS 5s linear infinite}
      .np{animation:nP 2.8s infinite}
      .nc{animation:nC 3.5s infinite .8s}
      .nb{border:2px solid #FF1177;animation:nB 2s ease-in-out infinite alternate}
      .ha{opacity:0}
      .nl{position:relative;color:rgba(250,248,245,.45);text-decoration:none;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.2em;text-transform:uppercase;transition:color .3s}
      .nl::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:#C9A84C;transition:width .3s}
      .nl:hover{color:#C9A84C}.nl:hover::after{width:100%}
      .btn{position:relative;background:transparent;border:1px solid #C9A84C;color:#C9A84C;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.18em;text-transform:uppercase;padding:11px 26px;cursor:pointer;overflow:hidden;transition:color .3s}
      .btn::before{content:'';position:absolute;inset:0;background:#C9A84C;transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.16,1,.3,1)}
      .btn:hover{color:#08080A}.btn:hover::before{transform:scaleX(1)}
      .btn span{position:relative;z-index:1}
      .svc{background:linear-gradient(135deg,#111113,#0D0D0F);border:1px solid #1E1C17;transition:all .5s cubic-bezier(.16,1,.3,1);position:relative;overflow:hidden}
      .svc::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(201,168,76,.05),transparent);opacity:0;transition:opacity .5s}
      .svc:hover{border-color:rgba(201,168,76,.6);transform:translateY(-6px);box-shadow:0 28px 50px rgba(201,168,76,.08)}.svc:hover::after{opacity:1}
      .gi{overflow:hidden;position:relative;aspect-ratio:1}
      .gi img{width:100%;height:100%;object-fit:cover;filter:grayscale(50%) brightness(.72);transition:all .6s cubic-bezier(.16,1,.3,1)}
      .gi:hover img{filter:grayscale(0%) brightness(.95);transform:scale(1.05)}
      .gi::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,10,.75) 0%,transparent 55%);pointer-events:none}
      .fad{opacity:0;transform:translateY(28px);transition:opacity .75s ease,transform .75s ease}
      .fad.in{opacity:1;transform:translateY(0)}
      ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:#08080A}
      ::-webkit-scrollbar-thumb{background:#2A2318;border-radius:2px}::-webkit-scrollbar-thumb:hover{background:#C9A84C}
    `}</style>
  );
}

/* ══════════════════════════════════════════════════════════
   FASE 1: INTRO VIDEO
══════════════════════════════════════════════════════════ */
function VideoIntro({ onEnd }) {
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  const handleEnd = () => {
    setFading(true);
    setTimeout(onEnd, 1200);
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(handleEnd);
    const tick = () => {
      if (v.duration) setProgress((v.currentTime / v.duration) * 100);
    };
    v.addEventListener('timeupdate', tick);
    return () => v.removeEventListener('timeupdate', tick);
  }, []);

  return (
    <div className={`intro-video${fading ? ' fade-out' : ''}`}>
      <video
        ref={videoRef}
        muted
        playsInline
        onEnded={handleEnd}
        style={{width:'100%',height:'100%',objectFit:'cover'}}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      {/* Overlay degradado inferior */}
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:'35%',
        background:'linear-gradient(to top,rgba(8,8,10,.85),transparent)',
        pointerEvents:'none'}}/>
      {/* Logo sobre el video */}
      <div style={{position:'absolute',top:24,right:28}}>
        <Logo w={90}/>
      </div>
      {/* Barra de progreso */}
      <div className="progress-bar" style={{width:`${progress}%`}}/>
      {/* Skip */}
      <button className="skip-btn" onClick={handleEnd}>SALTAR INTRO ›</button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   FASE 2: CARTEL DE NEÓN (código exacto del usuario)
══════════════════════════════════════════════════════════ */
function NeonTransition({ onEnd }) {
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Fade in inmediato
    const t1 = setTimeout(() => setVisible(true), 50);
    // Mantener 3.5 segundos, luego fade out
    const t2 = setTimeout(() => {
      setFadingOut(true);
      setTimeout(onEnd, 1500);
    }, 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      id="transicion-final-neon"
      className={`${visible ? 'visible' : ''} ${fadingOut ? 'fade-out-neon' : ''}`}
    >
      <div style={{textAlign:'center'}}>
        <h1 className="texto-neon">Barbería<br/>Doble ZZ</h1>
        <p className="neon-tagline">— Merlo, Buenos Aires —</p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   LOGO BADGE SVG
══════════════════════════════════════════════════════════ */
function Logo({ w = 120 }) {
  return (
    <svg width={w} height={w * .68} viewBox="0 0 200 136" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"  stopColor="#2E1A00"/>
          <stop offset="9%"  stopColor="#7A5010"/>
          <stop offset="20%" stopColor="#C9A84C"/>
          <stop offset="30%" stopColor="#E8CC70"/>
          <stop offset="38%" stopColor="#FFF8D0"/>
          <stop offset="46%" stopColor="#E8CC70"/>
          <stop offset="55%" stopColor="#C9A84C"/>
          <stop offset="66%" stopColor="#8B5A10"/>
          <stop offset="76%" stopColor="#5A3808"/>
          <stop offset="86%" stopColor="#C9A84C"/>
          <stop offset="100%" stopColor="#2E1A00"/>
        </linearGradient>
        <linearGradient id="gB" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"  stopColor="#EDD97A"/>
          <stop offset="25%" stopColor="#FFF5C0"/>
          <stop offset="50%" stopColor="#C9A84C"/>
          <stop offset="75%" stopColor="#8B5E14"/>
          <stop offset="100%" stopColor="#3A2000"/>
        </linearGradient>
        <filter id="gf">
          <feGaussianBlur stdDeviation="1.5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="M12,68C12,26 42,7 100,5C158,7 188,26 188,68C188,110 158,129 100,131C42,129 12,110 12,68Z" fill="#06060A" stroke="url(#gA)" strokeWidth="2.5" filter="url(#gf)"/>
      <path d="M26,68C26,35 50,19 100,17C150,19 174,35 174,68C174,101 150,117 100,119C50,117 26,101 26,68Z" fill="none" stroke="url(#gB)" strokeWidth=".8" strokeDasharray="3,3" opacity=".4"/>
      <g transform="translate(21,46)" fill="none" stroke="url(#gB)" strokeWidth="1.3" opacity=".75">
        <circle cx="3" cy="3" r="2.5"/><circle cx="9.5" cy="3" r="2.5"/>
        <line x1="0" y1="0" x2="12" y2="20"/><line x1="12" y1="0" x2="0" y2="20"/>
      </g>
      <g transform="translate(167,46) scale(-1,1)" fill="none" stroke="url(#gB)" strokeWidth="1.3" opacity=".75">
        <circle cx="3" cy="3" r="2.5"/><circle cx="9.5" cy="3" r="2.5"/>
        <line x1="0" y1="0" x2="12" y2="20"/><line x1="12" y1="0" x2="0" y2="20"/>
      </g>
      <text x="100" y="33" textAnchor="middle" fill="url(#gA)" fontFamily="Georgia,serif" fontSize="12.5" fontWeight="700" letterSpacing="4">BARBERÍA</text>
      <line x1="52" y1="39" x2="148" y2="39" stroke="url(#gB)" strokeWidth=".6" opacity=".4"/>
      <text x="100" y="90" textAnchor="middle" fill="url(#gA)" fontFamily="Georgia,serif" fontSize="52" fontWeight="900" fontStyle="italic" letterSpacing="-2">ZZ</text>
      <line x1="52" y1="97" x2="148" y2="97" stroke="url(#gB)" strokeWidth=".6" opacity=".4"/>
      <text x="100" y="116" textAnchor="middle" fill="url(#gA)" fontFamily="Georgia,serif" fontSize="11.5" fontWeight="700" letterSpacing="5">DOBLE ZZ</text>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════
   HOOK scroll reveal
══════════════════════════════════════════════════════════ */
function useReveal(ref) {
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
      { threshold: .1 }
    );
    ref.current?.querySelectorAll('.fad').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ══════════════════════════════════════════════════════════
   HEADER
══════════════════════════════════════════════════════════ */
function Header({ scrolled }) {
  return (
    <header style={{position:'fixed',top:0,left:0,right:0,zIndex:100,padding:'13px 5%',
      display:'flex',alignItems:'center',justifyContent:'space-between',
      background:scrolled?'rgba(8,8,10,.93)':'transparent',
      backdropFilter:scrolled?'blur(20px)':'none',
      borderBottom:scrolled?'1px solid #1E1C17':'1px solid transparent',
      transition:'all .5s ease'}}>
      <nav style={{display:'flex',gap:28,alignItems:'center'}}>
        {[['#servicios','Servicios'],['#galeria','Galería'],['#nosotros','Nosotros']].map(([h,t])=>(
          <a key={h} href={h} className="nl">{t}</a>
        ))}
      </nav>
      <div style={{display:'flex',alignItems:'center',gap:16}}>
        <Logo w={95}/>
        <button className="btn" onClick={()=>document.getElementById('reservar')?.scrollIntoView({behavior:'smooth'})}>
          <span>RESERVAR</span>
        </button>
      </div>
    </header>
  );
}

/* ══════════════════════════════════════════════════════════
   HERO
══════════════════════════════════════════════════════════ */
function Hero() {
  const r = useRef(null);
  useEffect(()=>{
    r.current?.querySelectorAll('.ha').forEach((el,i)=>{
      const isH1 = el.tagName === 'H1';
      const base = `hI 1s cubic-bezier(.16,1,.3,1) ${.3+i*.2}s both`;
      el.style.animation = isH1 ? `${base}, mS 4.5s linear ${2+i*.3}s infinite` : base;
    });
  },[]);
  return (
    <section style={{height:'100dvh',position:'relative',overflow:'hidden',
      display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center'}}>
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 70% 55% at 50% 48%,#1C1408,#0A0808 44%,#06050A)'}}/>
      <div style={{position:'absolute',inset:0,backgroundImage:'repeating-linear-gradient(45deg,rgba(255,255,255,.007) 0,rgba(255,255,255,.007) 1px,transparent 1px,transparent 8px)',backgroundSize:'8px 8px'}}/>
      {[...Array(12)].map((_,i)=>(
        <div key={i} style={{position:'absolute',width:i%3===0?3:2,height:i%3===0?3:2,borderRadius:'50%',background:'#C9A84C',top:`${12+(i*7.4)%72}%`,left:`${6+(i*11.9)%86}%`,opacity:.2+(i%4)*.08,animation:`fl ${6+i%4}s ease-in-out infinite ${i*.45}s`}}/>
      ))}
      <div style={{position:'absolute',top:'-20%',left:'27%',width:1,height:'80%',background:'linear-gradient(to bottom,transparent,rgba(201,168,76,.1),transparent)',transform:'rotate(18deg)',animation:'fl 9s ease-in-out infinite'}}/>
      <div style={{position:'absolute',top:'-20%',right:'31%',width:1,height:'65%',background:'linear-gradient(to bottom,transparent,rgba(201,168,76,.06),transparent)',transform:'rotate(-14deg)',animation:'fl 11s ease-in-out infinite 3s'}}/>
      <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
        <div style={{position:'absolute',left:0,right:0,height:2,background:'linear-gradient(to right,transparent,rgba(201,168,76,.04),transparent)',animation:'sc 8s linear infinite'}}/>
      </div>
      <div ref={r} style={{position:'relative',zIndex:10,padding:'0 5%'}}>
        <div className="ha" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,letterSpacing:'.42em',color:'#C9A84C',textTransform:'uppercase',marginBottom:30}}>— Merlo, Buenos Aires —</div>
        <h1 className="ha" style={{fontFamily:"'Playfair Display',serif",fontStyle:'italic',fontSize:'clamp(46px,8.5vw,108px)',fontWeight:900,lineHeight:.92,background:'linear-gradient(105deg,#2E1A00 0%,#7A5010 8%,#C9A84C 17%,#E8CC70 24%,#FFF8D0 30%,#F5E060 36%,#C9A84C 44%,#8B5A10 53%,#5A3808 61%,#A07820 70%,#E0BC60 79%,#8B5E14 89%,#2E1A00 100%)',backgroundSize:'300% 100%',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',filter:'drop-shadow(0 3px 10px rgba(0,0,0,.8)) drop-shadow(0 0 20px rgba(201,168,76,.25))',marginBottom:6}}>BARBERÍA</h1>
        <h1 className="ha" style={{fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:'clamp(54px,10.5vw,128px)',lineHeight:.9,background:'linear-gradient(105deg,#FAF8F5 0%,#C9A84C 8%,#EDD97A 16%,#FFF8D0 22%,#FFF5B0 28%,#F0D050 34%,#C9A84C 43%,#8B5A10 52%,#5A3808 60%,#B08830 68%,#EDD97A 77%,#C9A84C 86%,#FAF8F5 100%)',backgroundSize:'300% 100%',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',filter:'drop-shadow(0 4px 14px rgba(0,0,0,.85)) drop-shadow(0 0 30px rgba(201,168,76,.2))',marginBottom:36}}>DOBLE ZZ</h1>
        <p className="ha" style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'clamp(16px,2vw,21px)',color:'rgba(250,248,245,.55)',maxWidth:460,margin:'0 auto 42px',lineHeight:1.65}}>Donde cada corte es una obra maestra.<br/>Tradición, precisión y estilo sin límites.</p>
        <div className="ha" style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
          <button className="btn" onClick={()=>document.getElementById('reservar')?.scrollIntoView({behavior:'smooth'})}><span>RESERVAR TURNO</span></button>
          <button className="btn" style={{borderColor:'rgba(250,248,245,.25)',color:'rgba(250,248,245,.45)'}} onClick={()=>document.getElementById('galeria')?.scrollIntoView({behavior:'smooth'})}><span>VER TRABAJOS</span></button>
        </div>
      </div>
      <div style={{position:'absolute',bottom:26,left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:8,fontFamily:"'JetBrains Mono',monospace",fontSize:9,letterSpacing:'.3em',color:'rgba(201,168,76,.4)',textTransform:'uppercase'}}>
        <div style={{width:1,height:36,background:'linear-gradient(to bottom,rgba(201,168,76,.5),transparent)',animation:'fl 2.2s ease-in-out infinite'}}/>
        SCROLL
      </div>
      <div style={{position:'absolute',bottom:0,left:0,right:0,height:120,background:'linear-gradient(to bottom,transparent,#050507)',pointerEvents:'none'}}/>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   CARTEL NEÓN
══════════════════════════════════════════════════════════ */
function NeonSign() {
  return (
    <section style={{background:'#050507',padding:'72px 5%',display:'flex',flexDirection:'column',alignItems:'center',gap:18,position:'relative',overflow:'hidden'}}>
      {[-1,1].map(s=>(
        <div key={s} style={{position:'absolute',[s<0?'left':'right']:36,top:'50%',transform:'translateY(-50%)',width:13,height:110,borderRadius:7,background:'repeating-linear-gradient(-45deg,#e63946 0,#e63946 8px,#fff 8px,#fff 16px,#1d3557 16px,#1d3557 24px)',backgroundSize:'100% 80px',animation:'pole .8s linear infinite'}}/>
      ))}
      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,letterSpacing:'.35em',color:'rgba(250,248,245,.2)',textTransform:'uppercase'}}>— Est. 2020 —</div>
      <div className="nb" style={{padding:'28px 50px',position:'relative',textAlign:'center'}}>
        {[['top','left',0],['top','right',1],['bottom','left',2],['bottom','right',3]].map(([v,h,k])=>(
          <div key={k} style={{position:'absolute',[v]:-5,[h]:-5,width:10,height:10,borderRadius:'50%',animation:`nBu ${1.4+k*.28}s infinite ${k*.18}s`}}/>
        ))}
        <div className="np" style={{fontFamily:"'Playfair Display',serif",fontStyle:'italic',fontSize:'clamp(24px,4.5vw,50px)',fontWeight:700,letterSpacing:'.06em',display:'block',marginBottom:6}}>BARBERÍA</div>
        <div className="nc" style={{fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:'clamp(32px,6.5vw,72px)',letterSpacing:'.1em',display:'block',lineHeight:1.1}}>DOBLE ZZ</div>
      </div>
      <div style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',fontSize:'clamp(13px,1.8vw,16px)',color:'rgba(201,168,76,.55)',letterSpacing:'.3em',textTransform:'uppercase',marginTop:6}}>Estilo sin compromiso</div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   SERVICIOS
══════════════════════════════════════════════════════════ */
const SVCS = [
  {ic:'✂',t:'Corte Clásico',d:'Tijera o máquina. Lavado y secado incluidos.',p:'$3.500',ti:'45 min'},
  {ic:'🪒',t:'Barba & Diseño',d:'Navaja, contorno preciso y productos premium.',p:'$2.800',ti:'30 min'},
  {ic:'⭐',t:'Combo Total',d:'Corte + barba + cejas. El pack del caballero.',p:'$5.800',ti:'90 min'},
  {ic:'💎',t:'Coloración',d:'Mechas, decoloración y color completo.',p:'$6.500',ti:'120 min'},
];

function Services() {
  const r = useRef(null); useReveal(r);
  return (
    <section id="servicios" ref={r} style={{padding:'100px 5%',background:'#08080A'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div className="fad" style={{textAlign:'center',marginBottom:58}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:'.4em',color:'#C9A84C',textTransform:'uppercase',marginBottom:14}}>— Nuestros Servicios —</div>
          <h2 className="gm" style={{fontFamily:"'Playfair Display',serif",fontStyle:'italic',fontSize:'clamp(34px,5vw,58px)',fontWeight:900}}>Arte &amp; Precisión</h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:20}}>
          {SVCS.map((s,i)=>(
            <div key={i} className="svc fad" style={{padding:30,transitionDelay:`${i*.08}s`}}>
              <div style={{fontSize:34,marginBottom:14}}>{s.ic}</div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:700,marginBottom:10,color:'#FAF8F5'}}>{s.t}</h3>
              <p style={{fontSize:16,color:'rgba(250,248,245,.45)',lineHeight:1.6,marginBottom:20,fontStyle:'italic'}}>{s.d}</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:14,borderTop:'1px solid #1E1C17'}}>
                <span style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:700,color:'#C9A84C'}}>{s.p}</span>
                <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:'rgba(250,248,245,.3)',letterSpacing:'.1em'}}>{s.ti}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   GALERÍA
══════════════════════════════════════════════════════════ */
const IMGS = [
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80',
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=500&q=80',
  'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=500&q=80',
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=500&q=80',
  'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&q=80',
  'https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?w=500&q=80',
];

function Gallery() {
  const r = useRef(null); useReveal(r);
  return (
    <section id="galeria" ref={r} style={{padding:'100px 5%',background:'#0A0A0C'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div className="fad" style={{textAlign:'center',marginBottom:58}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:'.4em',color:'#C9A84C',textTransform:'uppercase',marginBottom:14}}>— Nuestro Trabajo —</div>
          <h2 className="gm" style={{fontFamily:"'Playfair Display',serif",fontStyle:'italic',fontSize:'clamp(34px,5vw,58px)',fontWeight:900}}>Galería</h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
          {IMGS.map((src,i)=>(
            <div key={i} className="gi fad" style={{transitionDelay:`${i*.07}s`}}>
              <img src={src} alt={`Trabajo ${i+1}`} loading="lazy"/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   NOSOTROS
══════════════════════════════════════════════════════════ */
function About() {
  const r = useRef(null); useReveal(r);
  return (
    <section id="nosotros" ref={r} style={{padding:'110px 5%',background:'linear-gradient(135deg,#0A0A0C,#0E0B08)',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',right:'-8%',top:'50%',transform:'translateY(-50%)',fontFamily:"'Playfair Display',serif",fontSize:'35vw',fontWeight:900,fontStyle:'italic',color:'rgba(201,168,76,.016)',lineHeight:1,pointerEvents:'none',userSelect:'none'}}>ZZ</div>
      <div style={{maxWidth:1100,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))',gap:60,alignItems:'center'}}>
        <div className="fad">
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:'.4em',color:'#C9A84C',textTransform:'uppercase',marginBottom:22}}>— Nuestra Historia —</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(30px,4vw,52px)',fontWeight:900,lineHeight:1.1,marginBottom:26,color:'#FAF8F5'}}>
            Más que una barbería.<br/><span className="gm" style={{display:'inline-block',fontStyle:'italic'}}>Un ritual.</span>
          </h2>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,lineHeight:1.7,color:'rgba(250,248,245,.55)',fontStyle:'italic',marginBottom:18}}>Barbería Doble ZZ nació de la pasión por el oficio clásico del barbero. Cada visita es un momento para vos: sin apuros, con precisión y detalle.</p>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,lineHeight:1.7,color:'rgba(250,248,245,.35)',marginBottom:38}}>Usamos los mejores productos, técnicas modernas y la calidez de atención personalizada. Porque un buen corte cambia el día.</p>
          <button className="btn" onClick={()=>document.getElementById('reservar')?.scrollIntoView({behavior:'smooth'})}><span>RESERVAR AHORA</span></button>
        </div>
        <div className="fad" style={{transitionDelay:'.18s'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:2}}>
            {[['+500','Clientes felices'],['5 ★','Valoración media'],['+2K','Cortes realizados'],['6+','Años de oficio']].map(([n,l],i)=>(
              <div key={i} style={{padding:'34px 26px',background:i%2===0?'#0E0E10':'#111113',borderLeft:i%2===0?'2px solid #C9A84C':'1px solid #1E1C17'}}>
                <div className="gm" style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(30px,3.5vw,48px)',fontWeight:900,lineHeight:1,marginBottom:8}}>{n}</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:'rgba(250,248,245,.35)',letterSpacing:'.15em',textTransform:'uppercase'}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   CTA
══════════════════════════════════════════════════════════ */
function CTA() {
  return (
    <section id="reservar" style={{padding:'100px 5%',background:'#08080A',textAlign:'center',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:500,height:280,background:'radial-gradient(ellipse,rgba(201,168,76,.05),transparent 70%)',pointerEvents:'none'}}/>
      <div style={{position:'relative',zIndex:1,maxWidth:560,margin:'0 auto'}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:'.4em',color:'#C9A84C',textTransform:'uppercase',marginBottom:22}}>— Reservá tu turno —</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(32px,5vw,62px)',fontWeight:900,fontStyle:'italic',marginBottom:18,color:'#FAF8F5',lineHeight:1}}>
          Tu próximo look<br/><span className="gm" style={{display:'inline-block',fontStyle:'italic'}}>te espera</span>
        </h2>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,lineHeight:1.6,color:'rgba(250,248,245,.45)',fontStyle:'italic',marginBottom:44}}>Reservá hoy y viví la experiencia Doble ZZ. Atención personalizada, productos premium, resultados que hablan solos.</p>
        <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}>
          <button className="btn" style={{padding:'14px 38px'}}><span>WHATSAPP</span></button>
          <button className="btn" style={{borderColor:'rgba(201,168,76,.3)',color:'rgba(201,168,76,.55)',padding:'14px 38px'}}><span>VER DISPONIBILIDAD</span></button>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{background:'#050507',padding:'60px 5% 36px',borderTop:'1px solid #1A1816'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:40,marginBottom:48}}>
          <div>
            <Logo w={108}/>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:'rgba(250,248,245,.3)',marginTop:14,lineHeight:1.6,fontStyle:'italic'}}>Barbería de precisión.<br/>Arte en cada corte.</p>
          </div>
          {[
            ['Servicios',['Corte Clásico','Barba & Diseño','Combo Total','Coloración']],
            ['Contacto',['@barberiadoblezz','WhatsApp disponible','Merlo, Buenos Aires']],
            ['Horarios',['L–V: 9:00 – 20:00','Sáb: 9:00 – 18:00','Dom: 10:00 – 15:00']],
          ].map(([title,items])=>(
            <div key={title}>
              <h4 style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,letterSpacing:'.3em',color:'rgba(201,168,76,.55)',textTransform:'uppercase',marginBottom:14}}>{title}</h4>
              {items.map(it=>(
                <div key={it} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:'rgba(250,248,245,.3)',marginBottom:7,cursor:'pointer',transition:'color .25s'}}
                     onMouseEnter={e=>e.target.style.color='#C9A84C'}
                     onMouseLeave={e=>e.target.style.color='rgba(250,248,245,.3)'}>{it}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{borderTop:'1px solid #1A1816',paddingTop:22,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:'rgba(250,248,245,.18)',letterSpacing:'.15em'}}>© 2025 BARBERÍA DOBLE ZZ</div>
          <div style={{display:'flex',alignItems:'center',gap:8,fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:'rgba(250,248,245,.18)',letterSpacing:'.15em'}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:'#C9A84C',animation:'dp 2s ease infinite'}}/>
            SISTEMA OPERATIVO
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════════════════════════════════════════════
   CHATBOT — mano + máquina
══════════════════════════════════════════════════════════ */
function ClipperBot({ dir }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{r:'a',t:'¡Hola! Soy el asistente de Barbería Doble ZZ 💈 Consultame sobre servicios, precios o turnos.'}]);
  const [inp, setInp] = useState('');
  const [loading, setLoading] = useState(false);
  const botRef = useRef(null);

  useEffect(()=>{
    if(open && botRef.current) botRef.current.scrollTop = botRef.current.scrollHeight;
  },[msgs,open]);

  const send = async () => {
    if(!inp.trim()||loading) return;
    const txt = inp.trim(); setInp(''); setLoading(true);
    setMsgs(p=>[...p,{r:'u',t:txt}]);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          model:'claude-sonnet-4-20250514',max_tokens:280,
          system:'Sos el asistente de Barbería Doble ZZ en Merlo, Buenos Aires. Respondé en español rioplatense, amigable, máx 2 frases. Servicios: Corte $3500 (45min), Barba $2800 (30min), Combo $5800 (90min), Coloración $6500 (120min). Siempre invitá a reservar.',
          messages:[...msgs.filter(m=>m.r!=='s').map(m=>({role:m.r==='u'?'user':'assistant',content:m.t})),{role:'user',content:txt}]
        })
      });
      const d = await res.json();
      setMsgs(p=>[...p,{r:'a',t:d.content?.[0]?.text||'¡Escribinos por WhatsApp!'}]);
    } catch {
      setMsgs(p=>[...p,{r:'a',t:'Hubo un problema. ¡Escribinos por WhatsApp!'}]);
    }
    setLoading(false);
  };

  const anim = dir==='down'?'cD .4s ease-in-out infinite':dir==='up'?'cU .4s ease-in-out infinite':'cI 2.5s ease-in-out infinite';

  return (
    <>
      {open && (
        <div style={{position:'fixed',bottom:112,right:20,width:292,zIndex:999,background:'#0E0E12',border:'1px solid #2A2318',borderTop:'2px solid #C9A84C',borderRadius:8,boxShadow:'0 20px 50px rgba(0,0,0,.65)',animation:'fuA .35s cubic-bezier(.16,1,.3,1)'}}>
          <div style={{padding:'10px 14px',borderBottom:'1px solid #1E1C17',display:'flex',alignItems:'center',gap:9}}>
            <div style={{width:7,height:7,borderRadius:'50%',background:'#C9A84C',animation:'dp 1.5s ease infinite'}}/>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,letterSpacing:'.1em',color:'#C9A84C',flex:1}}>DOBLE ZZ — ASISTENTE</span>
            <button onClick={()=>setOpen(false)} style={{background:'none',border:'none',color:'#666',cursor:'pointer',fontSize:18,lineHeight:1,padding:'0 2px'}}>×</button>
          </div>
          <div ref={botRef} style={{height:185,overflowY:'auto',padding:13,display:'flex',flexDirection:'column',gap:8}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{alignSelf:m.r==='u'?'flex-end':'flex-start',maxWidth:'88%',padding:'7px 11px',borderRadius:6,fontSize:14,lineHeight:1.4,fontFamily:"'Cormorant Garamond',serif",background:m.r==='u'?'#C9A84C':'#1A1A1F',color:m.r==='u'?'#08080A':'#FAF8F5'}}>{m.t}</div>
            ))}
            {loading&&<div style={{alignSelf:'flex-start',padding:'7px 14px',borderRadius:6,background:'#1A1A1F',color:'#C9A84C',fontSize:20,letterSpacing:4}}>···</div>}
          </div>
          <div style={{padding:'10px 13px',borderTop:'1px solid #1E1C17',display:'flex',gap:8}}>
            <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Escribí tu consulta..."
                   style={{flex:1,background:'#08080A',border:'1px solid #2A2318',borderRadius:4,padding:'7px 10px',color:'#FAF8F5',fontSize:13,fontFamily:"'Cormorant Garamond',serif",outline:'none'}}/>
            <button className="btn" style={{padding:'7px 14px',fontSize:14}} onClick={send}><span>→</span></button>
          </div>
        </div>
      )}
      <button onClick={()=>setOpen(o=>!o)} title="Asistente Doble ZZ"
              style={{position:'fixed',bottom:18,right:18,zIndex:1000,background:'rgba(8,8,10,.88)',border:'1px solid rgba(201,168,76,.4)',borderRadius:14,width:74,height:74,cursor:'pointer',padding:0,display:'flex',alignItems:'center',justifyContent:'center',filter:'drop-shadow(0 4px 14px rgba(201,168,76,.35))',transition:'filter .3s,transform .3s'}}
              onMouseEnter={e=>{e.currentTarget.style.filter='drop-shadow(0 6px 22px rgba(201,168,76,.65))';e.currentTarget.style.transform='scale(1.06)'}}
              onMouseLeave={e=>{e.currentTarget.style.filter='drop-shadow(0 4px 14px rgba(201,168,76,.35))';e.currentTarget.style.transform='scale(1)'}}>
        <svg width="54" height="60" viewBox="0 0 54 60" xmlns="http://www.w3.org/2000/svg" style={{animation:anim,transformOrigin:'27px 30px'}}>
          <defs>
            <linearGradient id="sk3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#D4956B"/><stop offset="100%" stopColor="#A05528"/></linearGradient>
            <linearGradient id="cl3" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#555"/><stop offset="50%" stopColor="#C0C0C0"/><stop offset="100%" stopColor="#555"/></linearGradient>
          </defs>
          <rect x="9" y="32" width="28" height="22" rx="7" fill="url(#sk3)"/>
          <rect x="11" y="19" width="7" height="17" rx="3.5" fill="url(#sk3)"/>
          <rect x="20" y="16" width="7" height="19" rx="3.5" fill="url(#sk3)"/>
          <rect x="29" y="18" width="6" height="17" rx="3" fill="url(#sk3)"/>
          <rect x="36" y="23" width="5" height="13" rx="2.5" fill="url(#sk3)"/>
          <ellipse cx="6.5" cy="35" rx="5" ry="3.2" fill="url(#sk3)" transform="rotate(-22 6.5 35)"/>
          <rect x="18" y="2" width="22" height="38" rx="5" fill="url(#cl3)"/>
          <rect x="20" y="4" width="18" height="9" rx="2" fill="#333"/>
          <rect x="16" y="34" width="26" height="7" rx="3" fill="#A0A0A0"/>
          {[...Array(6)].map((_,i)=>(<rect key={i} x={16.5+i*3.9} y={41} width="2.5" height="5" rx="1.2" fill="#777"/>))}
          <line x1="22" y1="17" x2="38" y2="17" stroke="#666" strokeWidth="1.2" opacity=".6"/>
          <line x1="23" y1="22" x2="37" y2="22" stroke="#666" strokeWidth="1.2" opacity=".6"/>
          <line x1="24" y1="27" x2="36" y2="27" stroke="#555" strokeWidth="1" opacity=".4"/>
        </svg>
      </button>
    </>
  );
}

/* ══════════════════════════════════════════════════════════
   APP PRINCIPAL — 3 fases: video → neón → sitio
══════════════════════════════════════════════════════════ */
export default function App() {
  // 'video' | 'neon' | 'site'
  const [phase, setPhase] = useState('video');
  const [scrolled, setScrolled] = useState(false);
  const [dir, setDir]           = useState('none');
  const lastY = useRef(0);
  const timer = useRef(null);

  useEffect(()=>{
    if (phase !== 'site') return;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if(y > lastY.current + 4) setDir('down');
      else if(y < lastY.current - 4) setDir('up');
      lastY.current = y;
      clearTimeout(timer.current);
      timer.current = setTimeout(()=>setDir('none'), 160);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    return ()=>{ window.removeEventListener('scroll', onScroll); clearTimeout(timer.current); };
  },[phase]);

  return (
    <>
      <Styles/>

      {/* FASE 1: VIDEO INTRO */}
      {phase === 'video' && (
        <VideoIntro onEnd={() => setPhase('neon')} />
      )}

      {/* FASE 2: CARTEL NEÓN (del usuario, exacto) */}
      {phase === 'neon' && (
        <NeonTransition onEnd={() => setPhase('site')} />
      )}

      {/* FASE 3: SITIO PRINCIPAL */}
      <div className={`site-root${phase === 'site' ? ' in' : ''}`}
           style={{visibility: phase === 'site' ? 'visible' : 'hidden'}}>
        <Header scrolled={scrolled}/>
        <Hero/>
        <NeonSign/>
        <Services/>
        <Gallery/>
        <About/>
        <CTA/>
        <Footer/>
        <ClipperBot dir={dir}/>
      </div>
    </>
  );
}
