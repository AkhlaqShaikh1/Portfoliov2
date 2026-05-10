import Starfield from "@/components/Starfield";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="relative">
            <Starfield />
            <Navbar />
            <Hero />
            <About />
            <TechStack />
            <Services />
            <Projects />
            <Process />
            <Contact />
            <Footer />
        </main>
    );
}
