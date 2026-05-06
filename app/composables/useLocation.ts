export const useLocation = () => {
  const config = useRuntimeConfig()
  const OFFICE_COORDS = { lat: 6.431124, lng: 3.425637 }
  const MAX_DISTANCE_METERS = 200

  const currentLocation = ref('Searching...')
  const coords = ref({ lat: 0, lng: 0 })
  const isWithinRange = ref(false)

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3
    const p1 = lat1 * Math.PI / 180
    const p2 = lat2 * Math.PI / 180
    const dp = (lat2 - lat1) * Math.PI / 180
    const dl = (lon2 - lon1) * Math.PI / 180
    const a = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2)
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  }

  const getAddress = async (lat: number, lng: number) => {
    try {
      const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${config.public.googleMapsApiKey}`)
      const data = await res.json()
      return data.results?.[0]?.formatted_address || `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`
    } catch {
      return `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`
    }
  }

  const updateLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject('Geolocation not supported')
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords
        coords.value = { lat: latitude, lng: longitude }
        isWithinRange.value = calculateDistance(latitude, longitude, OFFICE_COORDS.lat, OFFICE_COORDS.lng) <= MAX_DISTANCE_METERS
        currentLocation.value = await getAddress(latitude, longitude)
        resolve({ lat: latitude, lng: longitude, address: currentLocation.value })
      }, reject, { enableHighAccuracy: true })
    })
  }

  return {
    currentLocation,
    coords,
    isWithinRange,
    updateLocation
  }
}
