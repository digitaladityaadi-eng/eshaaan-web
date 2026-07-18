/**
 * src/components/views/EMICalculator.tsx — Highly Visual Sales & EMI Calculator Suite
 *
 * Strictly enforces Requirement #1 & #4:
 * 1. Dark Navy (#0A1128) & Champagne Gold (#D4AF37) theme
 * 2. Slider inputs: Home Loan Amount (up to ₹5 Crore), Interest Rate (6% to 15%), and Tenure (5 to 30 Years)
 * 3. Calculations: Monthly EMI, Total Payment, Total Interest Accrued
 * 4. Visual Comparison Bar Chart of Principal vs. Interest
 */
'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useUnitStore } from '@/src/store/unitStore';

export default function EMICalculator() {
  const { openLeadForm, selectedUnit } = useUnitStore();

  // Initial values based on selected unit or default ₹3.50 Crore
  const initialAmount = selectedUnit ? selectedUnit.price : 35000000;
  const [loanAmount, setLoanAmount] = useState<number>(Math.min(initialAmount, 50000000));
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);

  // EMI Calculation Formula
  const { monthlyEmi, totalPayment, totalInterest, principalPct, interestPct } = useMemo(() => {
    const P = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;

    let emi = 0;
    if (r === 0) {
      emi = P / n;
    } else {
      emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const totalPay = emi * n;
    const totalInt = totalPay - P;
    const pPct = Math.round((P / totalPay) * 100);
    const iPct = 100 - pPct;

    return {
      monthlyEmi: Math.round(emi),
      totalPayment: Math.round(totalPay),
      totalInterest: Math.round(totalInt),
      principalPct: pPct,
      interestPct: iPct,
    };
  }, [loanAmount, interestRate, tenureYears]);

  const formatCrOrLakh = (val: number) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(val / 100000).toFixed(2)} Lakh`;
  };

  return (
    <div
      className="fixed left-[248px] top-24 bottom-24 w-[420px] z-50
        bg-[#0A1128]/95 backdrop-blur-3xl border border-[#D4AF37]/30 shadow-[0_30px_80px_rgba(0,0,0,0.85)] rounded-3xl p-6
        flex flex-col gap-5 text-white overflow-y-auto pointer-events-auto select-none font-sans"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#D4AF37]/20 flex-shrink-0">
        <div>
          <p className="text-[9px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase leading-none">
            SALES & FINANCIAL SUITE
          </p>
          <h3 className="text-lg font-bold text-white tracking-tight mt-1">
            Interactive EMI Calculator
          </h3>
        </div>
        <button
          onClick={() => useUnitStore.setState({ activeModule: 'home' })}
          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/80 hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors cursor-pointer font-bold"
          aria-label="Close EMI Calculator"
        >
          ✕
        </button>
      </div>

      {/* Main EMI Highlight Display Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-[#132247] to-[#0A1128] border border-[#D4AF37]/40 shadow-xl text-center relative overflow-hidden flex-shrink-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
        <p className="text-[10px] font-extrabold tracking-widest text-[#D4AF37] uppercase">
          ESTIMATED MONTHLY PAYMENT
        </p>
        <p className="text-3xl font-extrabold text-white mt-1 tracking-tight">
          ₹{monthlyEmi.toLocaleString('en-IN')}{' '}
          <span className="text-xs font-semibold text-white/60">/ month</span>
        </p>
        <div className="mt-3 pt-3 border-t border-[#D4AF37]/20 flex justify-around text-xs">
          <div>
            <p className="text-[9px] text-white/60 font-bold uppercase">Total Payment</p>
            <p className="font-bold text-[#D4AF37] mt-0.5">{formatCrOrLakh(totalPayment)}</p>
          </div>
          <div className="h-6 w-px bg-[#D4AF37]/20" />
          <div>
            <p className="text-[9px] text-white/60 font-bold uppercase">Total Interest</p>
            <p className="font-bold text-rose-300 mt-0.5">{formatCrOrLakh(totalInterest)}</p>
          </div>
        </div>
      </div>

      {/* Visual Comparison Chart (Principal vs. Interest) */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex justify-between text-xs font-bold">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            Principal ({principalPct}%)
          </span>
          <span className="flex items-center gap-1.5 text-[#D4AF37]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
            Interest ({interestPct}%)
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-[#132247] overflow-hidden flex border border-[#D4AF37]/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${principalPct}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-emerald-400"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${interestPct}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-[#D4AF37]"
          />
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-1">
        {/* Slider 1: Loan Amount (up to ₹5 Crore) */}
        <div className="flex flex-col gap-1.5 p-3.5 rounded-2xl bg-[#132247]/60 border border-[#D4AF37]/20">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-white/80">Home Loan Amount</span>
            <span className="text-sm font-extrabold text-[#D4AF37]">{formatCrOrLakh(loanAmount)}</span>
          </div>
          <input
            type="range"
            min="2000000"
            max="50000000"
            step="500000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
          />
          <div className="flex justify-between text-[9px] text-white/50 font-bold">
            <span>₹20 Lakh</span>
            <span>₹2.5 Cr</span>
            <span>₹5.00 Crore</span>
          </div>
        </div>

        {/* Slider 2: Interest Rate (6% to 15%) */}
        <div className="flex flex-col gap-1.5 p-3.5 rounded-2xl bg-[#132247]/60 border border-[#D4AF37]/20">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-white/80">Interest Rate (p.a.)</span>
            <span className="text-sm font-extrabold text-[#D4AF37]">{interestRate}%</span>
          </div>
          <input
            type="range"
            min="6.0"
            max="15.0"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
          />
          <div className="flex justify-between text-[9px] text-white/50 font-bold">
            <span>6.0%</span>
            <span>10.5%</span>
            <span>15.0%</span>
          </div>
        </div>

        {/* Slider 3: Loan Tenure (5 to 30 Years) */}
        <div className="flex flex-col gap-1.5 p-3.5 rounded-2xl bg-[#132247]/60 border border-[#D4AF37]/20">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-white/80">Loan Tenure</span>
            <span className="text-sm font-extrabold text-[#D4AF37]">{tenureYears} Years</span>
          </div>
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full accent-[#D4AF37] cursor-pointer h-1.5 bg-[#0A1128] rounded-lg"
          />
          <div className="flex justify-between text-[9px] text-white/50 font-bold">
            <span>5 Years</span>
            <span>15 Years</span>
            <span>30 Years</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={openLeadForm}
        className="mt-auto w-full py-3.5 rounded-2xl bg-[#D4AF37] hover:bg-[#b8952b] text-[#0A1128] text-xs font-extrabold tracking-wider uppercase transition-all shadow-[0_10px_25px_rgba(212,175,55,0.3)] cursor-pointer flex-shrink-0"
      >
        🔒 Request Pre-Approved Home Loan Call
      </button>
    </div>
  );
}
