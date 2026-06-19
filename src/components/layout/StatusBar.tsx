import { getOpenStatus } from '@/lib/openStatus'
import { CompassLogo } from '@/components/ui/CompassLogo'

export function StatusBar() {
  const { isOpen, label } = getOpenStatus()

  return (
    <div className="sticky top-16 z-40 h-10 bg-nomad-void border-b border-nomad-gold/10 flex items-center justify-between px-6 md:px-10">
      <div className="flex items-center gap-2.5">
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${isOpen ? 'bg-green-400' : 'bg-nomad-mist'}`}
          aria-hidden="true"
        />
        <span className="text-xs tracking-widest uppercase text-nomad-mist font-body">
          {label}
        </span>
      </div>
      <CompassLogo
        size={18}
        className="text-nomad-gold/40 animate-spin"
        style={{ animationDuration: '20s' } as React.CSSProperties}
      />
    </div>
  )
}
