import { Repository } from '@/types'
import { calculatedStarredRepos } from '@/utilts'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const StarredRepos = ({ repositories }: { repositories: Repository[] }) => {
  const getStargazedRepos = calculatedStarredRepos(repositories)

  const chartConfig = {
    repo: {
      label: 'Starred',
      color: '#f5a22f',
    },
  } satisfies ChartConfig
  return (
    <div>
      <h2 className="text-center font-semibold mb-2">
        Geriausiai įvertinti projektai
      </h2>
      <ChartContainer config={chartConfig} className="w-full h-80">
        <BarChart accessibilityLayer data={getStargazedRepos}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="repo"
            tickMargin={10}
            tickLine={false}
            tickFormatter={(item) => item.slice(0, 12)}
          />
          <YAxis dataKey="stargazed" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="stargazed" fill="var(--color-repo)" radius={8} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
export default StarredRepos
