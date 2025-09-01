import { render, screen } from '@testing-library/react'
import UserField from '@/components/user/UserField'
import client from '@/apolloClient'
import { ApolloProvider } from '@apollo/client'

vi.mock('@/components/charts/PopularLanguages', () => ({
  default: () => <div>test popular languages</div>,
}))

vi.mock('@/components/charts/ForkedRepos', () => ({
  default: () => <div>test forked repos</div>,
}))
vi.mock('@/components/charts/StarredRepos', () => ({
  default: () => <div>test starred repos</div>,
}))
const renderingProfile = (userName: string) => {
  render(
    <ApolloProvider client={client}>
      <UserField userName={userName} />
    </ApolloProvider>
  )
}

describe('UserField is rendered correctly', () => {
  test('Rendering UserFIeld component', async () => {
    const userName = 'The-Demphis'
    renderingProfile(userName)
    expect(await screen.findByText(userName)).toBeInTheDocument()
    expect(await screen.findByText('Testing bio')).toBeInTheDocument()
    expect(await screen.findByRole('img')).toHaveAttribute(
      'src',
      `https://www.github.com/images/${userName}.jpg`
    )
    expect(await screen.findByRole('link')).toHaveAttribute(
      'href',
      `https://www.github.com/${userName}`
    )
  })
  test('Error message is rendered upon failed request', async () => {
    const userName = 'request-error'
    renderingProfile(userName)
    expect(await screen.findByText('Ivyko klaida')).toBeInTheDocument()
  })
  test('Error message is rendered when user is not found', async () => {
    renderingProfile('User not found')
    expect(
      await screen.findByText('Nėra tokio vartotojo: User not found')
    ).toBeInTheDocument()
  })
})
