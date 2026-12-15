import { useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

/**
 * Vercel Web Analytics + Speed Insights (real-user Core Web Vitals).
 *
 * Passing `route` disables Web Analytics' automatic pageview tracking, so the
 * matching `path` is required as well for its effect to send a pageview on
 * mount and on every client-side navigation. Speed Insights accepts `route`
 * on its own. Both components are no-ops outside Vercel production.
 */
function VercelObservability() {
  const { pathname, search } = useLocation()

  return (
    <>
      <Analytics route={pathname} path={`${pathname}${search}`} />
      <SpeedInsights route={pathname} />
    </>
  )
}

export default VercelObservability
