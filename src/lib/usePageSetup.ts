import { useEffect } from 'react'
import { COMPANY_NAME } from '../content/site'

/** Sets the browser title and returns the reader to the top of a new page. */
export function usePageSetup(title: string): void {
  useEffect(() => {
    document.title = `${title} | ${COMPANY_NAME}`
    window.scrollTo(0, 0)
  }, [title])
}
