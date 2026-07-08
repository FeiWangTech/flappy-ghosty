import { useCallback, useEffect, useRef, useState } from 'react'

interface CanvasDimensions {
  width: number
  height: number
  canvasRef: React.RefObject<HTMLCanvasElement>
}

/**
 * useResponsiveCanvas — keeps canvas dimensions in sync with the viewport.
 *
 * Uses ResizeObserver on the document body to detect size changes.
 * Returns current width, height, and a ref to attach to the canvas element.
 * Also calls optional onResize callback so the game state can update.
 */
export function useResponsiveCanvas(
  onResize?: (width: number, height: number) => void,
): CanvasDimensions {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  const handleResize = useCallback((): void => {
    const width = window.innerWidth
    const height = window.innerHeight
    setDimensions({ width, height })
    onResize?.(width, height)
  }, [onResize])

  useEffect(() => {
    const observer = new ResizeObserver(handleResize)
    observer.observe(document.body)

    // Set initial dimensions
    handleResize()

    return () => observer.disconnect()
  }, [handleResize])

  return {
    width: dimensions.width,
    height: dimensions.height,
    canvasRef,
  }
}
