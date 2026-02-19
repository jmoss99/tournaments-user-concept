import { Fragment, useEffect, useState } from 'react'

const BASE = import.meta.env.BASE_URL
import {
  imgCardPractice,
  imgCardCourses,
  imgCardGames,
  imgCardPerformance,
  imgCardTournaments,
} from '../assets'

const cards = [
  { id: 'practice', title: 'PRACTICE', image: imgCardPractice },
  { id: 'courses', title: 'COURSES', image: imgCardCourses },
  { id: 'games', title: 'GAMES', image: imgCardGames },
  { id: 'tournaments', title: 'TOURNAMENTS', image: imgCardTournaments },
  { id: 'performance', title: 'PERFORMANCE', image: imgCardPerformance },
]


const SECTION_HEADERS = ['Leaderboard', 'Statistics', 'CTP', 'Long Drive'] as const
type SectionId = (typeof SECTION_HEADERS)[number]

const CTP_PAR_3_HOLE = 16
const CTP_HOLE_YARDAGE = 162

const MOCK_CTP_TOP_25 = [
  { position: 1, name: 'Sahith Theegala', distanceFt: 3.2 },
  { position: 2, name: 'Tony Finau', distanceFt: 4.8 },
  { position: 3, name: 'Scottie Scheffler', distanceFt: 5.1 },
  { position: 4, name: 'J.T. Poston', distanceFt: 6.4 },
  { position: 5, name: 'Max Homa', distanceFt: 7.0 },
  { position: 6, name: 'Brian Harman', distanceFt: 8.2 },
  { position: 7, name: 'Wyndham Clark', distanceFt: 9.5 },
  { position: 8, name: 'Jordan Spieth', distanceFt: 10.1 },
  { position: 9, name: 'Si Woo Kim', distanceFt: 11.3 },
  { position: 10, name: 'Collin Morikawa', distanceFt: 12.0 },
  { position: 11, name: 'Cameron Young', distanceFt: 13.2 },
  { position: 12, name: 'Justin Thomas', distanceFt: 14.1 },
  { position: 13, name: 'Viktor Hovland', distanceFt: 15.4 },
  { position: 14, name: 'Matt Fitzpatrick', distanceFt: 16.2 },
  { position: 15, name: 'Patrick Cantlay', distanceFt: 17.0 },
  { position: 16, name: 'Xander Schauffele', distanceFt: 18.3 },
  { position: 17, name: 'Ludvig Åberg', distanceFt: 19.1 },
  { position: 18, name: 'Rickie Fowler', distanceFt: 20.5 },
  { position: 19, name: 'Tommy Fleetwood', distanceFt: 21.2 },
  { position: 20, name: 'Adam Scott', distanceFt: 22.0 },
  { position: 21, name: 'Sam Burns', distanceFt: 23.4 },
  { position: 22, name: 'Hideki Matsuyama', distanceFt: 24.1 },
  { position: 23, name: 'Jason Day', distanceFt: 25.8 },
  { position: 24, name: 'Corey Conners', distanceFt: 26.5 },
  { position: 25, name: 'Keegan Bradley', distanceFt: 27.2 },
]

const CTP_ACCOUNT_OWNER_ENTRY = { position: 42, name: 'Ryan Schmidt', distanceFt: 45.5 }

const LONG_DRIVE_PAR_5_HOLE = 5

const MOCK_LONG_DRIVE_TOP_25 = [
  { position: 1, name: 'Cameron Young', distanceYards: 342 },
  { position: 2, name: 'Viktor Hovland', distanceYards: 338 },
  { position: 3, name: 'Scottie Scheffler', distanceYards: 335 },
  { position: 4, name: 'Wyndham Clark', distanceYards: 332 },
  { position: 5, name: 'Tony Finau', distanceYards: 329 },
  { position: 6, name: 'Ludvig Åberg', distanceYards: 326 },
  { position: 7, name: 'Xander Schauffele', distanceYards: 323 },
  { position: 8, name: 'Max Homa', distanceYards: 320 },
  { position: 9, name: 'Justin Thomas', distanceYards: 317 },
  { position: 10, name: 'Collin Morikawa', distanceYards: 314 },
  { position: 11, name: 'Jordan Spieth', distanceYards: 311 },
  { position: 12, name: 'Sahith Theegala', distanceYards: 308 },
  { position: 13, name: 'Patrick Cantlay', distanceYards: 305 },
  { position: 14, name: 'Sam Burns', distanceYards: 302 },
  { position: 15, name: 'Matt Fitzpatrick', distanceYards: 299 },
  { position: 16, name: 'Tommy Fleetwood', distanceYards: 296 },
  { position: 17, name: 'Brian Harman', distanceYards: 293 },
  { position: 18, name: 'Rickie Fowler', distanceYards: 290 },
  { position: 19, name: 'Hideki Matsuyama', distanceYards: 287 },
  { position: 20, name: 'Jason Day', distanceYards: 284 },
  { position: 21, name: 'Adam Scott', distanceYards: 281 },
  { position: 22, name: 'Corey Conners', distanceYards: 278 },
  { position: 23, name: 'Keegan Bradley', distanceYards: 275 },
  { position: 24, name: 'Si Woo Kim', distanceYards: 272 },
  { position: 25, name: 'J.T. Poston', distanceYards: 269 },
]

const LONG_DRIVE_ACCOUNT_OWNER_ENTRY = { position: 42, name: 'Ryan Schmidt', distanceYards: 248 }

const MOCK_LEADERBOARD_TOP_25 = [
  { position: 1, name: 'Scottie Scheffler', score: -18 },
  { position: 2, name: 'Wyndham Clark', score: -16 },
  { position: 3, name: 'Sahith Theegala', score: -15 },
  { position: 4, name: 'Justin Thomas', score: -14 },
  { position: 5, name: 'Collin Morikawa', score: -13 },
  { position: 6, name: 'Max Homa', score: -12 },
  { position: 7, name: 'Viktor Hovland', score: -11 },
  { position: 8, name: 'Xander Schauffele', score: -10 },
  { position: 9, name: 'Patrick Cantlay', score: -10 },
  { position: 10, name: 'Ludvig Åberg', score: -9 },
  { position: 11, name: 'Tommy Fleetwood', score: -9 },
  { position: 12, name: 'Matt Fitzpatrick', score: -8 },
  { position: 13, name: 'Jordan Spieth', score: -8 },
  { position: 14, name: 'Cameron Young', score: -7 },
  { position: 15, name: 'Sam Burns', score: -7 },
  { position: 16, name: 'Tony Finau', score: -6 },
  { position: 17, name: 'Hideki Matsuyama', score: -6 },
  { position: 18, name: 'Brian Harman', score: -5 },
  { position: 19, name: 'Keegan Bradley', score: -5 },
  { position: 20, name: 'Jason Day', score: -4 },
  { position: 21, name: 'Rickie Fowler', score: -4 },
  { position: 22, name: 'Corey Conners', score: -3 },
  { position: 23, name: 'Adam Scott', score: -3 },
  { position: 24, name: 'Si Woo Kim', score: -2 },
  { position: 25, name: 'J.T. Poston', score: -2 },
]

const ACCOUNT_OWNER_ENTRY = { position: 42, name: 'Ryan Schmidt', score: 3 }

type RoundStats = {
  longestDriveYards: number
  avgDrivingDistanceYards: number
  fairwaysInRegulationPct: number
  greensInRegulationPct: number
  totalPutts: number
  eagles: number
  birdies: number
  pars: number
  bogeys: number
  doubleBogeys: number
  ace: number
}

const ACCOUNT_OWNER_STATS_ROUND1: RoundStats = {
  longestDriveYards: 279,
  avgDrivingDistanceYards: 258,
  fairwaysInRegulationPct: 61.5,
  greensInRegulationPct: 55.6,
  totalPutts: 31,
  eagles: 0,
  birdies: 3,
  pars: 11,
  bogeys: 3,
  doubleBogeys: 1,
  ace: 0,
}

const ACCOUNT_OWNER_STATS_ROUND2: RoundStats = {
  longestDriveYards: 287,
  avgDrivingDistanceYards: 266,
  fairwaysInRegulationPct: 66.7,
  greensInRegulationPct: 61.1,
  totalPutts: 31,
  eagles: 0,
  birdies: 5,
  pars: 9,
  bogeys: 3,
  doubleBogeys: 1,
  ace: 0,
}

const PARTICIPANTS_TOP_10_LONGEST_DRIVE = [
  { position: 1, name: 'Cameron Young', value: 342 },
  { position: 2, name: 'Viktor Hovland', value: 338 },
  { position: 3, name: 'Scottie Scheffler', value: 335 },
  { position: 4, name: 'Wyndham Clark', value: 332 },
  { position: 5, name: 'Tony Finau', value: 329 },
  { position: 6, name: 'Ludvig Åberg', value: 326 },
  { position: 7, name: 'Xander Schauffele', value: 323 },
  { position: 8, name: 'Max Homa', value: 320 },
  { position: 9, name: 'Justin Thomas', value: 317 },
  { position: 10, name: 'Collin Morikawa', value: 314 },
]

const PARTICIPANTS_TOP_10_AVG_DRIVING = [
  { position: 1, name: 'Cameron Young', value: 318 },
  { position: 2, name: 'Viktor Hovland', value: 312 },
  { position: 3, name: 'Tony Finau', value: 308 },
  { position: 4, name: 'Scottie Scheffler', value: 305 },
  { position: 5, name: 'Wyndham Clark', value: 302 },
  { position: 6, name: 'Ludvig Åberg', value: 299 },
  { position: 7, name: 'Xander Schauffele', value: 296 },
  { position: 8, name: 'Max Homa', value: 293 },
  { position: 9, name: 'Justin Thomas', value: 290 },
  { position: 10, name: 'Jordan Spieth', value: 287 },
]

const PARTICIPANTS_TOP_10_FIR = [
  { position: 1, name: 'Brian Harman', value: 92.9 },
  { position: 2, name: 'Matt Fitzpatrick', value: 89.3 },
  { position: 3, name: 'Collin Morikawa', value: 85.7 },
  { position: 4, name: 'Patrick Cantlay', value: 82.1 },
  { position: 5, name: 'Xander Schauffele', value: 78.6 },
  { position: 6, name: 'Scottie Scheffler', value: 75.0 },
  { position: 7, name: 'Tommy Fleetwood', value: 71.4 },
  { position: 8, name: 'Justin Thomas', value: 67.9 },
  { position: 9, name: 'Viktor Hovland', value: 64.3 },
  { position: 10, name: 'Max Homa', value: 60.7 },
]

