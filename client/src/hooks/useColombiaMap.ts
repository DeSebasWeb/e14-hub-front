import { useQuery } from '@tanstack/react-query';
import { loadColombiaGeo } from '../services/geoService.ts';

export function useColombiaGeo() {
  return useQuery({
    queryKey: ['geo', 'colombia'],
    queryFn: loadColombiaGeo,
    staleTime: Infinity,
    gcTime: Infinity,
  });
}
