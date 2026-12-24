export const isStaticSite = import.meta.env.VITE_STATIC_SITE === 'true'
export const backendAvailable = !isStaticSite
const pageBase = isStaticSite ? import.meta.env.BASE_URL : '/'

export function sitePath(path = '/') {
  return `${pageBase}${path.replace(/^\/+/, '')}`
}

export const pagePathname = isStaticSite && window.location.pathname.startsWith(pageBase)
  ? `/${window.location.pathname.slice(pageBase.length)}`
  : window.location.pathname

