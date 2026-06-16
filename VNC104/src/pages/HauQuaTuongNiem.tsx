/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Tribute } from "../types";
import { predefinedQuotes } from "../data/staticData";
import { Dna, ShieldCheck, HeartHandshake, BookOpen, Sparkles, Ribbon, Leaf } from "lucide-react";
import { useOutletContext } from "react-router-dom";

function showSuccess(msg: string) {
  const el = document.createElement("div");
  el.textContent = msg;
  el.style.cssText = `
    position:fixed;bottom:30px;left:50%;
    transform:translateX(-50%);
    background:rgba(255,255,255,0.1);
    backdrop-filter:blur(10px);
    color:white;padding:14px 28px;
    border-radius:999px;z-index:9999;
    border:1px solid rgba(255,255,255,0.2);
    font-size:0.9rem;letter-spacing:0.05em;
    transition: opacity 0.5s ease;
    opacity: 1;
  `;
  document.body.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; }, 2500);
  setTimeout(() => el.remove(), 3000);
}

const predefinedQuotesEn = [
  "Wishing peace, justice, and comfort to all Agent Orange victims.",
  "Expressing profound respect and gratitude to generations of veterans.",
  "Joining hands to ignite hope and share the burden of war legacies.",
  "Hoping that the biological land of Vietnam remains forever green."
];

