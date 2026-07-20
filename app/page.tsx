"use client";

import { useState } from "react";

const projects = [
  { id: "01", title: "山物 / SHANWU", category: "品牌识别", year: "2026", visual: "brand" },
  { id: "02", title: "新声场 / NEW VOICE", category: "海报设计", year: "2025", visual: "poster" },
  { id: "03", title: "青野 / QINGYE", category: "包装设计", year: "2025", visual: "package" },
  { id: "04", title: "FRAME 形态实验", category: "数字视觉", year: "2024", visual: "digital" },
];

const filters = ["全部", "品牌识别", "海报设计", "包装设计", "数字视觉"];

export default function Home() {
  const [active, setActive] = useState("全部");
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = active === "全部" ? projects : projects.filter((project) => project.category === active);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="返回首页">序<span>®</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-nav">
          {menuOpen ? "关闭" : "菜单"}
        </button>
        <nav id="main-nav" className={menuOpen ? "nav-open" : ""} aria-label="主导航">
          <a href="#work" onClick={() => setMenuOpen(false)}>作品</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>关于</a>
          <a href="mailto:hello@example.com">联系</a>
        </nav>
        <div className="availability"><i /> OPEN FOR WORK · 2026</div>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow">独立视觉设计师 · 上海 / 全球合作</div>
        <h1>让想法<br />成为<span>视觉。</span></h1>
        <div className="hero-note">
          <span>↘</span>
          <p>专注品牌识别、平面与数字视觉。<br />用清晰的设计，创造持久的印象。</p>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <h2>精选作品 <sup>04</sup></h2>
          <div className="filters" role="group" aria-label="筛选作品">
            {filters.map((filter) => (
              <button key={filter} className={active === filter ? "active" : ""} onClick={() => setActive(filter)}>{filter}</button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visible.map((project) => (
            <article className="project" key={project.id}>
              <a href={`#${project.visual}`} aria-label={`查看项目：${project.title}`}>
                <div className={`art art-${project.visual}`}>
                  {project.visual === "brand" && <><b>山</b><em>自然为序<br />万物有形</em></>}
                  {project.visual === "poster" && <><b>NEW<br />VOICE</b><i>声 音<br />无 界</i></>}
                  {project.visual === "package" && <><div className="box"><b>青野</b><small>GREEN FIELD</small></div><em>01 / 03</em></>}
                  {project.visual === "digital" && <><div className="orb" /><b>FRAME<br />24—06</b></>}
                  <span className="view">VIEW PROJECT ↗</span>
                </div>
                <div className="project-meta">
                  <span>{project.id}</span><h3>{project.title}</h3><p>{project.category}</p><time>{project.year}</time>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-label">关于 / ABOUT</div>
        <p>好设计不是装饰，<br />而是让复杂的事变得<span>清楚、准确、有感觉。</span></p>
        <div className="services">
          <span>品牌策略与视觉识别</span><span>平面与编辑设计</span><span>包装与数字视觉</span>
        </div>
      </section>

      <footer>
        <div><span>有项目想法？</span><a href="mailto:hello@example.com">让我们聊聊 ↗</a></div>
        <p>© 2026 XU DESIGN STUDIO</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </main>
  );
}
