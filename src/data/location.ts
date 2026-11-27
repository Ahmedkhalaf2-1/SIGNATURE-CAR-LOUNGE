import type { Locale } from '../i18n'

/**
 * Official Saudi National Address of the Jeddah branch, as supplied by the business.
 */
export const SHORT_NATIONAL_ADDRESS = 'JEJB7490'

/**
 * Verified Google Maps listing for the branch, supplied by the business:
 * https://maps.app.goo.gl/Kh21tasYTCBbfgKw7 → google.com/maps/place/Signature+Car+Lounge (ftid 0x15c3d9b2472f11a3:0xb7c90936f6bfce72).
 * The coordinates below are the listing's own pin (the `!3d…!4d…` values of that place URL), not an estimate.
 */
export const MAPS_PLACE_URL = 'https://maps.app.goo.gl/Kh21tasYTCBbfgKw7'
export const MAPS_PLACE_COORDS = { lat: 21.7040694, lng: 39.103987 } as const

/** Opens the Signature Car Lounge listing in Google Maps (app or web), where Directions is one tap. No API key. */
export const MAPS_DIRECTIONS_URL = MAPS_PLACE_URL

/** Google Maps place id (ftid) of the verified listing, used by the keyless place embed below. */
const MAPS_PLACE_FTID = '0x15c3d9b2472f11a3:0xb7c90936f6bfce72'

/**
 * Keyless Google Maps place embed (`/maps/embed?pb=`): compact styling with the pin and a small "Maps ↗" button
 * instead of the large place card. `1d` is the visible span in metres; `hl` follows the page language.
 */
export const mapsEmbedUrl = (locale: Locale, spanMetres = 1200) => {
  const hl = locale === 'ar-SA' ? 'ar' : 'en'
  const { lat, lng } = MAPS_PLACE_COORDS
  return (
    'https://www.google.com/maps/embed?pb=' +
    `!1m18!1m12!1m3!1d${spanMetres}!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1` +
    `!3m3!1m2!1s${encodeURIComponent(MAPS_PLACE_FTID)}!2s${encodeURIComponent('Signature Car Lounge')}` +
    `!5e0!3m2!1s${hl}!2ssa!4v1732500000000!5m2!1s${hl}!2ssa`
  )
}
