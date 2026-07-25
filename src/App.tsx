import { useEffect, useRef, useState } from "react";

const BG = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1920&q=95";
const VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4";
const OVERLAY = "https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png";
const links = [["Giới thiệu", "about"], ["Kỹ năng", "skills"], ["Kinh nghiệm", "experience"], ["Dự án", "projects"]];
const skills = ["Flutter", "Dart", "Firebase", "RESTful API", "Provider / Cubit", "SQLite / Hive", "Figma", "HTML / CSS", "Git / GitHub", "Industrial Electrical", "IT Support", "AI Tools"];
const projects = [
  ["01", "Restaurant Manager", "Ứng dụng quản lý nhà hàng: bàn, món ăn, hóa đơn, đặt bàn và phân quyền.", "Flutter · Firebase · Provider", "https://github.com/k1chovy/foodapp"],
  ["02", "FamilyMart Revenue", "Ứng dụng quản lý doanh thu, ca làm việc và phân chia công việc nhân viên.", "Flutter · Firebase · Hive", "https://github.com/k1chovy/foddap"],
  ["03", "Industrial Electrical Lab", "Thực hành tủ điện, đấu nối, kiểm tra và bảo trì thiết bị an toàn.", "Control Panels · Safety · 3Φ", "#experience"],
];

function Logo() {
  return <svg viewBox="0 0 256 256" aria-label="Trần Khải" className="size-7 fill-white"><path d="M256 64 256 128 192.5 128 160 95 128 64 96 95 63.5 128 64 128 128 192 128 256 64.5 256 32 223 0 192 0 64 64 0 192 0ZM256 192 256 256 192.5 256 160 223 128 192 128 128 192 128Z"/></svg>;
}

