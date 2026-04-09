import React from 'react'
import { PRAYER_ICONS } from '../utils/prayerTimes'

export default function NextPrayerCard({ nextPrayer, prayerTime, countdown }) {
  if (!nextPrayer) return null

  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1a35 0%, #16162e 100%)',
      border: '1px solid rgba(201,168,76,0.25)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.5rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      animation: 'fadeIn 0.4s ease'
    }}>
      {/* Decorative corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 80, height: 80,
        background: 'radial-gradient(circle at top right, rgba(201,168,76,0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ fontSize: 13, color: 'var(--text-2)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>
        Sholat berikutnya
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 4 }}>
        <span style={{ fontSize: 26 }}>{PRAYER_ICONS[nextPrayer]}</span>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 32,
          color: 'var(--accent)',
          letterSpacing: '0.02em'
        }}>
          {nextPrayer}
        </span>
      </div>

      <div style={{ fontSize: 28, fontWeight: 300, color: 'var(--text-1)', letterSpacing: '0.08em', marginBottom: 10 }}>
        {prayerTime}
      </div>

      <div style={{
        display: 'inline-block',
        background: 'rgba(201,168,76,0.08)',
        border: '1px solid rgba(201,168,76,0.18)',
        borderRadius: 99,
        padding: '4px 16px',
        fontSize: 13,
        color: 'var(--accent)',
        fontWeight: 300
      }}>
        {countdown}
      </div>
    </div>
  )
}
