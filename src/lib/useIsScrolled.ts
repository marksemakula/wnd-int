import { useSyncExternalStore } from 'react'

const HEADER_THRESHOLD_PX = 40

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** True once the reader has moved away from the top of the page. */
export function useIsScrolled(): boolean {
  return useSyncExternalStore(subscribe, () => window.scrollY > HEADER_THRESHOLD_PX, () => false)
}
