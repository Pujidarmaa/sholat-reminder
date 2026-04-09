import React from 'react'
import { PRAYER_NAMES, PRAYER_ICONS } from '../utils/prayerTimes'

export default function PrayerList({ times, minutesMap, nextPrayer, enabled, onToggle }) {
  const now = new Date()
  const nowMin = now.getHours() * 60 + now.getMinutes()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {PRAYER_NAMES.map(name => {
        const pMin = minutesMap[name] ?? 0
        const passed = pMin < nowMin
        const isNext = name === nextPrayer

        return (
          <div key={name} style={{
            background: isNext ? 'rgba(201,168,76,0.06)' : 'var(--bg-card)',
            border: isNext
              ? '1px solid rgba(201,168,76,0.3)'
              : '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: passed && !isNext ? 0.45 : 1,
            transition: 'all 0.2s',
            animation: 'fadeIn 0.3s ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 36, height: 36,
                borderRadius: 10,
                background: isNext ? 'rgba(201,168,76,0.12)' : 'var(--bg-surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17
              }}>
                {PRAYER_ICONS[name]}
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 16,
                  color: isNext ? 'var(--accent)' : 'var(--text-1)',
                  letterSpacing: '0.02em'
                }}>
                  {name}
                </div>
                {passed && !isNext && (
                  <div style={{ fontSize: 11, color: 'var(--text-3)' }}>Sudah lewat</div>
                )}
                {isNext && (
                  <div style={{ fontSize: 11, color: 'var(--accent)', opacity: 0.7 }}>Berikutnya</div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{
                fontSize: 17,
                fontWeight: 300,
                letterSpacing: '0.05em',
                color: isNext ? 'var(--text-1)' : 'var(--text-2)'
              }}>
                {times[name] || '--:--'}
              </span>

              {/* Toggle */}
              <button
                onClick={() => onToggle(name)}
                style={{
                  width: 44, height: 24,
                  borderRadius: 99,
                  background: enabled[name] ? 'var(--accent)' : 'var(--bg-surface)',
                  border: enabled[name] ? 'none' : '1px solid var(--border-mid)',
                  position: 'relative',
                  transition: 'background 0.25s',
                  flexShrink: 0
                }}
                aria-label={`${enabled[name] ? 'Matikan' : 'Aktifkan'} pengingat ${name}`}
              >
                <div style={{
                  position: 'absolute',
                  width: 18, height: 18,
                  borderRadius: '50%',
                  background: 'white',
                  top: 3,
                  left: enabled[name] ? 23 : 3,
                  transition: 'left 0.25s',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                }} />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