const PARTICIPANTS_TOP_10_GIR = [
  { position: 1, name: 'Scottie Scheffler', value: 88.9 },
  { position: 2, name: 'Collin Morikawa', value: 83.3 },
  { position: 3, name: 'Xander Schauffele', value: 77.8 },
  { position: 4, name: 'Patrick Cantlay', value: 72.2 },
  { position: 5, name: 'Viktor Hovland', value: 66.7 },
  { position: 6, name: 'Matt Fitzpatrick', value: 61.1 },
  { position: 7, name: 'Justin Thomas', value: 55.6 },
  { position: 8, name: 'Wyndham Clark', value: 50.0 },
  { position: 9, name: 'Max Homa', value: 44.4 },
  { position: 10, name: 'Jordan Spieth', value: 38.9 },
]

const PARTICIPANTS_TOP_10_PUTTS = [
  { position: 1, name: 'Scottie Scheffler', value: 52 },
  { position: 2, name: 'Patrick Cantlay', value: 54 },
  { position: 3, name: 'Xander Schauffele', value: 55 },
  { position: 4, name: 'Brian Harman', value: 56 },
  { position: 5, name: 'Matt Fitzpatrick', value: 57 },
  { position: 6, name: 'Collin Morikawa', value: 58 },
  { position: 7, name: 'Viktor Hovland', value: 59 },
  { position: 8, name: 'Justin Thomas', value: 60 },
  { position: 9, name: 'Wyndham Clark', value: 61 },
  { position: 10, name: 'Max Homa', value: 62 },
]

const PARTICIPANTS_TOP_10_BIRDIES = [
  { position: 1, name: 'Scottie Scheffler', value: 18 },
  { position: 2, name: 'Wyndham Clark', value: 16 },
  { position: 3, name: 'Sahith Theegala', value: 15 },
  { position: 4, name: 'Justin Thomas', value: 14 },
  { position: 5, name: 'Collin Morikawa', value: 13 },
  { position: 6, name: 'Max Homa', value: 12 },
  { position: 7, name: 'Viktor Hovland', value: 11 },
  { position: 8, name: 'Xander Schauffele', value: 10 },
  { position: 9, name: 'Patrick Cantlay', value: 10 },
  { position: 10, name: 'Ludvig Åberg', value: 9 },
]

const PARTICIPANTS_TOP_10_EAGLES = [
  { position: 1, name: 'Scottie Scheffler', value: 2 },
  { position: 2, name: 'Wyndham Clark', value: 2 },
  { position: 3, name: 'Sahith Theegala', value: 1 },
  { position: 4, name: 'Justin Thomas', value: 1 },
  { position: 5, name: 'Collin Morikawa', value: 1 },
  { position: 6, name: 'Max Homa', value: 1 },
  { position: 7, name: 'Viktor Hovland', value: 1 },
  { position: 8, name: 'Xander Schauffele', value: 1 },
  { position: 9, name: 'Patrick Cantlay', value: 0 },
  { position: 10, name: 'Ludvig Åberg', value: 0 },
]

const PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY = {
  longestDrive: { position: 42, name: 'Ryan Schmidt', value: 287 },
  avgDriving: { position: 38, name: 'Ryan Schmidt', value: 262 },
  fir: { position: 89, name: 'Ryan Schmidt', value: 61.5 },
  gir: { position: 72, name: 'Ryan Schmidt', value: 55.6 },
  putts: { position: 95, name: 'Ryan Schmidt', value: 62 },
  birdies: { position: 56, name: 'Ryan Schmidt', value: 8 },
  eagles: { position: 112, name: 'Ryan Schmidt', value: 0 },
}

// --- Pebble Beach mock data ---

const PB_MOCK_LEADERBOARD_TOP_25 = [
  { position: 1, name: 'Wyndham Clark', score: -14 },
  { position: 2, name: 'Ludvig Åberg', score: -12 },
  { position: 3, name: 'Justin Thomas', score: -11 },
  { position: 4, name: 'Scottie Scheffler', score: -10 },
  { position: 5, name: 'Jordan Spieth', score: -10 },
  { position: 6, name: 'Collin Morikawa', score: -9 },
  { position: 7, name: 'Patrick Cantlay', score: -8 },
  { position: 8, name: 'Matt Fitzpatrick', score: -8 },
  { position: 9, name: 'Max Homa', score: -7 },
  { position: 10, name: 'Xander Schauffele', score: -7 },
  { position: 11, name: 'Tommy Fleetwood', score: -6 },
  { position: 12, name: 'Viktor Hovland', score: -6 },
  { position: 13, name: 'Tony Finau', score: -5 },
  { position: 14, name: 'Sam Burns', score: -5 },
  { position: 15, name: 'Cameron Young', score: -4 },
  { position: 16, name: 'Sahith Theegala', score: -4 },
  { position: 17, name: 'Brian Harman', score: -3 },
  { position: 18, name: 'Jason Day', score: -3 },
  { position: 19, name: 'Rickie Fowler', score: -2 },
  { position: 20, name: 'Si Woo Kim', score: -2 },
  { position: 21, name: 'Hideki Matsuyama', score: -1 },
  { position: 22, name: 'Keegan Bradley', score: -1 },
  { position: 23, name: 'Adam Scott', score: 0 },
  { position: 24, name: 'Corey Conners', score: 1 },
  { position: 25, name: 'J.T. Poston', score: 2 },
]
const PB_ACCOUNT_OWNER_ENTRY = { position: 48, name: 'Ryan Schmidt', score: 5 }

const PB_CTP_LEADERBOARD = [
  { position: 1, name: 'Ludvig Åberg', distance: "4' 2\"" },
  { position: 2, name: 'Scottie Scheffler', distance: "6' 8\"" },
  { position: 3, name: 'Jordan Spieth', distance: "8' 11\"" },
  { position: 4, name: 'Collin Morikawa', distance: "11' 3\"" },
  { position: 5, name: 'Justin Thomas', distance: "14' 7\"" },
  { position: 6, name: 'Max Homa', distance: "17' 1\"" },
  { position: 7, name: 'Wyndham Clark', distance: "19' 5\"" },
  { position: 8, name: 'Patrick Cantlay', distance: "22' 9\"" },
  { position: 9, name: 'Tommy Fleetwood', distance: "25' 4\"" },
  { position: 10, name: 'Matt Fitzpatrick', distance: "28' 6\"" },
]

const PB_LONG_DRIVE_LEADERBOARD = [
  { position: 1, name: 'Scottie Scheffler', distance: '328 yds' },
  { position: 2, name: 'Wyndham Clark', distance: '321 yds' },
  { position: 3, name: 'Justin Thomas', distance: '317 yds' },
  { position: 4, name: 'Tony Finau', distance: '314 yds' },
  { position: 5, name: 'Cameron Young', distance: '311 yds' },
  { position: 6, name: 'Ludvig Åberg', distance: '308 yds' },
  { position: 7, name: 'Jordan Spieth', distance: '304 yds' },
  { position: 8, name: 'Xander Schauffele', distance: '301 yds' },
  { position: 9, name: 'Collin Morikawa', distance: '297 yds' },
  { position: 10, name: 'Sam Burns', distance: '294 yds' },
]

const PAR_BY_HOLE = [4, 4, 3, 4, 5, 4, 3, 4, 4, 4, 4, 3, 4, 5, 4, 3, 4, 4]
const PAR_TOTAL = PAR_BY_HOLE.reduce((a, b) => a + b, 0)

function getMockHoleScoresForRound(roundScoreVsPar: number): number[] {
  const totalStrokes = PAR_TOTAL + roundScoreVsPar
  const base = Math.floor(totalStrokes / 18)
  const remainder = totalStrokes - base * 18
  return PAR_BY_HOLE.map((_, i) => (i < remainder ? base + 1 : base))
}

/** Returns [round1HoleScores, round2HoleScores] for a player's total score (vs par). */
function getMockScorecards(totalScore: number): [number[], number[]] {
  const half = Math.floor(totalScore / 2)
  const round1VsPar = half
  const round2VsPar = totalScore - half
  return [
    getMockHoleScoresForRound(round1VsPar),
    getMockHoleScoresForRound(round2VsPar),
  ]
}

type ScoreCategory = 'eagle-or-better' | 'birdie' | 'par' | 'bogey' | 'double-bogey-or-worse'

function getScoreCategory(strokes: number, par: number): ScoreCategory {
  const vsPar = strokes - par
  if (vsPar <= -2) return 'eagle-or-better'
  if (vsPar === -1) return 'birdie'
  if (vsPar === 0) return 'par'
  if (vsPar === 1) return 'bogey'
  return 'double-bogey-or-worse'
}

const SCORE_CATEGORY_STYLES: Record<ScoreCategory, string> = {
  'eagle-or-better': 'bg-[#166534] text-white font-semibold',      // green – eagle or better
  'birdie': 'bg-[#0E7490] text-white',                             // teal – birdie
  'par': 'bg-[#F3F4F6] text-[#1F1F1F]',                            // gray – par
  'bogey': 'bg-[#EA580C]/20 text-[#C2410C] font-medium',          // orange tint – bogey
  'double-bogey-or-worse': 'bg-[#B91C1C]/20 text-[#B91C1C] font-semibold', // red tint – double bogey or worse
}

