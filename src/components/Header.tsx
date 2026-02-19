import { imgAvatar, imgHeaderDiagonal, imgCloudSync, imgConnection } from '../assets'

export function Header() {
  return (
    <header
      className="relative flex items-center w-full overflow-hidden"
      style={{ height: 100, boxShadow: '0px 30px 50px 0px rgba(0,0,0,0.25)', zIndex: 10 }}
    >
      {/* Left black section: profile + tabs */}
      <div className="flex items-center shrink-0 h-full">
        <div className="flex items-center h-full bg-black">
          {/* Profile area */}
          <div className="flex items-center h-full bg-black px-8" style={{ width: 420 }}>
            <div className="flex items-center relative" style={{ paddingLeft: 64 }}>
              {/* Name pill */}
              <div
                className="flex items-center bg-[#1f1f1f] border border-[#1f1f1f] rounded-r-lg pr-8"
                style={{ minHeight: 56 }}
              >
                <div className="flex items-center h-14" style={{ paddingLeft: 72 }}>
                  <p
                    className="text-white text-2xl whitespace-nowrap"
                    style={{
                      fontFamily: "'Barlow', sans-serif",
                      fontWeight: 500,
                      lineHeight: 1.55,
                      letterSpacing: '-0.24px',
                    }}
                  >
                    Ryan Schmidt
                  </p>
                </div>
              </div>
              {/* Avatar (overlapping left) */}
              <div
                className="absolute flex items-center justify-center rounded-full overflow-hidden"
                style={{
                  width: 120,
                  height: 120,
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.5)',
                  padding: 8,
                  boxShadow: '0px 4px 4px 0px rgba(0,0,0,0.4)',
                }}
              >
                <img src={imgAvatar} alt="Ryan Schmidt" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
          </div>

          {/* Tabs: PLAY, MY BAG, ACTIVITY */}
          <div className="flex flex-col items-center justify-center h-full bg-black px-16">
            <div className="flex items-start gap-6 pt-6 px-14">
              <div className="flex items-start">
                <div className="flex items-center justify-center pb-2 border-b-2 border-[#CD1B32]">
                  <p
                    className="uppercase text-white"
                    style={{
                      fontFamily: "var(--font-acumin)",
                      fontWeight: 400,
                      fontStyle: 'italic',
                      fontSize: 56,
                      lineHeight: 0.9,
                    }}
                  >
                    PLAY
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex items-center justify-center pb-2 border-b-2 border-black">
                  <p
                    className="uppercase text-white"
                    style={{
                      fontFamily: "var(--font-acumin)",
                      fontWeight: 400,
                      fontStyle: 'italic',
                      fontSize: 56,
                      lineHeight: 0.9,
                    }}
                  >
                    MY BAG
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex items-center justify-center pb-2 border-b-2 border-black">
                  <p
                    className="uppercase text-white"
                    style={{
                      fontFamily: "var(--font-acumin)",
                      fontWeight: 400,
                      fontStyle: 'italic',
                      fontSize: 56,
                      lineHeight: 0.9,
                    }}
                  >
                    ACTIVITY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal divider image */}
        <div className="flex items-center h-full shrink-0">
          <img
            src={imgHeaderDiagonal}
            alt=""
            className="h-full"
            style={{ width: 47 }}
          />
        </div>
      </div>

      {/* Right section: icons on light background, fills remaining width */}
      <div className="flex flex-1 items-center justify-end gap-4 h-full px-8 bg-[#f7f7f7]">
        {/* Cloud sync icon */}
        <div className="flex items-center justify-center rounded-full bg-[#22c55e] p-2" style={{ width: 40, height: 40 }}>
          <img src={imgCloudSync} alt="Cloud sync" className="w-full h-full" />
        </div>
        {/* Connection icon */}
        <div className="flex items-center justify-center rounded-full bg-[#22c55e] p-2" style={{ width: 40, height: 40 }}>
          <div className="relative w-6 h-6">
            <img src={imgConnection} alt="Connected" className="w-full h-full" />
          </div>
        </div>
        {/* Notification bell (placeholder) */}
        <div className="flex items-center justify-center rounded-full bg-black" style={{ width: 40, height: 40 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
          </svg>
        </div>
      </div>
    </header>
  )
}
