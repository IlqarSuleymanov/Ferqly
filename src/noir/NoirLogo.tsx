import { useState, type ReactNode } from 'react'
import { LOGO } from './collection'

/** The FARQLY NOIR logo.
 *  Upload your logo as  public/images/noir/logo.png  and it appears here.
 *  Until the file exists this spot stays empty. */
export function NoirLogo({ className = '', fallback = null }: { className?: string; fallback?: ReactNode }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <>{fallback}</>
  return (
    <img
      src={LOGO}
      alt="FARQLY NOIR"
      className={`noir-logo-img ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
