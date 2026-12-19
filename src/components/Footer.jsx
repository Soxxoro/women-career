import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white/75 backdrop-blur-md text-[#62596B] border-t border-[rgba(160,135,185,0.24)] pt-16 pb-10 mt-20">
      <div className="wc-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(160,135,185,0.2)]">
          <div className="md:col-span-5">
            <h3 className="font-page-landing text-3xl font-bold tracking-wide text-[#30283A]">
              WOMEN CAREER
            </h3>
            <p className="text-[#62596B] mt-3 text-[15px] max-w-md leading-relaxed">
              One Identity. Every Opportunity. A Lifetime of Growth. Connecting 1 million women across 30+ professional communities in India.
            </p>
            <p className="mt-4 text-sm text-[#87689F] uppercase tracking-widest font-semibold">
              Frontend Prototype · Deterministic Rule-Based Matching · No AI
            </p>
          </div>
          <div className="md:col-span-3 space-y-3 text-[15px]">
            <p className="font-semibold text-[#30283A] uppercase tracking-wider text-sm">
              Platform
            </p>
            <Link to="/communities" className="block text-[#62596B] hover:text-[#87689F] font-medium">
              Communities
            </Link>
            <Link to="/mentorship" className="block text-[#62596B] hover:text-[#87689F] font-medium">
              Mentorship
            </Link>
            <Link to="/login" className="block text-[#62596B] hover:text-[#87689F] font-medium">
              Demo Portals
            </Link>
          </div>
          <div className="md:col-span-4 space-y-3 text-[15px]">
            <p className="font-semibold text-[#30283A] uppercase tracking-wider text-sm">
              Prototype Notice
            </p>
            <p className="text-sm text-[#786E80] leading-relaxed">
              This is a frontend-only demonstration using local mock data and browser localStorage. Role switching simulates Member, Programme Manager, and Employer Partner experiences.
            </p>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-[#786E80] gap-3">
          <span>© 2026 WOMEN CAREER. All rights reserved.</span>
          <span className="font-semibold text-[#87689F]">
            DISCOVER → CONNECT → GROW → ACHIEVE → GIVE BACK
          </span>
        </div>
      </div>
    </footer>
  );
}
