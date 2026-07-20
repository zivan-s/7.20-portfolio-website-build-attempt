"use client";

import { useEffect, useRef, useState } from "react";

type Project = {
  id: string; title: string; category: string; year: string; visual: string;
  brief: string; concept: string; scope: string[]; palette: string[]; stat: string;
};

const projects: Project[] = [
  { id:"01", title:"山物 / SHANWU", category:"品牌识别", year:"2026", visual:"brand", brief:"为东方生活方式品牌建立可生长的视觉系统。", concept:"从山势、器物与留白中提取基础形态，以一个可变化的「山」字母题连接标志、包装与空间导视。", scope:["品牌策略","视觉识别","应用系统"], palette:["#deddd6","#0b0d0f","#1c5cff"], stat:"12 周 · 38 项交付" },
  { id:"02", title:"新声场 / NEW VOICE", category:"海报设计", year:"2025", visual:"poster", brief:"让声音在二维平面中产生速度、方向与张力。", concept:"以声波轨迹和极端比例的无衬线字体构建系列海报，在统一蓝色场域中保留每期演出的独特节奏。", scope:["概念创意","系列海报","动态延展"], palette:["#1c5cff","#ffffff","#0b0d0f"], stat:"06 场演出 · 18 张海报" },
  { id:"03", title:"青野 / QINGYE", category:"包装设计", year:"2025", visual:"package", brief:"一套有自然呼吸感的植物饮品包装。", concept:"以克制的纸张色、植物编号与大面积空白重构货架识别，让环保材料本身成为品牌质感的一部分。", scope:["包装结构","平面系统","陈列规范"], palette:["#cfd5c6","#f1eede","#84937e"], stat:"03 个系列 · 09 款包装" },
  { id:"04", title:"FRAME 形态实验", category:"数字视觉", year:"2024", visual:"digital", brief:"以代码探索图像在时间中的连续变化。", concept:"围绕轨道、光谱和粒子建立可调节的生成系统，输出用于屏幕、演出和品牌社交内容的动态视觉资产。", scope:["创意编程","动态系统","数字内容"], palette:["#0b0d0f","#1c5cff","#a7bbff"], stat:"24 组实验 · 06 种参数" },
  { id:"05", title:"字在城市 / TYPE CITY", category:"海报设计", year:"2025", visual:"typecity", brief:"一组关于城市语言与公共空间的字体研究。", concept:"采集街头标识的比例和笔画，将它们重新编排成六座城市的视觉档案，并以折页和公共海报的方式回到街道。", scope:["字体研究","编辑设计","公共传播"], palette:["#e8e4dc","#e7472e","#151515"], stat:"06 座城市 · 120 个字样" },
  { id:"06", title:"木屿文化 / MUYU", category:"品牌识别", year:"2024", visual:"muyu", brief:"为独立文化空间建立温和、开放的品牌语言。", concept:"以模块化字框作为内容容器，让展览、书店与工作坊共享同一套秩序，又能根据主题自由改变组合。", scope:["品牌定位","标志系统","空间物料"], palette:["#dfe4cf","#284238","#f19a7a"], stat:"01 个空间 · 64 项触点" },
  { id:"07", title:"山中一日 / ONE DAY", category:"包装设计", year:"2024", visual:"oneday", brief:"把一天的光线装进四款季节茶包装。", concept:"清晨、正午、黄昏和夜色成为四套渐变色谱，配合统一的时间刻度与触感纸材，形成完整的礼盒开箱叙事。", scope:["品牌命名","包装设计","礼盒体验"], palette:["#f0c76e","#d46f57","#243d6b"], stat:"04 个时刻 · 01 套礼盒" },
  { id:"08", title:"MORPH / 视觉系统", category:"数字视觉", year:"2026", visual:"morph", brief:"为数字艺术节设计一套实时响应的视觉身份。", concept:"一个柔性网格根据声音频率持续弯曲，生成舞台屏幕、票务与社交媒体中彼此关联却不重复的图形。", scope:["视觉识别","实时动效","屏幕设计"], palette:["#f1f2ed","#111111","#c6ff32"], stat:"实时生成 · 无限组合" },
];

const filters = ["全部", "品牌识别", "海报设计", "包装设计", "数字视觉"];

