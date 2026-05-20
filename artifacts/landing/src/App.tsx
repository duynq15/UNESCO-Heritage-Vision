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
    if (!name) { nameRef.current!.style.borderColor = "#c0473a"; return; }
    if (!phone) { phoneRef.current!.style.borderColor = "#c0473a"; return; }
    setSent(true);
    setTimeout(onClose, 2800);
  }

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Đóng">×</button>
        <div className="modal-icon"><i className="fa-solid fa-paper-plane" /></div>
        <h3>Đăng ký Tư vấn</h3>
        <p className="modal-sub">Chuyên gia Nguyễn Văn Thịnh sẽ liên hệ với bạn trong 24 giờ</p>
        <form onSubmit={submit} noValidate>
          <div className="modal-form-row">
            <div className="field">
              <label>Họ và tên</label>
              <input ref={nameRef} type="text" placeholder="Nguyễn Văn A" required onChange={() => { if (nameRef.current) nameRef.current.style.borderColor = ""; }} />
            </div>
            <div className="field">
              <label>Số điện thoại</label>
              <input ref={phoneRef} type="tel" placeholder="09xx xxx xxx" required onChange={() => { if (phoneRef.current) phoneRef.current.style.borderColor = ""; }} />
            </div>
          </div>
          <div className="field">
            <label>Dòng họ</label>
            <input type="text" placeholder="Ví dụ: Dòng họ Nguyễn, Trần..." />
          </div>
          <div className="field">
            <label>Nội dung cần tư vấn</label>
            <textarea rows={3} placeholder="Bạn muốn hỏi về dịch vụ số hóa gia phả, giá cả, quy trình..." />
          </div>
          <button type="submit" className="btn btn-solid" style={{ width: "100%", justifyContent: "center", fontSize: ".95rem", padding: "14px" }} disabled={sent}>
            <i className="fa-solid fa-paper-plane" /> {sent ? "Đã gửi!" : "Gửi đăng ký tư vấn"}
          </button>
          {sent && <div className="modal-ok show">✅ Cảm ơn bạn! Chuyên gia sẽ liên hệ với bạn sớm nhất.</div>}
          <p style={{ textAlign: "center", fontSize: ".76rem", color: "var(--ink-soft)", marginTop: "12px" }}>
            Thông tin của bạn được bảo mật tuyệt đối
          </p>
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
          <span className="nav-mark">U</span>
          <span className="nav-txt">
            UNESCO × SKHG
            <small>Số hóa gia phả dòng họ Việt Nam</small>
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
              <span>Đồng hành cùng Trung tâm UNESCO</span>
            </div>
            <h1>
              UNESCO Số hóa Gia phả<br />
              <span className="blue">Dòng họ Việt Nam</span>
            </h1>
            <div className="h1-underline" />
            <div className="tagline">"Bảo tồn cội nguồn — Truyền thừa huyết thống"</div>
            <p className="lead">
              Sứ mệnh lưu giữ lịch sử hàng trăm năm của các dòng họ Việt Nam qua nền tảng
              số hóa hiện đại — an toàn và bảo mật, cùng Sáng Kiến Hưng Gia đồng hành.
            </p>
            <div className="hero-actions">
              <button className="btn btn-solid" onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}>
                Đăng ký tư vấn miễn phí
              </button>
              <a href="tel:+84988745028" className="btn btn-outline">
                <i className="fa-solid fa-phone" /> 0988 745 028
              </a>
            </div>
          </div>
          <div className="hero-photo reveal in d1">
            <div className="photo-frame">
              <img src={img("anh1.jpg")} alt="Chuyên gia Nguyễn Văn Thịnh" />
              <div className="photo-caption">
                <div className="nm">Chuyên gia Nguyễn Văn Thịnh</div>
                <div className="ro">Giám đốc Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam</div>
              </div>
            </div>
            <div className="hero-seal">
              <span className="u">U</span>
              <span className="t">UNESCO<br />Partner</span>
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
  { img: "anh1.jpg", cap: "Sáng 29/3, sân golf Tân Sơn Nhất — Bác Thịnh và đội hình làm việc với Chủ tịch Hội đồng Họ Dương Việt Nam, Chủ tịch Sacombank Dương Công Minh.", delay: "" },
  { img: "anh2.jpg", cap: "Chuyên gia Nguyễn Văn Thịnh — Giám đốc Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam.", delay: " d1" },
  { img: "anh4.jpg", cap: "Sáng 3/4/2026 — Giám đốc Trung tâm UNESCO Nguyễn Văn Thịnh và Giám đốc SKHG trao Gia Phả tới đại diện họ Nguyễn Sĩ Thượng Đáp Nam Sách.", delay: " d2" },
];

function Coop() {
  return (
    <section className="section coop" id="coop">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Câu chuyện hợp tác</span>
          <h2>UNESCO chọn Sáng Kiến Hưng Gia</h2>
          <p>Sự hợp tác chiến lược giữa Trung tâm UNESCO và Sáng Kiến Hưng Gia mang đến
            một giải pháp số hóa gia phả toàn diện — kết hợp giữa sự bảo trợ uy tín và công nghệ tiên tiến.</p>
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
          <b>Chuyên gia Nguyễn Văn Thịnh</b>
          <span>Giám đốc Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam</span>
        </div>
      </div>
    </section>
  );
}

