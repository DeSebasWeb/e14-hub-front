import { useMemo } from 'react';
import { geoMercator, geoPath } from 'd3-geo';

export function useMapProjection(width: number, height: number) {
  const projection = useMemo(
    () =>
      geoMercator()
        .center([-73.5, 4.5])
        .scale(width * 3.6)
        .translate([width / 2, height / 2]),
    [width, height],
  );

  const pathGenerator = useMemo(() => geoPath().projection(projection), [projection]);

  return { projection, pathGenerator };
}
