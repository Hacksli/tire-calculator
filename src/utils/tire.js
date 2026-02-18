// Tire calculation utilities
export function calcTire(width, profile, rim) {
  const sidewall = width * (profile / 100)
  const rimMm = rim * 25.4
  const outerDiameter = rimMm + 2 * sidewall
  const circumference = Math.PI * outerDiameter
  return {
    width,
    profile,
    rim,
    sidewall: Math.round(sidewall * 10) / 10,
    outerDiameter: Math.round(outerDiameter * 10) / 10,
    outerDiameterInch: Math.round((outerDiameter / 25.4) * 100) / 100,
    widthInch: Math.round((width / 25.4) * 100) / 100,
    sidewallInch: Math.round((sidewall / 25.4) * 100) / 100,
    circumference: Math.round(circumference * 10) / 10,
    revsPerKm: Math.round(1000000 / circumference),
    label: `${width}/${profile} R${rim}`
  }
}

export function compareTires(t1, t2) {
  const diamDiff = t2.outerDiameter - t1.outerDiameter
  const widthDiff = t2.width - t1.width
  const clearanceDiff = (t2.outerDiameter - t1.outerDiameter) / 2
  // Speedometer error: if real tire is bigger, actual speed > shown
  // error% = (realDiam / origDiam - 1) * 100
  const speedoError = ((t2.outerDiameter / t1.outerDiameter) - 1) * 100
  return {
    diamDiff: Math.round(diamDiff * 10) / 10,
    widthDiff: Math.round(widthDiff * 10) / 10,
    clearanceDiff: Math.round(clearanceDiff * 10) / 10,
    speedoError: Math.round(speedoError * 100) / 100,
  }
}

export const carDatabase = [
  { brand: 'Toyota', model: 'Camry', years: '2018-2024', sizes: ['215/55 R17', '235/45 R18'] },
  { brand: 'Toyota', model: 'Corolla', years: '2019-2024', sizes: ['205/55 R16', '225/40 R18'] },
  { brand: 'Toyota', model: 'RAV4', years: '2019-2024', sizes: ['225/65 R17', '235/55 R19'] },
  { brand: 'Honda', model: 'Civic', years: '2022-2024', sizes: ['215/55 R16', '235/40 R18'] },
  { brand: 'Honda', model: 'CR-V', years: '2023-2024', sizes: ['225/65 R17', '235/60 R18'] },
  { brand: 'Volkswagen', model: 'Golf', years: '2020-2024', sizes: ['205/55 R16', '225/45 R17', '225/40 R18'] },
  { brand: 'Volkswagen', model: 'Tiguan', years: '2021-2024', sizes: ['215/65 R17', '235/55 R18', '255/40 R20'] },
  { brand: 'BMW', model: '3 Series', years: '2019-2024', sizes: ['225/50 R17', '225/45 R18', '225/40 R19'] },
  { brand: 'BMW', model: 'X5', years: '2019-2024', sizes: ['265/50 R19', '275/45 R20', '275/40 R21'] },
  { brand: 'Mercedes', model: 'C-Class', years: '2022-2024', sizes: ['225/50 R17', '225/45 R18', '245/40 R19'] },
  { brand: 'Audi', model: 'A4', years: '2020-2024', sizes: ['225/50 R17', '245/40 R18'] },
  { brand: 'Hyundai', model: 'Tucson', years: '2021-2024', sizes: ['235/65 R17', '235/55 R19'] },
  { brand: 'Hyundai', model: 'Elantra', years: '2021-2024', sizes: ['205/55 R16', '225/45 R17'] },
  { brand: 'Kia', model: 'Sportage', years: '2022-2024', sizes: ['235/65 R17', '235/55 R19'] },
  { brand: 'Kia', model: 'Ceed', years: '2018-2024', sizes: ['205/55 R16', '225/45 R17'] },
  { brand: 'Skoda', model: 'Octavia', years: '2020-2024', sizes: ['205/55 R16', '225/45 R17', '225/40 R18'] },
  { brand: 'Skoda', model: 'Kodiaq', years: '2021-2024', sizes: ['215/65 R17', '235/55 R18', '235/50 R19'] },
  { brand: 'Nissan', model: 'Qashqai', years: '2021-2024', sizes: ['215/65 R17', '235/55 R19'] },
  { brand: 'Mazda', model: 'CX-5', years: '2022-2024', sizes: ['225/65 R17', '225/55 R19'] },
  { brand: 'Ford', model: 'Focus', years: '2018-2024', sizes: ['205/55 R16', '215/50 R17', '235/40 R18'] },
  { brand: 'Renault', model: 'Duster', years: '2021-2024', sizes: ['215/65 R16', '215/60 R17'] },
  { brand: 'Chevrolet', model: 'Tracker', years: '2020-2024', sizes: ['215/60 R17', '215/55 R18'] },
]

export function parseSize(str) {
  const m = str.match(/(\d+)\/(\d+)\s*R(\d+)/)
  if (!m) return null
  return { width: +m[1], profile: +m[2], rim: +m[3] }
}
