/**
 * useUnitData.ts
 * Hook to fetch live unit data from /api/units.
 * Used by the viewer overlay and EMI calculator.
 */
import { useEffect, useState } from 'react';
import { type LiveUnit } from '@/src/store/unitStore';

interface UseUnitDataOptions {
  propertyId: string;
  bhkType?: string;
  status?: string;
}

export function useUnitData({ propertyId, bhkType, status }: UseUnitDataOptions) {
  const [units, setUnits] = useState<LiveUnit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!propertyId) return;

    const params = new URLSearchParams({ property_id: propertyId });
    if (bhkType) params.set('bhk_type', bhkType);
    if (status) params.set('status', status);

    setLoading(true);
    fetch(`/api/units?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch units: ${res.status}`);
        return res.json() as Promise<LiveUnit[]>;
      })
      .then(setUnits)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [propertyId, bhkType, status]);

  return { units, loading, error };
}
