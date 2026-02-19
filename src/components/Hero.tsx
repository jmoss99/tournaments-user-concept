import { imgCrmBackground } from '../assets'

export function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden bg-black w-full"
      style={{ height: 400 }}
    >
      {/* Background image - this is the full CRM banner from Figma */}
      <img
        src={imgCrmBackground}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Pagination dots at bottom center */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-[7px]">
        <div className="rounded-full" style={{ width: 22, height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 32 }} />
        <div className="rounded-full" style={{ width: 48, height: 6, background: 'rgba(255,255,255,0.5)', borderRadius: 32 }} />
        <div className="rounded-full" style={{ width: 22, height: 6, background: 'rgba(255,255,255,0.2)', borderRadius: 32 }} />
      </div>
    </section>
  )
}
