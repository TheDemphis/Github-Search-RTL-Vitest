import { Repository } from '@/types'
import { popularLanguages } from '@/utilts'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const PopularLanguages = ({ repositories }: { repositories: Repository[] }) => {
  const getPopularLanguages = popularLanguages(repositories)
  console.log(getPopularLanguages)
  const chartConfig = {
    language: {
      label: 'Language',
      color: '#2563eb',
    },
  } satisfies ChartConfig

  return (
    <div>
      <h2 className="text-center font-semibold mb-2">
        Labiausiai naudojamos kalbos
      </h2>
      <ChartContainer config={chartConfig} className="w-full h-80">
        <BarChart accessibilityLayer data={getPopularLanguages}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="language" tickMargin={10} tickLine={false} />
          <YAxis dataKey="popularity" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="popularity" fill="var(--color-language)" radius={8} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
export default PopularLanguages
