/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Link, useOutletContext } from "react-router-dom";

export default function Home() {
  const { lang } = useOutletContext<{ lang: "vi" | "en" }>();

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.22,
      },
    },
  };

  const itemVariants = {
    initial: { 
      opacity: 0, 
      y: 28
    },
    animate: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 1.4, 
        ease: [0.25, 1, 0.5, 1] // Elegant ease-out expo style curve
      }
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="relative w-full min-h-[100dvh] flex flex-col justify-center items-center px-4 pt-24 pb-12 md:pt-32 md:pb-16"
      style={{ scrollMarginTop: 0 }}
    >
      <motion.div 
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative z-10 flex flex-col justify-center items-center text-center max-w-5xl mx-auto w-full"
      >
        
        {/* Main title */}
        <motion.h1
          variants={itemVariants}
          whileHover={{
            scale: 1.018,
          }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1], // Gentle, human ease-out curve mimicking fluid light growth
          }}
          className="font-heading text-white text-center mb-6 sm:mb-8 select-none cursor-default hero-title font-black"
          style={{
            fontSize: "clamp(2.5rem, 11vw, 10rem)",
            letterSpacing: "-0.04em",
            fontFamily: '"Be Vietnam Pro", sans-serif',
            lineHeight: "0.9",
          }}
        >
          THE SILENT ARCHIVE
        </motion.h1>

        {/* Description text */}
        <motion.div
          variants={itemVariants}
          className="max-w-[780px] text-center mb-8 sm:mb-12 leading-relaxed font-body font-light text-sm md:text-base text-neutral-200 px-4 md:px-0"
          data-vi="Chất độc màu da cam (Agent Orange) là mật danh dùng để chỉ một loại hóa chất diệt thực vật có chứa lượng lớn tạp chất dioxin (TCDD). Đây là một trong những độc chất nguy hại nhất đối với sức khỏe con người và hệ sinh thái tự nhiên từng được ghi nhận trong lịch sử."
          data-en="Agent Orange is the codename for a herbicidal chemical containing high amounts of dioxin (TCDD). This remains one of the most toxic synthetic chemicals to human health and natural ecosystems ever recorded in history."
        >
          {lang === "vi" ? (
            <>
              <strong className="text-white font-bold">Chất độc màu da cam (Agent Orange)</strong> là mật danh dùng để chỉ một loại hóa chất diệt thực vật có chứa lượng lớn tạp chất <strong className="text-white font-bold">dioxin (TCDD)</strong>. Đây là một trong những độc chất nguy hại nhất đối với sức khỏe con người và hệ sinh thái tự nhiên từng được ghi nhận trong lịch sử.
            </>
          ) : (
            <>
              <strong className="text-white font-bold">Agent Orange</strong> is the codename for a herbicidal chemical containing high amounts of <strong className="text-white font-bold">dioxin (TCDD)</strong>. This remains one of the most toxic synthetic chemicals to human health and natural ecosystems ever recorded in history.
            </>
          )}
        </motion.div>

        {/* Two buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center sm:gap-4 w-full px-4 sm:px-0"
        >
          <Link
            to="/boi-canh-lich-su"
            className="border border-white text-white hover:bg-white hover:text-black font-semibold transition-all text-[11px] sm:text-xs tracking-wider uppercase flex items-center justify-center cursor-pointer duration-300 cta-btn w-[240px] h-11 sm:h-12 text-center px-4 mb-[19px] sm:mb-0 leading-none"
            style={{
              borderRadius: "999px",
            }}
            data-vi="Xem tiến trình lịch sử"
            data-en="Explore Timeline"
          >
            {lang === "vi" ? "Xem tiến trình lịch sử" : "Explore Timeline"}
          </Link>
          <Link
            to="/trien-lam-di-vat"
            className="border border-white text-white hover:bg-white hover:text-black font-semibold transition-all text-[11px] sm:text-xs tracking-wider uppercase flex items-center justify-center cursor-pointer duration-300 cta-btn w-[240px] h-11 sm:h-12 text-center px-4 leading-none"
            style={{
              borderRadius: "999px",
            }}
            data-vi="Khám phá hiện vật lịch sử"
            data-en="Explore Artifacts"
          >
            {lang === "vi" ? "Khám phá hiện vật lịch sử" : "Explore Artifacts"}
          </Link>
        </motion.div>

      </motion.div>
    </motion.section>
  );
}
