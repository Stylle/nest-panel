// Sample the visible wallpaper and decide whether text on the glass should be light.
import defaultWallpaper from "./assets-default.webp";

const cache = new Map<string, number | null>()

export function sampleImageLuminance(src: string): Promise<number | null> {
  const key = (src || defaultWallpaper).trim()
  if (!key || typeof window === 'undefined' || typeof document === 'undefined')
    return Promise.resolve(null)
  if (cache.has(key)) return Promise.resolve(cache.get(key) ?? null)

  return new Promise((resolve) => {
    const img = new Image()
    if (/^https?:\/\//i.test(key)) img.crossOrigin = 'anonymous'
    let settled = false
    const finish = (value: number | null) => {
      if (settled) return
      settled = true
      if (cache.size > 32) {
        const first = cache.keys().next().value
        if (first !== undefined) cache.delete(first)
      }
      cache.set(key, value)
      resolve(value)
    }
    img.onload = () => {
      try {
        const size = 24
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) return finish(null)
        const iw = img.naturalWidth || img.width
        const ih = img.naturalHeight || img.height
        if (!iw || !ih) return finish(null)
        // Simulate background-size: cover with a centred crop.
        const viewport = (innerWidth > 0 && innerHeight > 0) ? innerWidth / innerHeight : 16 / 9
        let sx = 0, sy = 0, sw = iw, sh = ih
        if (iw / ih > viewport) { sw = ih * viewport; sx = (iw - sw) / 2 }
        else { sh = iw / viewport; sy = (ih - sh) / 2 }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size)
        const { data } = ctx.getImageData(0, 0, size, size)
        let total = 0, count = 0
        for (let i = 0; i < data.length; i += 4) {
          const alpha = data[i + 3] / 255
          if (alpha <= 0.02) continue
          total += (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
          count += 1
        }
        finish(count ? total / count : null)
      } catch {
        finish(null)
      }
    }
    img.onerror = () => finish(null)
    img.src = key
  })
}
