'use client';

import { TelemetryProvider } from '@/context/TelemetryContext';
import { CommandStrip } from './CommandStrip';
import { MineMap } from './MineMap';
import { RightDrawer } from './RightDrawer';

export function VentiGuardApp() {
  return (
    <TelemetryProvider>
      <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#070B14] text-slate-100">
        <CommandStrip />
        <main className="flex min-h-0 flex-1">
          <MineMap />
          <RightDrawer />
        </main>
      </div>
    </TelemetryProvider>
  );
}
