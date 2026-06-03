import Navbar from './components/navbar';
import Hero from './components/hero';
import Footer from './components/footer';
import Subsidiaries from './components/subsidiaries';
import Stats from './components/stat';
import FeaturedProducts from './components/featured';
import Contact from './components/contact';
import WhatsAppBtn from './components/whatsappbtn';
import BlurFade from './components/magicui/blur-fade';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero appears first */}
      <BlurFade delay={0.1} inView>
        <Hero />
      </BlurFade>

      {/* 2. Subsidiaries appear with a slight delay */}
      <BlurFade delay={0.15} inView>
        <Subsidiaries />
      </BlurFade>

      {/* 3. Stats appear next */}
      <BlurFade delay={0.2} inView>
        <Stats />
      </BlurFade>

      {/* 4. Products appear next */}
      <BlurFade delay={0.25} inView>
        <FeaturedProducts />
      </BlurFade>

      {/* 5. Contact appears last */}
      <BlurFade delay={0.3} inView>
        <Contact />
      </BlurFade>

      <Footer />
      <WhatsAppBtn/>
    </main>
  );
}