import { render, screen } from '@testing-library/react'
import ForkedRepos from '@/components/charts/ForkedRepos'
import { mockRepos } from './utils.test'

vi.mock('@/components/ui/chart', () => {
  return {
    ChartContainer: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    ChartTooltip: ({ content }: { content: React.ReactNode }) => (
      <div>{content}</div>
    ),
    ChartTooltipContent: () => <div>Tooltip content</div>,
  }
})

vi.mock('recharts', () => {
  return {
    BarChart: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    CartesianGrid: () => <div>Cartesian grid</div>,
    XAxis: () => <div>Xaxis</div>,
    YAxis: () => <div>Yaxis</div>,
    Bar: () => <div>Bar</div>,
  }
})

describe('Testing forked repos with mock data', () => {
  beforeEach(() => {
    render(<ForkedRepos repositories={mockRepos} />)
  })
  test('Rendering ForkedRepos component correctly', () => {
    expect(
      screen.getByRole('heading', { level: 2, name: "Daugiausia fork'ų" })
    ).toBeInTheDocument()
    expect(screen.getByText('Cartesian grid')).toBeInTheDocument()
    expect(screen.getByText('Xaxis')).toBeInTheDocument()
    expect(screen.getByText('Yaxis')).toBeInTheDocument()
    expect(screen.getByText('Bar')).toBeInTheDocument()
    expect(screen.getByText('Tooltip content')).toBeInTheDocument()
  })
})
