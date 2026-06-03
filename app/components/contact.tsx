"use client";
import { useState } from 'react'; 
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';

const contactDetails = [
  { icon: Phone, label: "Call Us", value: "+2347062263426 " },
  { icon: Mail, label: "Email HQ", value: "atoegroupLtd@gmail.com" },
  { icon: MapPin, label: "Headquarters", value: "Udo benin City, Nigeria." },
];

export default function Contact() {
  const [state, setState] = useState({
    submitting: false,
    succeeded: false,
    error: false
  });

  // Handle Form Submission
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ ...state, submitting: true });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("https://formspree.io/f/mojbrneq", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      setState({ submitting: false, succeeded: true, error: false });
      form.reset();
    } else {
      setState({ submitting: false, succeeded: false, error: true });
    }
  }

  return (
    <section id="contact" className="py-24 bg-secondary/5">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Contact Info */}
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-4 block">
              Inquiries
            </span>
            <h2 className="text-3xl font-bold text-primary mb-6 tracking-tighter">Get in Touch</h2>
            <p className="text-gray-500 mb-10 leading-relaxed italic border-l-2 border-gray-100 pl-6">
              Have questions about our products or services? Contact the ATOE Group HQ
              or reach out to a specific subsidiary department below.
            </p>

            <div className="space-y-8">
              {contactDetails.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-5 group">
                  <div className="w-12 h-12 bg-secondary/5 rounded-2xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-secondary/10">
                    <Icon className="text-secondary" size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="text-primary font-bold text-base">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-gray-50 p-8 lg:p-10 rounded-[2rem] border border-gray-100 shadow-sm relative">
            
            {/* Success Message Overlay */}
            {state.succeeded && (
              <div className="absolute inset-0 bg-gray-50 z-20 rounded-[2rem] flex flex-col items-center justify-center text-center p-6">
                <CheckCircle2 size={60} className="text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">Thank you for reaching out. We will get back to you shortly.</p>
                <button 
                  onClick={() => setState({ ...state, succeeded: false })}
                  className="mt-6 text-secondary text-xs font-bold uppercase tracking-widest underline"
                >
                  Send another message
                </button>
              </div>
            )}

            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-8">Send an Inquiry</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Name</label>
                  <input 
                    required
                    name="name" // Important for Formspree
                    type="text" 
                    className="w-full px-5 py-4 rounded-xl border-none bg-white text-sm text-primary shadow-sm focus:ring-2 focus:ring-secondary/20 transition outline-none disabled:opacity-50" 
                    placeholder="John Doe" 
                    disabled={state.submitting}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
                  <input 
                    required
                    name="email" // Important for Formspree
                    type="email" 
                    className="w-full px-5 py-4 rounded-xl border-none bg-white text-sm text-primary shadow-sm focus:ring-2 focus:ring-secondary/20 transition outline-none disabled:opacity-50" 
                    placeholder="john@example.com" 
                    disabled={state.submitting}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Department</label>
                <select 
                  name="department" // Important for Formspree
                  className="w-full px-5 py-4 rounded-xl border-none bg-white text-sm text-primary shadow-sm focus:ring-2 focus:ring-secondary/20 transition outline-none appearance-none disabled:opacity-50"
                  disabled={state.submitting}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="D.E. Atoe Enterprises">D.E. Atoe Enterprises</option>
                  <option value="D.E. Atoe Integrated Ventures">D.E. Atoe Integrated Ventures</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
                <textarea 
                  required
                  name="message" // Important for Formspree
                  rows={4} 
                  className="w-full px-5 py-4 rounded-xl border-none bg-white text-sm text-primary shadow-sm focus:ring-2 focus:ring-secondary/20 transition outline-none resize-none disabled:opacity-50" 
                  placeholder="How can we help?"
                  disabled={state.submitting}
                ></textarea>
              </div>

              {state.error && (
                <p className="text-red-500 text-[10px] font-bold uppercase text-center">Something went wrong. Please try again.</p>
              )}

              <button 
                type="submit"
                disabled={state.submitting}
                className="w-full bg-primary text-white py-5 rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-secondary transition-all duration-300 shadow-lg shadow-black/5 group disabled:bg-gray-400"
              >
                {state.submitting ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    SUBMIT MESSAGE
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}