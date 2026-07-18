/**
 * EmiModule.tsx — EMI Calculator overlay
 *
 * Right-aligned modern white & light blue glass panel with interactive sliders.
 */
'use client';

import { useState, useMemo } from 'react';
import { Calculator, IndianRupee, Percent, CalendarDays } from 'lucide-react';

export default function EmiModule() {
  const [loanAmount, setLoanAmount] = useState<number>(35000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);

  const { monthlyEmi, totalPayment, totalInterest, principalPct } = useMemo(() => {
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

    return {
      monthlyEmi: Math.round(emi),
      totalPayment: Math.round(totalPay),
      totalInterest: Math.round(totalInt),
      principalPct: pPct,
    };
  }, [loanAmount, interestRate, tenureYears]);

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div
      className="fixed inset-x-4 bottom-[104px] top-6 md:inset-x-auto md:right-8 md:top-20 md:bottom-20 md:w-[450px] z-40
        bg-white/95 backdrop-blur-3xl rounded-3xl
        border border-white shadow-[0_30px_70px_rgba(15,23,42,0.2)]
        p-6 md:p-8 pointer-events-auto select-none overflow-y-auto text-slate-800
        flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-[#EEF2FF] border border-blue-200/80 flex items-center justify-center shadow-sm">
          <Calculator size={18} className="text-[#2563EB]" />
        </div>
        <div>
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 font-sans">EMI Calculator</h2>
          <p className="text-[10px] text-slate-500 font-bold tracking-wide uppercase mt-0.5">Real-time home loan planner</p>
        </div>
      </div>

      <div className="h-[1px] bg-gradient-to-r from-blue-200 via-slate-200 to-transparent mb-6" />

      {/* Slider: Loan Amount */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <IndianRupee size={12} className="text-[#2563EB]" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Loan Amount</span>
          </div>
          <span className="text-sm font-black text-[#2563EB]">{formatCurrency(loanAmount)}</span>
        </div>
        <input
          type="range"
          min={500000}
          max={50000000}
          step={100000}
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="w-full accent-[#2563EB]"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[8px] font-bold text-slate-400">₹5 L</span>
          <span className="text-[8px] font-bold text-slate-400">₹5 Cr</span>
        </div>
      </div>

      {/* Slider: Interest Rate */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Percent size={12} className="text-[#2563EB]" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Interest Rate</span>
          </div>
          <span className="text-sm font-black text-[#2563EB]">{interestRate}%</span>
        </div>
        <input
          type="range"
          min={6}
          max={15}
          step={0.1}
          value={interestRate}
          onChange={(e) => setInterestRate(Number(e.target.value))}
          className="w-full accent-[#2563EB]"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[8px] font-bold text-slate-400">6%</span>
          <span className="text-[8px] font-bold text-slate-400">15%</span>
        </div>
      </div>

      {/* Slider: Tenure */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <CalendarDays size={12} className="text-[#2563EB]" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Loan Tenure</span>
          </div>
          <span className="text-sm font-black text-[#2563EB]">{tenureYears} Years</span>
        </div>
        <input
          type="range"
          min={5}
          max={30}
          step={1}
          value={tenureYears}
          onChange={(e) => setTenureYears(Number(e.target.value))}
          className="w-full accent-[#2563EB]"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[8px] font-bold text-slate-400">5 Yrs</span>
          <span className="text-[8px] font-bold text-slate-400">30 Yrs</span>
        </div>
      </div>

      {/* Results Summary Box */}
      <div className="bg-gradient-to-br from-[#EEF2FF] to-blue-50/50 border border-blue-200/80 rounded-2xl p-5 mb-6 shadow-sm text-center">
        <p className="text-[9px] font-black uppercase tracking-widest text-[#2563EB] mb-1">Monthly EMI</p>
        <p className="text-3xl font-black text-slate-900 font-sans">{formatCurrency(monthlyEmi)}</p>
        <p className="text-[9px] text-slate-500 mt-1 font-semibold">Estimated principal + interest per month</p>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
          <p className="text-[8px] font-black uppercase tracking-wider text-slate-500">Total Interest</p>
          <p className="text-sm font-black text-slate-900 mt-1">{formatCurrency(totalInterest)}</p>
        </div>
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
          <p className="text-[8px] font-black uppercase tracking-wider text-slate-500">Total Payable</p>
          <p className="text-sm font-black text-slate-900 mt-1">{formatCurrency(totalPayment)}</p>
        </div>
      </div>

      {/* Visual Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-[9px] font-bold mb-1.5">
          <span className="text-[#2563EB]">Principal ({principalPct}%)</span>
          <span className="text-slate-500">Interest ({100 - principalPct}%)</span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden flex">
          <div className="h-full bg-[#2563EB] rounded-l-full transition-all duration-300" style={{ width: `${principalPct}%` }} />
          <div className="h-full bg-blue-300 transition-all duration-300" style={{ width: `${100 - principalPct}%` }} />
        </div>
      </div>

      <p className="text-[8px] text-slate-400 text-center uppercase tracking-wider font-bold mt-auto">
        *Calculations are approximate & subject to bank rates
      </p>
    </div>
  );
}
