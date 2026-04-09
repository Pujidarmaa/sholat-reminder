import { useState, useEffect, useCallback } from 'react'
import { fetchPrayerTimes, calcPrayerTimesFallback, PRAYER_NAMES } from '../utils/prayerTimes'

export function usePrayerTimes(coords) {
  const [times, setTimes] = useState({})
  const [minutesMap, setMinutesMap] = useState({})
  const [nextPrayer, setNextPrayer] = useState(null)
  const [countdown, setCountdown] = useState('')
  const [now, setNow] = useState(new Date())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const recalc = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchPrayerTimes(coords.lat, coords.lon, new Date())
      setTimes(result.times)
      setMinutesMap(result.minutesMap)
    } catch (e) {
      console.warn('API gagal, pakai kalkulasi lokal:', e)
      setError('offline')
      const result = calcPrayerTimesFallback(coords.lat, coords.lon, new Date())
      setTimes(result.times)
      setMinutesMap(result.minutesMap)
    } finally {
      setLoading(false)
    }
  }, [coords.lat, coords.lon])

  useEffect(() => {
    recalc()
    const midnight = new Date()
    midnight.setHours(24, 0, 30, 0)
    const timer = setTimeout(recalc, midnight - new Date())
    return () => clearTimeout(timer)
  }, [recalc])

  // Tick setiap detik
  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(tick)
  }, [])

  // Hitung next prayer & countdown — pakai jam real dari device
  useEffect(() => {
    if (!Object.keys(minutesMap).length) return

    const n = new Date()
    // nowMin dalam menit dari 00:00, termasuk detik biar akurat
    const nowMin = n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60

    // Cari sholat berikutnya yang waktunya LEBIH BESAR dari sekarang
    let found = null
    for (const name of PRAYER_NAMES) {
      if (minutesMap[name] > nowMin) {
        found = name
        break
      }
    }

    // Kalau semua sholat hari ini sudah lewat → next adalah Subuh besok
    // diff-nya dihitung dari sekarang ke Subuh besok (lewat tengah malam)
    let diff
    if (!found) {
      found = PRAYER_NAMES[0] // Subuh
      // Misal sekarang 23:00 (1380 min), Subuh besok 04:36 (276 min)
      // diff = (1440 - 1380) + 276 = 60 + 276 = 336 menit
      diff = (1440 - nowMin) + minutesMap[PRAYER_NAMES[0]]
    } else {
      diff = minutesMap[found] - nowMin
    }

    setNextPrayer(found)

    // Format countdown
    const totalSec = Math.max(0, Math.floor(diff * 60))
    const h = Math.floor(totalSec / 3600)
    const m = Math.floor((totalSec % 3600) / 60)
    const s = totalSec % 60

    if (h > 0) {
      setCountdown(`${h} jam ${m} menit ${s} detik lagi`)
    } else if (m > 0) {
      setCountdown(`${m} menit ${s} detik lagi`)
    } else {
      setCountdown(`${s} detik lagi`)
    }
  }, [now, minutesMap])

  return { times, minutesMap, nextPrayer, countdown, now, loading, error }
}
