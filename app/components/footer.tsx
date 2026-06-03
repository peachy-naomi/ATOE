import Link from 'next/link';
import BlurFade from './magicui/blur-fade';
import Image from 'next/image';

const SocialIcons = {
  Facebook: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  Twitter: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
  Instagram: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
  Linkedin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
};

export default function Footer() {
  return (
    <footer className="bg-[#2B2B2B] text-white">
      <BlurFade delay={0.1} inView>
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="col-span-1 lg:col-span-1">
            <Image 
              src="/atoe-logo.jpeg" 
              alt="ATOE Group Logo" 
              width={64} 
              height={64} 
              className="grayscale brightness-200 mb-8 opacity-80 object-contain"
            />
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
              Leading industrial transformation through agriculture, food processing, real estate, and logistics excellence.
            </p>
          </div>

          {[
            { title: "Subsidiaries", links: [
                { name: "D.E. Atoe Enterprises", href: "/enterprises" },
                { name: "Integrated Ventures", href: "/ventures" },
                { name: "ATOE Logistics", href: "/ventures" }
              ]},
            { title: "Quick Links", links: [
                { name: "About the Group", href: "/about" },
                { name: "Our Gallery", href: "/gallery" },
                { name: "Contact HQ", href: "/contact" }
              ]}
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-8">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map(link => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-xs text-gray-400 hover:text-secondary transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-8">Connect</h4>
            <div className="flex gap-3">
              {[SocialIcons.Facebook, SocialIcons.Twitter, SocialIcons.Instagram, SocialIcons.Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      </BlurFade>

      <BlurFade delay={0.3} inView>
      <div className="bg-[#1D1D1D] py-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} ATOE Group Limited.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition">Privacy</Link>
            <Link href="#" className="hover:text-white transition">Terms</Link>
          </div>
        </div>
      </div>
      </BlurFade>
    </footer>
  );
}