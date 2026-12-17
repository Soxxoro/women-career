import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#E8F1FA] dark:bg-[#1D2533] text-[#39485C] dark:text-slate-200 border-t border-[#DCE5F0] dark:border-slate-700/40 pt-16 pb-10 mt-20">
      <div className="wc-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DCE5F0] dark:border-slate-700/40">
          <div className="md:col-span-5">
            <h3 className="font-page-landing text-3xl font-bold tracking-wide text-[#202B3C] dark:text-white">
              WOMEN CAREER
            </h3>
            <p className="text-[#39485C] dark:text-slate-300 mt-3 text-[15px] max-w-md leading-relaxed">
              One Identity. Every Opportunity. A Lifetime of Growth. Connecting 1 million women across 30+ professional communities in India.
            </p>
            <p className="mt-4 text-sm text-[#536FA6] dark:text-[#719BC5] uppercase tracking-widest font-semibold">
              Frontend Prototype · Deterministic Rule-Based Matching · No AI
            </p>
          </div>
          <div className="md:col-span-3 space-y-3 text-[15px]">
            <p className="font-semibold text-[#263449] dark:text-white uppercase tracking-wider text-sm">
              Platform
            </p>
            <Link to="/communities" className="block text-[#39485C] dark:text-slate-300 hover:text-[#536FA6] font-medium">
              Communities
            </Link>
            <Link to="/mentorship" className="block text-[#39485C] dark:text-slate-300 hover:text-[#536FA6] font-medium">
              Mentorship
            </Link>
            <Link to="/login" className="block text-[#39485C] dark:text-slate-300 hover:text-[#536FA6] font-medium">
              Demo Portals
            </Link>
          </div>
          <div className="md:col-span-4 space-y-3 text-[15px]">
            <p className="font-semibold text-[#263449] dark:text-white uppercase tracking-wider text-sm">
              Prototype Notice
            </p>
            <p className="text-sm text-[#536176] dark:text-slate-300 leading-relaxed">
              This is a frontend-only demonstration using local mock data and browser localStorage. Role switching simulates Member, Programme Manager, and Employer Partner experiences.
            </p>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-sm text-[#536176] dark:text-slate-300 gap-3">
          <span>© 2026 WOMEN CAREER. All rights reserved.</span>
          <span className="font-semibold text-[#536FA6] dark:text-[#719BC5]">
            DISCOVER → CONNECT → GROW → ACHIEVE → GIVE BACK
          </span>
        </div>
      </div>
    </footer>
  );
}
