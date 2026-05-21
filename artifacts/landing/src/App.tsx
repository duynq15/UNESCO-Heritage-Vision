import { useEffect, useRef, useState } from "react";
import "./index.css";

const BASE = import.meta.env.BASE_URL;
const img = (name: string) => `${BASE}${name}`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ===== SLIDESHOW ===== */
function Slideshow({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3200);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div className="slideshow">
      {images.map((src, i) => (
        <img key={src} src={img(src)} alt={alt} className={i === idx ? "slide active" : "slide"} />
      ))}
      {images.length > 1 && (
        <div className="slide-dots">
          {images.map((_, i) => (
            <button key={i} className={i === idx ? "sd active" : "sd"} onClick={() => setIdx(i)} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== MODAL ===== */
function Modal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = nameRef.current?.value.trim();
    const phone = phoneRef.current?.value.trim();
    if (!name) { nameRef.current!.classList.add("err"); return; }
    else nameRef.current!.classList.remove("err");
    if (!phone) { phoneRef.current!.classList.add("err"); return; }
    else phoneRef.current!.classList.remove("err");
    setSent(true);
  }

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Đóng">×</button>
        <div className="modal-icon"><i className="fa-solid fa-paper-plane" /></div>
        <h3>Đăng ký trao đổi</h3>
        <form onSubmit={submit} noValidate>
          <div className="modal-form-row">
            <div className="field">
              <label>Họ và tên *</label>
              <input ref={nameRef} type="text" placeholder="Nguyễn Văn A" required onChange={() => nameRef.current?.classList.remove("err")} />
            </div>
            <div className="field">
              <label>Số điện thoại *</label>
              <input ref={phoneRef} type="tel" placeholder="09xx xxx xxx" required onChange={() => phoneRef.current?.classList.remove("err")} />
            </div>
          </div>
          <div className="field">
            <label>Dòng họ</label>
            <input type="text" placeholder="Ví dụ: Dòng họ Phạm Đắc" />
          </div>
          <div className="field">
            <label>Địa chỉ / Tỉnh thành</label>
            <input type="text" placeholder="Ví dụ: Xuân Trạch - Đông Anh - Hà Nội" />
          </div>
          <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center", fontSize: ".95rem", padding: "14px" }} disabled={sent}>
            <i className="fa-solid fa-paper-plane" /> {sent ? "Đã gửi thành công!" : "Gửi đăng ký trao đổi"}
          </button>
          {sent && <div className="modal-ok show">✅ Cảm ơn bạn đã đăng ký! Chuyên gia sẽ liên hệ trong 24 giờ làm việc.</div>}
        </form>
      </div>
    </div>
  );
}

/* ===== NAVBAR ===== */
function Navbar({ onConsult }: { onConsult: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function closeNav() { setNavOpen(false); }

  function handleNavClick(id: string) {
    closeNav();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#home" className="nav-logo" onClick={() => handleNavClick("home")}>
          <img src={img("logo-unesco.jpg")} alt="UNESCO" className="nav-mark-img" />
          <span className="nav-txt">
            Gia Phả Hưng Gia
            <small>chuyển đổi số vì cộng đồng</small>
          </span>
        </a>
        <button className="nav-toggle" onClick={() => setNavOpen(!navOpen)} aria-label="Menu">
          <i className={`fa-solid ${navOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>
        <ul className={`nav-links${navOpen ? " open" : ""}`}>
          <li><a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}>Trang chủ</a></li>
          <li><a href="#coop" onClick={(e) => { e.preventDefault(); handleNavClick("coop"); }}>Hợp tác</a></li>
          <li><a href="#clans" onClick={(e) => { e.preventDefault(); handleNavClick("clans"); }}>Khách hàng</a></li>
          <li><a href="#press" onClick={(e) => { e.preventDefault(); handleNavClick("press"); }}>Truyền thông</a></li>
          <li><a href="#form" className="nav-cta" onClick={(e) => { e.preventDefault(); handleNavClick("form"); }}>Tư vấn</a></li>
        </ul>
      </div>
    </nav>
  );
}

/* ===== HERO ===== */
function Hero({ onConsult }: { onConsult: () => void }) {
  return (
    <section className="hero" id="home">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-text reveal in">
            <div className="hero-badge">
              <span className="dot" />
              <span>Thành viên TT Unesco NC Văn Hoá Các Dòng Họ VN</span>
            </div>
            <h1>
              Chuyển Đổi Số Gia Phả<br />
              <span className="blue">Hiện Đại Hoá Dòng Họ</span>
            </h1>
            <div className="h1-underline" />
            <div className="tagline">"Bảo tồn cội nguồn — Truyền thừa huyết thống"</div>
            <p className="lead">
              Chuyển đổi số gia phả, sinh hoạt dòng họ<br />
              Gìn giữ và phát huy giá trị văn hoá Việt Nam
            </p>
            <div className="hero-actions">
              <button className="btn btn-solid" onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}>
                Đăng ký hẹn trao đổi
              </button>
              <a href="tel:+84988745028" className="btn btn-outline">
                <i className="fa-solid fa-phone" /> 0988 745 028
              </a>
            </div>
          </div>
          <div className="hero-photo reveal in d1">
            <div className="photo-frame">
              <a href="https://youtu.be/d4xpHVJmSLE?si=WzluXrjmfwD5bkIT" target="_blank" rel="noopener noreferrer" className="photo-yt-link">
                <img src={img("anh1UNCXT.webp")} alt="Giám đốc Nguyễn Văn Thịnh" />
                <div className="yt-play-badge"><i className="fa-brands fa-youtube" /></div>
              </a>
              <div className="photo-caption">
                <div className="nm">Giám đốc Nguyễn Văn Thịnh</div>
                <div className="ro">Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== HOTBAR ===== */
function HotBar() {
  return (
    <div className="hotbar">
      <div className="wrap hotbar-row">
        <div className="hotbar-ic"><i className="fa-solid fa-phone" /></div>
        <div>
          <div className="hotbar-lb">Hotline hỗ trợ</div>
          <div className="hotbar-nm"><a href="tel:+84988745028">0988 745 028</a></div>
        </div>
      </div>
    </div>
  );
}

/* ===== COOP ===== */
const coopCards = [
  { img: "anh1unc.jpg", cap: "Sáng 29/3, sân golf Tân Sơn Nhất — Bác Thịnh và đội hình làm việc với Chủ tịch Hội đồng Họ Dương Việt Nam, Chủ tịch Sacombank Dương Công Minh.", delay: "" },
  { img: "anh2unc.jpg", cap: "Chuyên gia Nguyễn Văn Thịnh — Giám đốc Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam.", delay: " d1" },
  { img: "anh2XTTMUNC.jpg", cap: "Giám đốc Trung tâm UNESCO NCVH Các Dòng Họ VN cùng cộng đồng doanh nhân họ Nguyễn tiên phong chuyển đổi số gia phả.", delay: " d2" },
];

function Coop() {
  return (
    <section className="section coop" id="coop">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Câu chuyện thành công</span>
          <h2>Unesco triển khai Gia Phả Hưng Gia</h2>
        </div>
        <div className="coop-grid">
          {coopCards.map((c, i) => (
            <div key={i} className={`coop-card reveal${c.delay}`}>
              <div className="ph"><img src={img(c.img)} alt="Hợp tác UNESCO" /></div>
              <div className="cap">{c.cap}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== CALL (UNESCO Quote) ===== */
function Call() {
  return (
    <section className="section call">
      <div className="wrap">
        <div className="quote-mark reveal">&ldquo;</div>
        <span className="eyebrow reveal">Lời kêu gọi từ UNESCO</span>
        <blockquote className="reveal d1">
          Di sản là cội nguồn làm nên bản sắc dân tộc. Mỗi gia phả, mỗi di tích, mỗi giá trị truyền thống
          được gìn giữ hôm nay chính là <em>món quà quý giá</em> dành cho các thế hệ mai sau.
        </blockquote>
        <div className="attrib reveal d2">
          <b>Giám đốc Nguyễn Văn Thịnh</b>
          <span>Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam</span>
        </div>
      </div>
    </section>
  );
}

/* ===== CLANS ===== */
const clanData = [
  {
    images: ["anh4pham.jpg", "anh3HDHP.jpg", "anh4XT.jpg"],
    name: "Họ Phạm",
    desc: "Số hóa hơn 2.000 hồ sơ thành viên với cây gia phả đa nhánh phức tạp.",
    delay: "",
  },
  {
    images: ["anh5HoN.jpg", "anh5nguyen.jpg", "anh6HoN.png"],
    name: "Họ Nguyễn",
    desc: "Tiên phong chuyển đổi số gia phả hiện đại hóa dòng họ.",
    delay: " d1",
  },
  {
    images: ["anh6to.jpg", "anh7HoTo.jpg"],
    name: "Họ Tô",
    desc: "Câu lạc bộ Doanh Nghiệp Họ Tô Việt Nam giao lưu, trao đổi về chuyển đổi số gia phả.",
    delay: " d2",
  },
];

function Clans() {
  return (
    <section className="section clans" id="clans">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Khách hàng tiêu biểu</span>
          <h2>Dòng Họ Tiêu Biểu</h2>
          <div className="h2-underline" />
        </div>
        <div className="clan-grid">
          {clanData.map((c, i) => (
            <div key={i} className={`clan-card reveal${c.delay}`}>
              <div className="clan-photo">
                <Slideshow images={c.images} alt={c.name} />
              </div>
              <div className="clan-body">
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== PRESS ===== */
const YT_THUMB = "https://img.youtube.com/vi/d4xpHVJmSLE/hqdefault.jpg";

const pressData = [
  { img: "anh8UNC.jpg", title: "Công Ty Cổ Phần Sáng Kiến Hưng Gia Hợp Tác Với Trung Tâm UNESCO Văn Hóa Gia đình và Dòng Họ Việt Nam", ytLink: null as string | null, ytThumb: null as string | null, delay: "" },
  { img: "anh2.jpg", title: "Chuyển đổi số gia phả - Hiện đại hóa dòng họ", ytLink: null as string | null, ytThumb: null as string | null, delay: " d1" },
  { img: null as string | null, title: "Chia sẻ về gìn giữ giá trị di sản của GĐ Nguyễn Văn Thịnh TT UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam", ytLink: "https://youtu.be/d4xpHVJmSLE?si=WzluXrjmfwD5bkIT", ytThumb: null as string | null, delay: " d2" },
  { img: null as string | null, title: "Phát biểu về tổ chức, cố vấn và GĐ TT UNESCO Nghiên cứu văn hoá các dòng họ Việt Nam", ytLink: "https://youtu.be/d4xpHVJmSLE?si=37DLIrVLPtmLCLX4", ytThumb: "AXT2.png", delay: " d3" },
];

function Press() {
  return (
    <section className="section press" id="press">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Báo chí &amp; Truyền thông</span>
          <h2>Nơi lan toả hành trình giữ gìn di sản số</h2>
          <div className="h2-underline" />
        </div>
        <div className="press-grid">
          {pressData.map((p, i) =>
            p.ytLink ? (
              <a key={i} href={p.ytLink} target="_blank" rel="noopener noreferrer" className={`press-card press-card-yt reveal${p.delay}`}>
                <div className="press-img">
                  <img src={p.ytThumb ? img(p.ytThumb) : YT_THUMB} alt={p.title} />
                  <div className="yt-play-overlay"><i className="fa-brands fa-youtube" /></div>
                </div>
                <div className="press-body">
                  <h3>{p.title}</h3>
                </div>
              </a>
            ) : (
              <div key={i} className={`press-card reveal${p.delay}`}>
                <div className="press-img">
                  <img src={img(p.img!)} alt={p.title} />
                </div>
                <div className="press-body">
                  <h3>{p.title}</h3>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ===== FORM ===== */
function FormSection() {
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = nameRef.current?.value.trim();
    const phone = phoneRef.current?.value.trim();
    if (!name) { nameRef.current!.classList.add("err"); return; }
    else nameRef.current!.classList.remove("err");
    if (!phone) { phoneRef.current!.classList.add("err"); return; }
    else phoneRef.current!.classList.remove("err");
    setSent(true);
  }

  return (
    <section className="section form-sec" id="form">
      <div className="wrap">
        <div className="form-card reveal">
          <div className="form-plane"><i className="fa-solid fa-paper-plane" /></div>
          <h2>Đăng ký trao đổi</h2>
          <form onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="field">
                <label>Họ và tên *</label>
                <input ref={nameRef} type="text" placeholder="Nguyễn Văn A" required onChange={() => nameRef.current?.classList.remove("err")} />
              </div>
              <div className="field">
                <label>Số điện thoại *</label>
                <input ref={phoneRef} type="tel" placeholder="09xx xxx xxx" required onChange={() => phoneRef.current?.classList.remove("err")} />
              </div>
            </div>
            <div className="field">
              <label>Dòng họ</label>
              <input type="text" placeholder="Ví dụ: Dòng họ Phạm Đắc" />
            </div>
            <div className="field">
              <label>Địa chỉ / Tỉnh thành</label>
              <input type="text" placeholder="Ví dụ: Xuân Trạch - Đông Anh - Hà Nội" />
            </div>
            <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }} disabled={sent}>
              <i className="fa-solid fa-paper-plane" /> {sent ? "Đã gửi thành công!" : "Gửi đăng ký trao đổi"}
            </button>
            {sent && (
              <div className="form-ok show">
                ✅ Cảm ơn bạn đã đăng ký! Chuyên gia sẽ liên hệ trong 24 giờ làm việc.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="foot-logo">UNESCO × Sáng Kiến Hưng Gia</div>
            <p>Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam đồng hành cùng Sáng Kiến Hưng Gia trong sứ mệnh số hóa gia phả và bảo tồn di sản dòng họ Việt.</p>
          </div>
          <div className="foot-col">
            <h5>Liên hệ</h5>
            <div><i className="fa-solid fa-phone" style={{ width: 16, marginRight: 6 }} /> 0988 745 028</div>
            <div><i className="fa-solid fa-envelope" style={{ width: 16, marginRight: 6 }} /> sangkienhunggia@gmail.com</div>
            <div><i className="fa-solid fa-location-dot" style={{ width: 16, marginRight: 6 }} /> 143 Phạm Văn Đồng, TDP Cáo Đỉnh 4, Xuân Đỉnh, TP. Hà Nội</div>
          </div>
          <div className="foot-col">
            <h5>Điều hướng</h5>
            {[["home","Trang chủ"],["coop","Hợp tác UNESCO"],["clans","Dòng họ tiêu biểu"],["press","Báo chí truyền thông"],["form","Đăng ký trao đổi"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }}>{label}</a>
            ))}
          </div>
        </div>
        <div className="foot-bar">
          © 2026 Công ty Cổ phần Sáng Kiến Hưng Gia. Đồng hành cùng Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam.
        </div>
      </div>
    </footer>
  );
}

/* ===== FLOAT CTA ===== */
function FloatCTA({ onConsult }: { onConsult: () => void }) {
  return (
    <div className="float-cta">
      <div className="float-av"><i className="fa-solid fa-paper-plane" /></div>
      <div className="float-info">
        <div className="float-role">Tư vấn cùng chuyên gia</div>
        <div className="float-nm">Nguyễn Đẵc Minh Hải</div>
      </div>
      <button className="float-btn" onClick={onConsult}>
        <i className="fa-solid fa-paper-plane" /> Tư vấn
      </button>
    </div>
  );
}

/* ===== APP ===== */
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  useReveal();

  return (
    <>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
      <FloatCTA onConsult={() => setModalOpen(true)} />
      <Navbar onConsult={() => setModalOpen(true)} />
      <Hero onConsult={() => setModalOpen(true)} />
      <HotBar />
      <Coop />
      <Call />
      <Clans />
      <Press />
      <FormSection />
      <Footer />
    </>
  );
}