export default function HauQuaTuongNiem() {
  const { lang } = useOutletContext<{ lang: "vi" | "en" }>();
  const [tributes, setTributes] = useState<Tribute[]>([]);
  const [activeTab, setActiveTab] = useState<"biology" | "cleanup" | "charity">("biology");
  const [newTributeName, setNewTributeName] = useState("");
  const [newTributeMsg, setNewTributeMsg] = useState("");
  const [selectedPredefinedQuote, setSelectedPredefinedQuote] = useState("");
  const [shakeName, setShakeName] = useState(false);
  const [shakeMsg, setShakeMsg] = useState(false);

  const activePresets = lang === "vi" ? predefinedQuotes : predefinedQuotesEn;

  // Set up Firebase Realtime Database listener
  useEffect(() => {
    let active = true;
    let ref: any = null;
    let listener: any = null;

    const initListener = () => {
      const db = (window as any).db;
      if (!db) {
        if (active) setTimeout(initListener, 100);
        return;
      }

      ref = db.ref("memorial_entries");
      listener = ref.orderByChild("timestamp").on("value", (snapshot: any) => {
        const entries: Tribute[] = [];
        snapshot.forEach((child: any) => {
          const val = child.val();
          entries.unshift({
            id: child.key,
            name: val.name,
            message: val.message,
            date: val.date || "",
            candles: val.likes || val.candles || 0
          });
        });
        if (active) {
          setTributes(entries);
        }
      });
    };

    initListener();

    return () => {
      active = false;
      const db = (window as any).db;
      if (db && ref && listener) {
        ref.off("value", listener);
      }
    };
  }, []);

  const handleAddTribute = (e: FormEvent) => {
    e.preventDefault();
    const nameVal = newTributeName.trim();
    const msgVal = newTributeMsg.trim() || selectedPredefinedQuote;

    let hasError = false;
    if (!nameVal) {
      setShakeName(true);
      setTimeout(() => setShakeName(false), 500);
      hasError = true;
    }
    if (!msgVal) {
      setShakeMsg(true);
      setTimeout(() => setShakeMsg(false), 500);
      hasError = true;
    }

    if (hasError) {
      showSuccess(lang === "vi" ? "Vui lòng điền đầy đủ thông tin ⚠️" : "Please fill in all required fields ⚠️");
      return;
    }

    const db = (window as any).db;
    if (!db) return;

    const entry = {
      name: nameVal,
      message: msgVal,
      date: new Date().toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US"),
      timestamp: Date.now(),
      likes: 0
    };

    db.ref("memorial_entries").push(entry)
      .then(() => {
        setNewTributeName("");
        setNewTributeMsg("");
        setSelectedPredefinedQuote("");
        showSuccess(lang === "vi" ? "Lời chia sẻ đã được gửi đi 🕯️" : "Your message has been sent 🕯️");
      })
      .catch((err: any) => console.error(err));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-24 md:pt-32 pb-16 text-left shrink-0"
      style={{ scrollMarginTop: 0 }}
    >
      {/* Page Header */}
      <div className="mb-12">
        <h1 
          className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight max-w-4xl section-main-title"
          data-vi="Hậu Quả Và Sự Tưởng Niệm"
          data-en="Legacies and Commemoration"
        >
          {lang === "vi" ? "Hậu Quả Và Sự Tưởng Niệm" : "Legacies and Commemoration"}
        </h1>
        <p 
          className="text-neutral-400 font-body font-light text-sm md:text-base max-w-3xl mt-4 leading-relaxed"
          data-vi="Tổng hợp thông tin về tác động của chất độc hóa học dioxin đối với con người và hệ sinh thái Việt Nam qua nhiều thế hệ, cùng không gian gửi gắm lời nguyện ước và sẻ chia nỗi đau."
          data-en="Aggregated indicators on the impacts of dioxin defoliants on Vietnamese populations and ecosystems across generations, alongside a dedicated virtual memorial space to share sympathy."
        >
          {lang === "vi" 
            ? "Tổng hợp thông tin về tác động của chất độc hóa học dioxin đối với con người và hệ sinh thái Việt Nam qua nhiều thế hệ, cùng không gian gửi gắm lời nguyện ước và sẻ chia nỗi đau."
            : "Aggregated indicators on the impacts of dioxin defoliants on Vietnamese populations and ecosystems across generations, alongside a dedicated virtual memorial space to share sympathy."}
        </p>
      </div>

      {/* Grid: Consequences & Virtual Candles Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-12">
        
        {/* Statistics and impact details (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="liquid-glass border border-neutral-800 p-6 rounded-[1.25rem] card">
            <h3 
              className="text-sm sm:text-base md:text-lg font-heading font-bold text-white mb-4 flex items-center gap-2 tracking-wider max-w-xs sm:max-w-md md:max-w-none w-full"
              data-vi="SỐ LIỆU THỐNG KÊ THIỆT HẠI"
              data-en="DAMAGE STATISTICS"
            >
              {lang === "vi" ? "SỐ LIỆU THỐNG KÊ THIỆT HẠI" : "DAMAGE STATISTICS"}
            </h3>
            <p 
              className="text-neutral-400 text-xs mb-6 font-light leading-relaxed"
              data-vi="Dioxin phá hủy nghiêm trọng cấu trúc tế bào và hệ sinh học di truyền của người phơi nhiễm trực tiếp, dẫn đến sự đau đớn bám dai dẳng qua nhiều thế hệ gia đình."
              data-en="Dioxin heavily deconstructs cell structure and genetic systems in directly exposed populations, leaving hereditary suffering across multiple generations."
            >
              {lang === "vi"
                ? "Dioxin phá hủy nghiêm trọng cấu trúc tế bào và hệ sinh học di truyền của người phơi nhiễm trực tiếp, dẫn đến sự đau đớn bám dai dẳng qua nhiều thế hệ gia đình."
                : "Dioxin heavily deconstructs cell structure and genetic systems in directly exposed populations, leaving hereditary suffering across multiple generations."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Stat 1 */}
              <div className="border-l-2 border-white pl-4 py-1">
                <span 
                  className={`text-neutral-455 block font-mono font-light leading-none animate-[tracking_0.3s] ${lang === "en" ? "text-[8.5px] tracking-tight md:text-[8px] lg:text-[8.5px] xl:text-[9px]" : "text-[10px]"}`}
                  data-vi="SỐ NGƯỜI PHƠI NHIỄM TRỰC TIẾP"
                  data-en="PEOPLE DIRECTLY EXPOSED"
                >
                  {lang === "vi" ? "SỐ NGƯỜI PHƠI NHIỄM TRỰC TIẾP" : "PEOPLE DIRECTLY EXPOSED"}
                </span>
                <div className="font-heading font-bold text-white text-2xl md:text-2xl lg:text-3xl mt-1">
                  <span style={{ whiteSpace: "nowrap" }}>{lang === "vi" ? "4,8 Triệu" : "4.8 Million"}</span>
                </div>
                <p 
                  className="text-[11px] text-neutral-500 mt-1 font-light"
                  data-vi="Ước tính số dân cư sinh sống tại các điểm phun rải trực tiếp phơi nhiễm chất diệt cỏ hóa học (theo Stellman et al., Tạp chí Nature, 2003 và Viện Aspen, 2020)."
                  data-en="Estimated count of residents living under target spray paths during chemical sorties (Stellman et al., Nature Journal, 2003, and Aspen Institute, 2020)."
                >
                  {lang === "vi"
                    ? "Ước tính số dân cư sinh sống tại các điểm phun rải trực tiếp phơi nhiễm chất diệt cỏ hóa học (theo Stellman et al., Tạp chí Nature, 2003 và Viện Aspen, 2020)."
                    : "Estimated count of residents living under target spray paths during chemical sorties (Stellman et al., Nature Journal, 2003, and Aspen Institute, 2020)."}
                </p>
              </div>

              {/* Stat 2 */}
              <div className="border-l-2 border-white pl-4 py-1">
                <span 
                  className={`text-neutral-455 block font-mono font-light leading-none ${lang === "en" ? "text-[8.5px] tracking-tight md:text-[8px] lg:text-[8.5px] xl:text-[9px]" : "text-[10px]"}`}
                  data-vi="DI CHỨNG DỊ TẬT BẨM SINH"
                  data-en="CONGENITAL BIRTH DEFECTS"
                >
                  {lang === "vi" ? "DI CHỨNG DỊ TẬT BẨM SINH" : "CONGENITAL BIRTH DEFECTS"}
                </span>
                <div className="font-heading font-bold text-white text-2xl md:text-2xl lg:text-3xl mt-1">
                  <span style={{ whiteSpace: "nowrap" }}>{lang === "vi" ? "150.000+" : "150,000+"}</span>
                </div>
                <p 
                  className="text-[11px] text-neutral-500 mt-1 font-light"
                  data-vi="Số trẻ sơ sinh và trẻ nhỏ được ghi nhận chịu ảnh hưởng của dị tật bẩm sinh và khuyết tật di truyền di hại (theo Hội Chữ thập đỏ Việt Nam và VAVA, 2021)."
                  data-en="Infants and children recorded with congenital birth defects and hereditary gene mutations (Vietnam Red Cross and VAVA reports, 2021)."
                >
                  {lang === "vi"
                    ? "Số trẻ sơ sinh và trẻ nhỏ được ghi nhận chịu ảnh hưởng của dị tật bẩm sinh và khuyết tật di truyền di hại (theo Hội Chữ thập đỏ Việt Nam và VAVA, 2021)."
                    : "Infants and children recorded with congenital birth defects and hereditary gene mutations (Vietnam Red Cross and VAVA reports, 2021)."}
                </p>
              </div>

              {/* Stat 3 */}
              <div className="border-l-2 border-white pl-4 py-1">
                <span 
                  className={`text-neutral-455 block font-mono font-light leading-none ${lang === "en" ? "text-[8.5px] tracking-tight md:text-[8px] lg:text-[8.5px] xl:text-[9px]" : "text-[10px]"}`}
                  data-vi="DIỆN TÍCH ĐẤT RỪNG TÁC ĐỘNG"
                  data-en="FOREST CANOPY AFFECTED"
                >
                  {lang === "vi" ? "DIỆN TÍCH ĐẤT RỪNG TÁC ĐỘNG" : "FOREST CANOPY AFFECTED"}
                </span>
                <div className="font-heading font-bold text-white text-2xl md:text-2xl lg:text-3xl mt-1">
                  <span style={{ whiteSpace: "nowrap" }}>{lang === "vi" ? "3,1 Triệu Ha" : "3.1 Million Ha"}</span>
                </div>
                <p 
                  className="text-[11px] text-neutral-500 mt-1 font-light"
                  data-vi="Diện tích thảm phủ rừng tự nhiên và khu nông nghiệp miền Nam Việt Nam bị phun tẩm hóa chất phá hủy sinh cảnh (theo Ủy ban Khoa học Quốc hội Hoa Kỳ, 1974)."
                  data-en="Acreage of native forest canopies and rural agricultural fields of South Vietnam devastated by chemical sorties (US Congressional Science Committee, 1974)."
                >
                  {lang === "vi"
                    ? "Diện tích thảm phủ rừng tự nhiên và khu nông nghiệp miền Nam Việt Nam bị phun tẩm hóa chất phá hủy sinh cảnh (theo Ủy ban Khoa học Quốc hội Hoa Kỳ, 1974)."
                    : "Acreage of native forest canopies and rural agricultural fields of South Vietnam devastated by chemical sorties (US Congressional Science Committee, 1974)."}
                </p>
              </div>

              {/* Stat 4 */}
              <div className="border-l-2 border-white pl-4 py-1">
                <span 
                  className={`text-neutral-455 block font-mono font-light leading-none ${lang === "en" ? "text-[8.5px] tracking-tight md:text-[8px] lg:text-[8.5px] xl:text-[9px]" : "text-[10px]"}`}
                  data-vi="THẾ HỆ CHỊU ẢNH HƯỜNG DI TRUYỀN"
                  data-en="GENERATIONS IMPACTED"
                >
                  {lang === "vi" ? "THẾ HỆ CHỊU ẢNH HƯỜNG DI TRUYỀN" : "GENERATIONS IMPACTED"}
                </span>
                <div className="font-heading font-bold text-white text-2xl md:text-2xl lg:text-3xl mt-1">
                  <span style={{ whiteSpace: "nowrap" }}>{lang === "vi" ? "4 Thế Hệ" : "4 Generations"}</span>
                </div>
                <p 
                  className="text-[11px] text-neutral-500 mt-1 font-light"
                  data-vi="Các di chứng bệnh lý nghiêm trọng và biến cấu nhiễm sắc thể di truyền qua các đời con, cháu, chắt (theo báo cáo dịch tễ học của VAVA, 2022)."
                  data-en="Severe systemic pathologies and chromosomal rearrangements passed down to children, grandchildren, and great-grandchildren (VAVA epidemiology, 2022)."
                >
                  {lang === "vi"
                    ? "Các di chứng bệnh lý nghiêm trọng và biến cấu nhiễm sắc thể di truyền qua các đời con, cháu, chắt (theo báo cáo dịch tễ học của VAVA, 2022)."
                    : "Severe systemic pathologies and chromosomal rearrangements passed down to children, grandchildren, and great-grandchildren (VAVA epidemiology, 2022)."}
                </p>
              </div>
            </div>
          </div>

          {/* Environmental remediation efforts */}
          <div className="p-5 border border-neutral-800 rounded-xl bg-neutral-900/20 text-neutral-300 font-body">
            <h4 
              className="text-sm font-semibold text-white mb-2 font-body flex items-center gap-1.5 justify-start"
              data-vi="Nỗ lực tẩy độc phục hồi môi trường"
              data-en="Decontamination and Ecological Recovery"
            >
              {lang === "vi" ? "Nỗ lực tẩy độc phục hồi môi trường" : "Decontamination and Ecological Recovery"}
            </h4>
            <p 
              className="text-xs font-light leading-relaxed text-neutral-400"
              data-vi="Bộ Quốc phòng Việt Nam cùng các đối tác quốc tế đang nỗ lực tiến hành hoạt động cải thiện đất đai. Bằng công nghệ nhiệt giải hấp (IPTD) loại bỏ liên kết dioxin ra ngoài chu trình sinh hoạt, ô nhiễm đất tại sân bay Đà Nẵng đã được làm sạch, đồng thời tập trung toàn diện khắc phục điểm ô nhiễm lớn sân bay Biên Hòa để ổn định hành lang an sinh."
              data-en="The Ministry of National Defence of Vietnam and global agencies are executing large-scale land cleanup operations. Using In-Pile Thermal Desorption (IPTD) to vaporize and eliminate dioxin bonds from soil, Danang Airport has been safely restored, while comprehensive efforts focus on Bien Hoa Airbase to protect population zones."
            >
              {lang === "vi"
                ? "Bộ Quốc phòng Việt Nam cùng các đối tác quốc tế đang nỗ lực tiến hành hoạt động cải thiện đất đai. Bằng công nghệ nhiệt giải hấp (IPTD) loại bỏ liên kết dioxin ra ngoài chu trình sinh hoạt, ô nhiễm đất tại sân bay Đà Nẵng đã được làm sạch, đồng thời tập trung toàn diện khắc phục điểm ô nhiễm lớn sân bay Biên Hòa để ổn định hành lang an sinh."
                : "The Ministry of National Defence of Vietnam and global agencies are executing large-scale land cleanup operations. Using In-Pile Thermal Desorption (IPTD) to vaporize and eliminate dioxin bonds from soil, Danang Airport has been safely restored, while comprehensive efforts focus on Bien Hoa Airbase to protect population zones."}
            </p>
          </div>
        </div>

        {/* Guestbook and Candles Box (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="liquid-glass border border-white/10 p-6 rounded-[1.25rem] bg-black/60 shadow-md card">
            <h3 
              className="text-sm sm:text-base font-heading font-bold text-white mb-1 flex items-center gap-2 tracking-wide max-w-xs sm:max-w-md md:max-w-none w-full"
              data-vi="SỔ TƯỞNG NIỆM VÀ SẺ CHIA"
              data-en="MEMORIAL BOOK & SYMPATHY"
            >
              {lang === "vi" ? "SỔ TƯỞNG NIỆM VÀ SẺ CHIA" : "MEMORIAL BOOK & SYMPATHY"}
            </h3>
            <p 
              className="text-neutral-400 text-xs font-light mb-4 leading-relaxed"
              data-vi="Xin hãy để lại những lời nhắn gửi, sẻ chia để cùng xoa dịu nỗi đau và gửi những lời nguyện cầu tốt đẹp đến các gia đình nạn nhân da cam."
              data-en="Please leave your message of sympathy and solidarity to soothe the pain and send warmest wishes to Agent Orange victim families."
            >
              {lang === "vi"
                ? "Xin hãy để lại những lời nhắn gửi, sẻ chia để cùng xoa dịu nỗi đau và gửi những lời nguyện cầu tốt đẹp đến các gia đình nạn nhân da cam."
                : "Please leave your message of sympathy and solidarity to soothe the pain and send warmest wishes to Agent Orange victim families."}
            </p>

            {/* Tribute inputs */}
            <form onSubmit={handleAddTribute} className="flex flex-col gap-3">
              <div>
                <label className="text-[10px] text-neutral-450 uppercase font-mono block mb-1" data-vi="Tên của bạn / Địa phương:" data-en="Your Name / Location:">
                  {lang === "vi" ? "Tên của bạn / Địa phương:" : "Your Name / Location:"}
                </label>
                <input
                  type="text"
                  value={newTributeName}
                  onChange={(e) => setNewTributeName(e.target.value)}
                  placeholder={lang === "vi" ? "Ví dụ: Lê Anh Tuấn / Hà Nội" : "e.g., John Doe / Texas, USA"}
                  className={`w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-white transition-all duration-300 ${
                    shakeName ? "animate-shake border-red-500/80" : ""
                  }`}
                />
              </div>

              {/* Predefined quote suggestions */}
              <div className="flex flex-wrap gap-1.5 my-1">
                {activePresets.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setSelectedPredefinedQuote(q);
                      setNewTributeMsg(q);
                    }}
                    className={`py-1 px-2 rounded-full text-[9px] border transition-colors cursor-pointer ${
                      selectedPredefinedQuote === q
                        ? "bg-white/10 text-white border-neutral-600"
                        : "bg-neutral-950 text-neutral-400 border-neutral-900 hover:text-white"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>

              <div>
                <label className="text-[10px] text-neutral-450 uppercase font-mono block mb-1" data-vi="Lời nhắn gửi của bạn:" data-en="Your message of solidarity:">
                  {lang === "vi" ? "Lời nhắn gửi của bạn:" : "Your message of solidarity:"}
                </label>
                <textarea
                  rows={2}
                  value={newTributeMsg}
                  onChange={(e) => setNewTributeMsg(e.target.value)}
                  placeholder={lang === "vi" ? "Nhập lời nhắn gửi chia sẻ hoặc bấm chọn nhanh mẫu câu ở trên..." : "Enter message or choose one of the quick presets above..."}
                  className={`w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-white resize-none transition-all duration-300 ${
                    shakeMsg ? "animate-shake border-red-500/80" : ""
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white hover:bg-neutral-200 text-black font-bold py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                data-vi="Gửi lời sẻ chia"
                data-en="Submit Solidarity Message"
              >
                {lang === "vi" ? "Gửi lời sẻ chia" : "Submit Solidarity Message"}
              </button>
            </form>

            {/* Commemoration listing */}
            <div className="mt-6 border-t border-neutral-805 pt-4 flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {tributes.length === 0 ? (
                  <p className="text-neutral-500 text-center text-xs py-10" data-vi="Chưa có lời nhắn nào được gửi. Hãy cùng sẻ chia tâm sự. 🕯️" data-en="No messages written yet. Be the first to share your sympathy. 🕯️">
                    {lang === "vi" ? "Chưa có lời nhắn nào được gửi. Hãy cùng sẻ chia tâm sự. 🕯️" : "No messages written yet. Be the first to share your sympathy. 🕯️"}
                  </p>
                ) : (
                  tributes.map((t) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, filter: "blur(4px)", y: 6 }}
                      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="p-3 bg-neutral-950/80 border border-neutral-900 rounded-lg"
                    >
                      <div className="text-left w-full">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-white/90 font-body">{t.name}</span>
                          <span className="text-[9.5px] text-neutral-500 font-mono">{t.date}</span>
                        </div>
                        <p className="text-xs text-neutral-300 font-light font-body leading-normal">
                          {t.message}
                        </p>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative HR Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent my-16" />

      {/* IN-DEPTH DOCUMENTARY SECTION */}
      <div className="w-full mt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span 
              className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40 block mb-2 select-none"
              data-vi="CHUYÊN ĐỀ TÀI LIỆU Y KHOA & XÃ HỘI"
              data-en="MEDICAL & SOCIAL JOURNAL SERIES"
            >
              {lang === "vi" ? "CHUYÊN ĐỀ TÀI LIỆU Y KHOA & XÃ HỘI" : "MEDICAL & SOCIAL JOURNAL SERIES"}
            </span>
            <h2 
              className="font-heading font-extrabold text-white text-2xl md:text-3xl lg:text-4xl tracking-tight"
              data-vi="Cơ Chế Di Chứng Sinh Học Và Nỗ Lực Khắc Phục"
              data-en="Biological Legacy Mechanisms and Decontamination Efforts"
            >
              {lang === "vi" ? "Cơ Chế Di Chứng Sinh Học Và Nỗ Lực Khắc Phục" : "Biological Legacy Mechanisms and Decontamination Efforts"}
            </h2>
          </div>
          
          {/* Tab Selector buttons */}
          <div className="flex flex-wrap gap-2 bg-neutral-950 p-1 rounded-xl border border-neutral-900 shrink-0 self-start md:self-end">
            <button
              onClick={() => setActiveTab("biology")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === "biology"
                  ? "bg-white text-black shadow-md.md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Dna className="w-3.5 h-3.5" />
              <span data-vi="Di Chứng Sinh Học" data-en="Biological Legacy">
                {lang === "vi" ? "Di Chứng Sinh Học" : "Biological Legacy"}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("cleanup")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === "cleanup"
                  ? "bg-white text-black shadow-md.md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              <span data-vi="Khắc Phục Đất Đai" data-en="Soil Cleanup">
                {lang === "vi" ? "Khắc Phục Đất Đai" : "Soil Cleanup"}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("charity")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === "charity"
                  ? "bg-white text-black shadow-md.md"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              <span data-vi="Hành Trình Gắn Kết" data-en="Journeys of Solidarity">
                {lang === "vi" ? "Hành Trình Gắn Kết" : "Journeys of Solidarity"}
              </span>
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass border border-neutral-800/80 p-6 md:p-8 rounded-[1.5rem] bg-neutral-950/20 card text-left"
          >
            {activeTab === "biology" && (
              <div className="space-y-8">
                {/* Intro summary */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-sm sm:text-base md:text-xl font-body italic text-white font-semibold flex items-center gap-2 max-w-xs sm:max-w-md md:max-w-none w-full">
                      <Ribbon className="text-amber-500 w-5 h-5 shrink-0 filter drop-shadow-[0_0_6px_rgba(245,158,11,0.6)] animate-pulse" />
                      <span className="leading-snug" data-vi="Cơ chế hủy diệt của Dioxin" data-en="Dioxin's Cellular Damage Mechanisms">
                        {lang === "vi" ? "Cơ chế hủy diệt của Dioxin" : "Dioxin's Cellular Damage Mechanisms"}
                      </span>
                    </h3>
                    <p 
                      className="text-xs md:text-sm text-neutral-300 font-light leading-relaxed"
                      data-vi="Chất diệt cỏ chứa tác nhân chính là độc tính từ tạp chất 2,3,7,8-Tetrachlorodibenzo-p-dioxin (TCDD), một dẫn xuất hữu cơ clo gắn liền với hoạt động chuyển hóa bền của thụ thể Aryl hydrocarbon (AhR) trong cơ thể nhân loại và sinh quyển (theo Tổ chức Y tế Thế giới - WHO, 2016). TCDD là chất bám dính cao trong mô mỡ, hấp thụ theo chuỗi thức ăn đại trà qua nông sản, cá thạch thủy sinh nhiễm độc bền vững."
                      data-en="Herbicide formulations deployed contained significant toxicity remnants from 2,3,7,8-Tetrachlorodibenzo-p-dioxin (TCDD), a highly toxic organochlorine compound that binds dynamically with the Aryl hydrocarbon Receptor (AhR) in human biology and the biosphere (World Health Organization - WHO, 2016). TCDD exhibits strong lipophilic properties, bioaccumulating across food chains."
                    >
                      {lang === "vi"
                        ? "Chất diệt cỏ chứa tác nhân chính là độc tính từ tạp chất 2,3,7,8-Tetrachlorodibenzo-p-dioxin (TCDD), một dẫn xuất hữu cơ clo gắn liền với hoạt động chuyển hóa bền của thụ thể Aryl hydrocarbon (AhR) trong cơ thể nhân loại và sinh quyển (theo Tổ chức Y tế Thế giới - WHO, 2016). TCDD là chất bám dính cao trong mô mỡ, hấp thụ theo chuỗi thức ăn đại trà qua nông sản, cá thạch thủy sinh nhiễm độc bền vững."
                        : "Herbicide formulations deployed contained significant toxicity remnants from 2,3,7,8-Tetrachlorodibenzo-p-dioxin (TCDD), a highly toxic organochlorine compound that binds dynamically with the Aryl hydrocarbon Receptor (AhR) in human biology and the biosphere (World Health Organization - WHO, 2016). TCDD exhibits strong lipophilic properties, bioaccumulating across food chains."}
                    </p>
                    <p 
                      className="text-xs md:text-sm text-neutral-300 font-light leading-relaxed"
                      data-vi="Khi tích lũy nội sinh, Dioxin thúc đẩy can thiệp làm sai khác cấu cấu biểu hiện gene, ức chế gián tiếp và gây suy giảm hoạt động hệ thống nội tiết, chức năng sinh sản. Di chứng sinh học này không chỉ biểu hiện qua sự tăng cao tỉ lệ bệnh lý ung bướu, xơ cứng hệ thống thần kinh ở thế hệ trực tiếp mà còn lưu di chứng di truyền biến tính tế bào bào thai qua các thế hệ thụ thai tiếp theo (theo nghiên cứu của Viện Y khoa Hoa Kỳ - IOM, 2014)."
                      data-en="Upon bioaccumulation, dioxin alters normal corporate gene expression and represses vital endocrine and reproductive functions. These biological impacts do not end with high carcinoma and neuropathy rates in the exposed generation; they further propagate severe genetic mutations and mutations in fetal cells into subsequent generations (Institute of Medicine - IOM, 2014)."
                    >
                      {lang === "vi"
                        ? "Khi tích lũy nội sinh, Dioxin thúc đẩy can thiệp làm sai khác cấu cấu biểu hiện gene, ức chế gián tiếp và gây suy giảm hoạt động hệ thống nội tiết, chức năng sinh sản. Di chứng sinh học này không chỉ biểu hiện qua sự tăng cao tỉ lệ bệnh lý ung bướu, xơ cứng hệ thống thần kinh ở thế hệ trực tiếp mà còn lưu di chứng di truyền biến tính tế bào bào thai qua các thế hệ thụ thai tiếp theo (theo nghiên cứu của Viện Y khoa Hoa Kỳ - IOM, 2014)."
                        : "Upon bioaccumulation, dioxin alters normal corporate gene expression and represses vital endocrine and reproductive functions. These biological impacts do not end with high carcinoma and neuropathy rates in the exposed generation; they further propagate severe genetic mutations and mutations in fetal cells into subsequent generations (Institute of Medicine - IOM, 2014)."}
                    </p>
                  </div>
                  <div className="lg:col-span-4 p-4 rounded-xl border border-neutral-800 bg-neutral-900/30">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block mb-2" data-vi="THÔNG TIN KHOA HỌC" data-en="SCIENTIFIC INTELLIGENCE">
                      {lang === "vi" ? "THÔNG TIN KHOA HỌC" : "SCIENTIFIC INTELLIGENCE"}
                    </span>
                    <p 
                      className="text-xs font-light text-neutral-400 italic leading-relaxed"
                      data-vi="&ldquo;Dioxin là một trong những độc chất hữu cơ thuộc nhóm POP (ô nhiễm hữu cơ khó phân hủy) bền bỉ nhất toàn cầu.&rdquo;"
                      data-en="&ldquo;Dioxin is one of the most stubborn compounds in the Persistent Organic Pollutants (POPs) group globally.&rdquo;"
                    >
                      {lang === "vi"
                        ? "“Dioxin là một trong những độc chất hữu cơ thuộc nhóm POP (ô nhiễm hữu cơ khó phân hủy) bền bỉ nhất toàn cầu.”"
                        : "“Dioxin is one of the most stubborn compounds in the Persistent Organic Pollutants (POPs) group globally.”"}
                    </p>
                    <div className="h-px bg-neutral-800 my-3" />
                    <span className="text-[11px] font-mono text-white/85 block" data-vi="Chu kỳ bán hủy TCDD trong cơ thể:" data-en="TCDD human metabolic half-life:">
                      {lang === "vi" ? "Chu kỳ bán hủy TCDD trong cơ thể:" : "TCDD human metabolic half-life:"}
                    </span>
                    <span className="text-lg font-bold text-white mt-1 block" data-vi="7 đến 11 năm" data-en="7 to 11 Years">
                      {lang === "vi" ? "7 đến 11 năm" : "7 to 11 Years"}
                    </span>
                    <p 
                      className="text-[10px] text-neutral-500 font-light mt-1"
                      data-vi="Chu kỳ tiêu hủy tự nhiên một nửa tổng lượng hóa can dự mô mỡ cơ thể loài người (theo WHO, 2016)."
                      data-en="The normal duration to naturally eliminate half of the lipophilic toxic concentration inside human tissues (WHO, 2016)."
                    >
                      {lang === "vi"
                        ? "Chu kỳ tiêu hủy tự nhiên một nửa tổng lượng hóa can dự mô mỡ cơ thể loài người (theo WHO, 2016)."
                        : "The normal duration to naturally eliminate half of the lipophilic toxic concentration inside human tissues (WHO, 2016)."}
                    </p>
                  </div>
                </div>

                {/* Vertical Generation Timeline Cards */}
                <div className="pt-6 border-t border-neutral-900">
                  <h4 className="text-xs font-mono uppercase text-white/50 tracking-wider mb-6 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" /> 
                    <span data-vi="DI HỌA SỨC KHỎE QUA CÁC THẾ HỆ" data-en="TRANSGENERATIONAL MEDICAL IMPACTS">
                      {lang === "vi" ? "DI HỌA SỨC KHỎE QUA CÁC THẾ HỆ" : "TRANSGENERATIONAL MEDICAL IMPACTS"}
                    </span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* F1 Card */}
                    <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40 hover:border-white/15 transition-all duration-350 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-white bg-white/10 px-2 py-0.5 rounded-full" data-vi="THẾ HỆ F1" data-en="THE F1 GENERATION">
                          {lang === "vi" ? "THẾ HỆ F1" : "THE F1 GENERATION"}
                        </span>
                        <h5 className="font-heading font-bold text-white text-sm mt-3 mb-2" data-vi="Thế Hệ Tiếp Xúc Trực Tiếp" data-en="Directly Exposed Cohorts">
                          {lang === "vi" ? "Thế Hệ Tiếp Xúc Trực Tiếp" : "Directly Exposed Cohorts"}
                        </h5>
                        <p 
                          className="text-xs text-neutral-400 font-light leading-relaxed"
                          data-vi="Gồm các cựu chiến binh và đồng bào sinh sống trong vùng phun rải hóa chất liều mạng cao thời chiến. Hệ lụy bộc lộ qua các chứng bệnh lý hiểm nghèo như ung thư biểu mô, biến dạng da loét mãn tính, Parkinson, tổn thương thần kinh trung ương và suy kiệt tạng mãn."
                          data-en="Veterans and civilians in high-density tactical spraying zones. Pathology shows as malignant tumors, chronic cellular chloracne, Parkinson's, neurological erosion, and terminal cardiorenal failure."
                        >
                          {lang === "vi"
                            ? "Gồm các cựu chiến binh và đồng bào sinh sống trong vùng phun rải hóa chất liều mạng cao thời chiến. Hệ lụy bộc lộ qua các chứng bệnh lý hiểm nghèo như ung thư biểu mô, biến dạng da loét mãn tính, Parkinson, tổn thương thần kinh trung ương và suy kiệt tạng mãn."
                            : "Veterans and civilians in high-density tactical spraying zones. Pathology shows as malignant tumors, chronic cellular chloracne, Parkinson's, neurological erosion, and terminal cardiorenal failure."}
                        </p>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-4 block border-t border-neutral-900 pt-2 font-mono" data-vi="Di chứng bộc phát từ thời kỳ chiến tranh" data-en="Erupted during and after the war years">
                        {lang === "vi" ? "Di chứng bộc phát từ thời kỳ chiến tranh" : "Erupted during and after the war years"}
                      </span>
                    </div>

                    {/* F2 Card */}
                    <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40 hover:border-white/15 transition-all duration-355 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-neutral-300 bg-neutral-800 px-2 py-0.5 rounded-full" data-vi="THẾ HỆ F2" data-en="THE F2 GENERATION">
                          {lang === "vi" ? "THẾ HỆ F2" : "THE F2 GENERATION"}
                        </span>
                        <h5 className="font-heading font-bold text-white text-sm mt-3 mb-2" data-vi="Thế Hệ Con Của Nạn Nhân" data-en="Children of the Victims">
                          {lang === "vi" ? "Thế Hệ Con Của Nạn Nhân" : "Children of the Victims"}
                        </h5>
                        <p 
                          className="text-xs text-neutral-400 font-light leading-relaxed"
                          data-vi="Là thế hệ gánh chịu hậu quả nặng nề bộc phát ngay trong bào thai từ gene biến tính. Trẻ em ra đời chịu các khiếm khuyết cơ thể bẩm sinh, dị dạng sọ não phát triển kém bẩm sinh, sứt môi hở hàm ếch gãy sâu, co rút cơ khớp nặng hoặc ảnh hưởng giác quan thị lực bẩm sinh."
                          data-en="Severe hereditary failures manifesting during fetal growth. Children were born with intense skeletal deformities, anencephaly, skull dysplasias, cleft palates, joint contractures, and congenital sensory failures."
                        >
                          {lang === "vi"
                            ? "Là thế hệ gánh chịu hậu quả nặng nề bộc phát ngay trong bào thai từ gene biến tính. Trẻ em ra đời chịu các khiếm khuyết cơ thể bẩm sinh, dị dạng sọ não phát triển kém bẩm sinh, sứt môi hở hàm ếch gãy sâu, co rút cơ khớp nặng hoặc ảnh hưởng giác quan thị lực bẩm sinh."
                            : "Severe hereditary failures manifesting during fetal growth. Children were born with intense skeletal deformities, anencephaly, skull dysplasias, cleft palates, joint contractures, and congenital sensory failures."}
                        </p>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-4 block border-t border-neutral-900 pt-2 font-mono" data-vi="Xuất hiện đột ngột từ sau hòa bình" data-en="Appeared suddenly in the post-war era">
                        {lang === "vi" ? "Xuất hiện đột ngột từ sau hòa bình" : "Appeared suddenly in the post-war era"}
                      </span>
                    </div>

                    {/* F3 Card */}
                    <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40 hover:border-white/15 transition-all duration-360 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-neutral-350 bg-neutral-800/60 px-2 py-0.5 rounded-full" data-vi="THẾ HỆ F3" data-en="THE F3 GENERATION">
                          {lang === "vi" ? "THẾ HỆ F3" : "THE F3 GENERATION"}
                        </span>
                        <h5 className="font-heading font-bold text-white text-sm mt-3 mb-2" data-vi="Thế Hệ Cháu Của Nạn Nhân" data-en="Grandchildren of Victims">
                          {lang === "vi" ? "Thế Hệ Cháu Của Nạn Nhân" : "Grandchildren of Victims"}
                        </h5>
                        <p 
                          className="text-xs text-neutral-400 font-light leading-relaxed"
                          data-vi="Các biến chứng di truyền gián tiếp truyền lại từ gene lặn của dòng tộc. Các em thường xuất hiện di chứng tự kỷ chậm phát triển, thiểu năng trí lực bẩm sinh, biến dạng lồng ngực tự miễn, hoặc các hội chứng suy nhược miễn dịch tự nhiên bẩm sinh dai dẳng."
                          data-en="Indirect genetic abnormalities passed from recessive carrier genes down to grandchildren. Traces as cognitive and social autism, developmental delays, severe chest deformations, or immunodeficiencies."
                        >
                          {lang === "vi"
                            ? "Các biến chứng di truyền gián tiếp truyền lại từ gene lặn của dòng tộc. Các em thường xuất hiện di chứng tự kỷ chậm phát triển, thiểu năng trí lực bẩm sinh, biến dạng lồng ngực tự miễn, hoặc các hội chứng suy nhược miễn dịch tự nhiên bẩm sinh dai dẳng."
                            : "Indirect genetic abnormalities passed from recessive carrier genes down to grandchildren. Traces as cognitive and social autism, developmental delays, severe chest deformations, or immunodeficiencies."}
                        </p>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-4 block border-t border-neutral-900 pt-2 font-mono" data-vi="Chịu ảnh hưởng lâm sàng đến đời cháu" data-en="Extending directly into the third lineage">
                        {lang === "vi" ? "Chịu ảnh hưởng lâm sàng đến đời cháu" : "Extending directly into the third lineage"}
                      </span>
                    </div>

                    {/* F4 Card */}
                    <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40 hover:border-white/15 transition-all duration-365 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900/40 px-2 py-0.5 rounded-full" data-vi="THẾ HỆ F4" data-en="THE F4 GENERATION">
                          {lang === "vi" ? "THẾ HỆ F4" : "THE F4 GENERATION"}
                        </span>
                        <h5 className="font-heading font-bold text-white text-sm mt-3 mb-2" data-vi="Thế Hệ Chắt Của Nạn Nhân" data-en="Great-Grandchildren">
                          {lang === "vi" ? "Thế Hệ Chắt Của Nạn Nhân" : "Great-Grandchildren"}
                        </h5>
                        <p 
                          className="text-xs text-neutral-400 font-light leading-relaxed"
                          data-vi="Y khoa Việt Nam thỉnh thoảng ghi nhận một số ca khuyết tật vận động dị chi đơn lẻ hoặc suy nhược thần kinh ở thế hệ chắt hữu sinh dạt dào. Hiện các em vẫn được theo dõi sát dịch tễ học nhân đạo để giảm nhẹ gánh nặng từ cuộc chiến hóa học lịch sử."
                          data-en="Epidemiological teams record sparse occurrences of localized motor dysfunctions or chemical-induced neurodegenerative impairments. Ongoing clinical trials track their outcomes with therapeutic care plans."
                        >
                          {lang === "vi"
                            ? "Y khoa Việt Nam thỉnh thoảng ghi nhận một số ca khuyết tật vận động dị chi đơn lẻ hoặc suy nhược thần kinh ở thế hệ chắt hữu sinh dạt dào. Hiện các em vẫn được theo dõi sát dịch tễ học nhân đạo để giảm nhẹ gánh nặng từ cuộc chiến hóa học lịch sử."
                            : "Epidemiological teams record sparse occurrences of localized motor dysfunctions or chemical-induced neurodegenerative impairments. Ongoing clinical trials track their outcomes with therapeutic care plans."}
                        </p>
                      </div>
                      <span className="text-[10px] text-neutral-500 mt-4 block border-t border-neutral-900 pt-2 font-mono" data-vi="Nỗ lực theo dõi chăm sóc xoa dịu hôm nay" data-en="Active monitoring and palliative care support today">
                        {lang === "vi" ? "Nỗ lực theo dõi chăm sóc xoa dịu hôm nay" : "Active monitoring and palliative care support today"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "cleanup" && (
              <div className="space-y-6">
                <div className="border-b border-neutral-850 pb-4 mb-4">
                  <h3 className="text-sm sm:text-base md:text-xl font-body italic text-white font-semibold flex items-center gap-2 max-w-xs sm:max-w-md md:max-w-none w-full">
                    <ShieldCheck className="text-white w-5 h-5 animate-pulse shrink-0" />
                    <span className="leading-snug" data-vi="Công tác tẩy độc môi trường và tái tạo thảm xanh" data-en="Soil Decontamination & Environmental Restoration">
                      {lang === "vi" ? "Công tác tẩy độc môi trường và tái tạo thảm xanh" : "Soil Decontamination & Environmental Restoration"}
                    </span>
                  </h3>
                  <p 
                    className="text-xs md:text-sm text-neutral-300 font-light mt-2 leading-relaxed"
                    data-vi="Xử lý triệt để dioxin khỏi đất thổ nhưỡng và hệ sinh quyển là một nỗ lực khoa học công phu đòi hỏi đầu tư lớn và kỹ thuật cao. Việt Nam đã tẩy độc thành công diện rộng sân bay Đà Nẵng và đang phối hợp tiến hành đại kế hoạch tẩy độc đất sân bay Biên Hòa."
                    data-en="Full eradication of dioxin from soils and aquatic biospheres requires rigorous, high-precision engineering and immense capital. Vietnam successfully restored target zones of Danang International Airport, while coordinating a massive subsequent campaign to clean Bien Hoa Airbase."
                  >
                    {lang === "vi"
                      ? "Xử lý triệt để dioxin khỏi đất thổ nhưỡng và hệ sinh quyển là một nỗ lực khoa học công phu đòi hỏi đầu tư lớn và kỹ thuật cao. Việt Nam đã tẩy độc thành công diện rộng sân bay Đà Nẵng và đang phối hợp tiến hành đại kế hoạch tẩy độc đất sân bay Biên Hòa."
                      : "Full eradication of dioxin from soils and aquatic biospheres requires rigorous, high-precision engineering and immense capital. Vietnam successfully restored target zones of Danang International Airport, while coordinating a massive subsequent campaign to clean Bien Hoa Airbase."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Tech 1 */}
                  <div className="p-5 bg-black/50 border border-neutral-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center text-[10px] font-semibold">1</span>
                      <h4 className="font-semibold text-white text-sm" data-vi="Phương Pháp Nhiệt Giải Hấp (IPTD)" data-en="In-Pile Thermal Desorption (IPTD)">
                        {lang === "vi" ? "Phương Pháp Nhiệt Giải Hấp (IPTD)" : "In-Pile Thermal Desorption (IPTD)"}
                      </h4>
                    </div>
                    <p 
                      className="text-xs text-neutral-400 font-light leading-relaxed"
                      data-vi="Được áp dụng thành công tại sân bay Đà Nẵng. Đất ô nhiễm được gom tụ vào lò nung gia nhiệt kín đạt ngưỡng cao lên đến 335°C. Ở nhiệt độ cao này, màng liên kết độc hại của dioxin bị phá vỡ hoàn toàn, khí dung được tích trữ ngưng lọc qua các cột bông hoạt tính carbon nhằm bảo đảm hiệu suất sạch môi trường đến 99,99%."
                      data-en="Successfully deployed at Danang Airport. Contaminated muds are gathered into closed structures and heated to temperatures of 335°C. This immense heat snaps dioxin's stable chemical bonds, while emerging gas vapors are safely captured and ran through active charcoal media, achieving a 99.99% cleanliness rate."
                    >
                      {lang === "vi"
                        ? "Được áp dụng thành công tại sân bay Đà Nẵng. Đất ô nhiễm được gom tụ vào lò nung gia nhiệt kín đạt ngưỡng cao lên đến 335°C. Ở nhiệt độ cao này, màng liên kết độc hại của dioxin bị phá vỡ hoàn toàn, khí dung được tích trữ ngưng lọc qua các cột bông hoạt tính carbon nhằm bảo đảm hiệu suất sạch môi trường đến 99,99%."
                        : "Successfully deployed at Danang Airport. Contaminated muds are gathered into closed structures and heated to temperatures of 335°C. This immense heat snaps dioxin's stable chemical bonds, while emerging gas vapors are safely captured and ran through active charcoal media, achieving a 99.99% cleanliness rate."}
                    </p>
                  </div>

                  {/* Tech 2 */}
                  <div className="p-5 bg-black/50 border border-neutral-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-5 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-[10px] font-semibold">2</span>
                      <h4 className="font-semibold text-white text-sm" data-vi="Hợp Lực Phân Hủy Sinh Học (Bioremediation)" data-en="Harnessing Bioremediation">
                        {lang === "vi" ? "Hợp Lực Phân Hủy Sinh Học (Bioremediation)" : "Harnessing Bioremediation"}
                      </h4>
                    </div>
                    <p 
                      className="text-xs text-neutral-400 font-light leading-relaxed"
                      data-vi="Tận dụng một số chủng vi khuẩn dã sinh bản địa có hoạt tính phân giải chuỗi clo hữu cơ để ăn mòn tự nhiên hàm lượng dioxin tích tụ thấp tại các thảm rừng sâu, sườn thoải thoải của thung lũng dốc Trường Sơn. Phương pháp này rất thân thiện với cấu trúc đất tự sinh và tiết kiệm tài nguyên chi phí."
                      data-en="Utilizes native bacterial strains capable of feeding on organochlorine compounds, breaking down lower-intensity dioxin concentrations inside distant forest domains and river valleys along the Truong Son mountains. This biological approach is highly ecosystem-compatible and holds low upkeep costs."
                    >
                      {lang === "vi"
                        ? "Tận dụng một số chủng vi khuẩn dã sinh bản địa có hoạt tính phân giải chuỗi clo hữu cơ để ăn mòn tự nhiên hàm lượng dioxin tích tụ thấp tại các thảm rừng sâu, sườn thoải thoải của thung lũng dốc Trường Sơn. Phương pháp này rất thân thiện với cấu trúc đất tự sinh và tiết kiệm tài nguyên chi phí."
                        : "Utilizes native bacterial strains capable of feeding on organochlorine compounds, breaking down lower-intensity dioxin concentrations inside distant forest domains and river valleys along the Truong Son mountains. This biological approach is highly ecosystem-compatible and holds low upkeep costs."}
                    </p>
                  </div>

                  {/* Tech 3 */}
                  <div className="p-5 bg-black/50 border border-neutral-800 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-5 h-5 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-[10px] font-semibold">3</span>
                      <h4 className="font-semibold text-white text-sm" data-vi="Hành Lang Chôn Lấp Rào Chắn Cô Lập" data-en="Secure Landfill Isolation">
                        {lang === "vi" ? "Hành Lang Chôn Lấp Rào Chắn Cô Lập" : "Secure Landfill Isolation"}
                      </h4>
                    </div>
                    <p 
                      className="text-xs text-neutral-400 font-light leading-relaxed"
                      data-vi="Với các phạm vi ô nhiễm nằm ngoài quy chuẩn chưa đáp ứng bóc hấp nhiệt khẩn cấp, bùn trầm tích được chôn lấp tập trung dưới các rào lót bạt nhựa HDPE siêu bền bền vững chống bão sũng, xung quanh bồi đầm tường móng bê tông đúc dầy đặc để bảo lưu tuyệt đối dòng dioxin ngấm loang dòng ngầm rò rỉ."
                      data-en="For peripheral containment areas not scheduled for immediate thermal boiling, contaminated soils are locked away inside heavy-strength HDPE geomembrane cell landfills, enclosed with reinforced concrete walls to physically prevent toxic materials from leaching into aquifers."
                    >
                      {lang === "vi"
                        ? "Với các phạm vi ô nhiễm nằm ngoài quy chuẩn chưa đáp ứng bóc hấp nhiệt khẩn cấp, bùn trầm tích được chôn lấp tập trung dưới các rào lót bạt nhựa HDPE siêu bền bền vững chống bão sũng, xung quanh bồi đầm tường móng bê tông đúc dầy đặc để bảo lưu tuyệt đối dòng dioxin ngấm loang dòng ngầm rò rỉ."
                        : "For peripheral containment areas not scheduled for immediate thermal boiling, contaminated soils are locked away inside heavy-strength HDPE geomembrane cell landfills, enclosed with reinforced concrete walls to physically prevent toxic materials from leaching into aquifers."}
                    </p>
                  </div>
                </div>

                {/* Bien Hoa status update */}
                <div className="p-4 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-neutral-900/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block mb-1" data-vi="Dự án khắc phục lịch sử" data-en="Historic Remediation Megaproject">
                      {lang === "vi" ? "Dự án khắc phục lịch sử" : "Historic Remediation Megaproject"}
                    </span>
                    <h5 className="font-semibold text-white text-sm flex items-center gap-1.5" data-vi="Dự án tẩy độc điểm nóng ô nhiễm Sân Bay Biên Hòa (Đồng Nai)" data-en="Bien Hoa Airbase Dioxin Cleanup Megaproject (Dong Nai)">
                      {lang === "vi" ? "Dự án tẩy độc điểm nóng ô nhiễm Sân Bay Biên Hòa (Đồng Nai)" : "Bien Hoa Airbase Dioxin Cleanup Megaproject (Dong Nai)"}
                    </h5>
                    <p 
                      className="text-xs text-neutral-450 font-light mt-1 max-w-xl"
                      data-vi="Xúc tiến xử lý quy mô lớn hơn 500.000 mét khối bùn thổ nhưỡng ngấm ngầm dioxin ở vùng nôi phía Tây Nam. Với nguồn vốn do chính phủ phối hợp USAID tài trợ khẩn cấp, dự án dự đạt tiêu mốc tẩy sạch toàn diện trước năm 2030, hồi sinh nguồn nước và sinh quyển quanh Đồng Nai."
                      data-en="Remediating more than 500,000 cubic meters of high-density toxic soil in the main southwest zone. Sponsored jointly by the local state and USAID emergency funds, the project is scheduled to complete total decontamination before 2030, reclaiming pristine ecosystems."
                    >
                      {lang === "vi"
                        ? "Xúc tiến xử lý quy mô lớn hơn 500.000 mét khối bùn thổ nhưỡng ngấm ngầm dioxin ở vùng nôi phía Tây Nam. Với nguồn vốn do chính phủ phối hợp USAID tài trợ khẩn cấp, dự án dự đạt tiêu mốc tẩy sạch toàn diện trước năm 2030, hồi sinh nguồn nước và sinh quyển quanh Đồng Nai."
                        : "Remediating more than 500,000 cubic meters of high-density toxic soil in the main southwest zone. Sponsored jointly by the local state and USAID emergency funds, the project is scheduled to complete total decontamination before 2030, reclaiming pristine ecosystems."}
                    </p>
                  </div>
                  <div className="shrink-0 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg text-center w-full sm:w-auto">
                    <span className="text-[10px] text-neutral-500 font-mono block" data-vi="TIẾN ĐỘ THỰC HIỆN" data-en="CAMPAIGN PROGRESS">
                      {lang === "vi" ? "TIẾN ĐỘ THỰC HIỆN" : "CAMPAIGN PROGRESS"}
                    </span>
                    <span className="text-xl font-bold text-white mt-1 block">~ 42 %</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "charity" && (
              <div className="space-y-8">
                {/* Friendship & Peace home */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-sm sm:text-base md:text-xl font-body italic text-white font-semibold flex items-center gap-2 max-w-xs sm:max-w-md md:max-w-none w-full">
                      <HeartHandshake className="text-white w-5 h-5 shrink-0" />
                      <span className="leading-snug" data-vi="Những mái ấm đùm bọc nạn nhân da cam" data-en="Sanctuaries Sheltering Dioxin Victims">
                        {lang === "vi" ? "Những mái ấm đùm bọc nạn nhân da cam" : "Sanctuaries Sheltering Dioxin Victims"}
                      </span>
                    </h3>
                    <p 
                      className="text-xs md:text-sm text-neutral-300 font-light leading-relaxed"
                      data-vi="Hơn nửa thế kỷ đi qua, các nạn nhân chất độc da cam luôn nhận được sự quan tâm ấm áp của cả cộng đồng. Những ngôi nhà tình nghĩa và trung tâm chăm sóc xã hội đã trở thành mái nhà sưởi ấm ước mơ, giúp các em xoa dịu bớt khó khăn, hòa nhập với cuộc sống xã hội một cách tự sướng kiên trì."
                      data-en="For over fifty years, victims of Agent Orange have received deep care from local and international volunteers. Dedicated care facilities and community centers act as shelters that empower children to overcome severe cognitive limits and integrate into society."
                    >
                      {lang === "vi"
                        ? "Hơn nửa thế kỷ đi qua, các nạn nhân chất độc da cam luôn nhận được sự quan tâm ấm áp của cả cộng đồng. Những ngôi nhà tình nghĩa và trung tâm chăm sóc xã hội đã trở thành mái nhà sưởi ấm ước mơ, giúp các em xoa dịu bớt khó khăn, hòa nhập với cuộc sống xã hội một cách tự sướng kiên trì."
                        : "For over fifty years, victims of Agent Orange have received deep care from local and international volunteers. Dedicated care facilities and community centers act as shelters that empower children to overcome severe cognitive limits and integrate into society."}
                    </p>
                  </div>
                  <div className="lg:col-span-4 p-4 rounded-xl border border-neutral-850 bg-neutral-900/30">
                    <span className="text-[10px] font-mono text-neutral-550 uppercase block mb-1" data-vi="HOẠT ĐỘNG PHÁP LÝ" data-en="LEGAL ADVOCACY ACTIONS">
                      {lang === "vi" ? "HOẠT ĐỘNG PHÁP LÝ" : "LEGAL ADVOCACY ACTIONS"}
                    </span>
                    <h5 className="font-semibold text-white text-xs" data-vi="Cuộc Chiến Đòi Công Lý" data-en="The Battle for Justice">
                      {lang === "vi" ? "Cuộc Chiến Đòi Công Lý" : "The Battle for Justice"}
                    </h5>
                    <p 
                      className="text-[11px] text-neutral-450 font-light leading-relaxed mt-1"
                      data-vi="Hành trình đòi công lý của Hội nạn nhân da cam (VAVA) yêu cầu các công ty sản xuất hóa chất quân sự Mỹ có các động thái hỗ trợ y sỹ bồi thường và khắc phục môi trường vẫn bền bỉ thúc vững."
                      data-en="The ongoing campaign led by VAVA demands chemical suppliers to compensate victims for healthcare burdens and fund persistent environmental cleanup schemes."
                    >
                      {lang === "vi"
                        ? "Hành trình đòi công lý của Hội nạn nhân da cam (VAVA) yêu cầu các công ty sản xuất hóa chất quân sự Mỹ có các động thái hỗ trợ y sỹ bồi thường và khắc phục môi trường vẫn bền bỉ thúc vững."
                        : "The ongoing campaign led by VAVA demands chemical suppliers to compensate victims for healthcare burdens and fund persistent environmental cleanup schemes."}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Memorial Center 1 */}
                  <div className="p-5 border border-neutral-800 rounded-xl bg-black/30 text-left flex flex-col justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm mb-1" data-vi="Mái Ấm Làng Hòa Bình (Peace Villages)" data-en="Peace Villages (Làng Hòa Bình)">
                        {lang === "vi" ? "Mái Ấm Làng Hòa Bình (Peace Villages)" : "Peace Villages (Làng Hòa Bình)"}
                      </h4>
                      <p 
                        className="text-xs text-neutral-400 font-light leading-relaxed mb-3"
                        data-vi="Thành lập tại các bệnh viện nhi lớn tại Hà Nội và TP. Hồ Chí Minh. Làng là mái ấm cưu mang, dạy dỗ kỹ năng sọc đọc, tổ chức châm cứu bấm huyệt kết hợp vật lý trị liệu giúp các em khuyết tật tự lực gánh vác các kỹ năng phục vụ bản sinh thường nhật."
                        data-en="Operating inside major pediatric hospitals in Hanoi and Ho Chi Minh City. Peace Villages are warm hubs hosting medical physical therapy, physical rehabilitation, cognitive support, and essential life-skills education."
                      >
                        {lang === "vi"
                          ? "Thành lập tại các bệnh viện nhi lớn tại Hà Nội và TP. Hồ Chí Minh. Làng là mái ấm cưu mang, dạy dỗ kỹ năng sọc đọc, tổ chức châm cứu bấm huyệt kết hợp vật lý trị liệu giúp các em khuyết tật tự lực gánh vác các kỹ năng phục vụ bản sinh thường nhật."
                          : "Operating inside major pediatric hospitals in Hanoi and Ho Chi Minh City. Peace Villages are warm hubs hosting medical physical therapy, physical rehabilitation, cognitive support, and essential life-skills education."}
                      </p>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono block border-t border-neutral-900 pt-2" data-vi="Thành lập từ năm 1990 tới nay" data-en="Operational since 1990 — Present">
                      {lang === "vi" ? "Thành lập từ năm 1990 tới nay" : "Operational since 1990 — Present"}
                    </span>
                  </div>

                  {/* Memorial Center 2 */}
                  <div className="p-5 border border-neutral-800 rounded-xl bg-black/30 text-left flex flex-col justify-between">
                    <div>
                      <h4 className="font-semibold text-white text-sm mb-1" data-vi="Làng Hữu Nghị Việt Nam (Friendship Village)" data-en="Vietnam Friendship Village (Làng Hữu Nghị)">
                        {lang === "vi" ? "Làng Hữu Nghị Việt Nam (Friendship Village)" : "Vietnam Friendship Village (Làng Hữu Nghị)"}
                      </h4>
                      <p 
                        className="text-xs text-neutral-400 font-light leading-relaxed mb-3"
                        data-vi="Tọa lạc tại Vân Canh (Hà Nội), Làng Hữu nghị được thành lập dưới sự đóng góp, chung tay của hiệp hội cựu chiến binh từ nhiều nước trên thế giới, tôn vinh tinh thần hòa hợp quốc tế. Đây là nơi nuôi dưỡng, chăm sóc đời sống tinh thần và hướng nghiệp dạy nghề dệt, may, thủ công cho hàng trăm mảnh đời trẻ em da cam."
                        data-en="Located in Van Canh (Hanoi), the Friendship Village was established through joint contributions of international veteran groups, reflecting reconciliation. It provides comprehensive schooling, medical treatment, and vocational tailoring crafts."
                      >
                        {lang === "vi"
                          ? "Tọa lạc tại Vân Canh (Hà Nội), Làng Hữu nghị được thành lập dưới sự đóng góp, chung tay của hiệp hội cựu chiến binh từ nhiều nước trên thế giới, tôn vinh tinh thần hòa hợp quốc tế. Đây là nơi nuôi dưỡng, chăm sóc đời sống tinh thần và hướng nghiệp dạy nghề dệt, may, thủ công cho hàng trăm mảnh đời trẻ em da cam."
                          : "Located in Van Canh (Hanoi), the Friendship Village was established through joint contributions of international veteran groups, reflecting reconciliation. It provides comprehensive schooling, medical treatment, and vocational tailoring crafts."}
                      </p>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono block border-t border-neutral-900 pt-2" data-vi="Khởi tạo tiêu mốc từ ý niệm cố cựu binh Mỹ George Mizo" data-en="Conceived by the late US Combat Veteran George Mizo">
                      {lang === "vi" ? "Khởi tạo tiêu mốc từ ý niệm cố cựu binh Mỹ George Mizo" : "Conceived by the late US Combat Veteran George Mizo"}
                    </span>
                  </div>
                </div>

                {/* VAVA description */}
                <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-white" />
                    <h4 className="font-semibold text-white text-xs uppercase tracking-wider" data-vi="HỘI NẠN NHÂN CHẤT ĐỘC DA CAM VIỆT NAM (VAVA)" data-en="VIETNAM ASSOCIATION FOR VICTIMS OF AGENT ORANGE (VAVA)">
                      {lang === "vi" ? "HỘI NẠN NHÂN CHẤT ĐỘC DA CAM VIỆT NAM (VAVA)" : "VIETNAM ASSOCIATION FOR VICTIMS OF AGENT ORANGE (VAVA)"}
                    </h4>
                  </div>
                  <p 
                    className="text-xs text-neutral-450 font-light leading-relaxed"
                    data-vi="Được thành lập ngày 10/01/2004, Hội Nạn nhân chất độc da cam/dioxin Việt Nam (VAVA) là ngọn cờ quy tụ tiếng nói pháp lý bảo vệ quyền an sinh y tế cho nạn nhân toàn quốc. Hội đã vận động hàng ngàn tỷ đồng hỗ trợ xây dựng phòng phục hồi chức năng bán trú, tặng xe lăn, cấp học bổng nghề và hỗ trợ sửa sang nhà ở giúp các gia đình nâng cao sinh kế."
                    data-en="Founded on January 10, 2004, VAVA serves as the key domestic NGO uniting legal representation and medical assistance for victims. The group has secured hundreds of billions of VND to run daycare orthopedic centers, donate mobility aids, and award study grants."
                  >
                    {lang === "vi"
                      ? "Được thành lập ngày 10/01/2004, Hội Nạn nhân chất độc da cam/dioxin Việt Nam (VAVA) là ngọn cờ quy tụ tiếng nói pháp lý bảo vệ quyền an sinh y tế cho nạn nhân toàn quốc. Hội đã vận động hàng ngàn tỷ đồng hỗ trợ xây dựng phòng phục hồi chức năng bán trú, tặng xe lăn, cấp học bổng nghề và hỗ trợ sửa sang nhà ở giúp các gia đình nâng cao sinh kế."
                      : "Founded on January 10, 2004, VAVA serves as the key domestic NGO uniting legal representation and medical assistance for victims. The group has secured hundreds of billions of VND to run daycare orthopedic centers, donate mobility aids, and award study grants."}
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
