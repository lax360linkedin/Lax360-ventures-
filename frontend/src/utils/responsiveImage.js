import { canOptimise, optimisedUrl } from '../components/ui/OptimizedImage.jsx'

// Smaller files for pictures shown much smaller than they are. Two kinds of source have them:
//  - the built-in section photographs (/assets/services, /assets/industries): 480 and 800 px copies sit next to each file;
//  - pictures uploaded in the admin panel (Supabase Storage), on the production site: Vercel Image Optimization.
// Anything else is returned unchanged. `sizes` says how wide the picture is shown, so the browser picks the file.
const BUILT_IN = /^(\/assets\/(?:services|industries)\/[a-z0-9-]+)\.webp$/
const WIDTHS = [320, 480, 640, 960, 1280] // a subset of `images.sizes` in vercel.json

/** If a smaller copy cannot be loaded, show the original: a photograph never disappears because of this. */
const useOriginal = (src) => (e) => {
  const img = e.currentTarget
  if (!img.getAttribute('srcset')) return
  img.removeAttribute('srcset')
  img.src = src
}

export function responsiveImage(src, sizes) {
  const built = BUILT_IN.exec(src || '')
  if (built) return { sizes, srcSet: `${built[1]}-480.webp 480w, ${built[1]}-800.webp 800w, ${src} 1000w`, src, onError: useOriginal(src) }
  if (canOptimise(src)) return { sizes, srcSet: WIDTHS.map((w) => `${optimisedUrl(src, w)} ${w}w`).join(', '), src, onError: useOriginal(src) }
  return { src }
}
