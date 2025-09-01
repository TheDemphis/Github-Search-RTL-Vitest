import { render, screen } from '@testing-library/react'
import UserCard from '@/components/user/UserCard'

describe('UserCard rendering', () => {
  test('UserCard is rendered correctly when values are provided', () => {
    const mockData = {
      name: 'Danielius',
      avatarUrl: 'https://example.com/avatar.jpg',
      bio: 'Danielius test bio',
      url: 'https://github.com/TheDemphis',
    }
    render(<UserCard {...mockData} />)
    expect(screen.getByText('Danielius')).toBeInTheDocument()
    expect(screen.getByText('Danielius test bio')).toBeInTheDocument()
    const userImage = screen.getByAltText('Danielius')
    expect(userImage).toHaveAttribute('src', 'https://example.com/avatar.jpg')
    expect(userImage).toBeInTheDocument()
    const followBtn = screen.getByRole('link', { name: 'Pradėti sekti' })
    expect(followBtn).toHaveAttribute('href', 'https://github.com/TheDemphis')
    expect(followBtn).toHaveAttribute('target', '_blank')
    expect(followBtn).toHaveAttribute('rel', 'noreferrer')
    expect(followBtn).toBeInTheDocument()
  })
  test('UserCard is rendered with default values if there is no name or bio provided', () => {
    render(
      <UserCard
        url="https://github.com/TheDemphis"
        avatarUrl="https://example.com/avatar.jpg"
        name=""
        bio=""
      />
    )
    expect(screen.getByText('User does not have username')).toBeInTheDocument()
    expect(screen.getByText('User without description')).toBeInTheDocument()
  })
})
