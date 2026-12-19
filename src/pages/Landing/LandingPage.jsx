import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Users, Award, Compass } from 'lucide-react';
import {
  TextDecode,
  NumberOdometer,
  AvatarFanOut,
  CarouselDepth,
  DragLiftCard,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  AnimatedCard,
} from '../../animations';
import { useApp } from '../../context/AppContext';

export function LandingPage() {
  const { users, communities, programmes } = useApp();
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const handleMouseMove = (e) => {
    if (prefersReduced || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  const stories = [
    {
      id: 'priya',
      name: 'Priya Sharma, 34 · Bengaluru',
      stage: 'Career Returner',
      quote:
        'After a 3-year caregiving break, WOMEN CAREER recognised my existing PM identity and matched me to TechNova’s Returnship without starting from zero.',
      avatar: users[0]?.avatar,
    },
    {
      id: 'ananya',
      name: 'Ananya Krishnan, 20 · Coimbatore',
      stage: 'Student',
      quote:
        'From my first hackathon to my engineering internship referral, every milestone lives on one continuous timeline.',
      avatar: users[1]?.avatar,
    },
    {
      id: 'meena',
      name: 'Meena Deshmukh, 27 · Pune',
      stage: 'Early Career',
      quote:
        'Being paired with a VP of Engineering mentor in Women in Technology gave me the confidence to aim for Tech Lead.',
      avatar: users[2]?.avatar,
    },
  ];

  const stages = [
    { title: 'Students', desc: 'Hackathons, skilling cohorts, and first internship referrals.', count: '180K+' },
    { title: 'Early Career', desc: 'Peer circles, role models, and structured mentorship.', count: '290K+' },
    { title: 'Career Returners', desc: 'Judgment-free returnships after caregiving or breaks.', count: '210K+' },
    { title: 'Entrepreneurs', desc: 'Founder clinics, D2C playbooks, and finance networks.', count: '140K+' },
    { title: 'Corporate Leaders', desc: 'Executive presence, board readiness, and sponsorship.', count: '110K+' },
    { title: 'Senior Mentors', desc: 'Giving back by guiding the next generation of women.', count: '70K+' },
  ];

  const coreSteps = [
    { step: '01', name: 'Discover', text: 'Find communities and rule-based opportunities tailored to your stage.' },
    { step: '02', name: 'Connect', text: 'Build peer circles and 1-on-1 mentorships across India.' },
    { step: '03', name: 'Grow', text: 'Complete returnships, skilling cohorts, and live workshops.' },
    { step: '04', name: 'Achieve', text: 'Earn verified certificates and transition into partner roles.' },
    { step: '05', name: 'Give Back', text: 'Return as a mentor and sponsor for the next generation.' },
  ];

  const chipPastels = [
    'bg-white/85 border-[rgba(160,135,185,0.28)] text-[#30283A]',
    'bg-[#EEE7F7]/85 border-[rgba(160,135,185,0.28)] text-[#30283A]',
  ];

  return (
    <div className="w-full overflow-hidden text-[#30283A]">
      {/* HERO SECTION — TRANSPARENT OVER GLOBAL LAVENDER GRID */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-[88vh] flex items-center py-16 lg:py-24 overflow-hidden"
        style={{
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(238, 231, 247, 0.55), transparent 60%)`,
        }}
      >
        {/* Subtle floating ambient glow */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -14, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#E9C8CE]/40 blur-3xl"
        />

        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-[#E9C8CE] text-[#302A2B] text-xs font-semibold uppercase tracking-[0.18em] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B98B78]" />
              <span>India’s Lifelong Career Community</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-page-landing text-5xl sm:text-6xl lg:text-[78px] font-bold leading-[1.05] tracking-tight text-[#302A2B]"
            >
              Every Woman Deserves a{' '}
              <span className="italic font-normal text-[#B98B78]" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif' }}>
                <TextDecode text="Career Without Limits." />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg sm:text-xl text-[#817779] max-w-2xl leading-relaxed font-medium"
            >
              One Identity. Every Opportunity. A Lifetime of Growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/login"
                className="group px-7 py-4 rounded-full bg-[#987BB5] text-white font-semibold text-base hover:bg-[#87689F] hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                Join the Community <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/communities"
                className="px-7 py-4 rounded-full border border-[rgba(160,135,185,0.35)] bg-white/85 text-[#30283A] font-semibold text-base hover:bg-[#EEE7F7] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                Explore Opportunities
              </Link>
            </motion.div>

            {/* Live Metrics */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-[#E9C8CE] max-w-xl">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#302A2B]">
                  <NumberOdometer value="1,000,000" />+
                </div>
                <p className="text-xs uppercase tracking-wider text-[#817779] mt-1 font-semibold">
                  Women Members
                </p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#302A2B]">
                  <NumberOdometer value="30" />+
                </div>
                <p className="text-xs uppercase tracking-wider text-[#817779] mt-1 font-semibold">
                  Communities
                </p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#302A2B]">
                  <NumberOdometer value={programmes.length} />
                </div>
                <p className="text-xs uppercase tracking-wider text-[#817779] mt-1 font-semibold">
                  Active Programmes
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Photo Composition with Parallax & Rose-Gold Border */}
          <motion.div
            style={prefersReduced ? undefined : { y: imageParallaxY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-[#B98B78]/60 aspect-[4/5] group">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
                alt="Indian woman leader in modern office"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#302A2B]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F8F0E5] font-semibold">
                  Verified Career Continuity
                </p>
                <p className="font-page-landing text-2xl italic mt-1">
                  “One continuous identity from campus to boardroom.”
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <AvatarFanOut avatars={users} max={5} />
                  <span className="text-xs text-[#F8F0E5]">1M+ Women Connected</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. OUR VISION */}
      <section className="py-20 border-y border-[rgba(160,135,185,0.2)]">
        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm uppercase tracking-[0.2em] text-[#87689F] font-semibold">Our Vision</p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="h-0.5 w-20 bg-[#987BB5] origin-left my-3"
            />
            <h2 className="font-page-landing text-4xl sm:text-5xl font-bold text-[#30283A]">
              Replacing fragmented spreadsheets with{' '}
              <span className="italic text-[#87689F]">one lifelong identity.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15} className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#62596B] leading-relaxed">
            <p>
              For too long, women’s career programmes have lived in disconnected Excel sheets, Google Forms, and WhatsApp broadcasts. Every time a woman takes a break or switches roles, her history is lost.
            </p>
            <p>
              <strong className="text-[#30283A]">WOMEN CAREER</strong> unifies members, programme managers, mentors, and corporate partners into one connected platform—powered by transparent, explainable rule-based matching.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. COMMUNITY FOR EVERY CAREER STAGE */}
      <section className="py-20">
        <div className="wc-container">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#87689F] font-semibold">Career Stages</p>
              <h2 className="font-page-landing text-4xl sm:text-5xl font-bold mt-2 text-[#30283A]">
                A Community for Every Career Stage
              </h2>
            </div>
            <Link to="/login" className="text-sm font-semibold text-[#87689F] hover:text-[#30283A] transition-colors">
              Explore Demo Portals →
            </Link>
          </ScrollReveal>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stages.map((st) => (
              <StaggerItem key={st.title}>
                <DragLiftCard className="p-7 wc-card hover:border-[#987BB5] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-metrics text-2xl font-bold text-[#87689F]">{st.count}</span>
                    <Compass className="w-5 h-5 text-[#987BB5]" />
                  </div>
                  <h3 className="font-page-landing text-2xl font-bold mt-4 text-[#383044]">{st.title}</h3>
                  <p className="text-sm text-[#62596B] mt-2 leading-relaxed">{st.desc}</p>
                </DragLiftCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. CORE EXPERIENCE */}
      <section className="py-20 border-y border-[rgba(160,135,185,0.2)]">
        <div className="wc-container">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-[0.2em] text-[#87689F] font-semibold">
              The Core Experience
            </p>
            <h2 className="font-page-landing text-4xl sm:text-5xl font-bold mt-2 mb-12 text-[#30283A]">
              Discover → Connect → Grow → Achieve → Give Back
            </h2>
          </ScrollReveal>

          <div className="relative">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-[#987BB5]/40 origin-left z-0"
            />
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
              {coreSteps.map((item) => (
                <StaggerItem key={item.step}>
                  <AnimatedCard className="h-full p-6 wc-card">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEE7F7] border border-[rgba(160,135,185,0.3)] font-metrics text-sm font-bold text-[#87689F]">
                      {item.step}
                    </span>
                    <h3 className="font-page-landing text-2xl font-bold mt-4 text-[#383044]">
                      {item.name}
                    </h3>
                    <p className="text-[15px] text-[#62596B] mt-2 leading-relaxed">
                      {item.text}
                    </p>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 4. EXPLORE 30+ COMMUNITIES & 5. PROGRAMMES */}
      <section className="py-20 bg-[#FFFDF8]">
        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <ScrollReveal className="lg:col-span-6 space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-[#B98B78] font-semibold">30+ Communities</p>
            <h2 className="font-page-landing text-4xl font-bold text-[#302A2B]">
              Belong to Multiple Circles Simultaneously
            </h2>
            <p className="text-[#4A4244] leading-relaxed">
              Whether you are in Product Management, Career Returners, or Women in Technology, your single identity connects you to every relevant peer group.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {communities.slice(0, 7).map((c, idx) => (
                <Link
                  key={c.id}
                  to="/communities"
                  className={`px-4 py-2 rounded-full border text-sm font-semibold hover:border-[#B98B78] hover:-translate-y-0.5 transition-all ${chipPastels[idx % chipPastels.length]}`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </ScrollReveal>

          <div className="lg:col-span-6 space-y-4">
            <ScrollReveal>
              <p className="text-sm uppercase tracking-[0.2em] text-[#B98B78] font-semibold">Active Programmes</p>
              <h2 className="font-page-landing text-4xl font-bold text-[#302A2B]">
                Programmes That Move Careers Forward
              </h2>
            </ScrollReveal>
            <StaggerContainer className="space-y-3">
              {programmes.map((p) => (
                <StaggerItem key={p.id}>
                  <AnimatedCard className="p-5 rounded-2xl bg-white border border-[#E9C8CE] hover:border-[#B98B78] flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-[#B98B78] uppercase tracking-wider">
                        {p.partnerName}
                      </span>
                      <h4 className="font-page-landing text-xl font-bold text-[#302A2B]">{p.name}</h4>
                      <p className="text-xs text-[#817779] mt-1">
                        Target: {p.targetCareerStage} · {p.seats} seats
                      </p>
                    </div>
                    <Link
                      to="/login"
                      className="px-4 py-2 rounded-full bg-[#F8F0E5] border border-[#E9C8CE] text-[#302A2B] hover:bg-[#302A2B] hover:text-white text-xs font-semibold shrink-0 transition-colors"
                    >
                      View
                    </Link>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* 6. STORIES CAROUSEL DEPTH */}
      <section className="py-20 bg-[#F6E7E9]/45 border-y border-[#E9C8CE]/50">
        <div className="wc-container">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[#B98B78] font-semibold">Member Stories</p>
            <h2 className="font-page-landing text-4xl sm:text-5xl font-bold mt-2 text-[#302A2B]">
              Stories of Women Who Grow Together
            </h2>
          </ScrollReveal>
          <CarouselDepth
            items={stories}
            renderItem={(story) => (
              <div className="p-8 rounded-3xl bg-white border border-[#E9C8CE] shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#B98B78]"
                  />
                  <div>
                    <h4 className="font-page-landing text-2xl font-bold text-[#302A2B]">{story.name}</h4>
                    <span className="text-xs uppercase tracking-wider text-[#B98B78] font-semibold">
                      {story.stage}
                    </span>
                  </div>
                </div>
                <p className="text-base text-[#4A4244] italic leading-relaxed">
                  “{story.quote}”
                </p>
              </div>
            )}
          />
        </div>
      </section>

      {/* 7. CORPORATE PARTNERS & FINAL CTA */}
      <section className="py-20 bg-[#FFFDF8]">
        <ScrollReveal className="wc-container text-center max-w-4xl mx-auto space-y-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-[#817779] pb-8">
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#B98B78]" /> TechNova India</span>
            <span className="flex items-center gap-2"><Award className="w-4 h-4 text-[#B98B78]" /> FinEdge Capital</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4 text-[#B98B78]" /> 120+ CSR & Hiring Partners</span>
          </div>
          <h2 className="font-page-landing text-4xl sm:text-6xl font-bold text-[#302A2B]">
            Ready to Experience <span className="italic text-[#B98B78]">WOMEN CAREER?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#4A4244]">
            Explore the complete 15-step Priya Returnship Journey across Member, Programme Manager, and Employer Partner portals.
          </p>
          <div className="pt-4">
            <Link
              to="/login"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#302A2B] text-white font-semibold text-base hover:bg-[#B98B78] hover:-translate-y-0.5 transition-all shadow-lg"
            >
              Launch Interactive Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
