import {
  imgRapsodoGolf,
  imgFooterDiagonal,
  imgLanguageFlag,
  imgLanguageDropdown,
} from '../assets'

export function Footer() {
  return (
    <footer
      className="relative flex items-center justify-between w-full"
      style={{ height: 80, paddingLeft: 32, isolation: 'isolate' }}
    >
      {/* Left: Rapsodo GOLF logo */}
      <div className="flex items-center h-full shrink-0 z-[2]">
        <div className="flex flex-col items-center justify-center h-full" style={{ paddingRight: 244 }}>
          <div className="overflow-hidden" style={{ width: 396, height: 63 }}>
            <img
              src={imgRapsodoGolf}
              alt="Rapsodo GOLF"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Right: diagonal + black section */}
      <div className="flex flex-1 h-full items-center min-h-0 min-w-0 z-[1]">
        <div className="flex items-center w-full h-full">
          {/* Diagonal divider (rotated 180) */}
          <div className="flex items-center justify-center h-full shrink-0">
            <div className="h-full" style={{ transform: 'rotate(180deg)' }}>
              <img
                src={imgFooterDiagonal}
                alt=""
                className="h-full"
                style={{ aspectRatio: '37.6 / 80' }}
              />
            </div>
          </div>

          {/* Black right section with language dropdown */}
          <div
            className="flex flex-1 items-center justify-end gap-3 h-full bg-black px-8"
          >
            {/* Language dropdown */}
            <div className="flex items-center gap-2 bg-[#1f1f1f] rounded-lg px-2" style={{ height: 48 }}>
              <div className="flex items-center justify-end gap-2 px-2 rounded">
                <div className="overflow-hidden" style={{ width: 24, height: 24 }}>
                  <img src={imgLanguageFlag} alt="US" className="w-full h-full object-cover" />
                </div>
                <p
                  className="text-black uppercase text-center whitespace-pre-wrap"
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 600,
                    fontSize: 14,
                    letterSpacing: '0.98px',
                    lineHeight: 1.4,
                    width: 28,
                    height: 20,
                  }}
                >
                  USD
                </p>
              </div>
              <div style={{ width: 24, height: 24 }}>
                <img src={imgLanguageDropdown} alt="" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
