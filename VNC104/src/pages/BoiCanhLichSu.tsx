/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { timelineData } from "../data/staticData";
import { useOutletContext } from "react-router-dom";
// @ts-ignore
import historicalMapImg from "../assets/images/regenerated_image_1780929783158.jpg";

const timelineTranslations: Record<number, { title: string; sub: string; desc: string }> = {
  1961: {
    title: "First Field Test of Military Chemical Herbicides",
    sub: "Initiation of the US military's chemical defoliation program",
    desc: "The United States government approves the field testing of herbicidal chemicals in South Vietnam. On August 10, 1961, the first spraying mission is carried out along Highway 14 (Kon Tum province), starting a decade-long chemical campaign that caused massive destruction of the biosphere."
  },
  1965: {
    title: "Expansion to Large-Scale Chemical Spraying",
    sub: "Systematic, widespread dispersion of high-concentration chemicals",
    desc: "The campaign enters a phase of systematic, large-scale spraying. Toxic substances like Agent Orange, contaminated with the highly hazardous impurity 2,3,7,8-TCDD (Dioxin), are sprayed extensively over upstream forests and transportation corridors to destroy natural canopies."
  },
  1968: {
    title: "Peak Period of Chemical Spraying Campaign",
    sub: "Maximum chemical volume dispersed along the Truong Son Range",
    desc: "The period from 1967 to 1969 records the highest frequency and density of chemical defoliant dispersion. Millions of liters of toxic chemicals are dropped on the Truong Son Range, the Mekong Delta, and coastal mangrove forests, fundamentally altering protective forest ecosystems."
  },
  1971: {
    title: "Suspension of defoliant spraying operations",
    sub: "Cancellation of tactical military spraying flights",
    desc: "Faced with serious warnings and biological research showing birth defects in experiments, the United States halts the use of Agent Orange in 1970 and officially terminates all defoliant spraying operations under Operation Ranch Hand in 1971."
  },
  1980: {
    title: "Establishment of the Investigation Commission",
    sub: "Acquiring clinical data to advocate for war victims",
    desc: "Vietnam establishes the National Committee for Investigation of the Consequences of Chemical War (Committee 10-80) in 1980 to conduct epidemiological research and document evidence. This serves as the scientific foundation for legal efforts to seek civil accountability."
  },
  2018: {
    title: "Completion of Dioxin Remediation at Da Nang Airport",
    sub: "Successful high-tech thermal desorption projects",
    desc: "The Ministry of National Defence of Vietnam, in partnership with USAID, successfully completes the In-Pile Thermal Desorption (IPTD) treatment of over 90,000 cubic meters of dioxin-contaminated soil at Da Nang Airport, while initiating a larger clean-up project at Bien Hoa Airport."
  }
};

