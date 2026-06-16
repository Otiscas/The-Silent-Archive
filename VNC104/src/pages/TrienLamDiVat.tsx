/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { artifactsData } from "../data/staticData";
import { Artifact } from "../types";
import { playSoftClick } from "../utils/audioSynth";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { useOutletContext } from "react-router-dom";

const catTranslations: Record<string, string> = {
  "Tất cả": "All",
  "CHỨNG TÍCH CHIẾN TRANH": "War Remnants",
  "VŨ KHÍ & TRANG BỊ CHIẾN TRANH": "Weapons & War Equipment",
  "ẢNH TƯ LIỆU": "Documentary Photos"
};

const artifactTranslations: Record<string, Partial<Artifact>> = {
  drum: {
    name: "Agent Orange Awareness Flag Model",
    category: "WAR REMNANTS",
    shortDesc: "A poignant testament to the devastating consequences of chemical warfare in Vietnam (1961–1971), connected with the victims' battle for justice.",
    fullDesc: "The Agent Orange Awareness Flag Model on display at the War Remnants Museum is a moving testament to the catastrophic consequences of chemical warfare in Vietnam. Its history is tied to the long struggles for justice by millions of Vietnamese victims and US veterans exposed to dioxin since the late 20th century. The exhibit uses two orange stripes to recreate the painted bands on the chemical drums used by the US military, combined with a bare, dead tree and the phrase 'Dioxin Kills'. The work urges global synergy to ease this multi-generational pain.",
    origin: "War Remnants Museum",
    historicalQuote: "A powerful piece calling out the crimes of ecocide while honoring the resilient spirit of victims overcoming disability."
  },
  mask: {
    name: "Piece of Chemical Container",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "Direct visual proof of specialized containers used by the US military to store and transport chemical defoliants dropped on Vietnamese soil.",
    fullDesc: "This artifact was recovered from former US military bases or spraying yards during the Vietnam War (1961–1971). It stands as undeniable, tactile evidence of the industrial logistics used to store and distribute massive amounts of Agent Orange and other chemical weapons. This piece remains a solemn reminder of ecological degradation and long-lasting genetic disasters.",
    origin: "Former US military logistics camp",
    historicalQuote: "Undeniable visual evidence showing the storage and distribution methods of chemical weapons during the war."
  },
  twig: {
    name: "Demanding Justice",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "A photo of Major General Tran Ngoc Tho visiting children affected by chemical weapons, symbolizing the legal struggle for victims' rights.",
    fullDesc: "Captured around 2010, this photograph depicts Major General Tran Ngoc Tho — Chairman of the Ho Chi Minh Association for Victims of Agent Orange/Dioxin — comforting children with severe physical and mental deformities from dioxin exposure. The image highlights the poignant contrast between infant innocence and a veteran's steadfast determination, serving as a globe-reaching emblem of hope, resilience, and the pursuit of justice.",
    origin: "Museum Archives",
    historicalQuote: "An expressive contrast between children born with severe impairments and the unyielding defense of a combat veteran."
  },
  diary: {
    name: "Carved Wooden Headboard",
    category: "WAR REMNANTS",
    shortDesc: "Handcrafted early 20th-century wooden headboard reflecting the class disparity inside colonial Vietnam — a unique societal backdrop during wartime.",
    fullDesc: "Dating back to the early 20th century (French colonial era), this headboard was meticulously hand-carved from rare wood by master craftsmen. It documents the lavish lifestyle enjoyed by wealthy landlords and colonial elites. The contrast between such opulent furnishings and the extreme poverty of Vietnamese rural peasants reflects the severe social inequalities that existed during periods of national conflict.",
    origin: "French Colonial Era Bourgeoisie",
    historicalQuote: "The sharp contrast between elite carvings and peasant suffering mirrors a deep-rooted historical class divide."
  },
  hammock: {
    name: "66mm M72 Rocket Cartridge",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "A 66mm rocket ammunition designed for the US-made light anti-tank weapon System M72 LAW, widely deployed from 1963 in the Vietnam War.",
    fullDesc: "This 66mm rocket cartridge was paired with the M72 Light Anti-Tank Weapon (LAW) system developed in the US and introduced to combat in 1963. Configured as a single-use tool, this rocket cartridge highlights the rapid technological scales and firepower of tactical weaponry used in escalations of the war, illustrating decadal devastation.",
    origin: "Manufactured in the USA",
    historicalQuote: "A light anti-tank rocket launcher deployed heavily by US forces since 1963, representing the peak of tactical infantry weapon scaling."
  },
  photo: {
    name: "A Smile Behind Old Bars",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "An archival photograph of Nguyen Thi Men, a second-generation Agent Orange victim, capturing her innocent smile from inside a protective wooden playpen.",
    fullDesc: "Showcasing 21-year-old Nguyen Thi Men from Thai Binh, who suffered from severe neurological impairments and behavior issues from birth due to her combat-veteran father's dioxin exposure. The wooden playpen acts as a physical cage contrasting with her pure, child-like smile, raising deep human questions about civilian suffering and the legal rights of second-generation war victims globally.",
    origin: "Thai Binh Province, Vietnam",
    historicalQuote: "The confinement of the wooden cage stands in tragic contrast with the girl's innocent smile — a striking indictment of chemical weapons."
  },
  soil_sample: {
    name: "The Smile Message",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "A simple moment of motherly love — 8-year-old Do Duc Duyen playing with his mother in Quang Tri in 2004, a symbol of hope overcoming birth defects.",
    fullDesc: "This photograph captures young Do Duc Duyen, an 8-year-old with congenital mobility deformities, sharing a warm morning laugh with his mother, Huong, in Quang Tri in 2004. This radiant portrait of maternal affection illustrates the invincible human soul, showing how patience, family care, and optimistic joy can shine through the worst physical setbacks of dioxin's genetic shadow.",
    origin: "Quang Tri Province, Vietnam",
    historicalQuote: "An innocent smile combined with motherly tenderness delivers a powerful message about the strength of hope and resilience."
  },
  soldier_canteen: {
    name: "The Orange Chemical Drum",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "From barrels like this, millions of liters of defoliant were sprayed, denuding massive forests and impacting populations for generations.",
    fullDesc: "This orange-striped steel drum is identical to the active containers used by the US army and chemical companies to supply Agent Orange to military airports in Vietnam. This actual drum represents the immense volume of hazardous defoliant dispersed during the war, symbolizing environmental ecocide, toxic soil contamination, and a biological disaster across rural generations.",
    origin: "US Chemical Contractors",
    historicalQuote: "From these heavy steel barrels, millions of liters of highly toxic weedkiller were spread, leaving a chemical legacy that persists today."
  },
  medical_needle: {
    name: "Rebirth from the Dead Soil",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "Panorama of the Dioxin remediation site at Bien Hoa Airbase — once the world's largest chemical toxic hotspot, now being resurrected meter by meter.",
    fullDesc: "A large-scale project for treating and cleaning dioxin-contaminated soil at Bien Hoa Airbase in Dong Nai Province — historically the most severe and highly concentrated post-war toxic hotspot in the world. Utilizing international standard technology, the project isolates and completely breaks down persistent dioxin molecules in the ground, gradually restoring a healthy natural environment, rehabilitating the ecological landscape, and ensuring safety for future generations.",
    origin: "Bien Hoa Airbase, Dong Nai Province",
    historicalQuote: "Uprooting dioxin hotspots is a journey of returning greenery and peaceful vitality to every single inch of our homeland."
  },
  veteran_badge: {
    name: "Bleached Cemetery Amidst the Jungle",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "The devastating landscape at Krong Pac — ancient trees stripped of life, leaving only bleached, bone-white trunks amidst the dark swamps of the Central Highlands.",
    fullDesc: "A black-and-white documentary photograph exposing the desolate landscape of Krong Pac district, east of Buon Ma Thuot, which suffered devastating chemical defoliant operations. Giant ancient trees, stripped of life, stand as hollowed, twisted, bleached trunks resembling colossal skeletons rising from dark swampland. The brutality of ecocidal chemical spraying deeply damaged the ecosystem, leaving severe scars on both humanity and nature.",
    origin: "Krong Pac District, Dak Lak Province",
    historicalQuote: "Rotting logs writhing beneath pitch-black waters serve as silent, agonizing testaments to the chemical disaster that eradicated nature's vibrant green."
  },
  deformed_seed: {
    name: "Specimens of Stillborn Fetuses — Tu Du Hospital, 1982",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "Specimens of infants born with congenital deformities due to dioxin exposure, preserved at Tu Du Hospital in 1982 — shocking visual proof of chemical warfare.",
    fullDesc: "The photograph records specimens of fetuses with severe congenital deformities caused by dioxin poisoning, preserved at Tu Du Hospital (HCMC) in 1982 for medical research and historical evidence. It serves as one of the most shocking and heart-wrenching visual testaments of chemical warfare. These deformed infant forms preserved in glass jars stand as an irrefutable indictment against the US spraying of Agent Orange/dioxin, reflecting the profound trauma of mothers and the ruthless generational consequences suffered by the Vietnamese people.",
    origin: "Tu Du Hospital, Ho Chi Minh City",
    historicalQuote: "The images of malformed infant bodies in glass jars speak as an irrefutable indictment against Agent Orange — echoing the unimaginable suffering of Vietnamese mothers."
  },
  blu24_bomb: {
    name: "Striated Orange Bomb BLU-24 A/A",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "A parent cluster weapon carrying hundreds of small sub-bombs — its round shape and orange-yellow tone deceptively mirror an innocent fruit, yet it inflicts devastating metal fragmentation.",
    fullDesc: "Developed and widely deployed by the US military during the Vietnam War (1961–1975) as a cluster bomb containing hundreds of small bomblets. The BLU-24 'Striated Orange' bomblet, with its small spherical form and bright yellow-orange hue, sits quietly in the museum display casing. Behind this deceptive appearance resembling harmless fruit lies a ruthlessly cruel design — dispersing a high-velocity spray of razor-sharp steel fragments upon explosion to pierce and tear human flesh and livestock.",
    origin: "War Remnants Museum",
    historicalQuote: "Behind a deceptive exterior resembling a sweet, harmless fruit lies a ruthlessly cruel device — showering razor-sharp steel fragments designed to rip human flesh."
  },
  jennifer_portrait: {
    name: "Oceanic Legacy of Pain",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "Portrait of young Jennifer (2.5 years old, USA, 1982) — the daughter of a US veteran exposed to dioxin, born with a congenital right arm amputation, testifying to borderless trauma.",
    fullDesc: "This black-and-white photographic portrait documents Jennifer, a 2.5-year-old American girl in 1982, whose bright, innocent eyes contrast with a congenital absence of her lower right arm. As the daughter of a US veteran exposed to chemicals in Vietnam, her condition exposes the cross-border cruelty of chemical warfare. Her child-like smile stands in heartbreaking juxtaposition to her physical impairment, proving that the multi-generational agony does not only haunt Vietnamese victims but also impacts children of soldiers from the opposing side.",
    origin: "United States of America",
    historicalQuote: "A child's innocent smile juxtaposes tragically with physical suffering — the legacy of toxic warfare does not stop at national borders, reaching across oceans to claim innocent descendants."
  },
  gas_mask_m17: {
    name: "US Army Service Gas Mask",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "M17 gas mask issued to US troops handling tactical defoliating agents — proof of conscious awareness of toxicity while millions of Vietnamese inhaled it unprotected.",
    fullDesc: "These specialized gas masks (such as the M17 series) were supplied to US servicemen, pilots, and technical personnel during the heavy herbicide spraying operations in South Vietnam from 1961 to 1971. It represents direct physical evidence that the military command structure fully recognized the toxic and highly hazardous nature of the defoliants. Making gas mask usage mandatory for US personnel during chemical operations stands in deep contrast with the absolute lack of warning or physical protection provided to millions of Vietnamese civilians and the surrounding ecosystem.",
    origin: "Former Military Storage Facility",
    historicalQuote: "The fact that US troops were strictly commanded to wear thick gas masks during operations highlights an absolute contrast with the millions of Vietnamese civilians who took the chemical downpours completely unprotected."
  },
  brushes_Thomas: {
    name: "Brushes Instead of Rifles",
    category: "DOCUMENTARY PHOTOS",
    shortDesc: "Creative work of US veteran David Thomas (Pleiku 1969–1970) — utilizing art for self-healing, remorse, and reconciliation bridges between two former adversaries.",
    fullDesc: "The creator is David Thomas, a US veteran who served in Pleiku (Vietnam) from 1969 to 1970. His piece serves as a powerful symbol transitioning from the combat hatred and violence of war to peace and art. Depicting a painter bowing over brushes, paint palettes, and an old military backpack, it conveys profound guilt and remorse, utilizing artistic creation as a primary tool for self-healing, atonement, and weaving friendly ties between two reconciliation-seeking nations.",
    origin: "David Thomas (US Veteran)",
    historicalQuote: "The painter bowing over brushes, paint palettes, and a military rucksack communicates deep, aching regret — where artistic labor is leveraged for self-healing and bilateral atonement."
  },
  grenade_th3: {
    name: "Thermite Incendiary Grenade TH3 AN-M14",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "Thermite weapon deployed by US forces — generating heat of 2,200°C to weld metals, burn fortifications, and inflict catastrophic burns.",
    fullDesc: "Supplied and widely used by the US military in the Vietnam War (1961–1975) to destroy hardware and incinerate defensive works. It stands as solid evidence of thermite weapons being deployed for ecological and human annihilation. This hand grenade generates exceptional temperatures of around 2,200°C upon exploding, sufficient to melt steel, destroy artillery gear, and trigger deep, debilitating burns on human tissue.",
    origin: "Military Armaments Facility",
    historicalQuote: "Generating extreme temperatures of up to 2,200°C, this incendiary device could melt steel structures, obliterate defensive strongholds, and inflict deep, life-threatening thermal trauma on combatants and civilians."
  },
  grenade_cs_m7a3: {
    name: "CS Tear Gas Hand Grenade M7A3",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "CS tear agent weapon by US military — releasing concentrated choking powder causing eye irritation, temporary blindness, and suffocation to purge tunnels.",
    fullDesc: "Widely standard issue for US forces in the Vietnam War (1961–1975) to flush out guerrilla fighters from subterranean complexes. Specifying large-scale deployment of chemical irritants on the battlefield, this hand grenade discharges a highly concentrated powder, causing immediate searing eye pain, dermatitis, temporary blindness, and respiratory choking as a physical tactic.",
    origin: "Military Armaments Facility",
    historicalQuote: "Discharging an intense, thick powder upon detonation, it induces severe eye burning, acute skin irritation, temporary blindness, and choking, purging tunnels and shelters."
  },
  grenade_abc_m25a2: {
    name: "ABC-M25A2 Riot Control Grenade",
    category: "WEAPONS & WAR EQUIPMENT",
    shortDesc: "Spherical quick-fuse card grenade — dispersing immediate clouds of CS-1 agent to force tunnel evacuations before they could be thrown back.",
    fullDesc: "Leveraged extensively by US forces from the mid-1960s to neutralize guerrilla tactics in trench networks. Serving as clear material evidence of industrial chemical warfare, this spherical device is loaded with CS-1 irritant powder. Unlike the cylindrical canisters, its round shape fuses faster to burst on landing, showering the air with heavy coughing-inducing dust to purge tunnels before opponents can react or toss it back.",
    origin: "Military Armaments Facility",
    historicalQuote: "Engineered to detonate instantly upon landing, it blankets the target area with choking agent particles, forcing defenders out of shelter while rendering retaliation impossible."
  }
};

