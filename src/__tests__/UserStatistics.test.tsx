import { render, screen } from '@testing-library/react'
import UserStatistics from '@/components/user/UserStatistics'

describe('UserStatistics component is render correctly', () => {
  test('Title and count values are rendered', () => {
    render(<UserStatistics title="test title" count={30} />)
    expect(screen.getByText('test title')).toBeInTheDocument()
    expect(screen.getByText('30')).toBeInTheDocument()
  })
  test('Component with count=0 value is rendered', () => {
    render(<UserStatistics title="second test" count={0} />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })
  test('Coponent with large numbers is rendered', () => {
    render(<UserStatistics title="Third test" count={22222222} />)
    expect(screen.getByText('22222222')).toBeInTheDocument()
  })
})