function Arrow({ direction = "ne" }: { direction?: "ne" | "down" | "up" }) {
  return <span className={`line-arrow arrow-${direction}`} aria-hidden="true" />;
}

function Artwork({ project }: { project: Project }) {
  const v = project.visual;
  return <span className={`art art-${v}`} data-parallax>
    {v === "brand" && <><b>山</b><em>自然为序<br/>万物有形</em></>}
    {v === "poster" && <><b>NEW<br/>VOICE</b><i>声 音<br/>无 界</i></>}
    {v === "package" && <><span className="box"><b>青野</b><small>GREEN FIELD</small></span><em>01 / 03</em></>}
    {v === "digital" && <><span className="orb"/><b>FRAME<br/>24—06</b></>}
    {v === "typecity" && <><b>字<br/>城</b><i>TYPE<br/>CITY</i><em>SH / BJ / GZ / CD</em></>}
    {v === "muyu" && <><span className="muyu-mark">木<br/>屿</span><b>CULTURE<br/>IN MOTION</b></>}
    {v === "oneday" && <><span className="tea tea-a">06:30</span><span className="tea tea-b">18:45</span><b>山中一日</b></>}
    {v === "morph" && <><span className="morph-grid"/><b>MORPH<br/>26</b></>}
    <span className="view">查看设计详情 <Arrow direction="down" /></span>
  </span>;
}

