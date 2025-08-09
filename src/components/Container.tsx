import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn, scrollTo } from "@/lib/utils";
import Footer from "@/components/Footer";
import { useRouter } from "next/router";
import Preloader from "@/components/Preloader";

type ContainerProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
};

type NavProps = {
  text: string;
  href: string;
  i: number;
  isActive?: boolean;
};

const navLinks = [
  { href: "#home", text: "Home" },
  { href: "#about", text: "About" },
  { href: "#experience", text: "Experience" },
  { href: "#projects", text: "Projects" },
  { href: "#certifications", text: "Certifications" },
  { href: "#services", text: "Services" },
];

function handleClick(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
  const href = e.currentTarget.getAttribute("href");

  if (href && href.startsWith("#")) {
    e.preventDefault();
    const section = document.querySelector(href);
    scrollTo(section);
  }
}

function NavItem(props: NavProps) {
  return (
    <motion.a
      href={props.href}
      onClick={handleClick}
      className={cn(
        "relative px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-300 hover:text-white",
        props.isActive && "text-white"
      )}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {props.text}
      {props.isActive && (
        <motion.div
          className="absolute inset-0 bg-white/10 rounded-full -z-10"
          layoutId="activeNav"
          initial={false}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 30
          }}
        />
      )}
    </motion.a>
  );
}

export default function Container(props: ContainerProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>("#home");

  const { children, ...customMeta } = props;
  const router = useRouter();
  const meta = {
    title: "Souvik Bagchi",
    description: `Aspiring Data Scientist and Software Engineer pursuing B.Tech CSE (Data Science). Remote Lab Tester at Samsung Electronics. Member of NVIDIA & GitHub Developer Programs.`,
    image: "/assets/logo.webp",
    type: "website",
    ...customMeta,
  };

  // Handle scroll for navbar background and active section detection
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollTop = window.scrollY;
          setIsScrolled(currentScrollTop > 50);
          
          // Detect active section
          const sections = navLinks.map(link => link.href);
          const currentSection = sections.find(section => {
            const element = document.querySelector(section);
            if (element) {
              const rect = element.getBoundingClientRect();
              return rect.top <= 100 && rect.bottom >= 100;
            }
            return false;
          });
          
          if (currentSection) {
            setActiveSection(currentSection);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // preloader effect
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      window.scrollTo(0, 0);
    }, 2000);
  }, []);

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="robots" content="follow, index" />
        <meta name="theme-color" content="#7B82FE" />
        <meta content={meta.description} name="description" />
        <meta
          property="og:url"
          content={`https://www.souvikbagchi.social${router.asPath}`}
        />
        <link
          rel="canonical"
          href={`https://www.souvikbagchi.social${router.asPath}`}
        />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Souvik Bagchi" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="Souvik Bagchi" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        
        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
        <link rel="shortcut icon" href="/favicon.ico?v=2" />
        
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </Head>
      
      {/* Desktop Logo Pill - Positioned to align with main content */}
      <motion.div
        className="fixed top-6 left-0 right-0 z-50 hidden sm:block pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 30,
          delay: 0.2
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className={cn(
              "inline-block px-5 py-3 rounded-full backdrop-blur-md border border-white/10",
              "transition-all duration-500 ease-out pointer-events-auto",
              isScrolled 
                ? "bg-black/80 shadow-2xl shadow-black/25" 
                : "bg-white/5"
            )}
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 30,
              delay: 0.3
            }}
          >
            <Link href="/" className="text-lg font-semibold text-white hover:text-blue-400 transition-colors">
              souvik
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Desktop Floating Pill Navbar */}
      <motion.nav
        className={cn(
          "fixed top-6 left-1/2 transform -translate-x-1/2 z-50 hidden sm:block",
          "px-6 py-3 rounded-full backdrop-blur-md border border-white/10",
          "transition-all duration-500 ease-out",
          isScrolled 
            ? "bg-black/80 shadow-2xl shadow-black/25" 
            : "bg-white/5"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 300,
          damping: 30,
          delay: 0.1
        }}
      >
        <div className="flex items-center space-x-1">
          {navLinks.map((link, i) => (
            <NavItem
              key={link.href}
              href={link.href}
              text={link.text}
              i={i}
              isActive={activeSection === link.href}
            />
          ))}
        </div>
      </motion.nav>

      {/* Mobile Navbar - Just Logo */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[110] sm:hidden px-4 py-4"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-start">
          {/* Logo Only */}
          <Link href="/" className="text-lg font-semibold text-white">
            souvik
          </Link>
        </div>
      </motion.nav>

      {/* Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>

      {/* Main content */}
      <main className={cn("w-full", props.className)}>{children}</main>
      <Footer />
    </>
  );
}
