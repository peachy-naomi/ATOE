import BusButton from "./busbutton";
import AbtButton from "./abtbutton";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-26 pb-50">

      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013"
          className="w-full h-full object-cover"
        >
          <source src="/atoe-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-white/45" />
      </div>

      {/* Centered content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-secondary/20 text-secondary text-xs font-black uppercase tracking-widest mb-8 shadow-sm backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
          ATOE Group Limited
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-[1.1] mb-6 tracking-tighter">
          Building Value Through
          <br />
          <span className="text-secondary italic">Innovation</span> and Agriculture.
        </h1>

        {/* Subtext */}
        <p className="text-sm md:text-base text-gray-700 mb-10 leading-relaxed max-w-lg">
          A premier conglomerate driving growth in Nigeria's real estate, food
          processing, and integrated agricultural sectors for over 4 years.
        </p>


        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <BusButton />
          <AbtButton />
        </div>

      </div>
    </section>
  );
}