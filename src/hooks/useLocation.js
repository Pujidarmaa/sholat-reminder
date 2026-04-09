import { useState, useEffect } from 'react'

export function useLocation() {
  const [coords, setCoords] = useState({ lat: -6.2088, lon: 106.8456 })
  const [cityName, setCityName] = useState('Jakarta')
  const [loading, setLoading] = useState(true)

  const fetchCity = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      )
      const data = await res.json()
      const name =
        data.address?.city ||
        data.address?.town ||
        data.address?.county ||
        data.address?.state ||
        'Lokasimu'
      setCityName(name)
    } catch {
      setCityName('Lokasimu')
    }
  }

  const requestLocation = () => {
    setLoading(true)
    if (!navigator.geolocation) {
      setLoading(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lon } = pos.coords
        setCoords({ lat, lon })
        fetchCity(lat, lon)
        setLoading(false)
      },
      () => {
        setLoading(false)
      },
      { timeout: 8000 }
    )
  }

  useEffect(() => {
    requestLocation()
  }, [])

  return { coords, cityName, loading, requestLocation }
}
