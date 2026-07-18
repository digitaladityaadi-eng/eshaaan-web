/**
 * useEmi.ts
 * Hook to calculate EMI values.
 * Can call /api/emi-calculate server-side or compute client-side.
 */

export interface EmiInput {
  principal: number;
  annualRate: number;  // in percent e.g. 8.5
  tenureMonths: number;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
}

/**
 * Pure EMI calculation (client-side, no network needed).
 * Formula: EMI = P * r * (1+r)^n / ((1+r)^n - 1)
 */
export function calculateEmi({ principal, annualRate, tenureMonths }: EmiInput): EmiResult {
  const r = annualRate / 12 / 100;
  const n = tenureMonths;

  if (r === 0) {
    const monthlyEmi = principal / n;
    return { monthlyEmi, totalInterest: 0, totalPayment: principal };
  }

  const factor = Math.pow(1 + r, n);
  const monthlyEmi = (principal * r * factor) / (factor - 1);
  const totalPayment = monthlyEmi * n;
  const totalInterest = totalPayment - principal;

  return { monthlyEmi, totalInterest, totalPayment };
}