function InlineScorecard({ holeScores, roundLabel }: { holeScores: number[]; roundLabel: string }) {
  const totalStrokes = holeScores.reduce((a, b) => a + b, 0)
  const vsPar = totalStrokes - PAR_TOTAL
  const vsParStr = vsPar > 0 ? `+${vsPar}` : vsPar === 0 ? 'E' : String(vsPar)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-[#1F1F1F]" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 14 }}>
          {roundLabel}
        </span>
        <span className="text-[#5C616B]" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13 }}>{vsParStr} vs par</span>
      </div>
      <div className="border border-[#E5E7EB] rounded overflow-hidden">
        <table className="w-full" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13 }}>
          <thead>
            <tr className="bg-[#1F1F1F] text-white">
              <th className="py-2 px-2 font-semibold text-center w-8">H</th>
              {Array.from({ length: 18 }, (_, i) => (
                <th key={i} className="py-2 px-1 font-semibold text-center w-8">{i + 1}</th>
              ))}
              <th className="py-2 px-2 font-semibold text-center w-10">T</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#E5E7EB]">
              <td className="py-1.5 px-2 text-center text-[#1F1F1F]">P</td>
              {PAR_BY_HOLE.map((par, i) => (
                <td key={i} className="py-1.5 px-1 text-center text-[#1F1F1F]">{par}</td>
              ))}
              <td className="py-1.5 px-2 text-center font-medium text-[#1F1F1F]">{PAR_TOTAL}</td>
            </tr>
            <tr className="font-medium">
              <td className="py-1.5 px-2 text-center text-[#1F1F1F] bg-[#F9FAFB]">S</td>
              {holeScores.map((s, i) => {
                const category = getScoreCategory(s, PAR_BY_HOLE[i])
                return (
                  <td key={i} className={`py-1.5 px-1 text-center ${SCORE_CATEGORY_STYLES[category]}`}>
                    {s}
                  </td>
                )
              })}
              <td className="py-1.5 px-2 text-center font-semibold text-[#1F1F1F] bg-[#F9FAFB]">{totalStrokes}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PositionCell({ position }: { position: number }) {
  if (position === 1) {
    return (
      <span className="inline-flex items-center justify-center" title="1st">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="#FFD700" stroke="#D4AF37" strokeWidth="1.5" />
          <text x="12" y="16" textAnchor="middle" fill="#1F1F1F" fontSize="12" fontWeight="bold">1</text>
        </svg>
      </span>
    )
  }
  if (position === 2) {
    return (
      <span className="inline-flex items-center justify-center" title="2nd">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="#C0C0C0" stroke="#A8A8A8" strokeWidth="1.5" />
          <text x="12" y="16" textAnchor="middle" fill="#1F1F1F" fontSize="12" fontWeight="bold">2</text>
        </svg>
      </span>
    )
  }
  if (position === 3) {
    return (
      <span className="inline-flex items-center justify-center" title="3rd">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill="#CD7F32" stroke="#B87333" strokeWidth="1.5" />
          <text x="12" y="16" textAnchor="middle" fill="#1F1F1F" fontSize="12" fontWeight="bold">3</text>
        </svg>
      </span>
    )
  }
  return <span className="font-medium text-[#1F1F1F]">{position}</span>
}

