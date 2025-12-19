import { forwardRef } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { TimeCell } from './SecondCell';

const Track = styled(Box)({
  display: 'flex',
  height: '100%',
  willChange: 'transform',
});

export interface ScrollTrackProps {
  secondsData: number[];
  currentSecond: number;
}

/**
 * ScrollTrack Component
 * Container for all time cells with hardware-accelerated scrolling
 */
export const ScrollTrack = forwardRef<HTMLDivElement, ScrollTrackProps>(
  ({ secondsData, currentSecond }, ref) => {
    return (
      <Track ref={ref}>
        {secondsData.map((sec, index) => {
          const isActive = sec === currentSecond;
          
          return (
            <TimeCell 
              key={index} 
              second={sec} 
              isActive={isActive}
            />
          );
        })}
      </Track>
    );
  }
);

ScrollTrack.displayName = 'ScrollTrack';
