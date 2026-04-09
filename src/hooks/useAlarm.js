import { useEffect, useRef } from 'react'
import { PRAYER_NAMES } from '../utils/prayerTimes'
import { playMelody, playCustomAudio, hasCustomAudio } from '../utils/audio'

/**
 * reminderBefore: menit sebelum adzan (0 = nonaktif)
 * reminderAfter:  menit setelah adzan (0 = nonaktif)
 */
export function useAlarm({ minutesMap, enabled, melody, volume, reminderBefore, reminderAfter }) {
  const firedRef = useRef({})

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const dateKey = now.toDateString()
      const nowMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60

      for (const name of PRAYER_NAMES) {
        if (!enabled[name]) continue
        const pMin = minutesMap[name]
        if (pMin == null) continue

        const tryFire = (label, targetMin, notifTitle) => {
          const diff = Math.abs(targetMin - nowMin)
          const key = `${label}_${dateKey}`
          if (diff < (0.5 / 60) && !firedRef.current[key]) {
            firedRef.current[key] = true
            fireRingtone()
            sendNotif(notifTitle)
          }
        }

        // Tepat waktu adzan
        tryFire(`${name}_exact`, pMin, `Waktunya sholat ${name}! 🕌`)

        // Sebelum adzan
        if (reminderBefore > 0) {
          tryFire(
            `${name}_before${reminderBefore}`,
            pMin - reminderBefore,
            `${reminderBefore} menit lagi sholat ${name} ⏰`
          )
        }

        // Setelah adzan
        if (reminderAfter > 0) {
          tryFire(
            `${name}_after${reminderAfter}`,
            pMin + reminderAfter,
            `Jangan lupa sholat ${name} 🙏`
          )
        }
      }

      // Bersihkan key hari lama
      Object.keys(firedRef.current).forEach(k => {
        if (!k.endsWith(dateKey)) delete firedRef.current[k]
      })
    }, 500)

    return () => clearInterval(interval)

    function fireRingtone() {
      if (hasCustomAudio()) playCustomAudio(volume)
      else playMelody(melody, volume)
    }

    function sendNotif(title) {
      if (Notification.permission === 'granted') {
        new Notification(title, {
          icon: '/favicon.svg',
          tag: `sholat_${Date.now()}`,
          renotify: true,
          silent: true,
        })
      }
    }
  }, [minutesMap, enabled, melody, volume, reminderBefore, reminderAfter])
}
