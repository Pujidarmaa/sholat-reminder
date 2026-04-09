import React from 'react'

const OPTIONS = [0, 2, 3, 5, 10, 15]

export default function ReminderSettings({ reminderBefore, setReminderBefore, reminderAfter, setReminderAfter }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.1rem 1.2rem',
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
        Pengingat tambahan
      </div>

      {/* Before */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: 'var(--text-1)', marginBottom: 8 }}>
          Sebelum adzan
          <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 6 }}>
            {reminderBefore === 0 ? '(nonaktif)' : `${reminderBefore} menit sebelum`}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {OPTIONS.map(val => (
            <button
              key={val}
              onClick={() => setReminderBefore(val)}
              style={{
                padding: '6px 14px',
                borderRadius: 99,
                fontSize: 13,
                border: reminderBefore === val
                  ? '1px solid rgba(201,168,76,0.5)'
                  : '1px solid var(--border)',
                background: reminderBefore === val
                  ? 'rgba(201,168,76,0.1)'
                  : 'var(--bg-surface)',
                color: reminderBefore === val ? 'var(--accent)' : 'var(--text-2)',
                transition: 'all 0.15s',
                cursor: 'pointer',
              }}
            >
              {val === 0 ? 'Off' : `${val}m`}
            </button>
          ))}
        </div>
      </div>

      {/* After */}
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-1)', marginBottom: 8 }}>
          Setelah adzan
          <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 6 }}>
            {reminderAfter === 0 ? '(nonaktif)' : `${reminderAfter} menit setelah`}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {OPTIONS.map(val => (
            <button
              key={val}
              onClick={() => setReminderAfter(val)}
              style={{
                padding: '6px 14px',
                borderRadius: 99,
                fontSize: 13,
                border: reminderAfter === val
                  ? '1px solid rgba(76,175,130,0.5)'
                  : '1px solid var(--border)',
                background: reminderAfter === val
                  ? 'rgba(76,175,130,0.08)'
                  : 'var(--bg-surface)',
                color: reminderAfter === val ? 'var(--green)' : 'var(--text-2)',
                transition: 'all 0.15s',
                cursor: 'pointer',
              }}
            >
              {val === 0 ? 'Off' : `${val}m`}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      {(reminderBefore > 0 || reminderAfter > 0) && (
        <div style={{
          marginTop: 14,
          padding: '8px 12px',
          background: 'rgba(201,168,76,0.04)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 12,
          color: 'var(--text-2)',
          lineHeight: 1.7
        }}>
          {reminderBefore > 0 && <div>🔔 Ringtone {reminderBefore} menit <b style={{color:'var(--accent)'}}>sebelum</b> adzan</div>}
          <div>🕌 Ringtone saat adzan</div>
          {reminderAfter > 0 && <div>🔔 Ringtone {reminderAfter} menit <b style={{color:'var(--green)'}}>setelah</b> adzan</div>}
        </div>
      )}
    </div>
  )
}
