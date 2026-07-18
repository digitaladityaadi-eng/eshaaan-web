/**
 * EmiCalculator.tsx — Dynamic EMI calculator panel (Deep Navy Blue palette)
 * Pre-fills principal from the selected unit's live price.
 * Runs entirely client-side using the standard EMI formula.
 */
'use client';

import { useState, useMemo } from 'react';
import { calculateEmi } from '@/src/hooks/useEmi';

interface EmiCalculatorProps {
  basePrice: number;
}

const TENURE_OPTIONS = [60, 120, 180, 240];

function formatINR(n: number): string {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export default function EmiCalculator({ basePrice }: EmiCalculatorProps) {
  const defaultPrincipal = Math.round(basePrice * 0.8);

  const [principal, setPrincipal] = useState(defaultPrincipal);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [tenureMonths, setTenureMonths] = useState(240);

  const { monthlyEmi, totalInterest, totalPayment } = useMemo(
    () => calculateEmi({ principal, annualRate, tenureMonths }),
    [principal, annualRate, tenureMonths]
  );

  useMemo(() => {
    setPrincipal(Math.round(basePrice * 0.8));
  }, [basePrice]);

  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-4 text-[#0A1128]">
      <h3 className="text-tracked-out text-[#0A1128]/70 font-semibold">
        EMI Calculator
      </h3>

      {/* Loan amount slider */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="text-xs text-[#0A1128]/60">Loan Amount</label>
          <span className="text-sm font-bold text-[#0070F3]">
            {formatINR(principal)}
          </span>
        </div>
        <input
          id="emi-principal"
          type="range"
          min={500000}
          max={Math.max(basePrice * 1.1, 15000000)}
          step={100000}
          value={principal}
          onChange={(e) => setPrincipal(Number(e.target.value))}
          className="w-full h-1 bg-[#0A1128]/10 rounded-lg appearance-none cursor-pointer"
          style={{ accentColor: 'var(--blue-accent)' }}
        />
        <div className="flex justify-between text-[10px] text-[#0A1128]/40 mt-1">
          <span>₹5L</span><span>{formatINR(basePrice)}</span>
        </div>
      </div>

      {/* Interest rate */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="text-xs text-[#0A1128]/60">Interest Rate (p.a.)</label>
          <span className="text-sm font-semibold text-[#0A1128]">{annualRate.toFixed(1)}%</span>
        </div>
        <input
          id="emi-rate"
          type="range"
          min={6}
          max={16}
          step={0.1}
          value={annualRate}
          onChange={(e) => setAnnualRate(Number(e.target.value))}
          className="w-full h-1 bg-[#0A1128]/10 rounded-lg appearance-none cursor-pointer"
          style={{ accentColor: 'var(--blue-accent)' }}
        />
        <div className="flex justify-between text-[10px] text-[#0A1128]/40 mt-1">
          <span>6%</span><span>16%</span>
        </div>
      </div>

      {/* Tenure selector */}
      <div>
        <p className="text-xs text-[#0A1128]/60 mb-2">Loan Tenure</p>
        <div className="grid grid-cols-4 gap-1.5">
          {TENURE_OPTIONS.map((t) => (
            <button
              key={t}
              id={`emi-tenure-${t}`}
              onClick={() => setTenureMonths(t)}
              className="text-xs py-1.5 rounded-lg border transition-all duration-150 font-medium"
              style={{
                background: tenureMonths === t ? 'var(--blue-deep)' : 'rgba(10, 17, 40, 0.04)',
                color:      tenureMonths === t ? 'var(--white)' : 'var(--blue-deep)',
                borderColor: tenureMonths === t ? 'var(--blue-deep)' : 'rgba(10, 17, 40, 0.08)',
              }}
            >
              {t / 12}yr
            </button>
          ))}
        </div>
      </div>

      {/* Result */}
      <div
        className="rounded-xl p-4 flex flex-col gap-2"
        style={{ 
          background: 'rgba(0, 112, 243, 0.04)', 
          border: '1px solid rgba(0, 112, 243, 0.15)' 
        }}
      >
        <div className="flex items-baseline gap-1.5">
          <span className="text-xs text-[#0A1128]/50 uppercase tracking-wider">Est. Monthly Payment</span>
        </div>
        <p className="text-3xl font-light text-luxury-serif" style={{ color: 'var(--blue-accent)' }}>
          {formatINR(monthlyEmi)}
          <span className="text-xs font-normal text-[#0A1128]/40 ml-1">/mo</span>
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 mt-2 text-xs text-[#0A1128]/50 border-t border-[#0A1128]/5 pt-2">
          <span>Total Interest</span>
          <span className="text-right text-[#0A1128]/70">{formatINR(totalInterest)}</span>
          <span>Total Principal + Interest</span>
          <span className="text-right text-[#0A1128]/70">{formatINR(totalPayment)}</span>
        </div>
      </div>
    </div>
  );
}