export function CategoryCards({
  tournamentsOpen,
  onOpenTournaments,
  onCloseTournaments,
  onGameplayChange,
}: {
  tournamentsOpen: boolean
  onOpenTournaments: () => void
  onCloseTournaments: () => void
  onGameplayChange?: (active: boolean) => void
}) {
  const [selectedTournamentId, setSelectedTournamentId] = useState<string | null>(null)
  const [selectedPlayerPosition, setSelectedPlayerPosition] = useState<number | null>(null)
  const [selectedSection, setSelectedSection] = useState<SectionId>('Leaderboard')
  const [selectedStatsView, setSelectedStatsView] = useState<'My Stats' | 'Participants Stats'>('My Stats')
  const [statsDropdownOpen, setStatsDropdownOpen] = useState(false)
  const [showWarmUp, setShowWarmUp] = useState(true)
  const [currentHole, setCurrentHole] = useState(1)
  const [leaderboardOpen, setLeaderboardOpen] = useState(true)
  const [showScorecard, setShowScorecard] = useState(false)

  const isGameplay = tournamentsOpen && selectedTournamentId === 'pebble-beach-gameplay'
  useEffect(() => {
    onGameplayChange?.(isGameplay)
  }, [isGameplay, onGameplayChange])

  if (tournamentsOpen && selectedTournamentId === 'pebble-beach-leaderboard') {
    return (
      <section
        className="flex flex-col w-full min-h-0 bg-white overflow-y-auto flex-1"
        style={{ padding: '32px 48px 48px' }}
      >
        <div className="flex flex-col w-full max-w-[1600px] mx-auto gap-8 flex-1">
          <button
            type="button"
            onClick={() => setSelectedTournamentId('pebble-beach')}
            className="self-start flex items-center gap-2 text-[#5C616B] hover:text-[#000] transition-colors"
            style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, fontWeight: 500 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to tournament
          </button>

          {/* Tabs */}
          <div className="flex flex-row flex-wrap items-center gap-8">
            {SECTION_HEADERS.map((header) => (
              <div key={header} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSection(header)
                    if (header === 'Statistics') setStatsDropdownOpen(true)
                    else setStatsDropdownOpen(false)
                  }}
                  className={`uppercase font-semibold pb-2 border-b-2 transition-colors ${
                    selectedSection === header
                      ? 'text-[#1F1F1F] border-[#1F1F1F]'
                      : 'text-[#5C616B] border-transparent hover:text-[#1F1F1F]'
                  }`}
                  style={{ fontFamily: "'Barlow', sans-serif", fontSize: 18, lineHeight: 1.2 }}
                >
                  {header}
                </button>
                {header === 'Statistics' && selectedSection === 'Statistics' && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setStatsDropdownOpen((open) => !open)}
                      className="flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-semibold text-[#1F1F1F] shadow-sm hover:bg-[#F9FAFB] transition-colors"
                    >
                      {selectedStatsView}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform ${statsDropdownOpen ? 'rotate-180' : ''}`}>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    {statsDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" aria-hidden onClick={() => setStatsDropdownOpen(false)} />
                        <div className="absolute left-0 top-full z-20 mt-1 min-w-[180px] rounded-lg border border-[#E5E7EB] bg-white py-1 shadow-lg">
                          <button type="button" onClick={() => { setSelectedStatsView('My Stats'); setStatsDropdownOpen(false) }} className={`block w-full px-4 py-2.5 text-left text-sm font-medium ${selectedStatsView === 'My Stats' ? 'bg-[#F0F9FF] text-[#1F1F1F]' : 'text-[#1F1F1F] hover:bg-[#F9FAFB]'}`}>My Stats</button>
                          <button type="button" onClick={() => { setSelectedStatsView('Participants Stats'); setStatsDropdownOpen(false) }} className={`block w-full px-4 py-2.5 text-left text-sm font-medium ${selectedStatsView === 'Participants Stats' ? 'bg-[#F0F9FF] text-[#1F1F1F]' : 'text-[#1F1F1F] hover:bg-[#F9FAFB]'}`}>Participants Stats</button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Leaderboard tab */}
          {selectedSection === 'Leaderboard' && (
          <div className="flex flex-col gap-4 flex-1 min-h-0">
            <h4 className="text-[#1F1F1F] uppercase font-semibold shrink-0" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}>
              AT&T Pebble Beach Pro-Am — Leaderboard
            </h4>
            <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
              <div className="overflow-auto flex-1 min-h-0">
                <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                  <colgroup><col className="w-24" /><col /><col className="w-28" /></colgroup>
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-[#1F1F1F] text-white">
                      <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                      <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                      <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PB_MOCK_LEADERBOARD_TOP_25.map((row) => {
                      const isExpanded = selectedPlayerPosition === row.position
                      const [round1Scores, round2Scores] = getMockScorecards(row.score)
                      return (
                        <Fragment key={row.position}>
                          <tr
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelectedPlayerPosition((prev) => (prev === row.position ? null : row.position))}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPlayerPosition((prev) => (prev === row.position ? null : row.position)) } }}
                            className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD1B32] focus-visible:ring-inset ${isExpanded ? 'bg-[#F0F9FF]' : ''}`}
                          >
                            <td className="py-3.5 px-5 text-[#1F1F1F]"><PositionCell position={row.position} /></td>
                            <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                            <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                              {row.score > 0 ? `+${row.score}` : row.score === 0 ? 'E' : row.score}
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr>
                              <td colSpan={3} className="p-0 align-top">
                                <div className="bg-[#F8FAFC] border-b border-[#E5E7EB] px-5 py-4">
                                  <div className="flex flex-col sm:flex-row gap-6">
                                    <InlineScorecard holeScores={round1Scores} roundLabel="Round 1" />
                                    <InlineScorecard holeScores={round2Scores} roundLabel="Round 2" />
                                  </div>
                                  <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedPlayerPosition(null) }} className="mt-3 text-sm text-[#5C616B] hover:text-[#1F1F1F]" style={{ fontFamily: "'Barlow', sans-serif" }}>Close scorecard</button>
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      )
                    })}
                  </tbody>
                  <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                    <Fragment key={PB_ACCOUNT_OWNER_ENTRY.position}>
                      {(() => {
                        const isExpanded = selectedPlayerPosition === PB_ACCOUNT_OWNER_ENTRY.position
                        const [round1Scores, round2Scores] = getMockScorecards(PB_ACCOUNT_OWNER_ENTRY.score)
                        return (
                          <>
                            <tr
                              role="button" tabIndex={0}
                              onClick={() => setSelectedPlayerPosition((prev) => (prev === PB_ACCOUNT_OWNER_ENTRY.position ? null : PB_ACCOUNT_OWNER_ENTRY.position))}
                              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedPlayerPosition((prev) => (prev === PB_ACCOUNT_OWNER_ENTRY.position ? null : PB_ACCOUNT_OWNER_ENTRY.position)) } }}
                              className={`bg-[#E0F2FE] font-semibold hover:opacity-90 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD1B32] focus-visible:ring-inset ${isExpanded ? 'ring-2 ring-[#CD1B32] ring-inset' : ''}`}
                            >
                              <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{PB_ACCOUNT_OWNER_ENTRY.position}</td>
                              <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{PB_ACCOUNT_OWNER_ENTRY.name}</td>
                              <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                                {PB_ACCOUNT_OWNER_ENTRY.score > 0 ? `+${PB_ACCOUNT_OWNER_ENTRY.score}` : PB_ACCOUNT_OWNER_ENTRY.score === 0 ? 'E' : PB_ACCOUNT_OWNER_ENTRY.score}
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr>
                                <td colSpan={3} className="p-0 align-top">
                                  <div className="bg-[#F8FAFC] border-b border-[#E5E7EB] px-5 py-4">
                                    <div className="flex flex-col sm:flex-row gap-6">
                                      <InlineScorecard holeScores={round1Scores} roundLabel="Round 1" />
                                      <InlineScorecard holeScores={round2Scores} roundLabel="Round 2" />
                                    </div>
                                    <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedPlayerPosition(null) }} className="mt-3 text-sm text-[#5C616B] hover:text-[#1F1F1F]" style={{ fontFamily: "'Barlow', sans-serif" }}>Close scorecard</button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </>
                        )
                      })()}
                    </Fragment>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          )}

          {/* CTP tab */}
          {selectedSection === 'CTP' && (
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              <h4 className="text-[#1F1F1F] uppercase font-semibold shrink-0" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}>
                CTP – Hole 5 – 175 yd (Par 3)
              </h4>
              <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
                <div className="overflow-auto flex-1 min-h-0">
                  <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    <colgroup><col className="w-24" /><col /><col className="w-28" /></colgroup>
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-[#1F1F1F] text-white">
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                        <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Distance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_CTP_TOP_25.map((row) => (
                        <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="py-3.5 px-5 text-[#1F1F1F]"><PositionCell position={row.position} /></td>
                          <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                          <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">{row.distanceFt} ft</td>
                        </tr>
                      ))}
                    </tbody>
                    <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                      <tr className="bg-[#E0F2FE] font-semibold">
                        <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{CTP_ACCOUNT_OWNER_ENTRY.position}</td>
                        <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{CTP_ACCOUNT_OWNER_ENTRY.name}</td>
                        <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">{CTP_ACCOUNT_OWNER_ENTRY.distanceFt} ft</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Long Drive tab */}
          {selectedSection === 'Long Drive' && (
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              <h4 className="text-[#1F1F1F] uppercase font-semibold shrink-0" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}>
                Long Drive – Hole 6 (Par 5)
              </h4>
              <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
                <div className="overflow-auto flex-1 min-h-0">
                  <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    <colgroup><col className="w-24" /><col /><col className="w-28" /></colgroup>
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-[#1F1F1F] text-white">
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                        <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Distance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_LONG_DRIVE_TOP_25.map((row) => (
                        <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="py-3.5 px-5 text-[#1F1F1F]"><PositionCell position={row.position} /></td>
                          <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                          <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">{row.distanceYards} yd</td>
                        </tr>
                      ))}
                    </tbody>
                    <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                      <tr className="bg-[#E0F2FE] font-semibold">
                        <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{LONG_DRIVE_ACCOUNT_OWNER_ENTRY.position}</td>
                        <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{LONG_DRIVE_ACCOUNT_OWNER_ENTRY.name}</td>
                        <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">{LONG_DRIVE_ACCOUNT_OWNER_ENTRY.distanceYards} yd</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Statistics tab */}
          {selectedSection === 'Statistics' && (
            <div className="flex flex-col gap-8 flex-1 min-h-0" style={{ fontFamily: "'Barlow', sans-serif" }}>
              <div>
                <h2 className="text-[#1F1F1F] font-bold text-2xl tracking-tight">Statistics</h2>
                <p className="text-[#5C616B] text-sm mt-1">
                  {selectedStatsView === 'My Stats' ? `${PB_ACCOUNT_OWNER_ENTRY.name} – by round` : 'All participants – combined'}
                </p>
              </div>

              {selectedStatsView === 'My Stats' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {([['Round 1', ACCOUNT_OWNER_STATS_ROUND1], ['Round 2', ACCOUNT_OWNER_STATS_ROUND2]] as const).map(([roundLabel, stats]) => (
                    <div key={roundLabel} className="flex flex-col gap-5">
                      <h3 className="text-[#1F1F1F] font-semibold text-lg border-b-2 border-[#1F1F1F] pb-2 w-fit">{roundLabel}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Longest Drive</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.longestDriveYards} <span className="text-lg font-medium text-[#5C616B]">yd</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">AVG Driving Distance</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.avgDrivingDistanceYards} <span className="text-lg font-medium text-[#5C616B]">yd</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Total Putts</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.totalPutts}</div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Fairways in Regulation</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.fairwaysInRegulationPct}<span className="text-lg font-medium text-[#5C616B]">%</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow sm:col-span-2">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Greens in Regulation</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.greensInRegulationPct}<span className="text-lg font-medium text-[#5C616B]">%</span></div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
                        <h4 className="text-[#1F1F1F] font-semibold text-xs uppercase tracking-wider mb-3">Score breakdown</h4>
                        <div className="flex flex-wrap gap-2">
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] text-[#92400E] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.ace}</span><span className="text-xs font-medium">Ace</span></div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#166534]/10 text-[#166534] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.eagles}</span><span className="text-xs font-medium">Eagles</span></div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7490]/10 text-[#0E7490] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.birdies}</span><span className="text-xs font-medium">Birdies</span></div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F4F6] text-[#374151] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.pars}</span><span className="text-xs font-medium">Pars</span></div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C]/10 text-[#C2410C] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.bogeys}</span><span className="text-xs font-medium">Bogeys</span></div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C]/10 text-[#B91C1C] px-3 py-2"><span className="text-base font-bold tabular-nums">{stats.doubleBogeys}</span><span className="text-xs font-medium">Double Bogeys</span></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedStatsView === 'Participants Stats' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {[
                    { title: 'Longest Drive', data: PARTICIPANTS_TOP_10_LONGEST_DRIVE, format: (v: number) => `${v} yd`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.longestDrive },
                    { title: 'AVG Driving Distance', data: PARTICIPANTS_TOP_10_AVG_DRIVING, format: (v: number) => `${v} yd`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.avgDriving },
                    { title: 'Fairways in Regulation %', data: PARTICIPANTS_TOP_10_FIR, format: (v: number) => `${v}%`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.fir },
                    { title: 'Greens in Regulation %', data: PARTICIPANTS_TOP_10_GIR, format: (v: number) => `${v}%`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.gir },
                    { title: 'Total Putts (fewest)', data: PARTICIPANTS_TOP_10_PUTTS, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.putts },
                    { title: 'Most Birdies', data: PARTICIPANTS_TOP_10_BIRDIES, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.birdies },
                    { title: 'Most Eagles', data: PARTICIPANTS_TOP_10_EAGLES, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.eagles },
                  ].map(({ title, data, format, owner }) => (
                    <div key={title} className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm">
                      <h3 className="text-[#1F1F1F] font-semibold text-sm uppercase tracking-wider px-5 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">{title}</h3>
                      <table className="w-full" style={{ fontFamily: "'Barlow', sans-serif" }}>
                        <thead>
                          <tr className="bg-[#1F1F1F] text-white">
                            <th className="text-left py-2.5 px-4 font-semibold text-xs uppercase tracking-wide w-14">Pos</th>
                            <th className="text-left py-2.5 px-4 font-semibold text-xs uppercase tracking-wide">Player</th>
                            <th className="text-right py-2.5 px-4 font-semibold text-xs uppercase tracking-wide w-24">Value</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.map((row) => (
                            <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                              <td className="py-2.5 px-4 text-[#1F1F1F]"><PositionCell position={row.position} /></td>
                              <td className="py-2.5 px-4 text-[#1F1F1F] text-sm">{row.name}</td>
                              <td className="py-2.5 px-4 text-right font-medium text-[#1F1F1F] text-sm tabular-nums">{format(row.value)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                          <tr className="bg-[#E0F2FE] font-semibold">
                            <td className="py-2.5 px-4 font-medium text-[#1F1F1F] text-sm">{owner.position}</td>
                            <td className="py-2.5 px-4 text-[#1F1F1F] text-sm">{owner.name}</td>
                            <td className="py-2.5 px-4 text-right font-medium text-[#1F1F1F] text-sm tabular-nums">{format(owner.value)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    )
  }

  if (tournamentsOpen && selectedTournamentId === 'pebble-beach') {
    return (
      <section className="relative flex-1 w-full overflow-hidden rounded-lg">
        {/* Full-bleed background image */}
        <img
          src={`${BASE}pebble-beach.png`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ objectPosition: 'left center' }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(172deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 52%, rgb(0,0,0) 76%)' }}
        />

        {/* Close (X) button */}
        <button
          type="button"
          onClick={() => setSelectedTournamentId(null)}
          className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {/* Full-height layout */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Title at top center */}
          <div className="flex items-center justify-center pt-12 pb-6" style={{ marginTop: 40 }}>
            <h2
              className="text-white uppercase text-center"
              style={{
                fontFamily: "var(--font-acumin)",
                fontWeight: 700,
                fontStyle: 'italic',
                fontSize: 64,
                lineHeight: 0.9,
                textShadow: '0 2px 12px rgba(0,0,0,0.5)',
              }}
            >
              AT&T Pebble Beach Pro-Am
            </h2>
          </div>

          {/* Tournament details card — right below title */}
          <div className="flex justify-center px-8">
            <div
              className="rounded-xl px-8 py-6 backdrop-blur-sm"
              style={{ backgroundColor: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <h3
                className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ fontFamily: "'Barlow', sans-serif" }}
              >
                Tournament Details
              </h3>
              <div className="grid grid-cols-3 gap-x-12 gap-y-4" style={{ fontFamily: "'Barlow', sans-serif" }}>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Course</span>
                  <span className="text-white text-sm font-medium">Pebble Beach Golf Links</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Dates</span>
                  <span className="text-white text-sm font-medium">Feb 10 – Feb 16, 2026</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Participants</span>
                  <span className="text-white text-sm font-medium">156</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Holes / Rounds</span>
                  <span className="text-white text-sm font-medium">18 Holes &bull; 2 Rounds</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Tee Box</span>
                  <span className="text-white text-sm font-medium">Tournament (Blue)</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Putting</span>
                  <span className="text-white text-sm font-medium">Standard</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Green Stimp</span>
                  <span className="text-white text-sm font-medium">11.5</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Wind</span>
                  <span className="text-white text-sm font-medium">Coastal 10–20 mph</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/45 uppercase tracking-wider font-medium">Green Firmness</span>
                  <span className="text-white text-sm font-medium">Medium</span>
                </div>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Action buttons anchored to bottom right */}
          <div className="flex items-end justify-end gap-4 p-8">
            <button
              type="button"
              onClick={() => {
                setSelectedTournamentId('pebble-beach-leaderboard')
              }}
              className="flex items-center justify-center gap-5 h-14 px-9 rounded-lg text-lg font-semibold uppercase tracking-wider text-white hover:opacity-90 transition-opacity cursor-pointer"
              style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: '#CD1B32' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 21v-6h4v6" />
                <path d="M12 15V9h4v12" />
                <path d="M4 21V12h4v9" />
              </svg>
              Leaderboard
            </button>
            <button
              type="button"
              onClick={() => setSelectedTournamentId('pebble-beach-gameplay')}
              className="flex items-center justify-center gap-5 h-14 px-9 rounded-lg text-lg font-semibold uppercase tracking-wider text-white hover:opacity-90 transition-opacity cursor-pointer"
              style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: '#CD1B32' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Start Tournament
            </button>
          </div>
        </div>
      </section>
    )
  }

  if (tournamentsOpen && selectedTournamentId === 'pebble-beach-gameplay') {
    const PAR_BY_HOLE = [4, 3, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 3, 4, 5]
    const currentPar = PAR_BY_HOLE[(currentHole - 1) % 18]
    const HOLE_IMAGES = [`${BASE}gameplay.png`, `${BASE}gameplay-hole2.png`, `${BASE}gameplay-hole3.png`, `${BASE}gameplay-hole4.png`]
    const holeImage = HOLE_IMAGES[Math.min(currentHole - 1, HOLE_IMAGES.length - 1)]
    const leaderboardType: 'tournament' | 'ctp' | 'longdrive' | 'none' =
      currentHole >= 4 ? 'none' : currentPar === 3 ? 'ctp' : currentHole >= 3 ? 'longdrive' : 'tournament'

    return (
      <section className="relative flex-1 w-full overflow-hidden rounded-lg">
        <img
          key={currentHole}
          src={holeImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <button
          type="button"
          onClick={() => {
            setSelectedTournamentId('pebble-beach')
            setShowWarmUp(true)
            setCurrentHole(1)
          }}
          className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {showWarmUp ? (
          <div className="absolute inset-0 z-30 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>
            <div className="flex flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <h2
                  className="text-white uppercase text-center"
                  style={{
                    fontFamily: "var(--font-acumin)",
                    fontWeight: 700,
                    fontStyle: 'italic',
                    fontSize: 72,
                    lineHeight: 0.9,
                    textShadow: '0 2px 16px rgba(0,0,0,0.4)',
                  }}
                >
                  Warm-Up
                </h2>
                <p
                  className="text-white/80 uppercase text-center tracking-widest"
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 500,
                    fontSize: 20,
                    letterSpacing: '0.15em',
                  }}
                >
                  Hit a couple of shots
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWarmUp(false)}
                className="px-12 py-4 text-white uppercase font-semibold tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: 18,
                  backgroundColor: '#CD1B32',
                  borderRadius: 4,
                }}
              >
                Ready to Play
              </button>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 z-20 flex pointer-events-none">
            {/* Left: collapsible leaderboard panel */}
            {leaderboardType !== 'none' && <><div
              className="pointer-events-auto shrink-0 transition-all duration-300 ml-3"
              style={{
                marginTop: 160,
                width: leaderboardOpen ? 240 : 0,
                marginLeft: leaderboardOpen ? 12 : 0,
                overflow: 'hidden',
              }}
            >
              <div
                className="flex flex-col rounded-xl"
                style={{
                  width: 240,
                  maxHeight: 'calc(100% - 24px)',
                  backgroundColor: 'rgba(0,0,0,0.45)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Panel header */}
                <div className="flex items-center justify-between px-3 py-2.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3
                    className="text-white/90 uppercase font-bold tracking-wider"
                    style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11 }}
                  >
                    {leaderboardType === 'ctp' ? 'Closest to Pin' : leaderboardType === 'longdrive' ? 'Long Drive' : 'Leaderboard'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setLeaderboardOpen(false)}
                    className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label="Collapse leaderboard"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                </div>

                {/* Leaderboard rows */}
                <div className="overflow-y-auto" style={{ fontFamily: "'Barlow', sans-serif", maxHeight: 320 }}>
                  {(leaderboardType === 'ctp' || leaderboardType === 'longdrive') ? (
                    (leaderboardType === 'ctp' ? PB_CTP_LEADERBOARD : PB_LONG_DRIVE_LEADERBOARD).map((row) => (
                      <div
                        key={row.position}
                        className="flex items-center px-3 py-1"
                        style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                      >
                        <span className="text-white/35 font-semibold" style={{ width: 22, fontSize: 10 }}>
                          {row.position}
                        </span>
                        <span className="text-white/70 font-medium flex-1 truncate" style={{ fontSize: 12 }}>
                          {row.name}
                        </span>
                        <span className="font-bold text-white" style={{ fontSize: 12 }}>
                          {row.distance}
                        </span>
                      </div>
                    ))
                  ) : (
                    <>
                      {PB_MOCK_LEADERBOARD_TOP_25.slice(0, 10).map((row) => (
                        <div
                          key={row.position}
                          className="flex items-center px-3 py-1"
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                        >
                          <span className="text-white/35 font-semibold" style={{ width: 22, fontSize: 10 }}>
                            {row.position}
                          </span>
                          <span className="text-white/70 font-medium flex-1 truncate" style={{ fontSize: 12 }}>
                            {row.name}
                          </span>
                          <span className="font-bold text-white" style={{ fontSize: 12 }}>
                            {row.score === 0 ? 'E' : row.score > 0 ? `+${row.score}` : row.score}
                          </span>
                        </div>
                      ))}

                      <div className="px-3 py-0.5">
                        <div className="border-t border-dashed" style={{ borderColor: 'rgba(255,255,255,0.12)' }} />
                      </div>
                      <div
                        className="flex items-center px-3 py-1"
                        style={{ backgroundColor: 'rgba(205,27,50,0.3)' }}
                      >
                        <span className="text-white/35 font-semibold" style={{ width: 22, fontSize: 10 }}>
                          {PB_ACCOUNT_OWNER_ENTRY.position}
                        </span>
                        <span className="text-white font-bold flex-1 truncate" style={{ fontSize: 12 }}>
                          {PB_ACCOUNT_OWNER_ENTRY.name}
                        </span>
                        <span className="font-bold text-white" style={{ fontSize: 12 }}>
                          +{PB_ACCOUNT_OWNER_ENTRY.score}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Collapse toggle (visible when panel is closed) */}
            {!leaderboardOpen && (
              <div className="pointer-events-auto pl-4" style={{ paddingTop: 160 }}>
                <button
                  type="button"
                  onClick={() => setLeaderboardOpen(true)}
                  className="flex items-center gap-2 rounded-lg px-4 py-3 hover:opacity-90 transition-opacity cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    fontFamily: "'Barlow', sans-serif",
                  }}
                  aria-label="Show leaderboard"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 21v-6h4v6" /><path d="M12 15V9h4v12" /><path d="M4 21V12h4v9" />
                  </svg>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
            </>}

            {/* Right content area */}
            <div className="flex flex-col flex-1">
              {/* Top bar: hole info */}
              <div className="flex items-center justify-between px-10 pt-6">
                <div className="flex items-center gap-6 pointer-events-auto">
                  <div
                    className="flex items-center gap-4 rounded-lg px-6 py-3"
                    style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                  >
                    <div className="flex flex-col items-center" style={{ fontFamily: "'Barlow', sans-serif" }}>
                      <span className="text-white/50 text-xs uppercase tracking-wider font-medium">Hole</span>
                      <span className="text-white text-3xl font-bold" style={{ lineHeight: 1 }}>{currentHole}</span>
                    </div>
                    <div className="w-px h-10 bg-white/20" />
                    <div className="flex flex-col items-center" style={{ fontFamily: "'Barlow', sans-serif" }}>
                      <span className="text-white/50 text-xs uppercase tracking-wider font-medium">Par</span>
                      <span className="text-white text-3xl font-bold" style={{ lineHeight: 1 }}>{currentPar}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1" />

              {/* Bottom bar: Next Hole button */}
              <div className="flex items-end justify-end px-10 pb-8 pointer-events-auto">
              {currentHole < 4 && (
                <button
                  type="button"
                  onClick={() => {
                    const nextHole = currentHole + 1
                    setCurrentHole(nextHole)
                    if (nextHole >= 4) setShowScorecard(true)
                  }}
                  className="flex items-center gap-3 px-8 py-4 text-white uppercase font-semibold tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 18,
                    backgroundColor: '#CD1B32',
                    borderRadius: 6,
                  }}
                >
                  Next Hole
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              )}
              </div>
            </div>
          </div>
        )}

        {/* Scorecard popup */}
        {showScorecard && (() => {
          const SC_PAR  = [4, 3, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 3, 4, 5]
          const SC_SCORE = [4, 3, 5, 4, 4, 5, 2, 5, 4, 5, 4, 3, 5, 6, 4, 3, 4, 6]
          const SC_GIR  = [true,true,false,true,false,true,true,false,true,false,true,true,false,false,true,true,true,false]
          const SC_FIR  = [true,true,true,false,null,true,null,true,false,true,true,null,true,false,true,null,true,true]
          const outPar = SC_PAR.slice(0,9).reduce((a,b)=>a+b,0)
          const inPar  = SC_PAR.slice(9).reduce((a,b)=>a+b,0)
          const outScore = SC_SCORE.slice(0,9).reduce((a,b)=>a+b,0)
          const inScore  = SC_SCORE.slice(9).reduce((a,b)=>a+b,0)
          const totalPar = outPar + inPar
          const totalScore = outScore + inScore
          const girCount = SC_GIR.filter(Boolean).length
          const firHoles = SC_FIR.filter(v => v !== null)
          const firCount = firHoles.filter(Boolean).length

          function scoreColor(score: number, par: number) {
            const diff = score - par
            if (diff <= -2) return '#22c55e'
            if (diff === -1) return '#86efac'
            if (diff === 0) return 'transparent'
            if (diff === 1) return '#fca5a5'
            return '#ef4444'
          }

          return (
            <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  width: '92%',
                  maxWidth: 1680,
                  backgroundColor: 'rgba(15,15,15,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontFamily: "'Barlow', sans-serif",
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
                        <circle cx="12" cy="8" r="4" /><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-xl uppercase tracking-wide">Ryan Schmidt</h2>
                      <p className="text-white/40 text-sm tracking-wider uppercase">Round Scorecard</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-8">
                      <div className="text-center">
                        <p className="text-white/40 text-[10px] uppercase tracking-widest font-medium">Total</p>
                        <p className="text-white text-2xl font-bold" style={{ lineHeight: 1 }}>{totalScore}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white/40 text-[10px] uppercase tracking-widest font-medium">vs Par</p>
                        <p className={`text-2xl font-bold ${totalScore - totalPar > 0 ? 'text-[#ef4444]' : totalScore - totalPar < 0 ? 'text-[#22c55e]' : 'text-white'}`} style={{ lineHeight: 1 }}>
                          {totalScore - totalPar === 0 ? 'E' : totalScore - totalPar > 0 ? `+${totalScore - totalPar}` : totalScore - totalPar}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowScorecard(false)
                        setSelectedTournamentId('pebble-beach-leaderboard')
                        setCurrentHole(1)
                        setShowWarmUp(true)
                      }}
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                      aria-label="Close scorecard"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Scorecard table */}
                <div className="px-8 py-5 overflow-x-auto">
                  <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: '3px 0' }}>
                    <thead>
                      <tr>
                        <th className="text-white/40 text-[10px] uppercase tracking-widest font-medium text-left px-2 pb-2" style={{ width: 70 }}>Hole</th>
                        {Array.from({ length: 9 }, (_, i) => (
                          <th key={i} className="text-white/50 text-xs font-semibold text-center px-1 pb-2" style={{ width: 52 }}>{i + 1}</th>
                        ))}
                        <th className="text-white/60 text-xs font-bold text-center px-2 pb-2" style={{ width: 56, borderLeft: '1px solid rgba(255,255,255,0.1)' }}>OUT</th>
                        {Array.from({ length: 9 }, (_, i) => (
                          <th key={i+9} className="text-white/50 text-xs font-semibold text-center px-1 pb-2" style={{ width: 52 }}>{i + 10}</th>
                        ))}
                        <th className="text-white/60 text-xs font-bold text-center px-2 pb-2" style={{ width: 56, borderLeft: '1px solid rgba(255,255,255,0.1)' }}>IN</th>
                        <th className="text-white text-xs font-bold text-center px-2 pb-2" style={{ width: 60, borderLeft: '1px solid rgba(255,255,255,0.15)' }}>TOT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Par row */}
                      <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                        <td className="text-white/40 text-[10px] uppercase tracking-widest font-medium px-2 py-2">Par</td>
                        {SC_PAR.slice(0,9).map((p, i) => (
                          <td key={i} className="text-white/50 text-sm font-medium text-center py-2">{p}</td>
                        ))}
                        <td className="text-white/60 text-sm font-bold text-center py-2" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>{outPar}</td>
                        {SC_PAR.slice(9).map((p, i) => (
                          <td key={i+9} className="text-white/50 text-sm font-medium text-center py-2">{p}</td>
                        ))}
                        <td className="text-white/60 text-sm font-bold text-center py-2" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>{inPar}</td>
                        <td className="text-white/60 text-sm font-bold text-center py-2" style={{ borderLeft: '1px solid rgba(255,255,255,0.15)' }}>{totalPar}</td>
                      </tr>

                      {/* Score row */}
                      <tr>
                        <td className="text-white/40 text-[10px] uppercase tracking-widest font-medium px-2 py-2">Score</td>
                        {SC_SCORE.slice(0,9).map((s, i) => (
                          <td key={i} className="text-center py-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold" style={{ backgroundColor: scoreColor(s, SC_PAR[i]), color: s === SC_PAR[i] ? 'white' : '#0f0f0f' }}>
                              {s}
                            </span>
                          </td>
                        ))}
                        <td className="text-sm font-bold text-center py-2" style={{ color: outScore <= outPar ? '#22c55e' : '#ef4444', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>{outScore}</td>
                        {SC_SCORE.slice(9).map((s, i) => (
                          <td key={i+9} className="text-center py-2">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold" style={{ backgroundColor: scoreColor(s, SC_PAR[i+9]), color: s === SC_PAR[i+9] ? 'white' : '#0f0f0f' }}>
                              {s}
                            </span>
                          </td>
                        ))}
                        <td className="text-sm font-bold text-center py-2" style={{ color: inScore <= inPar ? '#22c55e' : '#ef4444', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>{inScore}</td>
                        <td className="text-sm font-bold text-center py-2" style={{ color: totalScore <= totalPar ? '#22c55e' : '#ef4444', borderLeft: '1px solid rgba(255,255,255,0.15)' }}>{totalScore}</td>
                      </tr>

                      {/* GIR row */}
                      <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                        <td className="text-white/40 text-[10px] uppercase tracking-widest font-medium px-2 py-2">GIR</td>
                        {SC_GIR.slice(0,9).map((g, i) => (
                          <td key={i} className="text-center py-2">
                            {g
                              ? <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                              : <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                            }
                          </td>
                        ))}
                        <td className="text-xs font-bold text-center py-2 text-white/60" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                          {SC_GIR.slice(0,9).filter(Boolean).length}/9
                        </td>
                        {SC_GIR.slice(9).map((g, i) => (
                          <td key={i+9} className="text-center py-2">
                            {g
                              ? <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                              : <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                            }
                          </td>
                        ))}
                        <td className="text-xs font-bold text-center py-2 text-white/60" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                          {SC_GIR.slice(9).filter(Boolean).length}/9
                        </td>
                        <td className="text-xs font-bold text-center py-2 text-white" style={{ borderLeft: '1px solid rgba(255,255,255,0.15)' }}>
                          {girCount}/18
                        </td>
                      </tr>

                      {/* FIR row */}
                      <tr>
                        <td className="text-white/40 text-[10px] uppercase tracking-widest font-medium px-2 py-2">FIR</td>
                        {SC_FIR.slice(0,9).map((f, i) => (
                          <td key={i} className="text-center py-2">
                            {f === null
                              ? <span className="text-white/20 text-xs">—</span>
                              : f
                                ? <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                                : <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                            }
                          </td>
                        ))}
                        <td className="text-xs font-bold text-center py-2 text-white/60" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                          {SC_FIR.slice(0,9).filter(Boolean).length}/{SC_FIR.slice(0,9).filter(v=>v!==null).length}
                        </td>
                        {SC_FIR.slice(9).map((f, i) => (
                          <td key={i+9} className="text-center py-2">
                            {f === null
                              ? <span className="text-white/20 text-xs">—</span>
                              : f
                                ? <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                                : <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                            }
                          </td>
                        ))}
                        <td className="text-xs font-bold text-center py-2 text-white/60" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                          {SC_FIR.slice(9).filter(Boolean).length}/{SC_FIR.slice(9).filter(v=>v!==null).length}
                        </td>
                        <td className="text-xs font-bold text-center py-2 text-white" style={{ borderLeft: '1px solid rgba(255,255,255,0.15)' }}>
                          {firCount}/{firHoles.length}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-8 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#22c55e' }} />
                      <span className="text-white/50 text-xs uppercase tracking-wider">Birdie or better</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} />
                      <span className="text-white/50 text-xs uppercase tracking-wider">Bogey or worse</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white/20 text-xs">—</span>
                      <span className="text-white/50 text-xs uppercase tracking-wider">Par 3 (no fairway)</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowScorecard(false)
                      setSelectedTournamentId('pebble-beach-leaderboard')
                      setCurrentHole(1)
                      setShowWarmUp(true)
                    }}
                    className="flex items-center gap-3 px-8 py-3 text-white uppercase font-semibold tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, backgroundColor: '#CD1B32', borderRadius: 6 }}
                  >
                    View Leaderboard
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })()}

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex-1" />
        </div>
      </section>
    )
  }

  if (tournamentsOpen && selectedTournamentId === 'wm-phoenix-open') {
    return (
      <section
        className="flex flex-col w-full min-h-0 bg-white overflow-y-auto flex-1"
        style={{ padding: '32px 48px 48px' }}
      >
        <div className="flex flex-col w-full max-w-[1600px] mx-auto gap-8 flex-1">
          <button
            type="button"
            onClick={() => setSelectedTournamentId(null)}
            className="self-start flex items-center gap-2 text-[#5C616B] hover:text-[#000] transition-colors"
            style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, fontWeight: 500 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to tournaments
          </button>
          <div
            className="relative rounded-xl overflow-hidden shadow-lg"
            style={{ fontFamily: "'Barlow', sans-serif", minHeight: 200 }}
          >
            <img
              src={`${BASE}wm-phoenix-open.png`}
              alt=""
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ objectPosition: 'center center' }}
            />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%)' }} />
            <div className="relative z-10 flex flex-col gap-5 p-7">
              <div className="flex items-start justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <h2 className="text-white uppercase font-bold text-2xl tracking-wide">The WM Phoenix Open</h2>
                  <p className="text-white/70 text-sm">TPC Scottsdale – Stadium Course</p>
                </div>
                <span
                  className="px-5 py-2 rounded-none text-sm font-semibold uppercase tracking-wide shadow-md shrink-0"
                  style={{ backgroundColor: '#22C55E', color: 'white' }}
                >
                  COMPLETE
                </span>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Dates</span>
                  <span className="text-white text-sm font-medium">Feb 3 – Feb 9, 2026</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Holes</span>
                  <span className="text-white text-sm font-medium">18</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Rounds</span>
                  <span className="text-white text-sm font-medium">2</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Tee Box</span>
                  <span className="text-white text-sm font-medium">Championship (Black)</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Putting Type</span>
                  <span className="text-white text-sm font-medium">Standard</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Green Firmness</span>
                  <span className="text-white text-sm font-medium">Medium-Firm</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Fairway Firmness</span>
                  <span className="text-white text-sm font-medium">Firm</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Green Stimp</span>
                  <span className="text-white text-sm font-medium">12.5</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] text-white/50 uppercase tracking-wider font-medium">Wind Type</span>
                  <span className="text-white text-sm font-medium">Variable 5–15 mph</span>
                </div>
              </div>

              <div className="flex items-end justify-end mt-1">
                <button
                  type="button"
                  className="px-7 py-3 rounded-none text-base font-semibold uppercase tracking-wide hover:opacity-90 transition-opacity cursor-pointer"
                  style={{ backgroundColor: '#CD1B32', color: 'white' }}
                >
                  Start Tournament
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-row flex-wrap items-center gap-8">
            {SECTION_HEADERS.map((header) => (
              <div key={header} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSection(header)
                    if (header === 'Statistics') setStatsDropdownOpen(true)
                    else setStatsDropdownOpen(false)
                  }}
                  className={`uppercase font-semibold pb-2 border-b-2 transition-colors ${
                    selectedSection === header
                      ? 'text-[#1F1F1F] border-[#1F1F1F]'
                      : 'text-[#5C616B] border-transparent hover:text-[#1F1F1F]'
                  }`}
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: 18,
                    lineHeight: 1.2,
                  }}
                >
                  {header}
                </button>
                {header === 'Statistics' && selectedSection === 'Statistics' && (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setStatsDropdownOpen((open) => !open)}
                      className="flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-semibold text-[#1F1F1F] shadow-sm hover:bg-[#F9FAFB] transition-colors"
                    >
                      {selectedStatsView}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform ${statsDropdownOpen ? 'rotate-180' : ''}`}>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    {statsDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" aria-hidden onClick={() => setStatsDropdownOpen(false)} />
                        <div className="absolute left-0 top-full z-20 mt-1 min-w-[180px] rounded-lg border border-[#E5E7EB] bg-white py-1 shadow-lg">
                          <button
                            type="button"
                            onClick={() => { setSelectedStatsView('My Stats'); setStatsDropdownOpen(false) }}
                            className={`block w-full px-4 py-2.5 text-left text-sm font-medium ${selectedStatsView === 'My Stats' ? 'bg-[#F0F9FF] text-[#1F1F1F]' : 'text-[#1F1F1F] hover:bg-[#F9FAFB]'}`}
                          >
                            My Stats
                          </button>
                          <button
                            type="button"
                            onClick={() => { setSelectedStatsView('Participants Stats'); setStatsDropdownOpen(false) }}
                            className={`block w-full px-4 py-2.5 text-left text-sm font-medium ${selectedStatsView === 'Participants Stats' ? 'bg-[#F0F9FF] text-[#1F1F1F]' : 'text-[#1F1F1F] hover:bg-[#F9FAFB]'}`}
                          >
                            Participants Stats
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {selectedSection === 'CTP' && (
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              <h4
                className="text-[#1F1F1F] uppercase font-semibold shrink-0"
                style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}
              >
                CTP – Hole {CTP_PAR_3_HOLE} – {CTP_HOLE_YARDAGE} yd (Par 3)
              </h4>
              <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
                <div className="overflow-auto flex-1 min-h-0">
                  <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    <colgroup>
                      <col className="w-24" />
                      <col />
                      <col className="w-28" />
                    </colgroup>
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-[#1F1F1F] text-white">
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                        <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Distance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_CTP_TOP_25.map((row) => (
                        <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="py-3.5 px-5 text-[#1F1F1F]">
                            <PositionCell position={row.position} />
                          </td>
                          <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                          <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                            {row.distanceFt} ft
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                      <tr className="bg-[#E0F2FE] font-semibold">
                        <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{CTP_ACCOUNT_OWNER_ENTRY.position}</td>
                        <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{CTP_ACCOUNT_OWNER_ENTRY.name}</td>
                        <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                          {CTP_ACCOUNT_OWNER_ENTRY.distanceFt} ft
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {selectedSection === 'Leaderboard' && (
          <div className="flex flex-col gap-4 flex-1 min-h-0">
            <h4
              className="text-[#1F1F1F] uppercase font-semibold shrink-0"
              style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}
            >
              Leaderboard
            </h4>
            <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
              <div className="overflow-auto flex-1 min-h-0">
                <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                  <colgroup>
                    <col className="w-24" />
                    <col />
                    <col className="w-28" />
                  </colgroup>
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-[#1F1F1F] text-white">
                      <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                      <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                      <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_LEADERBOARD_TOP_25.map((row) => {
                      const isExpanded = selectedPlayerPosition === row.position
                      const [round1Scores, round2Scores] = getMockScorecards(row.score)
                      return (
                        <Fragment key={row.position}>
                          <tr
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelectedPlayerPosition((prev) => (prev === row.position ? null : row.position))}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                setSelectedPlayerPosition((prev) => (prev === row.position ? null : row.position))
                              }
                            }}
                            className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD1B32] focus-visible:ring-inset ${isExpanded ? 'bg-[#F0F9FF]' : ''}`}
                          >
                            <td className="py-3.5 px-5 text-[#1F1F1F]">
                              <PositionCell position={row.position} />
                            </td>
                            <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                            <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                              {row.score > 0 ? `+${row.score}` : row.score === 0 ? 'E' : row.score}
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr>
                              <td colSpan={3} className="p-0 align-top">
                                <div className="bg-[#F8FAFC] border-b border-[#E5E7EB] px-5 py-4">
                                  <div className="flex flex-col sm:flex-row gap-6">
                                    <InlineScorecard holeScores={round1Scores} roundLabel="Round 1" />
                                    <InlineScorecard holeScores={round2Scores} roundLabel="Round 2" />
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setSelectedPlayerPosition(null) }}
                                    className="mt-3 text-sm text-[#5C616B] hover:text-[#1F1F1F]"
                                    style={{ fontFamily: "'Barlow', sans-serif" }}
                                  >
                                    Close scorecard
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      )
                    })}
                  </tbody>
                  <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                    <Fragment key={ACCOUNT_OWNER_ENTRY.position}>
                      {(() => {
                        const isExpanded = selectedPlayerPosition === ACCOUNT_OWNER_ENTRY.position
                        const [round1Scores, round2Scores] = getMockScorecards(ACCOUNT_OWNER_ENTRY.score)
                        return (
                          <>
                            <tr
                              role="button"
                              tabIndex={0}
                              onClick={() => setSelectedPlayerPosition((prev) => (prev === ACCOUNT_OWNER_ENTRY.position ? null : ACCOUNT_OWNER_ENTRY.position))}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault()
                                  setSelectedPlayerPosition((prev) => (prev === ACCOUNT_OWNER_ENTRY.position ? null : ACCOUNT_OWNER_ENTRY.position))
                                }
                              }}
                              className={`bg-[#E0F2FE] font-semibold hover:opacity-90 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD1B32] focus-visible:ring-inset ${isExpanded ? 'ring-2 ring-[#CD1B32] ring-inset' : ''}`}
                            >
                              <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{ACCOUNT_OWNER_ENTRY.position}</td>
                              <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{ACCOUNT_OWNER_ENTRY.name}</td>
                              <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                                {ACCOUNT_OWNER_ENTRY.score > 0 ? `+${ACCOUNT_OWNER_ENTRY.score}` : ACCOUNT_OWNER_ENTRY.score === 0 ? 'E' : ACCOUNT_OWNER_ENTRY.score}
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr>
                                <td colSpan={3} className="p-0 align-top">
                                  <div className="bg-[#F8FAFC] border-b border-[#E5E7EB] px-5 py-4">
                                    <div className="flex flex-col sm:flex-row gap-6">
                                      <InlineScorecard holeScores={round1Scores} roundLabel="Round 1" />
                                      <InlineScorecard holeScores={round2Scores} roundLabel="Round 2" />
                                    </div>
                                    <button
                                      type="button"
                                      onClick={(e) => { e.stopPropagation(); setSelectedPlayerPosition(null) }}
                                      className="mt-3 text-sm text-[#5C616B] hover:text-[#1F1F1F]"
                                      style={{ fontFamily: "'Barlow', sans-serif" }}
                                    >
                                      Close scorecard
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </>
                        )
                      })()}
                    </Fragment>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          )}

          {selectedSection === 'Statistics' && (
            <div className="flex flex-col gap-8 flex-1 min-h-0" style={{ fontFamily: "'Barlow', sans-serif" }}>
              <div>
                <h2 className="text-[#1F1F1F] font-bold text-2xl tracking-tight">Statistics</h2>
                <p className="text-[#5C616B] text-sm mt-1">
                  {selectedStatsView === 'My Stats' ? `${ACCOUNT_OWNER_ENTRY.name} – by round` : 'All participants – combined'}
                </p>
              </div>

              {selectedStatsView === 'My Stats' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {([['Round 1', ACCOUNT_OWNER_STATS_ROUND1], ['Round 2', ACCOUNT_OWNER_STATS_ROUND2]] as const).map(([roundLabel, stats]) => (
                    <div key={roundLabel} className="flex flex-col gap-5">
                      <h3 className="text-[#1F1F1F] font-semibold text-lg border-b-2 border-[#1F1F1F] pb-2 w-fit">{roundLabel}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Longest Drive</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.longestDriveYards} <span className="text-lg font-medium text-[#5C616B]">yd</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">AVG Driving Distance</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.avgDrivingDistanceYards} <span className="text-lg font-medium text-[#5C616B]">yd</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Total Putts</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.totalPutts}</div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Fairways in Regulation</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.fairwaysInRegulationPct}<span className="text-lg font-medium text-[#5C616B]">%</span></div>
                        </div>
                        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:shadow-md transition-shadow sm:col-span-2">
                          <div className="text-[#5C616B] text-xs font-semibold uppercase tracking-wider mb-2">Greens in Regulation</div>
                          <div className="text-[#1F1F1F] text-2xl font-bold tabular-nums">{stats.greensInRegulationPct}<span className="text-lg font-medium text-[#5C616B]">%</span></div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
                        <h4 className="text-[#1F1F1F] font-semibold text-xs uppercase tracking-wider mb-3">Score breakdown</h4>
                        <div className="flex flex-wrap gap-2">
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] text-[#92400E] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.ace}</span>
                            <span className="text-xs font-medium">Ace</span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#166534]/10 text-[#166534] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.eagles}</span>
                            <span className="text-xs font-medium">Eagles</span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7490]/10 text-[#0E7490] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.birdies}</span>
                            <span className="text-xs font-medium">Birdies</span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F4F6] text-[#374151] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.pars}</span>
                            <span className="text-xs font-medium">Pars</span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#EA580C]/10 text-[#C2410C] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.bogeys}</span>
                            <span className="text-xs font-medium">Bogeys</span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C]/10 text-[#B91C1C] px-3 py-2">
                            <span className="text-base font-bold tabular-nums">{stats.doubleBogeys}</span>
                            <span className="text-xs font-medium">Double Bogeys</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedStatsView === 'Participants Stats' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {[
                    { title: 'Longest Drive', data: PARTICIPANTS_TOP_10_LONGEST_DRIVE, format: (v: number) => `${v} yd`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.longestDrive },
                    { title: 'AVG Driving Distance', data: PARTICIPANTS_TOP_10_AVG_DRIVING, format: (v: number) => `${v} yd`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.avgDriving },
                    { title: 'Fairways in Regulation %', data: PARTICIPANTS_TOP_10_FIR, format: (v: number) => `${v}%`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.fir },
                    { title: 'Greens in Regulation %', data: PARTICIPANTS_TOP_10_GIR, format: (v: number) => `${v}%`, owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.gir },
                    { title: 'Total Putts (fewest)', data: PARTICIPANTS_TOP_10_PUTTS, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.putts },
                    { title: 'Most Birdies', data: PARTICIPANTS_TOP_10_BIRDIES, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.birdies },
                    { title: 'Most Eagles', data: PARTICIPANTS_TOP_10_EAGLES, format: (v: number) => String(v), owner: PARTICIPANTS_ACCOUNT_OWNER_BY_CATEGORY.eagles },
                  ].map(({ title, data, format, owner }) => (
                    <div key={title} className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm">
                      <h3 className="text-[#1F1F1F] font-semibold text-sm uppercase tracking-wider px-5 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">
                        {title}
                      </h3>
                      <table className="w-full" style={{ fontFamily: "'Barlow', sans-serif" }}>
                        <thead>
                          <tr className="bg-[#1F1F1F] text-white">
                            <th className="text-left py-2.5 px-4 font-semibold text-xs uppercase tracking-wide w-14">Pos</th>
                            <th className="text-left py-2.5 px-4 font-semibold text-xs uppercase tracking-wide">Player</th>
                            <th className="text-right py-2.5 px-4 font-semibold text-xs uppercase tracking-wide w-24">Value</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.map((row) => (
                            <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                              <td className="py-2.5 px-4 text-[#1F1F1F]">
                                <PositionCell position={row.position} />
                              </td>
                              <td className="py-2.5 px-4 text-[#1F1F1F] text-sm">{row.name}</td>
                              <td className="py-2.5 px-4 text-right font-medium text-[#1F1F1F] text-sm tabular-nums">
                                {format(row.value)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                          <tr className="bg-[#E0F2FE] font-semibold">
                            <td className="py-2.5 px-4 font-medium text-[#1F1F1F] text-sm">{owner.position}</td>
                            <td className="py-2.5 px-4 text-[#1F1F1F] text-sm">{owner.name}</td>
                            <td className="py-2.5 px-4 text-right font-medium text-[#1F1F1F] text-sm tabular-nums">
                              {format(owner.value)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {selectedSection === 'Long Drive' && (
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              <h4
                className="text-[#1F1F1F] uppercase font-semibold shrink-0"
                style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16 }}
              >
                Long Drive – Hole {LONG_DRIVE_PAR_5_HOLE} (Par 5)
              </h4>
              <div className="border border-[#E5E7EB] rounded-lg overflow-hidden flex-1 min-h-0 flex flex-col">
                <div className="overflow-auto flex-1 min-h-0">
                  <table className="w-full min-w-[400px]" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    <colgroup>
                      <col className="w-24" />
                      <col />
                      <col className="w-28" />
                    </colgroup>
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-[#1F1F1F] text-white">
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Pos</th>
                        <th className="text-left py-4 px-5 font-semibold uppercase text-sm tracking-wide">Player</th>
                        <th className="text-right py-4 px-5 font-semibold uppercase text-sm tracking-wide">Distance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_LONG_DRIVE_TOP_25.map((row) => (
                        <tr key={row.position} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB]">
                          <td className="py-3.5 px-5 text-[#1F1F1F]">
                            <PositionCell position={row.position} />
                          </td>
                          <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{row.name}</td>
                          <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                            {row.distanceYards} yd
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tbody className="border-t-2 border-[#1F1F1F] bg-[#F3F4F6]" aria-label="Your position">
                      <tr className="bg-[#E0F2FE] font-semibold">
                        <td className="py-3.5 px-5 font-medium text-[#1F1F1F]">{LONG_DRIVE_ACCOUNT_OWNER_ENTRY.position}</td>
                        <td className="py-3.5 px-5 text-[#1F1F1F] text-base">{LONG_DRIVE_ACCOUNT_OWNER_ENTRY.name}</td>
                        <td className="py-3.5 px-5 text-right font-medium text-[#1F1F1F] text-base">
                          {LONG_DRIVE_ACCOUNT_OWNER_ENTRY.distanceYards} yd
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    )
  }

  if (tournamentsOpen) {
    return (
      <section
        className="flex flex-col w-full bg-white overflow-y-auto flex-1"
        style={{ padding: '40px 32px' }}
      >
        <div className="flex flex-col w-full max-w-6xl mx-auto gap-8">
          <button
            type="button"
            onClick={onCloseTournaments}
            className="self-start flex items-center gap-2 text-[#5C616B] hover:text-[#000] transition-colors"
            style={{ fontFamily: "'Barlow', sans-serif", fontSize: 16, fontWeight: 500 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to home
          </button>

          <div className="flex flex-col gap-4">
            <h2
              className="text-[#1F1F1F] uppercase font-bold"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 24,
                lineHeight: 1.2,
              }}
            >
              Live Tournaments
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {/* AT&T Pebble Beach Pro-Am */}
              <div
                className="rounded-2xl border-2 p-6 flex flex-col shrink-0 relative overflow-hidden shadow-lg"
                style={{ borderColor: '#22C55E', width: 420, minHeight: 320 }}
              >
                <img
                  src={`${BASE}pebble-beach.png`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{ objectPosition: 'left center' }}
                />
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.55) 100%)' }} />
                <div className="relative z-10 flex flex-col gap-4 flex-1">
                  {/* Tags row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-none text-base font-semibold uppercase tracking-wide shadow-md"
                        style={{ backgroundColor: '#22C55E', color: 'white' }}
                      >
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        LIVE
                      </span>
                    </div>
                    <span
                      className="px-6 py-2.5 rounded-none text-base font-semibold uppercase tracking-wide shadow-md"
                      style={{ backgroundColor: '#CD1B32', color: 'white' }}
                    >
                      NOT COMPLETE
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-bold text-white leading-tight text-center"
                    style={{ fontFamily: "'Barlow', sans-serif", fontSize: 22 }}
                  >
                    AT&T PEBBLE BEACH PRO-AM
                  </h3>

                  {/* Duration */}
                  <p className="text-sm text-white/80" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    Ends Feb 16
                  </p>

                  {/* Metrics */}
                  <div className="flex gap-3 flex-wrap mt-1">
                    <div
                      className="px-5 py-3 rounded-lg flex flex-col items-center backdrop-blur-sm"
                      style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: 'rgba(0,0,0,0.35)' }}
                    >
                      <span className="text-sm text-white/60 uppercase tracking-wider font-medium">Participants</span>
                      <span className="text-white text-2xl font-semibold">156</span>
                    </div>
                    <div
                      className="px-5 py-3 rounded-lg flex flex-col items-center backdrop-blur-sm"
                      style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: 'rgba(0,0,0,0.35)' }}
                    >
                      <span className="text-sm text-white/60 uppercase tracking-wider font-medium">Rounds</span>
                      <span className="text-white text-2xl font-semibold">2</span>
                    </div>
                  </div>

                  {/* Spacer to push button down */}
                  <div className="flex-1" />

                  {/* Action */}
                  <button
                    type="button"
                    onClick={() => setSelectedTournamentId('pebble-beach')}
                    className="self-center px-7 py-3 rounded-none text-base font-semibold uppercase tracking-wide hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: '#CD1B32', color: 'white' }}
                  >
                    VIEW DETAILS & LEADERBOARD →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2
              className="text-[#1F1F1F] uppercase font-bold"
              style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: 24,
                lineHeight: 1.2,
              }}
            >
              Completed Tournaments
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {/* The WM Phoenix Open */}
              <div
                className="rounded-2xl border-2 p-6 flex flex-col shrink-0 relative overflow-hidden shadow-lg"
                style={{ borderColor: '#6B7280', width: 420, minHeight: 320 }}
              >
                <img
                  src={`${BASE}wm-phoenix-open.png`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{ objectPosition: 'center center' }}
                />
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.55) 100%)' }} />
                <div className="relative z-10 flex flex-col gap-4 flex-1">
                  {/* Tags row */}
                  <div className="flex items-center justify-end gap-3">
                    <span
                      className="px-7 py-3.5 rounded-none text-lg font-semibold uppercase tracking-wide shadow-md"
                      style={{ backgroundColor: '#22C55E', color: 'white' }}
                    >
                      COMPLETE
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-bold text-white leading-tight text-center"
                    style={{ fontFamily: "'Barlow', sans-serif", fontSize: 22 }}
                  >
                    THE WM PHOENIX OPEN
                  </h3>

                  {/* Duration */}
                  <p className="text-sm text-white/80" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    Ended Feb 9
                  </p>

                  {/* Metrics */}
                  <div className="flex gap-3 flex-wrap mt-1">
                    <div
                      className="px-5 py-3 rounded-lg flex flex-col items-center backdrop-blur-sm"
                      style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: 'rgba(0,0,0,0.35)' }}
                    >
                      <span className="text-sm text-white/60 uppercase tracking-wider font-medium">Participants</span>
                      <span className="text-white text-2xl font-semibold">250</span>
                    </div>
                    <div
                      className="px-5 py-3 rounded-lg flex flex-col items-center backdrop-blur-sm"
                      style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: 'rgba(0,0,0,0.35)' }}
                    >
                      <span className="text-sm text-white/60 uppercase tracking-wider font-medium">Rounds</span>
                      <span className="text-white text-2xl font-semibold">2</span>
                    </div>
                  </div>

                  {/* Spacer to push button down */}
                  <div className="flex-1" />

                  {/* Action */}
                  <button
                    type="button"
                    onClick={() => setSelectedTournamentId('wm-phoenix-open')}
                    className="self-center px-7 py-3 rounded-none text-base font-semibold uppercase tracking-wide hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ fontFamily: "'Barlow', sans-serif", backgroundColor: '#CD1B32', color: 'white' }}
                  >
                    VIEW DETAILS →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      className="flex items-center justify-center w-full bg-white"
      style={{ height: 500, padding: '40px 32px' }}
    >
      <div className="flex items-center justify-center gap-4 h-full flex-1">
        {cards.map((card) => (
          <div
            key={card.id}
            role={card.id === 'tournaments' ? 'button' : undefined}
            tabIndex={card.id === 'tournaments' ? 0 : undefined}
            onClick={card.id === 'tournaments' ? onOpenTournaments : undefined}
            onKeyDown={
              card.id === 'tournaments'
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpenTournaments()
                    }
                  }
                : undefined
            }
            className={`relative flex flex-col items-start justify-end overflow-hidden rounded-lg shrink-0 ${
              card.id === 'tournaments' ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD1B32] focus-visible:ring-offset-2' : ''
            }`}
            style={{ width: 320, height: 420 }}
          >
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover rounded-lg pointer-events-none"
            />
            <div
              className="relative flex flex-col w-full h-full items-center justify-end overflow-hidden rounded-lg px-4"
              style={{
                backgroundImage: 'linear-gradient(168.12deg, rgba(0,0,0,0) 68.572%, rgb(0,0,0) 83.124%)',
              }}
            >
              <div className="flex flex-col items-center justify-center w-full px-4 py-8 gap-4">
                <div className="flex items-center justify-center w-full">
                  <p
                    className="text-white uppercase text-center flex-1"
                    style={{
                      fontFamily: "var(--font-acumin)",
                      fontWeight: 400,
                      fontStyle: 'italic',
                      fontSize: 40,
                      lineHeight: 0.9,
                    }}
                  >
                    {card.title}
                  </p>
                </div>
              </div>
            </div>
            <div
              className="absolute inset-0 pointer-events-none rounded-lg"
              style={{ boxShadow: 'inset 0px 0px 10px 0px rgba(255,255,255,0.5)' }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
