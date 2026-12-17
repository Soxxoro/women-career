import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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

  const stories = [
    {
      id: 'priya',
      name: 'Priya Sharma, 34 · Bengaluru',
      stage: 'Career Returner',
      quote: 'After a 3-year caregiving break, WOMEN CAREER recognised my existing PM identity and matched me to TechNova’s Returnship without starting from zero.',
      avatar: users[0]?.avatar,
    },
    {
      id: 'ananya',
      name: 'Ananya Krishnan, 20 · Coimbatore',
      stage: 'Student',
      quote: 'From my first hackathon to my engineering internship referral, every milestone lives on one continuous timeline.',
      avatar: users[1]?.avatar,
    },
    {
      id: 'meena',
      name: 'Meena Deshmukh, 27 · Pune',
      stage: 'Early Career',
      quote: 'Being paired with a VP of Engineering mentor in Women in Technology gave me the confidence to aim for Tech Lead.',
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

  return (
    <div className="w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center py-16 lg:py-24">
        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3DDE2] dark:bg-[#33202B] text-[#55263D] dark:text-[#D9A6B5] text-xs font-semibold uppercase tracking-[0.18em]">
              <Sparkles className="w-3.5 h-3.5 text-[#C69B68]" />
              <span>India’s Lifelong Career Community</span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[78px] font-bold leading-[1.03] tracking-tight text-[#55263D] dark:text-[#FFFFFF]">
              Every Woman Deserves a{' '}
              <span className="italic text-[#A64F6B] dark:text-[#E5BD83]">
                <TextDecode text="Career Without Limits." />
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#725663] dark:text-[#E8D7DD] max-w-2xl leading-relaxed font-support font-medium">
              One Identity. Every Opportunity. A Lifetime of Growth.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/login"
                className="group px-7 py-4 rounded-full bg-[#55263D] text-white font-semibold text-base hover:bg-[#A64F6B] hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              >
                Join the Community <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/communities"
                className="px-7 py-4 rounded-full border border-[#D9C5CC] dark:border-[#D9A6B5]/35 bg-white/80 dark:bg-transparent text-[#55263D] dark:text-[#FAF5EF] font-semibold text-base hover:bg-[#F3DDE2] dark:hover:bg-[#33202B] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                Explore Opportunities
              </Link>
            </div>

            {/* Live Metrics */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-[#55263D]/15 dark:border-[#D9A6B5]/15 max-w-xl">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#55263D] dark:text-[#C69B68]">
                  <NumberOdometer value="1,000,000" />+
                </div>
                <p className="text-xs uppercase tracking-wider text-[#5C4B53] dark:text-[#D9A6B5] mt-1">
                  Women Members
                </p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#55263D] dark:text-[#C69B68]">
                  <NumberOdometer value="30" />+
                </div>
                <p className="text-xs uppercase tracking-wider text-[#5C4B53] dark:text-[#D9A6B5] mt-1">
                  Communities
                </p>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#55263D] dark:text-[#C69B68]">
                  <NumberOdometer value={programmes.length} />
                </div>
                <p className="text-xs uppercase tracking-wider text-[#5C4B53] dark:text-[#D9A6B5] mt-1">
                  Active Programmes
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Photo Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C69B68]/30 aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80"
                alt="Indian woman leader in modern office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#55263D]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C69B68] font-semibold">
                  Verified Career Continuity
                </p>
                <p className="font-editorial text-2xl italic mt-1">
                  “One continuous identity from campus to boardroom.”
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <AvatarFanOut avatars={users} max={5} />
                  <span className="text-xs text-[#F3DDE2]">1M+ Women Connected</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1. OUR VISION */}
      <section className="py-20 bg-[#F3DDE2]/60 dark:bg-[#251920]">
        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">Our Vision</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold mt-2 text-[#30252B] dark:text-[#FAF5EF]">
              Replacing fragmented spreadsheets with <span className="italic text-[#55263D] dark:text-[#D9A6B5]">one lifelong identity.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-[#5C4B53] dark:text-[#D9A6B5] leading-relaxed">
            <p>
              For too long, women’s career programmes have lived in disconnected Excel sheets, Google Forms, and WhatsApp broadcasts. Every time a woman takes a break or switches roles, her history is lost.
            </p>
            <p>
              <strong>WOMEN CAREER</strong> unifies members, programme managers, mentors, and corporate partners into one connected platform—powered by transparent, explainable rule-based matching.
            </p>
          </div>
        </div>
      </section>

      {/* 2. COMMUNITY FOR EVERY CAREER STAGE */}
      <section className="py-20">
        <div className="wc-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">Career Stages</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-bold mt-2">
                A Community for Every Career Stage
              </h2>
            </div>
            <Link to="/login" className="text-sm font-semibold text-[#55263D] dark:text-[#C69B68] hover:underline">
              Explore Demo Portals →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stages.map((st) => (
              <DragLiftCard
                key={st.title}
                className="p-7 rounded-2xl bg-white dark:bg-[#251920] border border-[#55263D]/10 dark:border-[#D9A6B5]/15 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-metrics text-2xl font-bold text-[#A64F6B]">{st.count}</span>
                  <Compass className="w-5 h-5 text-[#C69B68]" />
                </div>
                <h3 className="font-editorial text-2xl font-bold mt-4">{st.title}</h3>
                <p className="text-sm text-[#5C4B53] dark:text-[#D9A6B5] mt-2 leading-relaxed">{st.desc}</p>
              </DragLiftCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DISCOVER YOUR JOURNEY (LIGHT BLUSH EDITORIAL) */}
      <section className="py-20 bg-[#F9EDF1] dark:bg-[#251920] border-y border-[#F0E2E7] dark:border-[#D9A6B5]/15">
        <div className="wc-container">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-[0.2em] text-[#8E536C] dark:text-[#E5BD83] font-semibold">
              The Core Experience
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold mt-2 mb-12 text-[#55263D] dark:text-white">
              Discover → Connect → Grow → Achieve → Give Back
            </h2>
          </ScrollReveal>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              { step: '01', name: 'Discover', text: 'Find communities and rule-based opportunities tailored to your stage.' },
              { step: '02', name: 'Connect', text: 'Build peer circles and 1-on-1 mentorships across India.' },
              { step: '03', name: 'Grow', text: 'Complete returnships, skilling cohorts, and live workshops.' },
              { step: '04', name: 'Achieve', text: 'Earn verified certificates and transition into partner roles.' },
              { step: '05', name: 'Give Back', text: 'Return as a mentor and sponsor for the next generation.' },
            ].map((item) => (
              <StaggerItem key={item.step}>
                <AnimatedCard className="h-full p-6 wc-card-light">
                  <span className="font-metrics text-sm font-bold text-[#8E536C] dark:text-[#E5BD83]">
                    {item.step}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold mt-2 text-[#30252B] dark:text-white">
                    {item.name}
                  </h3>
                  <p className="text-[15px] text-[#51434B] dark:text-[#E8D7DD] mt-2 leading-relaxed">
                    {item.text}
                  </p>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. EXPLORE 30+ COMMUNITIES & 5. PROGRAMMES */}
      <section className="py-20">
        <div className="wc-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">30+ Communities</p>
            <h2 className="font-editorial text-4xl font-bold">Belong to Multiple Circles Simultaneously</h2>
            <p className="text-[#5C4B53] dark:text-[#D9A6B5]">
              Whether you are in Product Management, Career Returners, or Women in Technology, your single identity connects you to every relevant peer group.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {communities.slice(0, 7).map((c) => (
                <Link
                  key={c.id}
                  to="/communities"
                  className="px-4 py-2 rounded-full bg-[#F3DDE2] dark:bg-[#33202B] text-sm font-medium text-[#55263D] dark:text-[#FAF5EF] hover:bg-[#55263D] hover:text-white transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">Active Programmes</p>
            <h2 className="font-editorial text-4xl font-bold">Programmes That Move Careers Forward</h2>
            <div className="space-y-3">
              {programmes.map((p) => (
                <div
                  key={p.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#251920] border border-[#55263D]/10 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#A64F6B]">{p.partnerName}</span>
                    <h4 className="font-editorial text-xl font-bold">{p.name}</h4>
                    <p className="text-xs text-[#5C4B53] dark:text-[#D9A6B5] mt-1">
                      Target: {p.targetCareerStage} · {p.seats} seats
                    </p>
                  </div>
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-full bg-[#55263D] text-white text-xs font-semibold shrink-0"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STORIES CAROUSEL DEPTH */}
      <section className="py-20 bg-[#F3DDE2]/40 dark:bg-[#251920]/60">
        <div className="wc-container">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A64F6B] font-semibold">Member Stories</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold mt-2">
              Stories of Women Who Grow Together
            </h2>
          </div>
          <CarouselDepth
            items={stories}
            renderItem={(story) => (
              <div className="p-8 rounded-3xl bg-white dark:bg-[#251920] border border-[#55263D]/15 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#C69B68]"
                  />
                  <div>
                    <h4 className="font-editorial text-2xl font-bold">{story.name}</h4>
                    <span className="text-xs uppercase tracking-wider text-[#A64F6B] font-semibold">
                      {story.stage}
                    </span>
                  </div>
                </div>
                <p className="text-base text-[#5C4B53] dark:text-[#D9A6B5] italic leading-relaxed">
                  “{story.quote}”
                </p>
              </div>
            )}
          />
        </div>
      </section>

      {/* 7. CORPORATE PARTNERS & FINAL CTA */}
      <section className="py-20">
        <div className="wc-container text-center max-w-4xl mx-auto space-y-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-[#5C4B53] dark:text-[#D9A6B5] pb-8">
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#C69B68]" /> TechNova India</span>
            <span className="flex items-center gap-2"><Award className="w-4 h-4 text-[#C69B68]" /> FinEdge Capital</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4 text-[#C69B68]" /> 120+ CSR & Hiring Partners</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl font-bold">
            Ready to Experience <span className="italic text-[#55263D] dark:text-[#D9A6B5]">WOMEN CAREER?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#5C4B53] dark:text-[#D9A6B5]">
            Explore the complete 15-step Priya Returnship Journey across Member, Programme Manager, and Employer Partner portals.
          </p>
          <div className="pt-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#55263D] text-white font-semibold text-base hover:bg-[#A64F6B] transition-all shadow-lg"
            >
              Launch Interactive Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
