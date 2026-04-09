const toMinutes = t => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

/**
 * Ambil jadwal sholat dari API Aladhan (akurat, pakai koordinat GPS)
 * Method 20 = Kemenag Indonesia
 */
export async function fetchPrayerTimes(lat, lon, date = new Date()) {
  const dateStr = `${String(date.getDate()).padStart(2,'0')}-${String(date.getMonth()+1).padStart(2,'0')}-${date.getFullYear()}`
  const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lon}&method=20&school=1`

  const res = await fetch(url)
  if (!res.ok) throw new Error('API error')
  const data = await res.json()
  const t = data.data.timings

  const times = {
    Subuh:   t.Fajr,
    Dzuhur:  t.Dhuhr,
    Ashar:   t.Asr,
    Maghrib: t.Maghrib,
    Isya:    t.Isha,
  }

  return {
    times,
    minutesMap: Object.fromEntries(
      Object.entries(times).map(([k, v]) => [k, toMinutes(v)])
    )
  }
}

// Fallback kalau API gagal — kalkulasi lokal sederhana
export function calcPrayerTimesFallback(lat, lon, date = new Date()) {
  const toRad = d => (d * Math.PI) / 180
  const toDeg = r => (r * 180) / Math.PI
  const y = date.getFullYear(), mo = date.getMonth()+1, d = date.getDate()
  const JD = Math.floor(365.25*(y+4716)) + Math.floor(30.6001*(mo>2?mo+1:mo+13)) + d - 1524.5
  const D = JD - 2451545.0
  const g = toRad(((357.529+0.98560028*D)%360+360)%360)
  const q = ((280.459+0.98564736*D)%360+360)%360
  const L = toRad(((q+1.915*Math.sin(g)+0.02*Math.sin(2*g))%360+360)%360)
  const e = toRad(23.439-0.0000004*D)
  const RA = toDeg(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)))/15
  const decl = Math.asin(Math.sin(e)*Math.sin(L))
  const EqT = q/15-(((RA%24)+24)%24)
  const tz = date.getTimezoneOffset()/-60
  const transit = 12+tz-lon/15-EqT
  const ha = elev => {
    const n = -Math.sin(toRad(elev))-Math.sin(toRad(lat))*Math.sin(decl)
    const den = Math.cos(toRad(lat))*Math.cos(decl)
    return Math.abs(n/den)>1 ? 0 : toDeg(Math.acos(n/den))/15
  }
  const asrHA = () => {
    const a = toDeg(Math.atan(1/(1+Math.tan(Math.abs(toRad(lat)-decl)))))
    const n = -Math.sin(toRad(a))-Math.sin(toRad(lat))*Math.sin(decl)
    const den = Math.cos(toRad(lat))*Math.cos(decl)
    return Math.abs(n/den)>1 ? 0 : toDeg(Math.acos(n/den))/15
  }
  const fmt = hrs => {
    const totalMin = Math.round(hrs*60)+2
    const hh = Math.floor(totalMin/60)%24
    const mm = totalMin%60
    return `${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`
  }
  const times = {
    Subuh: fmt(transit-ha(-20)),
    Dzuhur: fmt(transit),
    Ashar: fmt(transit+asrHA()),
    Maghrib: fmt(transit+ha(-1)),
    Isya: fmt(transit+ha(-18)),
  }
  return { times, minutesMap: Object.fromEntries(Object.entries(times).map(([k,v])=>[k,toMinutes(v)])) }
}

export function getHijriDate(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(date)
  } catch {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }).format(date)
  }
}

export const PRAYER_NAMES = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya']
export const PRAYER_ICONS = {
  Subuh: '🌙', Dzuhur: '☀️', Ashar: '🌤', Maghrib: '🌅', Isya: '🌙'
}
