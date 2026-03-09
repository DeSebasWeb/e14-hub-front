export default function MapLegend() {
  return (
    <div className="mx-auto mt-4 w-full max-w-[320px]">
      <p className="mb-1.5 text-center text-[11px] font-medium text-gray-500">Cobertura de procesamiento</p>
      <div className="flex items-center gap-2 text-[11px] text-gray-500">
        <span>0%</span>
        <div className="relative h-2.5 flex-1 overflow-hidden rounded-full">
          <div
            className="h-full w-full rounded-full"
            style={{ background: 'linear-gradient(to right, #e8edf5, #a8bfe0, #7b9bd4, #4a6fb5, #1e3a6e)' }}
          />
          {/* Tick marks */}
          {[25, 50, 75].map((v) => (
            <div
              key={v}
              className="absolute top-0 h-full w-px bg-white/40"
              style={{ left: `${v}%` }}
            />
          ))}
        </div>
        <span>100%</span>
      </div>
    </div>
  );
}