export default function BoiCanhLichSu() {
  const { lang } = useOutletContext<{ lang: "vi" | "en" }>();
  const [activeTimelineYear, setActiveTimelineYear] = useState<number>(0);

  // Key Agent Orange spraying zones for the interactive map
  const sprayingHotspots = [
    {
      id: "danang",
      name: lang === "vi" ? "Sân bay dã chiến Đà Nẵng" : "Da Nang Airbase",
      region: lang === "vi" ? "Miền Trung" : "Central Vietnam",
      description: lang === "vi" 
        ? "Từng là một trong những điểm lưu trữ và trung chuyển chất độc hóa học chính trong chiến dịch rải độc dọc dải Trường Sơn. Dự án xử lý và tẩy độc tại đây đã hoàn thành vào năm 2018."
        : "Once a major hub for storing and transferring chemical weapons during spraying operations. Soil remediation was completed in 2018.",
      coordinates: { x: "55%", y: "42%" },
      severity: lang === "vi" ? "Đã hoàn thành tẩy độc năm 2018" : "Remediation completed in 2018"
    },
    {
      id: "phucat",
      name: lang === "vi" ? "Sân bay Phù Cát (Bình Định)" : "Phu Cat Airbase (Binh Dinh)",
      region: lang === "vi" ? "Nam Trung Bộ" : "South-Central",
      description: lang === "vi"
        ? "Điểm đóng quân, trung chuyển dữ liệu và nạp chất độc hóa học đầu tiên phục vụ chiến dịch khai hoang, phát quang khu vực Tây Nguyên và miền trung Tây Nguyên."
        : "Military operations center and chemical compound loading site for defoliating the Central Highlands region.",
      coordinates: { x: "58%", y: "54%" },
      severity: lang === "vi" ? "Nhiễm độc cao" : "Highly contaminated"
    },
    {
      id: "sathay",
      name: lang === "vi" ? "Cánh rừng già Sa Thầy (Kon Tum)" : "Sa Thay Valley Rangeland (Kon Tum)",
      region: lang === "vi" ? "Tây Nguyên" : "Central Highlands",
      description: lang === "vi"
        ? "Vùng thung lũng chịu ảnh hưởng nặng nề bởi nhiều đợt rải độc liên tiếp làm xơ xác hệ thực vật, khiến diện tích rừng nguyên sinh lớn bị hủy hoại nghiêm trọng."
        : "Valley lands severely hit by recurring waves of deforestation, leaving major chunks of virgin jungles in ruins.",
      coordinates: { x: "47%", y: "60%" },
      severity: lang === "vi" ? "Suy thoái sinh thái nặng" : "Severe ecological degradation"
    },
    {
      id: "bienhoa",
      name: lang === "vi" ? "Sân bay quân sự Biên Hòa" : "Bien Hoa Airbase",
      region: lang === "vi" ? "Đông Nam Bộ" : "Southeastern Region",
      description: lang === "vi"
        ? "Được đánh giá là điểm nóng ô nhiễm dioxin lớn nhất Việt Nam với khối lượng đất đá nhiễm độc nghiêm trọng, từng là căn cứ cất cánh chính của nhiều chuyến bay phun rải."
        : "Ranked as the single largest dioxin hotspot in Vietnam containing massive volumes of polluted soil, previously serving as a launching pad for spraying missions.",
      coordinates: { x: "38%", y: "80%" },
      severity: lang === "vi" ? "Cực kỳ nghiêm trọng (Đang xử lý tẩy độc)" : "Extremely Severe (Under physical remediation)"
    },
    {
      id: "mada",
      name: lang === "vi" ? "Vùng rừng Mã Đà (Đồng Nai)" : "Ma Da Canopy (Dong Nai)",
      region: lang === "vi" ? "Đông Nam Bộ" : "Southeastern Region",
      description: lang === "vi"
        ? "Vùng chiến khu lịch sử chịu ảnh hưởng bởi các lượt phun rải chất diệt cỏ diện rộng từ các chuyến bay quân sự, tàn phá nghiêm trọng môi trường sống tự nhiên."
        : "Historic tactical jungle affected by extensive herbicide operations, disrupting local food chains and forestry.",
      coordinates: { x: "43%", y: "77%" },
      severity: lang === "vi" ? "Phơi nhiễm diện rộng" : "Widespread Exposure"
    },
    {
      id: "vinhmoc",
      name: lang === "vi" ? "Vĩ tuyến 17 & Địa đạo Vịnh Mốc" : "DMZ 17th Parallel & Vinh Moc Tunnels",
      region: lang === "vi" ? "Quảng Trị" : "Quang Tri",
      description: lang === "vi"
        ? "Khu vực chịu ảnh hưởng phun rải dày đặc nhằm chia cắt giao liên. Nạn nhân và chiến sĩ tại đây phải sử dụng các mặt nạ tự chế thô sơ để sinh tồn dưới hầm hào."
        : "Densely sprayed DMZ zone aimed at severing defensive lines. Soldiers and citizens had to craft manual charcoal filters to breathe inside trenches.",
      coordinates: { x: "51%", y: "30%" },
      severity: lang === "vi" ? "Dày đặc dọc vĩ tuyến" : "Heavily targeted"
    }
  ];

  const currentTimelineData = timelineData[activeTimelineYear];
  const translatedTimeline = timelineTranslations[currentTimelineData.year];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-24 md:pt-32 pb-16 text-left"
      style={{ scrollMarginTop: 0 }}
    >
      {/* Page Header */}
      <div className="mb-12">
        <h1 
          className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight max-w-4xl page-header-title"
          data-vi="Chiến Dịch Hóa Học Và Tiến Trình Lịch Sử"
          data-en="Chemical Operations and Historical Timeline"
        >
          {lang === "vi" ? "Chiến Dịch Hóa Học Và Tiến Trình Lịch Sử" : "Chemical Operations and Historical Timeline"}
        </h1>
        <p 
          className="text-neutral-400 font-body font-light text-sm md:text-base max-w-3xl mt-4 leading-relaxed"
          data-vi="Tổng hợp dữ liệu và tiến trình lịch sử về cuộc chiến tranh hóa học, hành trình tàn phá hệ sinh thái tự nhiên và di hại nghiêm trọng đối với sức khỏe của con người Việt Nam."
          data-en="Summary of historical data and timelines regarding chemical warfare, its devastating impact on natural ecosystems, and long-lasting genetic harm to the Vietnamese people."
        >
          {lang === "vi" 
            ? "Tổng hợp dữ liệu và tiến trình lịch sử về cuộc chiến tranh hóa học, hành trình tàn phá hệ sinh thái tự nhiên và di hại nghiêm trọng đối với sức khỏe của con người Việt Nam."
            : "Summary of historical data and timelines regarding chemical warfare, its devastating impact on natural ecosystems, and long-lasting genetic harm to the Vietnamese people."}
        </p>
      </div>

      {/* Lược sử Timeline section compiled in page */}
      <div className="w-full mb-16 text-left">
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6 border-b border-neutral-800 pb-3">
          <h3 
            className="text-sm sm:text-base md:text-lg font-heading font-bold text-white tracking-wider uppercase max-w-xs sm:max-w-md md:max-w-none w-full"
            data-vi="TIẾN TRÌNH LỊCH SỬ CHẤT ĐỘC DA CAM (TIMELINE DIỄN BIẾN)"
            data-en="AGENT ORANGE HISTORICAL PROGRESS (TIMELINE)"
          >
            {lang === "vi" ? "TIẾN TRÌNH LỊCH SỬ CHẤT ĐỘC DA CAM (TIMELINE DIỄN BIẾN)" : "AGENT ORANGE HISTORICAL PROGRESS (TIMELINE)"}
          </h3>
          <span 
            className="text-xs text-neutral-500 font-mono hidden md:inline ml-auto hover:text-white transition-colors whitespace-nowrap"
            data-vi="* Nhấp chọn từng dấu mốc để đọc chi tiết diễn biến lịch sử"
            data-en="* Click on each milestone to view detailed historical events"
          >
            {lang === "vi" ? "* Nhấp chọn từng dấu mốc để đọc chi tiết diễn biến lịch sử" : "* Click on each milestone to view detailed historical events"}
          </span>
        </div>

        {/* Quick Click Year Row */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 md:gap-4 mb-4">
          {timelineData.map((item, index) => (
            <button
              key={item.year}
              onClick={() => setActiveTimelineYear(index)}
              className={`py-2 px-1 text-center rounded-[0.5rem] transition-all duration-300 font-mono text-sm md:text-lg font-bold border cursor-pointer ${
                activeTimelineYear === index
                  ? "bg-white text-black border-neutral-300 shadow-md transform -translate-y-0.5"
                  : "bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700"
              }`}
            >
              {item.year}
            </button>
          ))}
        </div>

        {/* Active Year Details Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTimelineYear}
            initial={{ opacity: 0, filter: "blur(6px)", y: 10 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(6px)", y: -10 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="liquid-glass border border-neutral-800/80 p-6 rounded-[1.25rem] flex flex-col md:flex-row gap-6 items-start hover:border-white/20 card bg-neutral-900/10"
          >
            <div className="md:w-1/4 shrink-0 text-left border-b md:border-b-0 md:border-r border-neutral-800 pb-3 md:pb-0 md:pr-4">
              <div 
                className="text-2xl md:text-3xl font-heading font-bold text-white leading-none"
                data-vi={`Mốc ${currentTimelineData.year}`}
                data-en={`Milestone ${currentTimelineData.year}`}
              >
                {lang === "vi" ? `Mốc ${currentTimelineData.year}` : `Milestone ${currentTimelineData.year}`}
              </div>
              <div 
                className="text-[11px] text-neutral-400 uppercase font-mono mt-2 tracking-wider"
                data-vi={currentTimelineData.sub}
                data-en={translatedTimeline ? translatedTimeline.sub : currentTimelineData.sub}
              >
                {lang === "vi" ? currentTimelineData.sub : (translatedTimeline ? translatedTimeline.sub : currentTimelineData.sub)}
              </div>
            </div>

            <div className="flex-1">
              <h4 
                className="text-lg font-semibold text-white mb-2 font-body"
                data-vi={currentTimelineData.title}
                data-en={translatedTimeline ? translatedTimeline.title : currentTimelineData.title}
              >
                {lang === "vi" ? currentTimelineData.title : (translatedTimeline ? translatedTimeline.title : currentTimelineData.title)}
              </h4>
              <p 
                className="text-sm font-body font-light text-neutral-300 leading-relaxed"
                data-vi={currentTimelineData.desc}
                data-en={translatedTimeline ? translatedTimeline.desc : currentTimelineData.desc}
              >
                {lang === "vi" ? currentTimelineData.desc : (translatedTimeline ? translatedTimeline.desc : currentTimelineData.desc)}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid: Operation Ranch Hand Details & Agents Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-12">
        {/* Left narrative block */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-neutral-300 font-body">
          <div className="liquid-glass border border-white/10 p-6 rounded-[1.25rem] bg-neutral-900/30 card">
            <h3 
              className="text-lg font-heading font-bold text-white mb-3"
              data-vi="Về chiến dịch Operation Ranch Hand"
              data-en="About Operation Ranch Hand"
            >
              {lang === "vi" ? "Về chiến dịch Operation Ranch Hand" : "About Operation Ranch Hand"}
            </h3>
            <p 
              className="text-sm font-light leading-relaxed mb-4"
              data-vi="Với mục tiêu phát quang rừng rậm, làm mất nơi ẩn náu và ngăn chặn các tuyến đường vận tải, chi viện Bắc - Nam dưới những cánh rừng già Trường Sơn rậm rạp, quân đội Mỹ đã quyết định triển khai một cuộc chiến hóa học trên quy mô chưa từng có trong lịch sử thế giới."
              data-en="With the objective of defoliating dense forests, destroying cover, and blocking transport corridors along the Truong Son Range, the US military launched a chemical warfare campaign on an unprecedented scale in world history."
            >
              {lang === "vi" 
                ? "Với mục tiêu phát quang rừng rậm, làm mất nơi ẩn náu và ngăn chặn các tuyến đường vận tải, chi viện Bắc - Nam dưới những cánh rừng già Trường Sơn rậm rạp, quân đội Mỹ đã quyết định triển khai một cuộc chiến hóa học trên quy mô chưa từng có trong lịch sử thế giới." 
                : "With the objective of defoliating dense forests, destroying cover, and blocking transport corridors along the Truong Son Range, the US military launched a chemical warfare campaign on an unprecedented scale in world history."}
            </p>
            <p 
              className="text-sm font-light leading-relaxed"
              data-vi="Thông qua chiến dịch Operation Ranch Hand, các máy bay quân sự chuyên dụng như C-123 được cải tiến hệ thống vòi phun áp lực lớn để thực hiện rải hóa chất diệt cỏ rụng lá cây. Lượng độc tố cực mạnh này sau khi rải xuống đã hủy hoại cả một dải rừng sinh quyển, thảm thực vật tự nhiên lẫn nguồn hoa màu nông nghiệp phục vụ đời sống bà con nhân dân."
              data-en="Under Operation Ranch Hand, military aircraft such as C-123s equipped with high-pressure nozzles sprayed toxic defoliants. These highly potent toxins destroyed entire ecological biomes, natural vegetation, and essential agricultural crops."
            >
              {lang === "vi" 
                ? "Thông qua chiến dịch Operation Ranch Hand, các máy bay quân sự chuyên dụng như C-123 được cải tiến hệ thống vòi phun áp lực lớn để thực hiện rải hóa chất diệt cỏ rụng lá cây. Lượng độc tố cực mạnh này sau khi rải xuống đã hủy hoại cả một dải rừng sinh quyển, thảm thực vật tự nhiên lẫn nguồn hoa màu nông nghiệp phục vụ đời sống bà con nhân dân." 
                : "Under Operation Ranch Hand, military aircraft such as C-123s equipped with high-pressure nozzles sprayed toxic defoliants. These highly potent toxins destroyed entire ecological biomes, natural vegetation, and essential agricultural crops."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40">
              <span 
                className="text-neutral-200 font-semibold block text-sm mb-1"
                data-vi="Quy mô rải thực địa:"
                data-en="Field Operations Scale:"
              >
                {lang === "vi" ? "Quy mô rải thực địa:" : "Field Operations Scale:"}
              </span>
              <p 
                className="text-xs font-light text-neutral-400"
                data-vi="Khoảng 76,9 triệu lít chất độc hóa học (gần 20 triệu ga-lăng) đã được phun rải xuống khoảng 20% tổng diện tích thảm phủ rừng miền Nam Việt Nam (theo nghiên cứu của nhóm Stellman et al., Tạp chí Nature, 2003)."
                data-en="Approximately 76.9 million liters (nearly 20 million gallons) of chemical herbicides were sprayed over 20% of South Vietnam's forest area (Stellman et al., Nature, 2003)."
              >
                {lang === "vi" 
                  ? "Khoảng 76,9 triệu lít chất độc hóa học (gần 20 triệu ga-lăng) đã được phun rải xuống khoảng 20% tổng diện tích thảm phủ rừng miền Nam Việt Nam (theo nghiên cứu của nhóm Stellman et al., Tạp chí Nature, 2003)." 
                  : "Approximately 76.9 million liters (nearly 20 million gallons) of chemical herbicides were sprayed over 20% of South Vietnam's forest area (Stellman et al., Nature, 2003)."}
              </p>
            </div>
            <div className="p-5 border border-neutral-800/80 rounded-xl bg-black/40">
              <span 
                className="text-neutral-200 font-semibold block text-sm mb-1"
                data-vi="Dư lượng độc lực hệ sinh thái:"
                data-en="Ecosystem Toxicity Residuals:"
              >
                {lang === "vi" ? "Dư lượng độc lực hệ sinh thái:" : "Ecosystem Toxicity Residuals:"}
              </span>
              <p 
                className="text-xs font-light text-neutral-400"
                data-vi="Nồng độ độc chất dioxin tồn lưu đo được vượt hàng nghìn lần giới hạn an toàn quy chuẩn đối với sinh cảnh rừng và sức khỏe con người (theo Viện Hàn lâm Khoa học Quốc gia Hoa Kỳ - NAS, 1974)."
                data-en="Measured residual dioxin concentrations exceeded safe limits by thousands of times for forest biomes and human health (National Academy of Sciences - NAS, 1974)."
              >
                {lang === "vi" 
                  ? "Nồng độ độc chất dioxin tồn lưu đo được vượt hàng nghìn lần giới hạn an toàn quy chuẩn đối với sinh cảnh rừng và sức khỏe con người (theo Viện Hàn lâm Khoa học Quốc gia Hoa Kỳ - NAS, 1974)." 
                  : "Measured residual dioxin concentrations exceeded safe limits by thousands of times for forest biomes and human health (National Academy of Sciences - NAS, 1974)."}
              </p>
            </div>
          </div>
        </div>

        {/* Right side: Agents breakups */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="liquid-glass p-6 rounded-[1.25rem] border border-neutral-800 text-left bg-neutral-900/20 card">
            <h4 
              className="text-sm font-semibold tracking-wider text-neutral-400 mb-4 font-body"
              data-vi="CÁC LOẠI HÓA CHẤT PHUN RẢI CHÍNH:"
              data-en="PRIMARY SPRAYED CHEMICALS:"
            >
              {lang === "vi" ? "CÁC LOẠI HÓA CHẤT PHUN RẢI CHÍNH:" : "PRIMARY SPRAYED CHEMICALS:"}
            </h4>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between border-b border-neutral-850 pb-3">
                <div className="max-w-[70%]">
                  <span 
                    className="text-white font-semibold font-body text-sm block"
                    data-vi="CHẤT DA CAM (Agent Orange)"
                    data-en="AGENT ORANGE"
                  >
                    {lang === "vi" ? "CHẤT DA CAM (Agent Orange)" : "AGENT ORANGE"}
                  </span>
                  <p 
                    className="text-[11px] text-neutral-500 mt-0.5"
                    data-vi="Hợp chất diệt cỏ chứa axit 2,4-D và 2,4,5-T bị nhiễm tạp chất siêu độc tính 2,3,7,8-TCDD (Dioxin)."
                    data-en="A defoliation compound of 2,4-D and 2,4,5-T acids contaminated with the highly toxic impurity 2,3,7,8-TCDD (Dioxin)."
                  >
                    {lang === "vi" 
                      ? "Hợp chất diệt cỏ chứa axit 2,4-D và 2,4,5-T bị nhiễm tạp chất siêu độc tính 2,3,7,8-TCDD (Dioxin)." 
                      : "A defoliation compound of 2,4-D and 2,4,5-T acids contaminated with the highly toxic impurity 2,3,7,8-TCDD (Dioxin)."}
                  </p>
                </div>
                <span 
                  className="text-xs bg-white/10 text-white py-1 px-2.5 rounded-full font-mono shrink-0"
                  data-vi="Chiếm 60%"
                  data-en="60% share"
                >
                  {lang === "vi" ? "Chiếm 60%" : "60% share"}
                </span>
              </div>

              <div className="flex items-start justify-between border-b border-neutral-850 pb-3">
                <div className="max-w-[70%]">
                  <span 
                    className="text-neutral-300 font-semibold font-body text-sm block"
                    data-vi="Chất Trắng (Agent White)"
                    data-en="Agent White"
                  >
                    {lang === "vi" ? "Chất Trắng (Agent White)" : "Agent White"}
                  </span>
                  <p 
                    className="text-[11px] text-neutral-500 mt-0.5"
                    data-vi="Được rải nhằm phát quang các loại cây lá rộng và rừng thường xanh nhiệt đới."
                    data-en="Sprayed to clear broadleaf trees and tropical rainforests."
                  >
                    {lang === "vi" 
                      ? "Được rải nhằm phát quang các loại cây lá rộng và rừng thường xanh nhiệt đới." 
                      : "Sprayed to clear broadleaf trees and tropical rainforests."}
                  </p>
                </div>
                <span 
                  className="text-xs bg-neutral-800 text-neutral-400 py-1 px-2.5 rounded-full font-mono shrink-0"
                  data-vi="Chiếm 27%"
                  data-en="27% share"
                >
                  {lang === "vi" ? "Chiếm 27%" : "27% share"}
                </span>
              </div>

              <div className="flex items-start justify-between">
                <div className="max-w-[70%]">
                  <span 
                    className="text-neutral-300 font-semibold font-body text-sm block"
                    data-vi="Chất Xanh (Agent Blue)"
                    data-en="Agent Blue"
                  >
                    {lang === "vi" ? "Chất Xanh (Agent Blue)" : "Agent Blue"}
                  </span>
                  <p 
                    className="text-[11px] text-neutral-500 mt-0.5"
                    data-vi="Hóa chất chứa hợp chất cacodylat hữu cơ được rải chủ yếu chống hoa màu và lúa nước."
                    data-en="An organic arsenical compound sprayed primarily to destroy food crops and wet rice."
                  >
                    {lang === "vi" 
                      ? "Hóa chất chứa hợp chất cacodylat hữu cơ được rải chủ yếu chống hoa màu và lúa nước." 
                      : "An organic arsenical compound sprayed primarily to destroy food crops and wet rice."}
                  </p>
                </div>
                <span 
                  className="text-xs bg-neutral-800 text-neutral-400 py-1 px-2.5 rounded-full font-mono shrink-0"
                  data-vi="Chiếm 11%"
                  data-en="11% share"
                >
                  {lang === "vi" ? "Chiếm 11%" : "11% share"}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 flex items-start gap-3 bg-black/40">
            <div 
              className="text-xs leading-relaxed font-light text-neutral-400"
              data-vi="Ghi chú lịch sử: Chiến dịch Ranch Hand là hoạt động sử dụng chất diệt cỏ có quy mô lớn nhất và kéo dài nhất trong lịch sử, tàn phá nghiêm trọng môi trường sinh quyển tự nhiên của dải đất Việt Nam."
              data-en="Historical Note: Operation Ranch Hand was the largest and longest defoliating campaign in history, causing severe, permanent damage to the natural biospheres of Vietnam."
            >
              {lang === "vi" ? (
                <>
                  <strong>Ghi chú lịch sử:</strong> Chiến dịch Ranch Hand là hoạt động sử dụng chất diệt cỏ có quy mô lớn nhất và kéo dài nhất trong lịch sử, tàn phá nghiêm trọng môi trường sinh quyển tự nhiên của dải đất Việt Nam.
                </>
              ) : (
                <>
                  <strong>Historical Note:</strong> Operation Ranch Hand was the largest and longest defoliating campaign in history, causing severe, permanent damage to the natural biospheres of Vietnam.
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Hotspot Map */}
      <div className="my-16">
        <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6 border-b border-neutral-800 pb-3">
          <h3 
            className="text-sm sm:text-base md:text-lg font-heading font-bold text-white tracking-wider uppercase max-w-xs sm:max-w-md md:max-w-none w-full"
            data-vi="BẢN ĐỒ RẢI CHẤT ĐỘC HOÁ HỌC (ĐIỂM NÓNG DIOXIN)"
            data-en="CHEMICAL WEAPONS SPRAYING MAP (DIOXIN HOTSPOTS)"
          >
            {lang === "vi" ? "BẢN ĐỒ RẢI CHẤT ĐỘC HOÁ HỌC (ĐIỂM NÓNG DIOXIN)" : "CHEMICAL WEAPONS SPRAYING MAP (DIOXIN HOTSPOTS)"}
          </h3>
          <span 
            className="text-xs text-neutral-500 font-mono hidden md:inline ml-auto hover:text-white transition-colors whitespace-nowrap"
            data-vi="* Các trọng điểm ô nhiễm và phơi nhiễm cần nỗ lực khắc phục làm sạch"
            data-en="* Major hotspots and exposure zones requiring remediation and clean-up efforts"
          >
            {lang === "vi" ? "* Các trọng điểm ô nhiễm và phơi nhiễm cần nỗ lực khắc phục làm sạch" : "* Major hotspots and exposure zones requiring remediation and clean-up efforts"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-neutral-900/20 rounded-[1.5rem] border border-neutral-800 p-6 md:p-8">
          
          {/* Vietnam map graphic representation */}
          <div className="lg:col-span-6 relative flex items-center justify-center p-0.5 bg-neutral-950/40 rounded-xl border border-neutral-900 overflow-hidden h-[300px] sm:h-[420px] md:h-[525px] group">
            <img 
              src={historicalMapImg} 
              alt="Bản đồ rải chất độc hoá học" 
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            {/* Absolute overlay scrim to deepen bottom text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
          </div>

          {/* Narrative detail column */}
          <div className="lg:col-span-6 h-[400px] sm:h-[450px] md:h-[525px] text-left">
            <div className="liquid-glass border border-white p-6 rounded-xl bg-black/45 h-full flex flex-col">
              <span 
                className="text-[10px] font-mono uppercase text-white tracking-widest font-semibold block mb-2"
                data-vi="Hậu quả phơi nhiễm"
                data-en="Exposure Consequences"
              >
                {lang === "vi" ? "Hậu quả phơi nhiễm" : "Exposure Consequences"}
              </span>
              <h4 
                className="font-body italic text-white text-xl font-semibold leading-tight mb-3"
                data-vi="Các vùng trọng điểm ô nhiễm lịch sử"
                data-en="Historical Hotspots & Containment"
              >
                {lang === "vi" ? "Các vùng trọng điểm ô nhiễm lịch sử" : "Historical Hotspots & Containment"}
              </h4>
              
              {/* Scrollable inner container */}
              <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar space-y-4">
                <p 
                  className="text-xs font-body font-light text-white leading-relaxed"
                  data-vi="Các đợt khảo sát dịch tễ học và đo đạc sinh địa chất đã vạch rõ các căn cứ quân sự cũ đóng vai trò là điểm nóng lưu huỳnh ô nhiễm nặng. Lượng dioxin thấm sâu vào trầm tích đất lòng hồ, ao nước dã chiến đã ảnh hưởng dai dẳng suốt nửa thế kỷ qua."
                  data-en="Epidemiological and geologic surveys clearly showed that former military bases act as severe hotspots. Toxic dioxins that penetrated lakebeds and ponds have persisted for half a century."
                >
                  {lang === "vi" 
                    ? "Các đợt khảo sát dịch tễ học và đo đạc sinh địa chất đã vạch rõ các căn cứ quân sự cũ đóng vai trò là điểm nóng lưu huỳnh ô nhiễm nặng. Lượng dioxin thấm sâu vào trầm tích đất lòng hồ, ao nước dã chiến đã ảnh hưởng dai dẳng suốt nửa thế kỷ qua." 
                    : "Epidemiological and geologic surveys clearly showed that former military bases act as severe hotspots. Toxic dioxins that penetrated lakebeds and ponds have persisted for half a century."}
                </p>
                
                <div className="h-px bg-neutral-900" />
                
                <div className="space-y-4 text-xs font-body font-light text-white">
                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Hạ lưu Đông Nam Bộ & Sân bay Biên Hòa"
                      data-en="Southeastern Region & Bien Hoa Airbase"
                    >
                      {lang === "vi" ? "Hạ lưu Đông Nam Bộ & Sân bay Biên Hòa" : "Southeastern Region & Bien Hoa Airbase"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Sân bay Biên Hòa từng là nơi lưu chứa và trung chuyển khối lượng chất độc hóa học vô cùng lớn (xấp xỉ 60% tổng các phi vụ rải). Với số lượng bùn đất nhiễm dioxin cao, nơi đây là điểm nóng ô nhiễm lớn và phức tạp nhất, đe dọa trực tiếp tới môi trường và an toàn nguồn sinh hoạt ở các vùng lân cận lưu vực sông Đồng Nai rộng lớn."
                      data-en="Bien Hoa Airbase served as the primary storage and handling hub for toxic chemicals (approx. 60% of all spraying missions). Containing massive volumes of contaminated soil, it remains the largest and most complex hotspot, directly threatening surrounding communities in the Dong Nai River basin."
                    >
                      {lang === "vi" 
                        ? "Sân bay Biên Hòa từng là nơi lưu chứa và trung chuyển khối lượng chất độc hóa học vô cùng lớn (xấp xỉ 60% tổng các phi vụ rải). Với số lượng bùn đất nhiễm dioxin cao, nơi đây là điểm nóng ô nhiễm lớn và phức tạp nhất, đe dọa trực tiếp tới môi trường và an toàn nguồn sinh hoạt ở các vùng lân cận lưu vực sông Đồng Nai rộng lớn." 
                        : "Bien Hoa Airbase served as the primary storage and handling hub for toxic chemicals (approx. 60% of all spraying missions). Containing massive volumes of contaminated soil, it remains the largest and most complex hotspot, directly threatening surrounding communities in the Dong Nai River basin."}
                    </p>
                  </div>

                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Cực Nam Trung Bộ & Sân bay Đà Nẵng"
                      data-en="South-Central Region & Da Nang Airport"
                    >
                      {lang === "vi" ? "Cực Nam Trung Bộ & Sân bay Đà Nẵng" : "South-Central Region & Da Nang Airport"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Sân bay Đà Nẵng từng là nơi lưu trữ và xúc rửa chất diệt cỏ phục vụ cho hoạt động phun rải dọc dải Trường Sơn. Dưới sự hợp tác hiệu quả giữa Việt Nam và quốc tế, dự án tẩy độc đất và khôi phục môi trường toàn diện tại đây đã hoàn thành xuất sắc vào năm 2018."
                      data-en="Da Nang Airport stored and washed herbicide containers used in spraying operations. Through successful cooperation, the comprehensive soil decontamination and restoration project was successfully completed in 2018."
                    >
                      {lang === "vi" 
                        ? "Sân bay Đà Nẵng từng là nơi lưu trữ và xúc rửa chất diệt cỏ phục vụ cho hoạt động phun rải dọc dải Trường Sơn. Dưới sự hợp tác hiệu quả giữa Việt Nam và quốc tế, dự án tẩy độc đất và khôi phục môi trường toàn diện tại đây đã hoàn thành xuất sắc vào năm 2018." 
                        : "Da Nang Airport stored and washed herbicide containers used in spraying operations. Through successful cooperation, the comprehensive soil decontamination and restoration project was successfully completed in 2018."}
                    </p>
                  </div>

                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Sa Thầy & Tây Nguyên đại ngàn"
                      data-en="Sa Thay Valley & Central Highlands"
                    >
                      {lang === "vi" ? "Sa Thầy & Tây Nguyên đại ngàn" : "Sa Thay Valley & Central Highlands"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Nằm kề biên giới, Sa Thầy hứng chịu hàng loạt phi vụ phun rải hóa chất liều mạng cực cao nhằm phát quang thảm rừng. Việc cây cối rụng lá chết hàng loạt không chỉ đảo lộn hệ sinh học tự nhiên của hoang dã mà còn làm rạn nứt nguồn sinh kế, nếp sinh hoạt đời thường của đồng bào bản địa Tây Nguyên."
                      data-en="Near the border, Sa Thay suffered intense herbicidal sprayings to strip forest canopies. The mass destruction of trees disrupted wildlife biomes and fractured the livelihoods of the indigenous Central Highlands clans."
                    >
                      {lang === "vi" 
                        ? "Nằm kề biên giới, Sa Thầy hứng chịu hàng loạt phi vụ phun rải hóa chất liều mạng cực cao nhằm phát quang thảm rừng. Việc cây cối rụng lá chết hàng loạt không chỉ đảo lộn hệ sinh học tự nhiên của hoang dã mà còn làm rạn nứt nguồn sinh kế, nếp sinh hoạt đời thường của đồng bào bản địa Tây Nguyên." 
                        : "Near the border, Sa Thay suffered intense herbicidal sprayings to strip forest canopies. The mass destruction of trees disrupted wildlife biomes and fractured the livelihoods of the indigenous Central Highlands clans."}
                    </p>
                  </div>

                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Vĩ tuyến 17 & Quảng Trị kiên cường"
                      data-en="Demilitarized Zone & Resilient Quang Tri"
                    >
                      {lang === "vi" ? "Vĩ tuyến 17 & Quảng Trị kiên cường" : "Demilitarized Zone & Resilient Quang Tri"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Quanh tuyến vĩ tuyến 17 và vùng đồi núi Quảng Trị, các đợt rải độc chất diễn ra dày đặc nhằm chia cắt giao liên chi viện tiếp tế. Người lính và bà con địa phương khi ấy buộc phải thích ứng bằng mọi giải pháp thủ công như chưng cất lọc nước qua cát và than củi để sinh tồn dưới lán hầm tự chế."
                      data-en="Around the DMZ and hills of Quang Tri, heavy spraying was used to disrupt logistics. Soldiers and citizens had to invent filters utilizing sand and charcoal to secure water under makeshift bunkers."
                    >
                      {lang === "vi" 
                        ? "Quanh tuyến vĩ tuyến 17 và vùng đồi núi Quảng Trị, các đợt rải độc chất diễn ra dày đặc nhằm chia cắt giao liên chi viện tiếp tế. Người lính và bà con địa phương khi ấy buộc phải thích ứng bằng mọi giải pháp thủ công như chưng cất lọc nước qua cát và than củi để sinh tồn dưới lán hầm tự chế." 
                        : "Around the DMZ and hills of Quang Tri, heavy spraying was used to disrupt logistics. Soldiers and citizens had to invent filters utilizing sand and charcoal to secure water under makeshift bunkers."}
                    </p>
                  </div>

                  <div className="h-px bg-neutral-905" />

                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Rừng sác Cần Giờ & Đồng bằng Sông Cửu Long"
                      data-en="Can Gio Mangrove & Mekong Delta"
                    >
                      {lang === "vi" ? "Rừng sác Cần Giờ & Đồng bằng Sông Cửu Long" : "Can Gio Mangrove & Mekong Delta"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Những cánh rừng ngập mặn tại miền Nam vốn là vành đai sinh cảnh tự nhiên bao quanh khu chiến khu giải phóng, nay bị rải hóa chất phá hủy nặng nề hơn 150.000 héc-ta. Việc ăn mòn sinh thái thảm thực vật này gây sụp đổ hệ thủy sinh dạo ven sác sông lạch, đòi hỏi nỗ lực phục hồi rừng ngập mặn suốt nhiều thập kỷ hòa bình."
                      data-en="Southern mangrove forests that of natural buffers around bases were destroyed over some 150,000 hectares. This ecological collapse degraded local aquatic environments, requiring restoration work enduring over several decades."
                    >
                      {lang === "vi" 
                        ? "Những cánh rừng ngập mặn tại miền Nam vốn là vành đai sinh cảnh tự nhiên bao quanh khu chiến khu giải phóng, nay bị rải hóa chất phá hủy nặng nề hơn 150.000 héc-ta. Việc ăn mòn sinh thái thảm thực vật này gây sụp đổ hệ thủy sinh dạo ven sác sông lạch, đòi hỏi nỗ lực phục hồi rừng ngập mặn suốt nhiều thập kỷ hòa bình." 
                        : "Southern mangrove forests that of natural buffers around bases were destroyed over some 150,000 hectares. This ecological collapse degraded local aquatic environments, requiring restoration work enduring over several decades."}
                    </p>
                  </div>

                  <div>
                    <h5 
                      className="font-semibold text-white mb-1"
                      data-vi="Thung lũng A Lưới & Sân bay dã chiến A So"
                      data-en="A Luoi Valley & A So Airfield"
                    >
                      {lang === "vi" ? "Thung lũng A Lưới & Sân bay dã chiến A So" : "A Luoi Valley & A So Airfield"}
                    </h5>
                    <p 
                      className="leading-relaxed text-white/90"
                      data-vi="Nằm tại khu vực miền núi hẹp biên giới Thừa Thiên Huế, thung lũng dốc A Lưới là nơi hứng chịu lượng chất độc tích tụ vô cùng lớn. Địa hình kín khiến chất độc dễ tích tụ chảy dạt theo khe nguồn dồi dào, ngấm thầm vào đời sống của các đồng bào dân tộc ít người sinh sống quanh chân sườn núi."
                      data-en="Located in the narrow mountain pass of Thua Thiên Hue, the A Luoi Valley acted as a sink for toxic chemicals. The enclosed terrain caused chemicals to accumulate and seep into water sources, affecting ethnic minority villages of the valleys."
                    >
                      {lang === "vi" 
                        ? "Nằm tại khu vực miền núi hẹp biên giới Thừa Thiên Huế, thung lũng dốc A Lưới là nơi hứng chịu lượng chất độc tích tụ vô cùng lớn. Địa hình kín khiến chất độc dễ tích tụ chảy dạt theo khe nguồn dồi dào, ngấm thầm vào đời sống của các đồng bào dân tộc ít người sinh sống quanh chân sườn núi." 
                        : "Located in the narrow mountain pass of Thua Thiên Hue, the A Luoi Valley acted as a sink for toxic chemicals. The enclosed terrain caused chemicals to accumulate and seep into water sources, affecting ethnic minority villages of the valleys."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