/* ===== CLANS ===== */
const clanData = [
  { letter: "N", img: "anh2.jpg", name: "Họ Nguyễn", desc: "Một trong những dòng họ lớn nhất Việt Nam, với gia phả trải dài hơn 500 năm lịch sử, đã được số hóa toàn bộ và lưu giữ an toàn trên nền tảng hiện đại.", delay: "" },
  { letter: "T", img: "anh3.png", name: "Họ Trần", desc: "Dòng họ Trần với bề dày lịch sử gắn liền với các triều đại phong kiến Việt Nam, nay đã hoàn thành chuyển đổi số gia phả với hàng ngàn trang tư liệu quý.", delay: " d1" },
  { letter: "L", img: "anh4.jpg", name: "Họ Lê", desc: "Họ Lê — một trong tứ đại gia tộc của Việt Nam — đã tin tưởng giao phó gia phả hàng nghìn thành viên cho hệ thống số hóa của Sáng Kiến Hưng Gia.", delay: " d2" },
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
                <img src={img(c.img)} alt={c.name} />
                <div className="clan-seal">{c.letter}</div>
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
const pressData = [
  { img: "anh1.jpg", title: "Công Ty Cổ Phần Sáng Kiến Hưng Gia Hợp Tác Với Trung Tâm UNESCO Văn Hóa Gia đình và Dòng Họ Việt Nam", delay: "" },
  { img: "anh2.jpg", title: "Chuyển đổi số gia phả - Hiện đại hóa dòng họ", delay: " d1" },
  { img: "anh3.png", title: "Vinh danh 100 dòng họ tiên phong chuyển đổi gia phả", delay: " d2" },
  { img: "anh4.jpg", title: "Dấu ấn chuyển đổi số gia phả tại Lễ ra mắt Sàn Giao dịch Công nghệ Hà Nội", delay: " d3" },
];

function Press() {
  return (
    <section className="section press" id="press">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Báo chí &amp; Truyền thông</span>
          <h2>Truyền thông nói gì?</h2>
          <div className="h2-underline" />
        </div>
        <div className="press-grid">
          {pressData.map((p, i) => (
            <div key={i} className={`press-card reveal${p.delay}`}>
              <div className="press-img">
                <img src={img(p.img)} alt={p.title} />
              </div>
              <div className="press-body">
                <h3>{p.title}</h3>
              </div>
            </div>
          ))}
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
          <h2>Đăng Ký Tư Vấn Miễn Phí</h2>
          <p className="form-sub">Chuyên gia Nguyễn Văn Thịnh sẽ tư vấn trực tiếp — hoàn toàn miễn phí và không ràng buộc.</p>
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
              <input type="text" placeholder="Ví dụ: Dòng họ Nguyễn, Trần, Lê..." />
            </div>
            <div className="field">
              <label>Địa chỉ / Tỉnh thành</label>
              <input type="text" placeholder="Hà Nội, TP.HCM, Đà Nẵng..." />
            </div>
            <div className="field">
              <label>Nội dung cần tư vấn</label>
              <textarea rows={4} placeholder="Bạn muốn hỏi về dịch vụ số hóa gia phả, giá cả, quy trình thực hiện..." />
            </div>
            <button type="submit" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }} disabled={sent}>
              <i className="fa-solid fa-paper-plane" /> {sent ? "Đã gửi thành công!" : "Gửi đăng ký tư vấn"}
            </button>
            {sent && (
              <div className="form-ok show">
                ✅ Cảm ơn bạn đã đăng ký! Chuyên gia Nguyễn Văn Thịnh sẽ liên hệ trong 24 giờ làm việc.
              </div>
            )}
            <p className="form-privacy">🔒 Thông tin của bạn được bảo mật tuyệt đối theo chính sách bảo mật UNESCO.</p>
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
            <div className="legal-note">
              <b>Lưu ý pháp lý:</b> Trung tâm UNESCO Nghiên cứu Văn hóa các Dòng họ Việt Nam là tổ chức thành viên mạng lưới UNESCO, hoạt động độc lập theo quy định pháp luật Việt Nam.
            </div>
          </div>
          <div className="foot-col">
            <h5>Liên hệ</h5>
            <div><i className="fa-solid fa-phone" style={{ width: 16, marginRight: 6 }} /> 0988 745 028</div>
            <div><i className="fa-solid fa-envelope" style={{ width: 16, marginRight: 6 }} /> info@sangtienhugia.vn</div>
            <div><i className="fa-solid fa-location-dot" style={{ width: 16, marginRight: 6 }} /> Hà Nội, Việt Nam</div>
          </div>
          <div className="foot-col">
            <h5>Điều hướng</h5>
            {[["home","Trang chủ"],["coop","Hợp tác UNESCO"],["clans","Dòng họ tiêu biểu"],["press","Báo chí truyền thông"],["form","Đăng ký tư vấn"]].map(([id, label]) => (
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
        <div className="float-nm">Nguyễn Văn Thịnh</div>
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
