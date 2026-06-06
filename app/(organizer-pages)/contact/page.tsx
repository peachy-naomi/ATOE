"use client";

import { useState } from "react";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import BlurFade from "@/app/components/magicui/blur-fade";
import { Mail, Phone, MapPin, Send, Clock, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const WHATSAPP_NUMBER = "2347062263426";
const WHATSAPP_MESSAGE = "Hello ATOE Group, I have an inquiry from your website.";
const WHATSAPP_URL =
  "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);

const WA_ICON_PATH =
  "M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z";

const contactDetails = [
  { icon: Phone, label: "Call Us", value: "+234 706 226 3426" },
  { icon: Mail, label: "Email HQ", value: "atoegroupLtd@gmail.com" },
  { icon: MapPin, label: "Address", value: "Udo Benin City, Nigeria" },
  { icon: Clock, label: "Business Hours", value: "Mon – Fri: 8:00 AM – 5:00 PM" },
];

const faqs = [
  {
    q: "How do I place a bulk order?",
    a: "Contact us via the inquiry form or WhatsApp with your product requirements and quantity. Our team will respond within 24 hours with a quote.",
  },
  {
    q: "Which subsidiary handles real estate?",
    a: "D.E. Atoe Enterprises Limited manages all real estate development projects across residential and industrial sectors.",
  },
  {
    q: "Do you offer export services?",
    a: "Yes. We export premium processed garri and red palm oil internationally. Reach out to our Enterprises team for export documentation.",
  },
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Formspree Handling
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("https://formspree.io/f/mojbrneq", {
      method: "POST",
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      setIsSubmitted(true);
      setIsSubmitting(false);
      form.reset();
    } else {
      setIsSubmitting(false);
      alert("Oops! There was a problem submitting your form");
    }
  }

  return (
    <main className="bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-40 pb-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <BlurFade delay={0.1} inView>
            <p className="text-secondary font-black uppercase tracking-widest text-xs mb-4">
              Get In Touch
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold text-primary tracking-tighter italic leading-tight">
              Contact{" "}
              <span className="text-black not-italic">the Group.</span>
            </h1>
            <p className="text-gray-400 text-sm mt-5 max-w-lg leading-relaxed">
              Reach out to our headquarters or connect directly with a subsidiary
              department. We typically respond within one business day.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── MAIN CONTACT ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — Info */}
          <BlurFade delay={0.2} inView>
            <h2 className="text-xl font-bold text-primary mb-8 tracking-tight">
              HQ Information
            </h2>

            <div className="space-y-6 mb-12">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex items-center gap-5 group">
                  <div className="w-11 h-11 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-secondary group-hover:border-secondary">
                    <item.icon
                      size={18}
                      className="text-secondary transition-colors duration-300 group-hover:text-white"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-primary font-bold text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA card */}
            <div className="bg-[#25D366]/5 border border-[#25D366]/20 rounded-2xl p-6">
              <p className="text-xs font-black uppercase tracking-widest text-[#128C7E] mb-2">
                Need a faster response?
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                Chat directly with our support team on WhatsApp for immediate
                assistance with orders, pricing, or general inquiries.
              </p>
              
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-[#128C7E] transition-colors duration-300 group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white flex-shrink-0"
                  aria-hidden="true"
                >
                  <path d={WA_ICON_PATH} />
                </svg>
                Chat on WhatsApp
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
                error here
              {/* </a> */}
            </div>
          </BlurFade>

          {/* Right — Form */}
          <BlurFade delay={0.3} inView>
            <div className="bg-white border border-gray-100 rounded-3xl shadow-lg shadow-gray-100/80 p-8 lg:p-10 relative overflow-hidden">
              
              {/* SUCCESS OVERLAY */}
              {isSubmitted && (
                <div className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-500">
                  <CheckCircle2 size={60} className="text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm">We have received your inquiry and will get back to you shortly.</p>
                  <button onClick={() => setIsSubmitted(false)} className="mt-6 text-xs font-bold text-secondary uppercase tracking-widest underline">Send another</button>
                </div>
              )}

              <p className="text-xs font-black uppercase tracking-widest text-secondary mb-1">
                Inquiry Form
              </p>
              <h3 className="text-lg font-bold text-primary mb-7">
                Send us a message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Phone (optional)
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+234 000 000 0000"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Department
                  </label>
                  <select
                    name="department"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary/30 transition appearance-none"
                  >
                    <option value="">Select a department</option>
                    <option value="general">General Inquiry</option>
                    <option value="enterprises">D.E. Atoe Enterprises — Real Estate &amp; Food</option>
                    <option value="ventures">D.E. Atoe Integrated Ventures — Agriculture &amp; Logistics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="How can we help you today?"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm text-primary placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl text-xs tracking-widest uppercase hover:bg-secondary transition-colors duration-300 flex items-center justify-center gap-3 group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      Submit Inquiry
                      <Send
                        size={14}
                        className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200"
                      />
                    </>
                  )}
                </button>
              </form>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <BlurFade delay={0.1} inView>
            <p className="text-xs font-black uppercase tracking-widest text-secondary mb-2">
              FAQs
            </p>
            <h2 className="text-2xl font-bold text-primary mb-10 italic">
              Common questions
            </h2>
          </BlurFade>

          <div className="grid md:grid-cols-3 gap-6">
            {faqs.map((faq, i) => (
              <BlurFade key={i} delay={0.1 + i * 0.08} inView>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-secondary/20 transition-all duration-300 h-full">
                  <p className="text-sm font-bold text-primary mb-3 leading-snug">
                    {faq.q}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHATSAPP BANNER ── */}
      <section className="py-20 bg-secondary/7">
        <BlurFade delay={0.1} inView>
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-secondary mb-2">
                Prefer to chat?
              </p>
              <h3 className="text-2xl font-bold text-primary italic leading-snug">
                Get an immediate response <br className="hidden md:block" />
                on WhatsApp.
              </h3>
              <p className="text-gray-400 text-sm mt-3 max-w-sm leading-relaxed">
                Our support team is available during business hours to assist with
                inquiries, orders, and partnerships.
              </p>
            </div>
            
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#128C7E] active:scale-95 transition-all duration-300 shadow-lg whitespace-nowrap group flex-shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-white flex-shrink-0"
                aria-hidden="true"
              >
                <path d={WA_ICON_PATH} />
              </svg>
              WhatsApp Support
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
          </div>
        </BlurFade>
      </section>

      <Footer />
    </main>
  );
}