export default function App() {
  const reveal = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  useEffect(() => {
    let frame = 0, targetX = innerWidth / 2, targetY = innerHeight * .72;
    let x = targetX, y = targetY, gridX = 0, gridY = 0;
    const move = (event: PointerEvent) => { targetX = event.clientX; targetY = event.clientY; };
    const animate = () => {
      x += (targetX - x) * .1; y += (targetY - y) * .1;
      gridX += (((targetX / innerWidth) - .5) * 16 - gridX) * .06;
      gridY += (((targetY / innerHeight) - .5) * 16 - gridY) * .06;
      reveal.current?.style.setProperty("--mask", `radial-gradient(circle 260px at ${x}px ${y}px, #fff 0 40%, rgba(255,255,255,.75) 60%, rgba(255,255,255,.4) 75%, rgba(255,255,255,.12) 88%, transparent 100%)`);
      if (grid.current) grid.current.style.transform = `translate3d(${gridX}px,${gridY}px,0) scale(1.04)`;
      frame = requestAnimationFrame(animate);
    };
    addEventListener("pointermove", move); frame = requestAnimationFrame(animate);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);

  return (
    <main className="overflow-x-hidden bg-[#050707] text-white">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between p-5 sm:p-7">
        <a href="#top" className="relative z-10"><Logo /></a>
        <nav className="top-nav liquid-glass absolute hidden rounded-full p-1.5 md:flex">
          {links.map(([label, id]) => <a className="rounded-full px-3 py-2 text-[13px] font-medium text-white/70 transition hover:bg-white/5 hover:text-white" href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        <a href="#contact" className="liquid-glass hidden items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-white md:flex"><i className="size-2 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />Liên hệ</a>
        <button onClick={() => setMenu(true)} aria-label="Mở menu" className="liquid-glass flex h-11 w-14 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"><i className="h-px w-5 bg-white"/><i className="h-px w-3.5 bg-white"/></button>
      </header>

      <section id="top" className="font-helvetica-neue relative h-screen overflow-hidden">
        <div ref={grid} className="grid-bg absolute -inset-8 z-0 opacity-20" />
        <div className="absolute inset-0 z-10 bg-cover bg-center" style={{backgroundImage:`url("${BG}")`}} />
        <h1 className="measured-title absolute inset-x-0 top-24 z-20 whitespace-nowrap text-center text-[clamp(4rem,15vw,12rem)] uppercase leading-none tracking-[-.035em] text-white sm:top-28 md:top-32">Trần Khải</h1>
        <img className="pointer-events-none absolute inset-0 z-[25] h-full w-full object-cover" src={OVERLAY} alt="" />
        <div ref={reveal} className="video-reveal pointer-events-none absolute inset-0 z-30">
          <video className="hero-video h-full w-full object-cover" src={VIDEO} autoPlay loop muted playsInline preload="auto" />
        </div>
        <div className="absolute inset-x-0 bottom-7 z-40 flex items-end justify-between px-6 text-[10px] uppercase tracking-[.2em] text-white/60 sm:px-8">
          <span>IT · Flutter · Industrial Electrical</span><a href="#about" className="hidden hover:text-white sm:block">Cuộn để khám phá ↓</a>
        </div>
      </section>

      <section id="about" className="content-section art-section art-about grid gap-12 md:grid-cols-[1.1fr_.9fr]">
        <div><p className="eyebrow">01 / ABOUT · GIỚI THIỆU</p><h2>Kết nối <em>code</em><br/>với thế giới thật.</h2></div>
        <div className="about-copy">
          <img src="/tran-khai-portrait.png" alt="Trần Quang Khải" />
          <p>Mình là <strong>Trần Quang Khải</strong>, kỹ sư Công nghệ Thông tin, lập trình viên Flutter và kỹ thuật viên điện công nghiệp tại Việt Nam.</p>
          <p>Mình tập trung xây dựng ứng dụng mobile, giao diện responsive, Firebase, hỗ trợ kỹ thuật và vận hành–bảo trì thiết bị điện.</p>
          <div className="quick-info"><span>BVU · 2025</span><span>Việt Nam</span><span>Sẵn sàng làm việc</span></div>
        </div>
      </section>

      <section id="skills" className="content-section art-section art-skills">
        <p className="eyebrow">02 / CAPABILITIES · KỸ NĂNG</p>
        <div className="section-head"><h2>Công cụ cho<br/><em>bài toán thực tế.</em></h2><div className="tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>
      </section>

      <section id="experience" className="content-section art-section art-experience">
        <p className="eyebrow">03 / EXPERIENCE · KINH NGHIỆM</p>
        <div className="timeline">
          <article><span>2021 — 2025</span><div><h3>Cử nhân Công nghệ Thông tin · BVU</h3><p>Chuyên ngành Lập trình di động — Đại học Bà Rịa–Vũng Tàu.</p></div></article>
          <article><span>THỰC TẬP</span><div><h3>Thiết kế Figma & phát triển website · DNT Vũng Tàu</h3><p>Thiết kế giao diện trên Figma và hoàn thiện website responsive.</p></div></article>
          <article><span>THỰC TẬP</span><div><h3>Kỹ thuật điện công nghiệp</h3><p>Thực hành tủ điện, đấu nối, kiểm tra và bảo trì thiết bị theo quy trình an toàn.</p></div></article>
          <article><span>TRUNG CẤP</span><div><h3>Điện công nghiệp & Dân dụng</h3><p>Nền tảng nghề điện, đọc bản vẽ và xử lý hệ thống thực tế.</p></div></article>
        </div>
      </section>

      <section id="projects" className="content-section art-section art-projects">
        <p className="eyebrow">04 / SELECTED WORK · DỰ ÁN</p>
        <div className="projects">{projects.map(([number, title, description, tech, url]) =>
          <a href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="project" key={title}>
            <span>{number}</span><h3>{title}</h3><p>{description}</p><small>{tech}</small><b>Xem dự án ↗</b>
          </a>
        )}</div>
      </section>

      <section id="contact" className="content-section art-section art-contact contact">
        <p className="eyebrow">05 / CONTACT · LIÊN HỆ</p>
        <h2>Cùng tạo ra<br/><em>điều hữu ích.</em></h2>
        <p>Mình sẵn sàng trao đổi về cơ hội Flutter, IT Support, kỹ thuật điện và các dự án phù hợp.</p>
        <div className="contact-links">
          <a href="mailto:Chuong3851@gmail.com">Email ↗</a>
          <a href="https://github.com/k1chovy" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/xiaomi-tomi-204585298/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </section>

      <footer><span>© 2026 Trần Quang Khải</span><a href="#top">Lên đầu trang ↑</a></footer>

      {menu && <div className="mobile-menu fixed inset-0 z-[55] flex flex-col bg-[#0a0a0a] px-7 py-6 md:hidden">
        <button onClick={() => setMenu(false)} aria-label="Đóng menu" className="liquid-glass close-btn ml-auto grid size-12 place-items-center rounded-full"><span className="absolute h-px w-5 rotate-45 bg-white"/><span className="absolute h-px w-5 -rotate-45 bg-white"/></button>
        <nav className="m-auto flex flex-col items-center gap-7">{links.map(([label,id],i)=><a onClick={()=>setMenu(false)} style={{animationDelay:`${100+i*60}ms`}} className="menu-item text-3xl font-medium text-white/90" href={`#${id}`} key={id}>{label}</a>)}</nav>
        <a href="#contact" onClick={()=>setMenu(false)} className="liquid-glass mx-auto flex items-center gap-3 rounded-full px-6 py-4 text-sm text-white"><i className="size-2 rounded-full bg-green-400"/>Liên hệ</a>
      </div>}
    </main>
  );
}
