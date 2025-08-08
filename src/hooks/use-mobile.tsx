
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    // Add safety check for SSR
    if (typeof window === 'undefined') {
      return
    }

    try {
      const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
      
      const onChange = () => {
        try {
          setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
        } catch (error) {
          console.warn('Error updating mobile state:', error)
        }
      }
      
      // Add event listener with error handling
      mql.addEventListener("change", onChange)
      
      // Set initial value
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
      
      return () => {
        try {
          mql.removeEventListener("change", onChange)
        } catch (error) {
          console.warn('Error removing mobile listener:', error)
        }
      }
    } catch (error) {
      console.warn('Error initializing mobile detection:', error)
      // Fallback to false if there's an error
      setIsMobile(false)
    }
  }, [])

  return !!isMobile
}
