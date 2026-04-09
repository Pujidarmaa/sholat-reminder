import React, { useState, useEffect } from 'react'
import { useLocation } from './hooks/useLocation'
import { usePrayerTimes } from './hooks/usePrayerTimes'
import { useAlarm } from './hooks/useAlarm'
import NextPrayerCard from './components/NextPrayerCard'
import PrayerList from './components/PrayerList'
import RingtoneSettings from './components/RingtoneSettings'
import ReminderSettings from './components/ReminderSettings'
import { getHijriDate, PRAYER_NAMES } from './utils/prayerTimes'

const initEnabled = () => Object.fromEntries(PRAYER_NAMES.map(n => [n, true]))

export default function App() {
  const { coords, cityName, loading: locLoading, requestLocation } = useLocation()
  const { times, minutesMap, nextPrayer, countdown, now, loading: timesLoading, error: timesError } = usePrayerTimes(coords)
  const [enabled, setEnabled] = useState(initEnabled)
  const [melody, setMelody] = useState('gentle')
  const [volume, setVolume] = useState(0.8)
  const [notifGranted, setNotifGranted] = useState(false)
  const [reminderBefore, setReminderBefore] = useState(3)
  const [reminderAfter, setReminderAfter] = useState(3)

  useAlarm({ minutesMap, enabled, melody, volume, reminderBefore, reminderAfter })

  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(p => setNotifGranted(p === 'granted'))
    }
  }, [])

  const togglePrayer = name => {
    setEnabled(prev => ({ ...prev, [name]: !prev[name] }))
  }

  const hijriDate = getHijriDate(now)

  const timeStr = now.toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'var(--bg-deep)',
      padding: '0 0 2rem',
      position: 'relative'
    }}>
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <div style={{ maxWidth: 440, margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', padding: '2rem 0 1.25rem' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            color: 'var(--accent)',
            letterSpacing: '0.04em',
            marginBottom: 4
          }}>
            Pengingat Sholat
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', letterSpacing: '0.06em' }}>
            {hijriDate}
          </div>
        </div>

        {/* Clock */}
        <div style={{
          textAlign: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 44,
          fontWeight: 400,
          letterSpacing: '0.06em',
          color: 'var(--text-1)',
          marginBottom: '1.25rem',
          lineHeight: 1
        }}>
          {timeStr}
        </div>

        {/* Location bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 14px',
          marginBottom: '1rem'
        }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Lokasi
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-1)', fontWeight: 400 }}>
              {locLoading ? 'Mendeteksi...' : cityName}
            </div>
          </div>
          <button onClick={requestLocation} style={{
            background: 'none', border: '1px solid var(--border-mid)',
            borderRadius: 'var(--radius-sm)',
            padding: '5px 12px', fontSize: 12,
            color: 'var(--accent)', cursor: 'pointer'
          }}>
            {locLoading ? '...' : 'Perbarui'}
          </button>
        </div>

        {/* Notification warning */}
        {!notifGranted && (
          <div style={{
            background: 'rgba(201,168,76,0.06)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: 'var(--radius-sm)',
            padding: '9px 13px',
            fontSize: 12, color: 'var(--accent)',
            marginBottom: '1rem'
          }}>
            Izinkan notifikasi agar pengingat muncul saat HP terkunci
          </div>
        )}

        {/* API status */}
        {timesLoading && (
          <div style={{ fontSize: 12, color: "var(--text-3)", textAlign: "center", marginBottom: "1rem" }}>
            Mengambil jadwal sholat...
          </div>
        )}
        {timesError && (
          <div style={{ fontSize: 12, color: "var(--text-3)", textAlign: "center", marginBottom: "0.5rem" }}>
            Mode offline — kalkulasi lokal
          </div>
        )}

        {/* Next prayer */}
        <div style={{ marginBottom: '1rem' }}>
          <NextPrayerCard
            nextPrayer={nextPrayer}
            prayerTime={times[nextPrayer]}
            countdown={countdown}
          />
        </div>

        {/* Prayer list */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{
            fontSize: 11, color: 'var(--text-3)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
            marginBottom: 8
          }}>
            Jadwal hari ini
          </div>
          <PrayerList
            times={times}
            minutesMap={minutesMap}
            nextPrayer={nextPrayer}
            enabled={enabled}
            onToggle={togglePrayer}
          />
        </div>

        {/* Reminder before/after */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{
            fontSize: 11, color: 'var(--text-3)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
            marginBottom: 8
          }}>
            Waktu pengingat
          </div>
          <ReminderSettings
            reminderBefore={reminderBefore} setReminderBefore={setReminderBefore}
            reminderAfter={reminderAfter} setReminderAfter={setReminderAfter}
          />
        </div>

        {/* Ringtone settings */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{
            fontSize: 11, color: 'var(--text-3)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
            marginBottom: 8
          }}>
            Pengaturan suara
          </div>
          <RingtoneSettings
            melody={melody} setMelody={setMelody}
            volume={volume} setVolume={setVolume}
          />
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-3)', marginTop: '1.5rem' }}>
          Tambahkan ke home screen HP untuk akses cepat
        </div>

      </div>
    </div>
  )
}
