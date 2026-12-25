import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, subscribeSoundEnabled } from '@/lib/sound';
import { cn } from '@/lib/utils';

export function SoundToggle({ className }: { className?: string }) {
  const [enabled, setEnabled] = useState<boolean>(() => isSoundEnabled());

  useEffect(() => {
    return subscribeSoundEnabled(setEnabled);
  }, []);

  return (
    <button
      type="button"
      data-no-sound
      onClick={() => setSoundEnabled(!enabled)}
      aria-label={enabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
      title={enabled ? 'Sound effects ON (click to mute)' : 'Sound effects OFF (click to enable)'}
      className={cn(
        'inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-[#d4d4d8] transition-all hover:border-white/[0.22] hover:bg-white/[0.08] hover:text-white',
        !enabled && 'opacity-55',
        className
      )}
    >
      {enabled ? <Volume2 className="h-3.5 w-3.5 text-[#a5b4fc]" /> : <VolumeX className="h-3.5 w-3.5" />}
    </button>
  );
}
