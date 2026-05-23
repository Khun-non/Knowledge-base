import { useState, useEffect, useRef } from "react";

const SAMPLE_ARTICLES = [
  {
    id: 1,
    title: "วิธีการ Reset Password สำหรับผู้ใช้งาน",
    category: "Account",
    tags: ["password", "account", "login"],
    summary: "ขั้นตอนการ reset รหัสผ่านสำหรับผู้ใช้ที่ลืมรหัสผ่าน",
    content: `## วิธีการ Reset Password\n\nเมื่อผู้ใช้ลืมรหัสผ่าน สามารถทำตามขั้นตอนดังนี้\n\n### ขั้นตอนการดำเนินการ\n\n1. **ไปที่หน้า Login** และกดปุ่ม "ลืมรหัสผ่าน"\n2. **กรอกอีเมล์** ที่ผูกกับบัญชีผู้ใช้\n3. **ตรวจสอบอีเมล์** ที่ได้รับภายใน 5 นาที\n4. **คลิกลิงก์** ในอีเมล์เพื่อตั้งรหัสผ่านใหม่\n5. **กรอกรหัสผ่านใหม่** ที่ต้องการ (อย่างน้อย 8 ตัวอักษร)\n\n### หมายเหตุสำคัญ\n\n- ลิงก์ reset password มีอายุ **24 ชั่วโมง** เท่านั้น\n- หากไม่พบอีเมล์ ให้ตรวจสอบใน Spam/Junk folder\n- หากยังมีปัญหา ติดต่อ Support ได้ที่ support@company.com`,
    createdAt: "2024-01-15",
    updatedAt: "2024-03-20",
    views: 342,
    images: []
  },
  {
    id: 2,
    title: "การตั้งค่า 2-Factor Authentication (2FA)",
    category: "Security",
    tags: ["2fa", "security", "authentication"],
    summary: "วิธีการเปิดใช้งาน 2FA เพื่อเพิ่มความปลอดภัยให้บัญชีผู้ใช้",
    content: `## การตั้งค่า Two-Factor Authentication\n\n2FA เป็นการเพิ่มชั้นความปลอดภัยให้กับบัญชีผู้ใช้ โดยต้องยืนยันตัวตน 2 ขั้นตอน\n\n### วิธีการเปิดใช้งาน\n\n1. เข้าสู่ระบบและไปที่ **Settings > Security**\n2. คลิก **Enable Two-Factor Authentication**\n3. เลือกวิธีการยืนยัน:\n   - **Authenticator App** (แนะนำ): ใช้ Google Authenticator หรือ Authy\n   - **SMS**: รับ OTP ทางมือถือ\n4. สแกน QR Code ด้วย Authenticator App\n5. กรอก **6 หลัก OTP** เพื่อยืนยัน\n\n### Backup Codes\n\nหลังเปิดใช้งาน 2FA ระบบจะให้ **Backup Codes** 10 รหัส เก็บไว้ในที่ปลอดภัย เผื่อกรณีไม่สามารถเข้าถึง Authenticator App ได้`,
    createdAt: "2024-02-01",
    updatedAt: "2024-03-15",
    views: 218,
    images: []
  },
  {
    id: 3,
    title: "วิธีการออก Invoice และการชำระเงิน",
    category: "Billing",
    tags: ["invoice", "billing", "payment"],
    summary: "ขั้นตอนการออก Invoice และวิธีการชำระเงินที่รองรับ",
    content: `## ระบบ Invoice และการชำระเงิน\n\n### การดู Invoice\n\n1. ไปที่เมนู **Billing > Invoices**\n2. เลือก Invoice ที่ต้องการ\n3. คลิก **Download PDF** เพื่อดาวน์โหลด\n\n### วิธีการชำระเงิน\n\nระบบรองรับการชำระเงินหลายช่องทาง:\n\n- **บัตรเครดิต/เดบิต**: Visa, Mastercard, JCB\n- **โอนเงินผ่านธนาคาร**: แนบสลิปในระบบ\n- **QR Code PromptPay**: สแกนจ่ายได้ทันที\n\n### กำหนดชำระเงิน\n\nInvoice จะถูกส่งทุกวันที่ **1 ของเดือน** และต้องชำระภายใน **15 วัน** มิฉะนั้นจะถูกระงับการใช้งาน`,
    createdAt: "2024-02-10",
    updatedAt: "2024-04-01",
    views: 189,
    images: []
  }
];

