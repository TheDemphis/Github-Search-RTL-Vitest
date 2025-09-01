import UserCardStats from '@/components/user/UserCardStats'
import { render, screen } from '@testing-library/react'

describe('User stats card rendering', () => {
  test('User card with stats is rendered correctly with all values provided', () => {
    render(
      <UserCardStats
        followers={10}
        following={20}
        gists={25}
        repositories={30}
      />
    )
    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('20')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument()
    expect(screen.getByText('30')).toBeInTheDocument()
    expect(screen.getByText('Projektai')).toBeInTheDocument()
    expect(screen.getByText('Sekami žmonės')).toBeInTheDocument()
    expect(screen.getByText('Sekėjai')).toBeInTheDocument()
    expect(screen.getByText('Gists')).toBeInTheDocument()
  })
})
