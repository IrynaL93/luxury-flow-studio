import { useEffect } from "react";
import { Navbar } from "@/components/lbn/Navbar";
import { Hero } from "@/components/lbn/Hero";
import { Stats } from "@/components/lbn/Stats";
import { About } from "@/components/lbn/About";
import { Services } from "@/components/lbn/Services";
import { Work } from "@/components/lbn/Work";
import { Concepts } from "@/components/lbn/Concepts";
import { Process } from "@/components/lbn/Process";
import { Stack } from "@/components/lbn/Stack";
import { Testimonials } from "@/components/lbn/Testimonials";
import { Contact } from "@/components/lbn/Contact";
import { Products } from "@/components/lbn/Products";
import { Footer } from "@/components/lbn/Footer";

const Index = () => {
 useEffect(()=>{ if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return; const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("motion-visible");observer.unobserve(e.target);}}),{threshold:.12}); document.querySelectorAll("main section:not(#top) h2, #work article, #concepts article, #process li").forEach(el=>observer.observe(el)); return ()=>observer.disconnect(); },[]);
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Work />
      <Concepts />
      <Process />
      <Stack />
      <Testimonials />
      <Products />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