const CATEGORIES = ["ทั้งหมด", "Account", "Security", "Billing", "Technical", "General"];

function parseMarkdown(text) {
  return text
    .replace(/^### (.+)$/gm, '<h3 class="md-h3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="md-h1">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="md-code">$1</code>')
    .replace(/^- (.+)$/gm, '<li class="md-li">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="md-oli">$1</li>')
    .replace(/(<li class="md-li">.*<\/li>\n?)+/g, m => `<ul class="md-ul">${m}</ul>`)
    .replace(/(<li class="md-oli">.*<\/li>\n?)+/g, m => `<ol class="md-ol">${m}</ol>`)
    .replace(/\n\n/g, '</p><p class="md-p">')
    .replace(/^(?!<[h|u|o|l])(.+)$/gm, '<p class="md-p">$1</p>')
    .replace(/<p class="md-p"><\/p>/g, '');
}

export default function KnowledgeBase() {
  const [articles, setArticles] = useState(SAMPLE_ARTICLES);
  const [view, setView] = useState("list"); // list | article | create | edit
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [draftArticle, setDraftArticle] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [notification, setNotification] = useState(null);
  const [imageUrls, setImageUrls] = useState([]);
  const [newImageUrl, setNewImageUrl] = useState("");
  const fileInputRef = useRef(null);

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const filtered = articles.filter(a => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.tags.some(t => t.includes(q));
    const matchCat = selectedCategory === "ทั้งหมด" || a.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const generateArticle = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `สร้าง knowledge base article จากหัวข้อต่อไปนี้: "${aiPrompt}"

ตอบกลับเป็น JSON เท่านั้น ไม่มี markdown ไม่มี backtick ไม่มีคำนำ ในรูปแบบนี้:
{
  "title": "ชื่อบทความภาษาไทย",
  "category": "หมวดหมู่ (Account/Security/Billing/Technical/General)",
  "tags": ["tag1", "tag2", "tag3"],
  "summary": "สรุปสั้นๆ 1-2 ประโยค",
  "content": "เนื้อหาฉบับเต็มในรูปแบบ Markdown พร้อม headers และ bullet points เป็นภาษาไทย อย่างน้อย 200 คำ"
}`
          }]
        })
      });
      const data = await res.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setDraftArticle({ ...parsed, images: [] });
      setImageUrls([]);
      setShowCreateModal(false);
      setIsEditing(true);
    } catch (e) {
      showNotif("เกิดข้อผิดพลาดในการสร้างบทความ กรุณาลองใหม่", "error");
    }
    setIsGenerating(false);
  };

  const saveArticle = () => {
    const article = isEditing && !draftArticle ? editingArticle : { ...draftArticle, images: imageUrls };
    if (!article) return;
    if (article.id) {
      setArticles(prev => prev.map(a => a.id === article.id ? { ...article, updatedAt: new Date().toISOString().slice(0, 10) } : a));
      showNotif("อัปเดตบทความสำเร็จ");
    } else {
      const newArt = {
        ...article,
        id: Date.now(),
        images: imageUrls,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
        views: 0
      };
      setArticles(prev => [newArt, ...prev]);
      showNotif("สร้างบทความสำเร็จ");
    }
    setDraftArticle(null);
    setEditingArticle(null);
    setIsEditing(false);
    setImageUrls([]);
    setView("list");
  };

  const openEdit = (article) => {
    setEditingArticle({ ...article });
    setImageUrls(article.images || []);
    setDraftArticle(null);
    setIsEditing(true);
  };

  const deleteArticle = (id) => {
    setArticles(prev => prev.filter(a => a.id !== id));
    setView("list");
    setSelectedArticle(null);
    showNotif("ลบบทความแล้ว");
  };

  const addImageUrl = () => {
    if (newImageUrl.trim()) {
      setImageUrls(prev => [...prev, newImageUrl.trim()]);
      setNewImageUrl("");
    }
  };

  const currentEdit = draftArticle || editingArticle;

  // Editor View
  if (isEditing && currentEdit) {
    return (
      <div style={s.app}>
        <style>{css}</style>
        {notification && <div style={{ ...s.notif, background: notification.type === "error" ? "#ef4444" : "#22c55e" }}>{notification.msg}</div>}
        <div style={s.editorWrap}>
          <div style={s.editorHeader}>
            <span style={s.editorTitle}>{currentEdit.id ? "✏️ แก้ไขบทความ" : "✨ บทความใหม่จาก AI"}</span>
            <div style={s.editorActions}>
              <button style={s.btnSecondary} onClick={() => { setIsEditing(false); setDraftArticle(null); setEditingArticle(null); }}>ยกเลิก</button>
              <button style={s.btnPrimary} onClick={saveArticle}>💾 บันทึก</button>
            </div>
          </div>
          <div style={s.editorBody}>
            <div style={s.fieldGroup}>
              <label style={s.label}>ชื่อบทความ</label>
              <input style={s.input} value={currentEdit.title} onChange={e => draftArticle ? setDraftArticle(p => ({ ...p, title: e.target.value })) : setEditingArticle(p => ({ ...p, title: e.target.value }))} />
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ ...s.fieldGroup, flex: 1 }}>
                <label style={s.label}>หมวดหมู่</label>
                <select style={s.input} value={currentEdit.category} onChange={e => draftArticle ? setDraftArticle(p => ({ ...p, category: e.target.value })) : setEditingArticle(p => ({ ...p, category: e.target.value }))}>
                  {CATEGORIES.filter(c => c !== "ทั้งหมด").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ ...s.fieldGroup, flex: 2 }}>
                <label style={s.label}>Tags (คั่นด้วย comma)</label>
                <input style={s.input} value={currentEdit.tags?.join(", ")} onChange={e => {
                  const tags = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                  draftArticle ? setDraftArticle(p => ({ ...p, tags })) : setEditingArticle(p => ({ ...p, tags }));
                }} />
              </div>
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>สรุปย่อ</label>
              <input style={s.input} value={currentEdit.summary} onChange={e => draftArticle ? setDraftArticle(p => ({ ...p, summary: e.target.value })) : setEditingArticle(p => ({ ...p, summary: e.target.value }))} />
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>เนื้อหา (Markdown)</label>
              <textarea style={{ ...s.input, minHeight: 320, fontFamily: "monospace", fontSize: 13, resize: "vertical" }}
                value={currentEdit.content}
                onChange={e => draftArticle ? setDraftArticle(p => ({ ...p, content: e.target.value })) : setEditingArticle(p => ({ ...p, content: e.target.value }))}
              />
            </div>
            <div style={s.fieldGroup}>
              <label style={s.label}>รูปภาพประกอบ (URL)</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input style={{ ...s.input, flex: 1 }} placeholder="https://example.com/image.jpg" value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addImageUrl()} />
                <button style={s.btnSecondary} onClick={addImageUrl}>+ เพิ่ม</button>
              </div>
              {imageUrls.length > 0 && (
                <div style={s.imageGrid}>
                  {imageUrls.map((url, i) => (
                    <div key={i} style={s.imageThumb}>
                      <img src={url} alt="" style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 6 }} onError={e => e.target.style.display = "none"} />
                      <button style={s.imgDel} onClick={() => setImageUrls(prev => prev.filter((_, j) => j !== i))}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Article Detail View
  if (view === "article" && selectedArticle) {
    const art = articles.find(a => a.id === selectedArticle.id) || selectedArticle;
    return (
      <div style={s.app}>
        <style>{css}</style>
        {notification && <div style={{ ...s.notif, background: "#22c55e" }}>{notification.msg}</div>}
        <div style={s.articleWrap}>
          <div style={s.articleNav}>
            <button style={s.backBtn} onClick={() => { setView("list"); setSelectedArticle(null); }}>← กลับ</button>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={s.btnSecondary} onClick={() => openEdit(art)}>✏️ แก้ไข</button>
              <button style={{ ...s.btnSecondary, color: "#ef4444", borderColor: "#ef4444" }} onClick={() => deleteArticle(art.id)}>🗑️ ลบ</button>
            </div>
          </div>
          <div style={s.articleCard}>
            <div style={s.articleMeta}>
              <span style={{ ...s.catBadge, background: catColor(art.category) }}>{art.category}</span>
              <span style={s.metaText}>อัปเดต {art.updatedAt}</span>
              <span style={s.metaText}>👁 {art.views} ครั้ง</span>
            </div>
            <h1 style={s.articleH1}>{art.title}</h1>
            <p style={s.articleSummary}>{art.summary}</p>
            <div style={s.tagRow}>{art.tags?.map(t => <span key={t} style={s.tag}>#{t}</span>)}</div>
            {art.images?.length > 0 && (
              <div style={s.imageGrid}>
                {art.images.map((url, i) => (
                  <img key={i} src={url} alt={`img-${i}`} style={{ width: "100%", borderRadius: 10, maxHeight: 300, objectFit: "cover" }} />
                ))}
              </div>
            )}
            <div style={s.contentBody} dangerouslySetInnerHTML={{ __html: parseMarkdown(art.content) }} />
          </div>
        </div>
      </div>
    );
  }

  // Main List View
  return (
    <div style={s.app}>
      <style>{css}</style>
      {notification && <div style={{ ...s.notif, background: notification.type === "error" ? "#ef4444" : "#22c55e" }}>{notification.msg}</div>}

      {/* Header */}
      <div style={s.header}>
        <div style={s.headerLeft}>
          <div style={s.logo}>📚</div>
          <div>
            <div style={s.logoText}>Knowledge Base</div>
            <div style={s.logoSub}>{articles.length} บทความ</div>
          </div>
        </div>
        <button style={s.btnCreate} onClick={() => setShowCreateModal(true)}>✨ สร้างด้วย AI</button>
      </div>

      {/* Search */}
      <div style={s.searchWrap}>
        <span style={s.searchIcon}>🔍</span>
        <input style={s.searchInput} placeholder="ค้นหาด้วย keyword, tag, หรือเนื้อหา..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        {searchQuery && <button style={s.clearBtn} onClick={() => setSearchQuery("")}>×</button>}
      </div>

      {/* Categories */}
      <div style={s.catRow}>
        {CATEGORIES.map(c => (
          <button key={c} style={{ ...s.catBtn, ...(selectedCategory === c ? s.catBtnActive : {}) }} onClick={() => setSelectedCategory(c)}>{c}</button>
        ))}
      </div>

      {/* Results */}
      <div style={s.resultsInfo}>
        {searchQuery && <span>ผลลัพธ์สำหรับ "<strong>{searchQuery}</strong>": {filtered.length} บทความ</span>}
      </div>

      {/* Article Grid */}
      <div style={s.grid}>
        {filtered.length === 0 ? (
          <div style={s.empty}>
            <div style={{ fontSize: 48 }}>🔍</div>
            <div style={{ fontWeight: 600, marginTop: 12 }}>ไม่พบบทความที่ค้นหา</div>
            <div style={{ color: "#94a3b8", marginTop: 4 }}>ลองใช้ keyword อื่น หรือสร้างบทความใหม่ด้วย AI</div>
          </div>
        ) : filtered.map(art => (
          <div key={art.id} style={s.card} onClick={() => { setSelectedArticle(art); setView("article"); }}>
            <div style={s.cardTop}>
              <span style={{ ...s.catBadge, background: catColor(art.category) }}>{art.category}</span>
              <span style={s.cardDate}>{art.updatedAt}</span>
            </div>
            <div style={s.cardTitle}>{art.title}</div>
            <div style={s.cardSummary}>{art.summary}</div>
            <div style={s.tagRow}>{art.tags?.slice(0, 3).map(t => <span key={t} style={s.tag}>#{t}</span>)}</div>
            <div style={s.cardFooter}>
              <span style={s.metaText}>👁 {art.views}</span>
              <span style={s.readMore}>อ่านต่อ →</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Create Modal */}
      {showCreateModal && (
        <div style={s.overlay} onClick={e => e.target === e.currentTarget && setShowCreateModal(false)}>
          <div style={s.modal}>
            <div style={s.modalHeader}>
              <span style={s.modalTitle}>✨ สร้างบทความด้วย AI</span>
              <button style={s.modalClose} onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            <div style={s.modalBody}>
              <p style={{ color: "#64748b", marginBottom: 16 }}>บอก AI ว่าต้องการสร้างบทความเกี่ยวกับอะไร AI จะจัดรูปแบบและสรุปเนื้อหาให้อัตโนมัติ</p>
              <textarea style={{ ...s.input, minHeight: 100, resize: "vertical" }}
                placeholder="เช่น: วิธีการตั้งค่า Single Sign-On (SSO) สำหรับ Enterprise, การแก้ปัญหา API rate limit exceeded, นโยบายการ refund สำหรับลูกค้า..."
                value={aiPrompt}
                onChange={e => setAiPrompt(e.target.value)}
              />
              <div style={s.modalTips}>
                <strong>💡 Tips:</strong> ยิ่งอธิบายละเอียด บทความยิ่งครบถ้วน เช่น ระบุกลุ่มผู้ใช้, ขั้นตอนหลักๆ, หรือข้อควรระวัง
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnSecondary} onClick={() => setShowCreateModal(false)}>ยกเลิก</button>
              <button style={{ ...s.btnCreate, opacity: isGenerating || !aiPrompt.trim() ? 0.6 : 1 }}
                onClick={generateArticle} disabled={isGenerating || !aiPrompt.trim()}>
                {isGenerating ? "⏳ กำลังสร้าง..." : "✨ สร้างบทความ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function catColor(cat) {
  const map = { Account: "#3b82f6", Security: "#ef4444", Billing: "#f59e0b", Technical: "#8b5cf6", General: "#10b981" };
  return map[cat] || "#6b7280";
}

const s = {
  app: { minHeight: "100vh", background: "#f8fafc", fontFamily: "'Sarabun', 'IBM Plex Sans Thai', sans-serif", color: "#1e293b" },
  header: { background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10 },
  headerLeft: { display: "flex", alignItems: "center", gap: 12 },
  logo: { fontSize: 32 },
  logoText: { fontWeight: 700, fontSize: 18, color: "#1e293b" },
  logoSub: { fontSize: 12, color: "#94a3b8" },
  btnCreate: { background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14 },
  searchWrap: { margin: "20px 24px 0", background: "#fff", border: "2px solid #e2e8f0", borderRadius: 12, display: "flex", alignItems: "center", padding: "0 16px", transition: "border-color 0.2s" },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, border: "none", outline: "none", padding: "14px 0", fontSize: 15, background: "transparent", color: "#1e293b" },
  clearBtn: { background: "none", border: "none", fontSize: 20, color: "#94a3b8", cursor: "pointer", padding: "0 4px" },
  catRow: { display: "flex", gap: 8, padding: "16px 24px 0", flexWrap: "wrap" },
  catBtn: { background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 20, padding: "6px 16px", fontSize: 13, cursor: "pointer", color: "#64748b", fontWeight: 500, transition: "all 0.15s" },
  catBtnActive: { background: "#6366f1", borderColor: "#6366f1", color: "#fff" },
  resultsInfo: { padding: "12px 24px 0", fontSize: 13, color: "#64748b" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16, padding: 24 },
  card: { background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 14, padding: 20, cursor: "pointer", transition: "all 0.2s", ":hover": { boxShadow: "0 8px 24px rgba(0,0,0,0.08)" } },
  cardTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  catBadge: { color: "#fff", fontSize: 11, fontWeight: 700, borderRadius: 6, padding: "3px 8px" },
  cardDate: { fontSize: 11, color: "#94a3b8" },
  cardTitle: { fontWeight: 700, fontSize: 15, marginBottom: 6, lineHeight: 1.4, color: "#1e293b" },
  cardSummary: { fontSize: 13, color: "#64748b", lineHeight: 1.6, marginBottom: 12 },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 },
  tag: { background: "#f1f5f9", color: "#475569", fontSize: 11, borderRadius: 6, padding: "3px 8px" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  metaText: { fontSize: 12, color: "#94a3b8" },
  readMore: { fontSize: 12, color: "#6366f1", fontWeight: 600 },
  empty: { gridColumn: "1 / -1", textAlign: "center", padding: "60px 20px", color: "#64748b" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20 },
  modal: { background: "#fff", borderRadius: 16, width: "100%", maxWidth: 520, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" },
  modalHeader: { padding: "20px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" },
  modalTitle: { fontWeight: 700, fontSize: 18 },
  modalClose: { background: "none", border: "none", fontSize: 24, color: "#94a3b8", cursor: "pointer" },
  modalBody: { padding: "16px 24px" },
  modalFooter: { padding: "0 24px 20px", display: "flex", justifyContent: "flex-end", gap: 10 },
  modalTips: { background: "#f8fafc", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#64748b", marginTop: 12 },
  articleWrap: { maxWidth: 800, margin: "0 auto", padding: 24 },
  articleNav: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  backBtn: { background: "none", border: "none", color: "#6366f1", fontWeight: 600, cursor: "pointer", fontSize: 14, padding: 0 },
  articleCard: { background: "#fff", borderRadius: 16, padding: 32, border: "1.5px solid #e2e8f0" },
  articleMeta: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 },
  articleH1: { fontSize: 26, fontWeight: 800, lineHeight: 1.3, marginBottom: 12 },
  articleSummary: { fontSize: 15, color: "#64748b", lineHeight: 1.7, marginBottom: 16, padding: "12px 16px", background: "#f8fafc", borderRadius: 10, borderLeft: "3px solid #6366f1" },
  contentBody: { lineHeight: 1.8, fontSize: 15, color: "#334155" },
  imageGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, margin: "16px 0" },
  imageThumb: { position: "relative" },
  imgDel: { position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", borderRadius: "50%", width: 22, height: 22, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" },
  editorWrap: { maxWidth: 800, margin: "0 auto", padding: 24 },
  editorHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, background: "#fff", borderRadius: 12, padding: "14px 20px", border: "1.5px solid #e2e8f0" },
  editorTitle: { fontWeight: 700, fontSize: 16 },
  editorActions: { display: "flex", gap: 10 },
  editorBody: { background: "#fff", borderRadius: 16, padding: 28, border: "1.5px solid #e2e8f0" },
  fieldGroup: { marginBottom: 18 },
  label: { display: "block", fontWeight: 600, fontSize: 13, color: "#475569", marginBottom: 6 },
  input: { width: "100%", border: "1.5px solid #e2e8f0", borderRadius: 8, padding: "10px 12px", fontSize: 14, outline: "none", color: "#1e293b", boxSizing: "border-box", fontFamily: "inherit" },
  btnPrimary: { background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14 },
  btnSecondary: { background: "#fff", color: "#475569", border: "1.5px solid #e2e8f0", borderRadius: 8, padding: "10px 16px", fontWeight: 600, cursor: "pointer", fontSize: 14 },
  notif: { position: "fixed", top: 20, right: 20, color: "#fff", borderRadius: 10, padding: "12px 20px", fontWeight: 600, zIndex: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.15)" },
};

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700;800&display=swap');
  .md-h1 { font-size: 22px; font-weight: 800; margin: 24px 0 12px; color: #1e293b; }
  .md-h2 { font-size: 18px; font-weight: 700; margin: 20px 0 10px; color: #1e293b; border-bottom: 2px solid #f1f5f9; padding-bottom: 6px; }
  .md-h3 { font-size: 15px; font-weight: 700; margin: 16px 0 8px; color: #334155; }
  .md-p { margin: 8px 0; line-height: 1.8; }
  .md-ul, .md-ol { margin: 8px 0 8px 24px; }
  .md-li, .md-oli { margin: 6px 0; line-height: 1.7; }
  .md-code { background: #f1f5f9; border-radius: 4px; padding: 2px 6px; font-size: 13px; font-family: monospace; color: #6366f1; }
  input:focus, textarea:focus, select:focus { border-color: #6366f1 !important; }
  button:hover { opacity: 0.85; }
`;
