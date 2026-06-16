/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUp } from "lucide-react";

function MagnifierText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span
      className={`${className} inline-block origin-center select-none`}
      whileHover={{
        scale: 1.12,
        filter: "brightness(1.35)",
        textShadow: "0 0 12px rgba(255, 255, 255, 0.8)",
      }}
      transition={{
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1], // Custom slow ease-out transition
      }}
    >
      {text}
    </motion.span>
  );
}

function YearCounterLoadingScreen({ onComplete, lang }: { onComplete: () => void; lang: "vi" | "en" }) {
  const [year, setYear] = useState(2026);
  const [isPulse, setIsPulse] = useState(false);

  useEffect(() => {
    const startYear = 2026;
    const endYear = 1961;
    const duration = 1800;
    
    let animationFrameId: number;
    let startTimestamp: number | null = null;

    const delayTimer = setTimeout(() => {
      startTimestamp = performance.now();
      
      function updateCounter(timestamp: number) {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startYear - (startYear - endYear) * ease);
        
        setYear(current);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(updateCounter);
        } else {
          setIsPulse(true);
          setTimeout(() => {
            onComplete();
          }, 500);
        }
      }
      
      animationFrameId = requestAnimationFrame(updateCounter);
    }, 200);

    return () => {
      clearTimeout(delayTimer);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete]);

  return (
    <div className="w-full flex flex-col items-center justify-center text-center select-none">
      <motion.div
        animate={{
          scale: isPulse ? [1, 1.05, 1] : 1,
        }}
        transition={{
          duration: 0.4,
          ease: "easeInOut",
        }}
        className="font-syne font-extrabold italic select-none text-white tracking-tighter text-center w-full"
        style={{
          fontFamily: '"Syne", sans-serif',
          fontWeight: 800,
          fontStyle: "italic",
          fontSize: "clamp(56px, 22vw, 120px)",
          lineHeight: 1,
        }}
      >
        {year}
      </motion.div>
      {year === 1961 && (
        <motion.span
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] md:text-xs font-mono tracking-[0.2em] uppercase text-white/50 block mt-4"
          data-vi="1961 — BẮT ĐẦU CHIẾN DỊCH"
          data-en="1961 — OPERATION BEGINS"
        >
          {lang === "vi" ? "1961 — BẮT ĐẦU CHIẾN DỊCH" : "1961 — OPERATION BEGINS"}
        </motion.span>
      )}
    </div>
  );
}

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState<boolean>(false);
  const [isThreeInitialized, setIsThreeInitialized] = useState<boolean>(false);
  const [isPhone, setIsPhone] = useState<boolean>(false);
  const [lang, setLang] = useState<"vi" | "en">((): "vi" | "en" => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("lang");
      if (saved === "vi" || saved === "en") return saved;
    }
    return "vi";
  });
  const mountTimeRef = useRef<number>(Date.now());
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("lang", lang);
    (window as any).currentLang = lang;
    
    // Update all DOM elements with data-vi/data-en on language change for compatibility
    document.querySelectorAll("[data-vi]").forEach((el) => {
      const htmlEl = el as HTMLElement;
      const text = lang === "vi" ? htmlEl.dataset.vi : htmlEl.dataset.en;
      if (text !== undefined) {
        htmlEl.textContent = text;
      }
    });
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "vi" ? "en" : "vi"));
  };

  useEffect(() => {
    (window as any).toggleLang = () => {
      setLang((prev) => (prev === "vi" ? "en" : "vi"));
    };
    return () => {
      delete (window as any).toggleLang;
    };
  }, []);

  useEffect(() => {
    const checkIsPhone = () => {
      setIsPhone(window.innerWidth < 768);
    };
    checkIsPhone();
    window.addEventListener("resize", checkIsPhone);
    return () => window.removeEventListener("resize", checkIsPhone);
  }, []);

  // Scroll to top and close mobile menu on every path change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Track scroll progress for top indicator and back-to-top button
  useEffect(() => {
    let rafId: number;
    let pageElements: Element[] = [];

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        // Show button if window scroll is greater than 200px
        let isScrolledPast = window.scrollY > 200;

        // Or if any independently scrolling .page container is scrolled past 200px
        const pages = document.querySelectorAll(".page");
        pages.forEach((page) => {
          if (page.scrollTop > 200) {
            isScrolledPast = true;
          }
        });

        setShowBackToTop(isScrolledPast);
        
        const docHeight = document.documentElement.scrollHeight;
        const windHeight = window.innerHeight;
        const totalHeight = docHeight - windHeight;
        if (totalHeight > 0) {
          const progress = window.scrollY / totalHeight;
          setScrollProgress(Math.min(Math.max(progress, 0), 1));
        } else {
          setScrollProgress(0);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    // Bind scroll listener on any .page element currently present in DOM
    const bindPageEvents = () => {
      const pages = document.querySelectorAll(".page");
      pageElements = Array.from(pages);
      pageElements.forEach((page) => {
        page.addEventListener("scroll", handleScroll, { passive: true });
      });
    };

    bindPageEvents();
    // Re-verify after half a second to capture any dynamic/lazy page transitions
    const bindTimer = setTimeout(bindPageEvents, 500);
    
    // Initial and delayed checks to capture client/DOM layout shifts
    handleScroll();
    const timer = setTimeout(handleScroll, 400);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      pageElements.forEach((page) => {
        page.removeEventListener("scroll", handleScroll);
      });
      clearTimeout(timer);
      clearTimeout(bindTimer);
    };
  }, [location.pathname]);



  // Initialize Three.js Ambient Particle System
  useEffect(() => {
    let active = true;
    let animationFrameId: number;
    let renderer: any;
    let geometry: any;
    let material: any;
    let texture: any;

    const initThree = () => {
      const THREE = (window as any).THREE;
      if (!THREE) {
        if (active) setTimeout(initThree, 100);
        return;
      }

      const container = document.getElementById("three-background");
      if (!container) return;

      // Clear any prior canvas to avoid duplicate rendering on hot module refreshes
      container.innerHTML = "";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 30;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      const particleCount = 200;
      geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 60;     // X
        positions[i * 3 + 1] = (Math.random() - 0.5) * 60; // Y
        positions[i * 3 + 2] = (Math.random() - 0.5) * 40; // Z

        velocities.push(
          (Math.random() - 0.5) * 0.015,            // vx
          (Math.random() * 0.02) + 0.008,           // vy (gentle upward drift)
          (Math.random() - 0.5) * 0.015             // vz
        );
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      // Circular glowing dot textures
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 240, 200, 0.95)");
        gradient.addColorStop(0.3, "rgba(245, 158, 11, 0.55)"); // Amber color focus
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      texture = new THREE.CanvasTexture(canvas);

      material = new THREE.PointsMaterial({
        size: 0.35,
        map: texture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.55,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const animate = () => {
        if (!active) return;
        animationFrameId = requestAnimationFrame(animate);

        const positionsAttr = geometry.attributes.position;
        const array = positionsAttr.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          array[i * 3 + 1] += velocities[i * 3 + 1];
          array[i * 3] += velocities[i * 3];
          array[i * 3 + 2] += velocities[i * 3 + 2];

          // Reset particles when exceeding boundary top, creating continuous drift flow
          if (array[i * 3 + 1] > 30) {
            array[i * 3 + 1] = -30;
            array[i * 3] = (Math.random() - 0.5) * 60;
          }
        }

        positionsAttr.needsUpdate = true;
        particles.rotation.y += 0.0004;
        particles.rotation.x += 0.0002;

        renderer.render(scene, camera);
      };

      animate();

      if (active) {
        setIsThreeInitialized(true);
      }

      const handleResize = () => {
        if (!renderer || !camera) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    };

    initThree();

    return () => {
      active = false;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (renderer) renderer.dispose();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (texture) texture.dispose();
    };
  }, []);

  // Force video play and looping and set loaded states
  useEffect(() => {
    const bgVideo = document.getElementById("bg-video") as HTMLVideoElement;
    if (bgVideo && bgVideo.tagName === "VIDEO") {
      bgVideo.loop = true;
      bgVideo.muted = true;
      bgVideo.setAttribute("playsinline", "");
      bgVideo.setAttribute("muted", "");
      
      const setLoaded = () => {
        setIsVideoLoaded(true);
      };

      if (bgVideo.readyState >= 3) {
        setLoaded();
      }

      const handleEnded = () => {
        bgVideo.currentTime = 0;
        bgVideo.play().catch(() => {});
      };

      const handleTouchStart = () => {
        bgVideo.play().catch(() => {});
      };

      const handleUserInteraction = () => {
        bgVideo.play().catch(() => {});
      };

      bgVideo.addEventListener("loadeddata", setLoaded);
      bgVideo.addEventListener("canplay", setLoaded);
      bgVideo.addEventListener("ended", handleEnded);

      // Force autoplay on load
      bgVideo.play().catch(() => {
        document.addEventListener("click", handleUserInteraction, { once: true });
        document.body.addEventListener("touchstart", handleTouchStart, { once: true });
      });

      return () => {
        bgVideo.removeEventListener("loadeddata", setLoaded);
        bgVideo.removeEventListener("canplay", setLoaded);
        bgVideo.removeEventListener("ended", handleEnded);
        document.removeEventListener("click", handleUserInteraction);
        document.body.removeEventListener("touchstart", handleTouchStart);
      };
    } else {
      // If video is not found for some reason, mark as loaded to prevent locking
      setIsVideoLoaded(true);
    }
  }, []);

  // Cursor spotlight flashlight effect
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches 
      || 'ontouchstart' in window;

    if (isMobile) return;

    const overlay = document.getElementById("spotlight-overlay");
    if (!overlay) return;

    let rafId: number;
    let curX = -999;
    let curY = -999;

    const handleMouseMove = (e: MouseEvent) => {
      curX = e.clientX;
      curY = e.clientY;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        overlay.style.transition = "none";
        overlay.style.background = `
          radial-gradient(
            circle 220px at ${curX}px ${curY}px,
            rgba(0,0,0,0)    0%,
            rgba(0,0,0,0.15) 35%,
            rgba(0,0,0,0.55) 65%,
            rgba(0,0,0,0.45) 100%
          )
        `;
      });
    };

    const handleMouseLeave = () => {
      cancelAnimationFrame(rafId);
      overlay.style.transition = "background 0.6s ease";
      overlay.style.background = "rgba(0, 0, 0, 0.45)";
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // IntersectionObserver scroll reveal for all elements entering viewport smoothly
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const htmlEl = entry.target as HTMLElement;
            htmlEl.style.opacity = "1";
            htmlEl.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.08 }
    );

    // Target elements with .card, section-title, .exhibit-btn, custom paragraph blocks, etc.
    const elements = document.querySelectorAll(".card, .section-title, .exhibit-btn, p, .scroll-reveal");

    elements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = "0";
      htmlEl.style.transform = "translateY(24px)";
      htmlEl.style.transition =
        "opacity 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      htmlEl.style.willChange = "transform, opacity";
      observer.observe(htmlEl);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [location.pathname]);

  return (
    <section className="hero text-white select-none">
      {/* Seamless Minimal Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }}
            className="fixed inset-0 z-[9999] w-full h-[100dvh] overflow-hidden flex flex-col justify-center items-center px-8 bg-[#000000] box-border pointer-events-none select-none"
          >
            <YearCounterLoadingScreen onComplete={() => setIsLoading(false)} lang={lang} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS Non-Interactive Tap Interceptor Over video to prevent tap-to-fullscreen */}
      <div 
        id="video-intercept" 
        style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%", height: "100%",
          zIndex: 1,
          pointerEvents: "auto",
          background: "transparent",
          WebkitTapHighlightColor: "transparent",
        }} 
      />

      {/* Background Video or GIF for Phones */}
      {isPhone ? (
        <img
          id="bg-video"
          className="hero-bg"
          src="https://res.cloudinary.com/dkvkm4yea/image/upload/q_auto/f_auto/v1781008066/VNC-ezgif.com-video-to-gif-converter_1_qdew48.gif"
          alt="Ambient Space Background"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.95,
            pointerEvents: "none",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
          onLoad={() => setIsVideoLoaded(true)}
        />
      ) : (
        <video 
          id="bg-video"
          className="hero-bg"
          autoPlay={true}
          muted={true}
          loop={true}
          playsInline={true}
          controls={false}
          preload="auto"
          disablePictureInPicture={true}
          controlsList="nodownload nofullscreen noremoteplayback"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.95,
            pointerEvents: "none",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
          {...({
            "x-webkit-airplay": "deny",
            "webkit-playsinline": "true"
          } as any)}
        >
          <source src="https://res.cloudinary.com/dkvkm4yea/video/upload/q_100/v1780997772/VNC_prgjpw.mp4" type="video/mp4" />
        </video>
      )}

      {/* Three.js Ambient Particle Space */}
      <div 
        id="three-background" 
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none"
        }}
      />

      {/* Dark overlay on top of video and particles to keep text readable */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        background: "rgba(0, 0, 0, 0.25)",
        pointerEvents: "none",
      }}></div>

      <div id="spotlight-overlay" style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 3,
        pointerEvents: "none",
        background: "rgba(0, 0, 0, 0.45)",
        willChange: "background",
        transform: "translateZ(0)",
        isolation: "isolate",
      }}></div>

      {/* Subtle SVG tactile film grain noise overlay */}
      {!isLoading && <div className="noise-overlay" />}

      <div className="hero-content min-h-screen flex flex-col justify-between" style={{ position: "relative", zIndex: 10 }}>
        {/* Elegant Back to Top Button */}
        <button
          id="back-to-top"
          className="transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center cursor-pointer"
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 9998,
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            WebkitBackdropFilter: "blur(10px)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white",
            opacity: showBackToTop ? 1 : 0,
            pointerEvents: showBackToTop ? "auto" : "none",
            transform: showBackToTop ? "translateY(0)" : "translateY(10px)",
          }}
          onClick={() => {
            const activePage = document.querySelector('.page.active') 
              || document.querySelector('.page[style*="opacity: 1"]');
            if (activePage) {
              activePage.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Back to top"
          title={lang === "vi" ? "Cuộn lên đầu trang" : "Scroll to Top"}
        >
          <ArrowUp className="w-5 h-5 text-white transition-transform group-hover:-translate-y-0.5" />
        </button>

        {/* Shared Navbar Header */}
        <nav 
          id="navbar" 
          className={`fixed top-2 left-3 right-3 md:top-3 md:left-8 md:right-8 lg:left-12 lg:right-12 max-w-7xl mx-auto z-[1000] bg-black/45 backdrop-blur-md border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.08)] transition-all duration-300 ${
            isMobileMenuOpen 
              ? "rounded-[1.25rem] bg-black/90 backdrop-blur-2xl py-2 px-4 md:py-2.5 md:px-5" 
              : "rounded-full py-1 px-3.5 md:py-1.5 md:px-6"
          }`}
        >
          <div className="flex items-center justify-between h-9 md:h-11">
            {/* Brand Left Logo */}
            <Link to="/" className="flex items-center h-full gap-3 cursor-pointer group">
              <motion.div 
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="flex items-center justify-center text-center"
              >
                <span className="text-[10px] min-[360px]:text-[12px] sm:text-[15px] md:text-[16px] flex items-center font-semibold tracking-widest text-white font-display transition-colors">
                  <MagnifierText text="THE SILENT ARCHIVE" />
                </span>
              </motion.div>
            </Link>

            {/* Navigation Items - Hidden on mobile/tablet, visible on lg screens */}
            <div className="hidden lg:flex items-center gap-1 liquid-glass rounded-full p-1 border border-neutral-800/40">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-1.5 text-xs font-medium font-body transition-all rounded-full nav-item ${
                    isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
                  }`
                }
                data-vi="Trang Chủ"
                data-en="Home"
              >
                <MagnifierText text={lang === "vi" ? "Trang Chủ" : "Home"} />
              </NavLink>
              <NavLink
                to="/boi-canh-lich-su"
                className={({ isActive }) =>
                  `px-4 py-1.5 text-xs font-medium font-body transition-all rounded-full nav-item ${
                    isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
                  }`
                }
                data-vi="Bối Cảnh Lịch Sử"
                data-en="Historical Context"
              >
                <MagnifierText text={lang === "vi" ? "Bối Cảnh Lịch Sử" : "Historical Context"} />
              </NavLink>
              <NavLink
                to="/trien-lam-di-vat"
                className={({ isActive }) =>
                  `px-4 py-1.5 text-xs font-medium font-body transition-all rounded-full nav-item ${
                    isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
                  }`
                }
                data-vi="Triển Lãm Di Vật"
                data-en="Exhibits"
              >
                <MagnifierText text={lang === "vi" ? "Triển Lãm Di Vật" : "Exhibits"} />
              </NavLink>
              <NavLink
                to="/hau-qua-tuong-niem"
                className={({ isActive }) =>
                  `px-4 py-1.5 text-xs font-medium font-body transition-all rounded-full nav-item ${
                    isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white"
                  }`
                }
                data-vi="Hậu Quả & Tưởng Niệm"
                data-en="Memorial"
              >
                <MagnifierText text={lang === "vi" ? "Hậu Quả & Tưởng Niệm" : "Memorial"} />
              </NavLink>
            </div>

            {/* Right side controls: Button + Hamburger Toggle */}
            <div className="flex items-center justify-center h-full gap-3">
              {/* Language toggle button - structured exactly as user requested */}
              <button 
                className="lang-toggle" 
                onClick={toggleLang}
                aria-label="Toggle language"
                title="Thay đổi ngôn ngữ / Switch language"
              >
                <span className={`lang-vi ${lang === 'vi' ? 'active' : ''}`}>VI</span>
                <span className="lang-divider">·</span>
                <span className={`lang-en ${lang === 'en' ? 'active' : ''}`}>EN</span>
              </button>

              <Link
                to="/hau-qua-tuong-niem"
                className="hidden lg:flex bg-white hover:bg-neutral-200 text-black font-semibold rounded-full px-4 py-1.5 text-xs items-center gap-1 whitespace-nowrap transition-all tracking-wide nav-btn"
                data-vi="Thắp Lửa Hòa Bình ✦"
                data-en="Light Peace Fire ✦"
              >
                {lang === "vi" ? "Thắp Lửa Hòa Bình ✦" : "Light Peace Fire ✦"}
              </Link>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer nav-btn"
                aria-label="Toggle menu"
              >
                <div className="flex items-center justify-center w-full h-full pointer-events-none">
                  {isMobileMenuOpen ? (
                    <X className="w-4 h-4 md:w-[18px] md:h-[18px] pointer-events-none" />
                  ) : (
                    <Menu className="w-4 h-4 md:w-[18px] md:h-[18px] pointer-events-none" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Animating Mobile Menu Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="lg:hidden w-full overflow-hidden mt-2"
              >
                <div className="px-0 py-4 flex flex-col gap-3 text-left">
                  <span 
                    className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-0.5"
                    data-vi="Mục Lục Triển Lãm"
                    data-en="Exhibition Table of Contents"
                  >
                    {lang === "vi" ? "Mục Lục Triển Lãm" : "Exhibition Table of Contents"}
                  </span>
                  
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `text-base font-body tracking-wide transition-all py-1.5 border-b border-neutral-900 nav-item ${
                        isActive ? "text-white font-medium pl-2" : "text-neutral-400 hover:text-white"
                      }`
                    }
                    data-vi="Trang Chủ"
                    data-en="Home"
                  >
                    {lang === "vi" ? "Trang Chủ" : "Home"}
                  </NavLink>
                  
                  <NavLink
                    to="/boi-canh-lich-su"
                    className={({ isActive }) =>
                      `text-base font-body tracking-wide transition-all py-1.5 border-b border-neutral-900 nav-item ${
                        isActive ? "text-white font-medium pl-2" : "text-neutral-400 hover:text-white"
                      }`
                    }
                    data-vi="Bối Cảnh Lịch Sử"
                    data-en="Historical Context"
                  >
                    {lang === "vi" ? "Bối Cảnh Lịch Sử" : "Historical Context"}
                  </NavLink>

                  <NavLink
                    to="/trien-lam-di-vat"
                    className={({ isActive }) =>
                      `text-base font-body tracking-wide transition-all py-1.5 border-b border-neutral-900 nav-item ${
                        isActive ? "text-white font-medium pl-2" : "text-neutral-400 hover:text-white"
                      }`
                    }
                    data-vi="Triển Lãm Di Vật"
                    data-en="Exhibits"
                  >
                    {lang === "vi" ? "Triển Lãm Di Vật" : "Exhibits"}
                  </NavLink>

                  <NavLink
                    to="/hau-qua-tuong-niem"
                    className={({ isActive }) =>
                      `text-base font-body tracking-wide transition-all py-1.5 border-b border-neutral-900 nav-item ${
                        isActive ? "text-white font-medium pl-2" : "text-neutral-400 hover:text-white"
                      }`
                    }
                    data-vi="Hậu Quả & Tưởng Niệm"
                    data-en="Memorial"
                  >
                    {lang === "vi" ? "Hậu Quả & Tưởng Niệm" : "Memorial"}
                  </NavLink>

                  <Link
                    to="/hau-qua-tuong-niem"
                    className="mt-2 w-full bg-white text-black font-semibold flex items-center justify-center text-center rounded-full py-2 text-xs tracking-wider uppercase transition-all duration-300 hover:bg-neutral-200 nav-btn"
                    data-vi="Thắp Lửa Hòa Bình ✦"
                    data-en="Light Peace Fire ✦"
                  >
                    {lang === "vi" ? "Thắp Lửa Hòa Bình ✦" : "Light Peace Fire ✦"}
                  </Link>
                  
                  <div className="mt-1 flex items-center justify-between text-[10px] text-neutral-500 font-mono">
                    <span>THE SILENT ARCHIVE</span>
                    <span>VNC104 • FPT UNIVERSITY</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll Progress Indicator Bar */}
          <div 
            className="absolute bottom-1 left-6 right-6 h-[1.5px] rounded-full bg-gradient-to-r from-amber-600 via-orange-500 to-white/90"
            style={{
              width: "auto",
              transform: `scaleX(${scrollProgress})`,
              transformOrigin: "left",
              transition: "transform 0.12s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              boxShadow: scrollProgress > 0 ? "0 0 10px rgba(245, 158, 11, 0.7)" : "none",
              opacity: scrollProgress > 0.01 ? 1 : 0,
              willChange: "transform, opacity",
            }}
          />
        </nav>

        {/* Main Content Area (renders active route page with lang context) */}
        <main className="relative z-10 flex-grow w-full">
          <Outlet context={{ lang }} />
        </main>

        {/* Shared Footer */}
        <footer className="relative z-10 my-6 p-5 md:py-[20px] md:px-[40px] rounded-2xl bg-black/35 backdrop-blur-md border border-white/5 shadow-[0_12px_40px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] text-xs text-neutral-500 text-center flex flex-row items-center justify-between gap-4 mt-auto max-w-7xl mx-auto w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)] box-border">
          <div 
            className="text-[11px] md:text-xs"
            data-vi="© The Silent Archive - Triển lãm Kỹ thuật số Chất Độc Màu Da Cam"
            data-en="© The Silent Archive - Digital Agent Orange Exhibition"
          >
            {lang === "vi" 
              ? "© The Silent Archive - Triển lãm Kỹ thuật số Chất Độc Màu Da Cam" 
              : "© The Silent Archive - Digital Agent Orange Exhibition"}
          </div>
          <div className="flex flex-wrap justify-center gap-4 font-mono text-[10.5px] md:text-xs text-neutral-400">
            <span>FPT University</span>
            <span>VNC104</span>
            <span 
              className="text-neutral-500"
              data-vi="Hình ảnh được cung cấp từ Bảo tàng Chứng tích chiến tranh"
              data-en="Images provided by War Remnants Museum"
            >
              {lang === "vi" 
                ? "Hình ảnh được cung cấp từ Bảo tàng Chứng tích chiến tranh" 
                : "Images provided by War Remnants Museum"}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
