import { Repository } from '@/types'
import { calculateForkedRepos } from '@/utilts'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const ForkedRepos = ({ repositories }: { repositories: Repository[] }) => {
  const countRepos = calculateForkedRepos(repositories)

  const chartConfig = {
    repo: {
      label: 'Forked',
      color: '#1cbb74',
    },
  } satisfies ChartConfig

  return (
    <div>
      <h2 className="text-center font-semibold mb-2">Daugiausia fork'ų</h2>
      <ChartContainer config={chartConfig} className="w-full h-80">
        <BarChart accessibilityLayer data={countRepos}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="repo"
            tickMargin={10}
            tickLine={false}
            tickFormatter={(item) => item.slice(0, 12)}
          />
          <YAxis dataKey="count" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="count" fill="var(--color-repo)" radius={8} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
export default ForkedRepos
