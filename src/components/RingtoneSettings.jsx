import React, { useState } from 'react'
import { playMelody, playCustomAudio, loadCustomAudio, hasCustomAudio, stopAudio, MELODY_LABELS } from '../utils/audio'

export default function RingtoneSettings({ melody, setMelody, volume, setVolume }) {
  const [source, setSource] = useState('default')
  const [fileName, setFileName] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = msg => {
    setToast(msg)
    setTimeout(() => setToast(null), 3500)
  }

  const handleFile = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      await loadCustomAudio(file)
      setFileName(file.name)
      showToast('Ringtone berhasil dimuat!')
    } catch {
      showToast('Format tidak didukung. Coba MP3 atau WAV.')
    } finally {
      setLoading(false)
    }
  }

  const handleTest = () => {
    if (source === 'custom' && hasCustomAudio()) {
      playCustomAudio(volume)
    } else {
      playMelody(melody, volume)
    }
  }

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.1rem 1.2rem',
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
        Ringtone
      </div>

      {/* Source tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        {['default', 'custom'].map(s => (
          <button key={s} onClick={() => setSource(s)} style={{
            flex: 1, padding: '7px 0',
            background: source === s ? 'rgba(201,168,76,0.1)' : 'var(--bg-surface)',
            border: source === s ? '1px solid rgba(201,168,76,0.35)' : '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            fontSize: 13,
            color: source === s ? 'var(--accent)' : 'var(--text-2)',
            fontWeight: source === s ? 500 : 400,
            transition: 'all 0.2s'
          }}>
            {s === 'default' ? 'Bawaan' : 'File saya'}
          </button>
        ))}
      </div>

      {/* Default melodies */}
      {source === 'default' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
          {Object.entries(MELODY_LABELS).map(([key, label]) => (
            <label key={key} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 10px',
              background: melody === key ? 'rgba(201,168,76,0.06)' : 'transparent',
              border: melody === key ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer', transition: 'all 0.15s'
            }}>
              <input
                type="radio" name="melody" value={key}
                checked={melody === key}
                onChange={() => setMelody(key)}
                style={{ accentColor: 'var(--accent)', width: 15, height: 15 }}
              />
              <span style={{ fontSize: 14, color: melody === key ? 'var(--accent)' : 'var(--text-1)' }}>
                {label}
              </span>
            </label>
          ))}
        </div>
      )}

      {/* Custom file */}
      {source === 'custom' && (
        <div style={{ marginBottom: 14 }}>
          <label style={{
            display: 'block',
            border: `1.5px dashed ${fileName ? 'rgba(76,175,130,0.5)' : 'var(--border-mid)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '18px 16px',
            textAlign: 'center',
            cursor: 'pointer',
            background: fileName ? 'rgba(76,175,130,0.05)' : 'transparent',
            transition: 'all 0.2s'
          }}>
            <input type="file" accept="audio/*" onChange={handleFile} style={{ display: 'none' }} />
            <div style={{ fontSize: 24, marginBottom: 6 }}>🎵</div>
            {loading ? (
              <div style={{ fontSize: 13, color: 'var(--text-2)' }}>Memuat file...</div>
            ) : fileName ? (
              <>
                <div style={{ fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>File terpilih:</div>
                <div style={{
                  fontSize: 12, color: 'var(--green)',
                  marginTop: 3, opacity: 0.8,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  maxWidth: '100%'
                }}>{fileName}</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 13, color: 'var(--text-2)' }}>Ketuk untuk pilih file audio</div>
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 3 }}>MP3, WAV, OGG, M4A, AAC</div>
              </>
            )}
          </label>
        </div>
      )}

      {/* Volume */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: 'var(--text-2)', minWidth: 52 }}>Volume</span>
        <input
          type="range" min={0} max={100} step={1}
          value={Math.round(volume * 100)}
          onChange={e => setVolume(e.target.value / 100)}
          style={{ flex: 1, accentColor: 'var(--accent)' }}
        />
        <span style={{ fontSize: 12, color: 'var(--text-2)', minWidth: 36, textAlign: 'right' }}>
          {Math.round(volume * 100)}%
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={handleTest} style={{
          flex: 1, padding: '10px 0',
          background: 'var(--accent-glow)',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 13,
          color: 'var(--accent)',
          transition: 'all 0.15s'
        }}>
          Coba ringtone
        </button>
        <button onClick={stopAudio} style={{
          padding: '10px 16px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 13,
          color: 'var(--text-2)',
          transition: 'all 0.15s'
        }}>
          Stop
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          marginTop: 10,
          padding: '8px 12px',
          background: 'rgba(76,175,130,0.1)',
          border: '1px solid rgba(76,175,130,0.3)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 13,
          color: 'var(--green)'
        }}>
          {toast}
        </div>
      )}
    </div>
  )
}
