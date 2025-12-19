import { useState, useEffect, MutableRefObject } from 'react';

/**
 * Hook to track container width with ResizeObserver
 * @param containerRef - Reference to the container element
 * @returns Current container width in pixels
 */
export const useContainerSize = (
  containerRef: MutableRefObject<HTMLDivElement | null>
): number => {
  const [width, setWidth] = useState(1000);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
      }
    };

    // Initial width
    updateWidth();

    // Observe resize changes
    const resizeObserver = new ResizeObserver(updateWidth);
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [containerRef]);

  return width;
};
