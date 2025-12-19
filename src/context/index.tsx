/**
 * Central export for all Context providers
 * Wrap your app with AppProviders to enable all contexts
 */

import { ReactNode } from 'react';
import { ProjectProvider } from './ProjectContext';
import { TaskProvider } from './TaskContext';
import { UIProvider } from './UIContext';

export * from './ProjectContext';
export * from './TaskContext';
export * from './UIContext';

/**
 * Combined provider component that wraps all context providers
 * Use this to wrap your app for complete context access
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <UIProvider>
      <ProjectProvider>
        <TaskProvider>
          {children}
        </TaskProvider>
      </ProjectProvider>
    </UIProvider>
  );
}
