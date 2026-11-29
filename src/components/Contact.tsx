
import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VenomButton } from './VenomButton';
import { SITE } from '../data/portfolioData';
import { Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(
          titleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          cardRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'back.out(1.4)',
          },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Project Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailto;

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-28 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div
        ref={titleRef}
        className="flex flex-col items-center text-center mb-14 z-10"
      >
        <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img
            src="/assets/icon.svg"
            alt=""
            aria-hidden="true"
            className="w-6 h-6 object-contain"
          />
          Get In Touch
        </span>

        <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
          CONTACT.
        </h2>

        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      {/* Contact Form */}
      <div className="relative w-full max-w-4xl z-10">
        <div
          className="red-halo"
          style={{ inset: '-14% -10%' }}
          aria-hidden="true"
        />

        <div
          ref={cardRef}
          className="glass glass-panel-card w-full p-8 md:p-14 rounded-3xl relative z-10"
        >
          {submitted ? (
            <div className="py-12 flex flex-col items-center text-center">
              <div className="glass-red w-16 h-16 text-white rounded-full flex items-center justify-center text-3xl font-black mb-4 animate-bounce">
                ✓
              </div>

              <h3 className="text-3xl font-black uppercase tracking-tight text-white mb-3">
                Message Dispatched!
              </h3>

              <p className="text-lg text-gray-300 font-medium max-w-md">
                Thanks for reaching out! Your email app has been opened with
                the project details pre-filled.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              {/* Direct Email Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full glass-chip flex items-center justify-center text-red-500">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">
                      Direct Inquiries
                    </span>

                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-sm md:text-base font-bold text-white hover:text-red-400 transition-colors"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                    Open To New Projects
                  </span>
                </div>
              </div>

              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                    Your Name
                  </label>

                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Your Name"
                    className="w-full px-6 py-5 glass-input rounded-3xl text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                    Your Email
                  </label>

                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="your.email@example.com"
                    className="w-full px-6 py-5 glass-input rounded-3xl text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2.5">
                <label className="text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                  Message &amp; Project Scope
                </label>

                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Tell me about your idea, timeline and what you need built..."
                  className="w-full px-6 py-5 glass-input rounded-3xl text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all resize-none"
                />
              </div>

              <VenomButton
                type="submit"
                variant="primary"
                className="self-center mt-2"
              >
                Send Message
              </VenomButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