export default function Home() {
  const [active, setActive] = useState("全部");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<Project | null>(null);
  const [modalRect, setModalRect] = useState<DOMRect | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const mainRef = useRef<HTMLElement>(null);
  const modalOriginRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const closingRef = useRef(false);
  const visible = active === "全部" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setRevealed(new Set(projects.map((project) => project.id))); return; }
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const projectId = (entry.target as HTMLElement).dataset.projectId;
      if (projectId) {
        setRevealed((current) => {
          if (current.has(projectId)) return current;
          const next = new Set(current); next.add(projectId); return next;
        });
      } else {
        entry.target.classList.add("is-visible");
      }
      reveal.unobserve(entry.target);
    }), { threshold:.13, rootMargin:"0px 0px -6%" });
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        document.documentElement.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
        document.documentElement.style.setProperty("--scroll-px", `${scrollY}px`);
      });
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive:true });
    return () => { reveal.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [active]);

  useEffect(() => {
    if (!modal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (modalOriginRef.current) modalOriginRef.current.style.visibility = "hidden";
    const frame = requestAnimationFrame(() => setModalOpen(true));
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") closeProject(); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (modalOriginRef.current) modalOriginRef.current.style.visibility = "";
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [modal]);

  const openProject = (project: Project, target: HTMLElement) => {
    modalOriginRef.current = target;
    closingRef.current = false;
    setModalRect(target.getBoundingClientRect());
    setModal(project);
  };

  const finishClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
    closingRef.current = false;
    if (modalOriginRef.current) modalOriginRef.current.style.visibility = "";
    modalOriginRef.current = null;
    setModal(null);
    setModalRect(null);
  };

  const closeProject = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const origin = modalOriginRef.current;
    if (origin) setModalRect(origin.getBoundingClientRect());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setModalOpen(false);
      finishClose();
      return;
    }
    requestAnimationFrame(() => {
      setModalOpen(false);
      closeTimerRef.current = window.setTimeout(finishClose, 950);
    });
  };

  return <main ref={mainRef}>
    <div className="scroll-progress" aria-hidden="true" />
    <div className="journey-rail" aria-hidden="true"><span>01</span><i><b /></i><em>END</em></div>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="返回首页">序<span>®</span></a>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-nav">{menuOpen ? "关闭" : "菜单"}</button>
      <nav id="main-nav" className={menuOpen ? "nav-open" : ""} aria-label="主导航"><a href="#work">作品</a><a href="#about">关于</a><a href="mailto:hello@example.com">联系</a></nav>
      <div className="availability"><i/> OPEN FOR WORK · 2026</div>
    </header>

    <section className="hero" id="top">
      <div className="hero-orbit" aria-hidden="true" />
      <div className="eyebrow">独立视觉设计师 · 上海 / 全球合作</div>
      <h1><span className="hero-line">让想法</span><span className="hero-line hero-line-accent">成为视觉。</span></h1>
      <div className="hero-note"><Arrow direction="down" /><p>专注品牌识别、平面与数字视觉。<br/>用清晰的设计，创造持久的印象。</p></div>
    </section>

    <section className="work" id="work">
      <div className="section-heading" data-reveal><h2>精选作品 <sup>{String(projects.length).padStart(2,"0")}</sup></h2><div className="filters" role="group" aria-label="筛选作品">{filters.map((f) => <button key={f} className={active===f?"active":""} onClick={() => setActive(f)}>{f}</button>)}</div></div>
      <div className="project-grid">
        {visible.map((project) => <article className={`project ${revealed.has(project.id)?"is-visible":""}`} key={project.id} data-reveal data-project-id={project.id}>
          <button className="project-trigger" onClick={(event) => openProject(project, event.currentTarget)} aria-label={`查看 ${project.title} 详情`}>
            <Artwork project={project}/>
            <span className="project-meta"><span>{project.id}</span><strong>{project.title}</strong><span>{project.category}</span><time>{project.year}</time><i>翻转查看 <Arrow /></i></span>
          </button>
        </article>)}
      </div>
    </section>

    {modal && modalRect && <div className={`project-modal ${modalOpen ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label={`${modal.title} 项目详情`}>
      <button className="modal-scrim" onClick={closeProject} aria-label="关闭项目详情" />
      <div className="modal-stage" style={{ "--from-top":`${modalRect.top}px`, "--from-left":`${modalRect.left}px`, "--from-width":`${modalRect.width}px`, "--from-height":`${modalRect.height}px` } as React.CSSProperties}>
        <div className="modal-card" onTransitionEnd={(event) => { if (!modalOpen && event.target === event.currentTarget && event.propertyName === "transform") finishClose(); }}>
          <div className="modal-face modal-front" aria-hidden="true"><Artwork project={modal}/><span className="project-meta"><span>{modal.id}</span><strong>{modal.title}</strong><span>{modal.category}</span><time>{modal.year}</time><i>翻转查看 <Arrow /></i></span></div>
          <div className="modal-face modal-back">
            <button className="modal-close" onClick={closeProject} aria-label="退出项目详情"><span>退出</span><i>×</i></button>
            <div className="modal-back-head"><span>{modal.id} / {modal.year}</span><span>{modal.category}</span></div>
            <div className="modal-back-copy"><p>项目概述 / OVERVIEW</p><h3>{modal.brief}</h3><div className="modal-description">{modal.concept}</div></div>
            <div className="modal-back-foot"><div className="detail-scope"><span>设计范围</span>{modal.scope.map((item) => <b key={item}>{item}</b>)}</div><div className="detail-foot"><div className="swatches">{modal.palette.map((c) => <i key={c} style={{background:c}} title={c}/>)}</div><strong>{modal.stat}</strong></div></div>
          </div>
        </div>
      </div>
    </div>}

    <section className="process" data-reveal><div className="process-label">设计方法 / PROCESS</div><div className="process-steps">{[["01","理解","从目标与语境开始"],["02","提炼","建立清晰的核心概念"],["03","构建","让系统覆盖每个触点"],["04","落地","用细节完成真实体验"]].map(([n,t,d]) => <div key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="about" id="about" data-reveal><div className="about-label">关于 / ABOUT</div><p>好设计不是装饰，<br/>而是让复杂的事变得<span>清楚、准确、有感觉。</span></p><div className="services"><span>品牌策略与视觉识别</span><span>平面与编辑设计</span><span>包装与数字视觉</span></div></section>
    <footer id="contact">
      <div className="contact-kicker"><span>联系 / CONTACT</span><span>上海 · 可远程合作</span></div>
      <div className="contact-main"><p>有一个想法，<br/>值得被好好看见？</p><a href="mailto:hello@example.com">让我们聊聊 <Arrow /></a></div>
      <div className="contact-foot"><p>© 2026 XU DESIGN STUDIO</p><a href="mailto:hello@example.com">HELLO@EXAMPLE.COM</a><a href="#top">回到顶部 <Arrow direction="up" /></a></div>
    </footer>
  </main>;
}