export default function TrienLamDiVat() {
  const { lang } = useOutletContext<{ lang: "vi" | "en" }>();
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ["Tất cả", ...Array.from(new Set(artifactsData.map(a => a.category).filter(Boolean)))];

  const translatedArtifacts = artifactsData.map(art => {
    const trans = artifactTranslations[art.id];
    const isVi = lang === "vi";
    return {
      ...art,
      name: isVi ? art.name : (trans?.name ?? art.name),
      gridTitle: isVi ? art.gridTitle : (trans?.name ?? art.engName ?? art.gridTitle),
      category: isVi ? art.category : (trans?.category ?? art.category),
      shortDesc: isVi ? art.shortDesc : (trans?.shortDesc ?? art.shortDesc),
      fullDesc: isVi ? art.fullDesc : (trans?.fullDesc ?? art.fullDesc),
      historicalQuote: isVi ? art.historicalQuote : (trans?.historicalQuote ?? art.historicalQuote),
      origin: isVi ? art.origin : (trans?.origin ?? art.origin),
      // For DOM-wide language scanners:
      viName: art.gridTitle || art.name,
      enName: trans?.name ?? art.engName ?? art.name,
      viShortDesc: art.shortDesc,
      enShortDesc: trans?.shortDesc ?? art.shortDesc,
      viCategory: art.category,
      enCategory: trans?.category ?? catTranslations[art.category] ?? art.category,
      viOrigin: art.origin,
      enOrigin: trans?.origin ?? art.origin,
      viHistoricalQuote: art.historicalQuote,
      enHistoricalQuote: trans?.historicalQuote ?? art.historicalQuote,
      viFullDesc: art.fullDesc,
      enFullDesc: trans?.fullDesc ?? art.fullDesc
    };
  });

  const filteredArtifacts = translatedArtifacts.filter((artifact) => {
    if (selectedCategory !== "Tất cả") {
      const originalArtifact = artifactsData.find(a => a.id === artifact.id);
      if (originalArtifact && originalArtifact.category !== selectedCategory) {
        return false;
      }
    }
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    const nameMatch = (artifact.name || "").toLowerCase().includes(query);
    const gridTitleMatch = (artifact.gridTitle || artifact.name || "").toLowerCase().includes(query);
    const descMatch = (artifact.shortDesc || "").toLowerCase().includes(query);
    const fullDescMatch = (artifact.fullDesc || "").toLowerCase().includes(query);
    const categoryMatch = (artifact.category || "").toLowerCase().includes(query);
    const originMatch = (artifact.origin || "").toLowerCase().includes(query);
    const tagMatch = (artifact.tags || []).some(t => t.toLowerCase().includes(query));
    return nameMatch || gridTitleMatch || descMatch || fullDescMatch || categoryMatch || originMatch || tagMatch;
  });

  // Sync state transitions with sound feedback
  const handleSelectArtifact = (artifact: Artifact | null) => {
    playSoftClick();
    setSelectedArtifact(artifact);
  };

  useEffect(() => {
    if (selectedArtifact) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [selectedArtifact]);

  const activeSelectedArtifactTranslated = selectedArtifact
    ? translatedArtifacts.find(a => a.id === selectedArtifact.id) || selectedArtifact
    : null;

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
          data-vi="Kỷ Vật Và Chứng Tích Lịch Sử"
          data-en="Artifacts and Historical Remnants"
        >
          {lang === "vi" ? "Kỷ Vật Và Chứng Tích Lịch Sử" : "Artifacts and Historical Remnants"}
        </h1>
        <p 
          className="text-neutral-400 font-body font-light text-sm md:text-base max-w-3xl mt-4 leading-relaxed"
          data-vi="Nơi gìn giữ những hiện vật lịch sử được sưu tầm và gìn giữ từ những năm tháng chiến tranh hóa học. Mỗi hiện vật là một câu chuyện chân thực về hậu quả chiến tranh và nghị lực vượt lên nghịch cảnh của con người Việt Nam."
          data-en="Preserving historical items recovered from years of chemical warfare. Each artifact carries a truthful narrative of conflict aftermath and the unyielding human spirit of Vietnam's people."
        >
          {lang === "vi" 
            ? "Nơi gìn giữ những hiện vật lịch sử được sưu tầm và gìn giữ từ những năm tháng chiến tranh hóa học. Mỗi hiện vật là một câu chuyện chân thực về hậu quả chiến tranh và nghị lực vượt lên nghịch cảnh của con người Việt Nam."
            : "Preserving historical items recovered from years of chemical warfare. Each artifact carries a truthful narrative of conflict aftermath and the unyielding human spirit of Vietnam's people."}
        </p>
      </div>

      {/* Main instruction strip */}
      <div className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-900 pb-4">
        <p 
          className="text-neutral-300 text-sm font-body font-light max-w-2xl"
          data-vi="Nhấp chọn một hiện vật bên dưới để xem câu chuyện lịch sử và thông tin chi tiết gắn liền với kỷ vật đó."
          data-en="Click on any artifact below to unveil its historical story and comprehensive technical features."
        >
          {lang === "vi" 
            ? "Nhấp chọn một hiện vật bên dưới để xem câu chuyện lịch sử và thông tin chi tiết gắn liền với kỷ vật đó." 
            : "Click on any artifact below to unveil its historical story and comprehensive technical features."}
        </p>
        <span 
          className="text-xs text-neutral-450 font-mono flex items-center gap-1 shrink-0"
          data-vi="Bấm vào từng thẻ để xem câu chuyện chi tiết"
          data-en="Click individual cards to read full records"
        >
          {lang === "vi" ? "Bấm vào từng thẻ để xem câu chuyện chi tiết" : "Click individual cards to read full records"}
        </span>
      </div>

      {/* Filter and Search Toggle Button */}
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Active Filters Info Summary */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-body">
          {(!isFilterOpen && (searchQuery || selectedCategory !== "Tất cả")) ? (
            <>
              <span className="text-neutral-500 font-mono" data-vi="Đang lọc:" data-en="Active filters:">
                {lang === "vi" ? "Đang lọc:" : "Active filters:"}
              </span>
              {selectedCategory !== "Tất cả" && (
                <span className="px-2.5 py-1 bg-neutral-900/80 text-white border border-neutral-800 rounded-lg font-mono">
                  {lang === "vi" ? `Thể loại: ${selectedCategory}` : `Category: ${catTranslations[selectedCategory] || selectedCategory}`}
                </span>
              )}
              {searchQuery && (
                <span className="px-2.5 py-1 bg-neutral-900/80 text-white border border-neutral-800 rounded-lg max-w-[200px] truncate font-mono">
                  {lang === "vi" ? `Từ khóa: "${searchQuery}"` : `Keyword: "${searchQuery}"`}
                </span>
              )}
              <button
                onClick={() => {
                  playSoftClick();
                  setSearchQuery("");
                  setSelectedCategory("Tất cả");
                }}
                className="text-white hover:text-neutral-300 font-mono text-[10px] uppercase tracking-wider underline cursor-pointer ml-1"
                data-vi="Xóa bộ lọc"
                data-en="Clear filters"
              >
                {lang === "vi" ? "Xóa bộ lọc" : "Clear filters"}
              </button>
            </>
          ) : (
            <span className="text-neutral-500 text-xs font-mono">
              {lang === "vi" 
                ? `Hiển thị ${filteredArtifacts.length} / ${artifactsData.length} di vật` 
                : `Showing ${filteredArtifacts.length} / ${artifactsData.length} records`}
            </span>
          )}
        </div>

        {/* Filter Trigger Button */}
        <button
          onClick={() => {
            playSoftClick();
            setIsFilterOpen(!isFilterOpen);
          }}
          className={`p-3 rounded-xl border flex items-center justify-center gap-1 transition-all duration-300 cursor-pointer ${
            isFilterOpen
              ? "bg-white border-white text-neutral-950 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              : "bg-neutral-900/40 border-neutral-850 hover:border-neutral-600 text-neutral-300 hover:text-white"
          }`}
          title={lang === "vi" ? (isFilterOpen ? "Đóng bộ lọc" : "Bộ lọc & Tìm kiếm") : (isFilterOpen ? "Close Filters" : "Filters & Search")}
          aria-label="Toggle filters"
        >
          <SlidersHorizontal className={`w-4 h-4 ${isFilterOpen ? "text-neutral-950" : "text-white"}`} />
          {(!isFilterOpen && (searchQuery || selectedCategory !== "Tất cả")) && (
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          )}
        </button>
      </div>

      {/* Filter and Search Bar Section */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden mb-8"
          >
            <div className="p-5 md:p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 backdrop-blur-md shadow-2xl flex flex-col gap-6">
              {/* Search Input Box */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                <div className="relative flex-grow max-w-xl">
                  <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-neutral-500">
                    <Search className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === "vi" 
                      ? "Tìm kiếm di vật theo tên, lý trình, từ khóa cấu tạo, mô tả..." 
                      : "Search records by name, origin, tags, description..."}
                    className="w-full pl-11 pr-10 py-3 bg-neutral-900/40 hover:bg-neutral-955 border border-neutral-800/80 focus:border-neutral-500 hover:border-neutral-700 rounded-xl text-sm text-white placeholder-neutral-500 outline-none transition-all font-body font-light"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        playSoftClick();
                        setSearchQuery("");
                      }}
                      className="absolute inset-y-0 right-3 flex items-center px-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 text-xs font-mono text-neutral-450">
                  <div className="flex items-center gap-1.5">
                    <span data-vi="Kết quả lọc:" data-en="Filtered:">
                      {lang === "vi" ? "Kết quả lọc:" : "Filtered:"}
                    </span>
                    <strong className="text-white">{filteredArtifacts.length}</strong>
                    <span className="text-neutral-700">/</span>
                    <span>{lang === "vi" ? `${artifactsData.length} di vật` : `${artifactsData.length} records`}</span>
                  </div>

                  {(searchQuery || selectedCategory !== "Tất cả") && (
                    <button
                      onClick={() => {
                        playSoftClick();
                        setSearchQuery("");
                        setSelectedCategory("Tất cả");
                      }}
                      className="text-white hover:text-neutral-300 transition-colors uppercase font-bold text-[10px] tracking-wider border-b border-white/20 hover:border-white flex items-center gap-1 cursor-pointer"
                      data-vi="Đặt lại"
                      data-en="Reset"
                    >
                      {lang === "vi" ? "Đặt lại" : "Reset"}
                    </button>
                  )}
                </div>
              </div>

              {/* Dynamic Category Selector Segment */}
              <div className="border-t border-neutral-900/60 pt-4">
                <span 
                  className="text-xs uppercase tracking-wider font-mono text-neutral-500 block mb-3"
                  data-vi="Lọc theo thể loại kỷ vật:"
                  data-en="Filter by artifact category:"
                >
                  {lang === "vi" ? "Lọc theo thể loại kỷ vật:" : "Filter by artifact category:"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          playSoftClick();
                          setSelectedCategory(cat);
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-body font-normal transition-all duration-300 cursor-pointer border ${
                          isActive
                            ? "bg-white border-white text-neutral-950 shadow-[0_0_15px_rgba(255,255,255,0.15)] font-medium"
                            : "bg-neutral-900/20 border-neutral-900 hover:border-neutral-850 hover:bg-neutral-900/40 text-neutral-400 hover:text-neutral-200"
                        }`}
                        data-vi={cat}
                        data-en={catTranslations[cat] || cat}
                      >
                        {lang === "vi" ? cat : (catTranslations[cat] || cat)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exhibits Cards Grid & Empty States */}
      {filteredArtifacts.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-neutral-900 bg-neutral-950/10 rounded-2xl max-w-xl mx-auto p-8 mb-16">
          <p 
            className="text-neutral-500 font-body text-sm font-light leading-relaxed mb-6"
            data-vi="Không tìm thấy di vật nào trùng khớp với bộ lọc hoặc từ khóa tìm kiếm của bạn. Xin vui lòng đổi từ khóa hoặc đặt lại phân loại."
            data-en="No artifacts match your selected filter options. Please try a different query or switch categories."
          >
            {lang === "vi" 
              ? "Không tìm thấy di vật nào trùng khớp với bộ lọc hoặc từ khóa tìm kiếm của bạn. Xin vui lòng đổi từ khóa hoặc đặt lại phân loại." 
              : "No artifacts match your selected filter options. Please try a different query or switch categories."}
          </p>
          <button
            onClick={() => {
              playSoftClick();
              setSearchQuery("");
              setSelectedCategory("Tất cả");
            }}
            className="px-5 py-2.5 rounded-xl border border-neutral-800 hover:border-neutral-600 bg-neutral-900 text-xs font-mono uppercase tracking-wider text-white hover:bg-neutral-800 transition-all cursor-pointer"
            data-vi="Xem tất cả di vật"
            data-en="View all exhibits"
          >
            {lang === "vi" ? "Xem tất cả di vật" : "View all exhibits"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 artifacts-grid">
          {filteredArtifacts.map((artifact) => (
            <div
              key={artifact.id}
              onClick={() => handleSelectArtifact(artifact)}
              className="group cursor-pointer liquid-glass rounded-[1.25rem] p-6 flex flex-col justify-between hover:bg-neutral-900/40 border border-neutral-900 hover:border-neutral-600 card art-card transition-all duration-350"
            >
              <div>
                {artifact.imageUrl && (
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-neutral-950 mt-4 relative group-hover:border-neutral-800 transition-all duration-300">
                    <img
                      src={artifact.imageUrl}
                      alt={artifact.name}
                      className="w-full h-full object-cover grayscale brightness-[0.85] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="mt-5 text-left">
                  <span 
                    className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider block mb-1"
                    data-vi={artifact.viCategory}
                    data-en={artifact.enCategory}
                  >
                    {artifact.category}
                  </span>
                  <h3 
                    className="font-heading font-bold text-white text-xl group-hover:text-white transition-colors tracking-normal mt-1"
                    data-vi={artifact.viName}
                    data-en={artifact.enName}
                  >
                    {artifact.gridTitle || artifact.name}
                  </h3>
                  <p 
                    className="text-xs text-neutral-450 font-body font-light leading-snug mt-2 line-clamp-3"
                    data-vi={artifact.viShortDesc}
                    data-en={artifact.enShortDesc}
                  >
                    {artifact.shortDesc}
                  </p>
                </div>
              </div>

              {/* Micro action prompt */}
              <div 
                className="mt-4 border-t border-neutral-900 pt-3 flex items-center justify-between text-[11px] text-white font-mono uppercase group-hover:text-amber-500 transition-colors duration-300"
                data-vi="Xem chi tiết"
                data-en="Read more"
              >
                <span>{lang === "vi" ? "Xem chi tiết" : "Read more"}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DETAILED EXHIBITS POPUP DIALOG MODAL */}
      {createPortal(
        <AnimatePresence>
          {activeSelectedArtifactTranslated && (
            <div 
              onClick={() => handleSelectArtifact(null)}
              className="fixed inset-0 bg-black/85 backdrop-filter backdrop-blur-md z-[2000] flex items-start md:items-center justify-center p-4 overflow-y-auto cursor-pointer"
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, filter: "blur(10px)", y: 15 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(10px)", y: -15 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="liquid-glass-strong border border-white/10 w-full max-w-2xl rounded-[1.5rem] bg-neutral-950 p-5 md:p-8 relative text-left outline-none cursor-default my-auto"
              >
                <button
                  onClick={() => handleSelectArtifact(null)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer text-xl font-medium shadow-md z-[10]"
                  title={lang === "vi" ? "Đóng" : "Close"}
                >
                  ×
                </button>

                <div className="flex flex-col gap-5">
                  <div>
                    <div className="flex items-center gap-3 mb-2 flex-wrap text-xs font-mono text-neutral-400 uppercase">
                      <span
                        data-vi={(activeSelectedArtifactTranslated as any).viCategory}
                        data-en={(activeSelectedArtifactTranslated as any).enCategory}
                      >
                        {activeSelectedArtifactTranslated.category}
                      </span>
                      <span>•</span>
                      <span 
                        className="text-neutral-500"
                        data-vi={(activeSelectedArtifactTranslated as any).viOrigin}
                        data-en={(activeSelectedArtifactTranslated as any).enOrigin}
                      >
                        {activeSelectedArtifactTranslated.origin}
                      </span>
                    </div>
                    
                    <h3 
                      className="font-heading font-bold text-white text-2xl md:text-3xl leading-snug"
                      data-vi={(activeSelectedArtifactTranslated as any).viName}
                      data-en={(activeSelectedArtifactTranslated as any).enName}
                    >
                      {activeSelectedArtifactTranslated.name}
                    </h3>
                    <p className="text-xs text-neutral-500 italic mt-1 font-body">
                      {activeSelectedArtifactTranslated.engName}
                    </p>
                  </div>

                  {activeSelectedArtifactTranslated.imageUrl && (
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-neutral-900 bg-neutral-950">
                      <img
                        src={activeSelectedArtifactTranslated.imageUrl}
                        alt={activeSelectedArtifactTranslated.name}
                        className="w-full h-full object-cover grayscale brightness-95 hover:grayscale-0 hover:brightness-100 transition-all duration-500 ease-out"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Historical quote banner */}
                  <div 
                    className="border-l-[3px] border-neutral-400 pl-4 py-1.5 bg-neutral-900/40 italic text-sm text-neutral-300 font-body leading-relaxed"
                    data-vi={(activeSelectedArtifactTranslated as any).viHistoricalQuote}
                    data-en={(activeSelectedArtifactTranslated as any).enHistoricalQuote}
                  >
                    {activeSelectedArtifactTranslated.historicalQuote}
                  </div>

                  {/* Explanation text */}
                  <div className="text-neutral-300 text-sm font-body font-light leading-relaxed">
                    <h4 
                      className="text-xs uppercase font-body text-neutral-450 mb-1"
                      data-vi="Ý NGHĨA VÀ LỊCH SỬ HIỆN VẬT:"
                      data-en="MEANING AND HISTORY OF EXHIBIT:"
                    >
                      {lang === "vi" ? "Ý NGHĨA VÀ LỊCH SỬ HIỆN VẬT:" : "MEANING AND HISTORY OF EXHIBIT:"}
                    </h4>
                    <p
                      data-vi={(activeSelectedArtifactTranslated as any).viFullDesc}
                      data-en={(activeSelectedArtifactTranslated as any).enFullDesc}
                    >
                      {activeSelectedArtifactTranslated.fullDesc}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.div>
  );
}
