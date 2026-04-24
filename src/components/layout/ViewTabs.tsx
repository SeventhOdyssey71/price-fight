import { useUIStore, type Timeframe } from '@/stores/uiStore'
import { BattleCanvas } from '@/components/battle/BattleCanvas'
import { TransactionsTable } from '@/components/transactions/TransactionsTable'
import { ChartView } from '@/components/chart/ChartView'

const timeframes: { value: Timeframe; label: string }[] = [
  { value: 'm5', label: '5m' },
  { value: 'h1', label: '1h' },
  { value: 'h6', label: '6h' },
  { value: 'h24', label: '24h' },
]

export function ViewTabs() {
  const activeView = useUIStore((s) => s.activeView)
  const setActiveView = useUIStore((s) => s.setActiveView)
  const timeframe = useUIStore((s) => s.timeframe)
  const setTimeframe = useUIStore((s) => s.setTimeframe)

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Tab bar */}
      <div className="flex items-center justify-between px-4 py-1.5 flex-shrink-0">
        <div className="flex items-center bg-white/[0.03] rounded-lg p-0.5">
          <TabBtn active={activeView === 'visuals'} onClick={() => setActiveView('visuals')}>
            Visuals
          </TabBtn>
          <TabBtn active={activeView === 'chart'} onClick={() => setActiveView('chart')}>
            Chart
          </TabBtn>
          <TabBtn active={activeView === 'display'} onClick={() => setActiveView('display')}>
            Display
          </TabBtn>
        </div>

        <div className="flex items-center bg-white/[0.03] rounded-lg p-0.5">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-all ${
                timeframe === tf.value
                  ? 'bg-white/[0.08] text-white'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content — fills remaining viewport */}
      <div className="flex-1 min-h-0">
        {activeView === 'visuals' && <BattleCanvas />}
        {activeView === 'chart' && <ChartView />}
        {activeView === 'display' && <TransactionsTable />}
      </div>
    </div>
  )
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all ${
        active
          ? 'bg-white/[0.08] text-white'
          : 'text-text-muted hover:text-text-secondary'
      }`}
    >
      {children}
    </button>
  )
}
