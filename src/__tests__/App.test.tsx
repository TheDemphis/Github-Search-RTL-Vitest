import { render, screen } from '@testing-library/react'
import apolloClient from '@/apolloClient'
import { ApolloProvider } from '@apollo/client'
import App from '@/App'
import userEvent from '@testing-library/user-event'

vi.mock('@/components/charts/PopularLanguages', () => ({
  default: () => <div>test popular languages</div>,
}))

vi.mock('@/components/charts/ForkedRepos', () => ({
  default: () => <div>test forked repos</div>,
}))
vi.mock('@/components/charts/StarredRepos', () => ({
  default: () => <div>test starred repos</div>,
}))

const renderApp = () => {
  render(
    <ApolloProvider client={apolloClient}>
      <App />
    </ApolloProvider>
  )
}

describe('App integration tests', () => {
  const user = userEvent.setup()
  test('User profile is updated after searching', async () => {
    renderApp()
    expect(await screen.findByText('kentcdodds')).toBeInTheDocument()
    const input = screen.getByRole('textbox', { name: 'search' })
    const submitBtn = screen.getByRole('button', { name: 'Ieškoti' })
    await user.clear(input)
    await user.type(input, 'The-Demphis')
    await user.click(submitBtn)
    expect(await screen.findByText('The-Demphis')).toBeInTheDocument()
    expect(await screen.findByText('Testing bio')).toBeInTheDocument()
    expect(await screen.findByRole('img')).toHaveAttribute(
      'src',
      'https://www.github.com/images/The-Demphis.jpg'
    )
    expect(await screen.findByRole('link')).toHaveAttribute(
      'href',
      'https://www.github.com/The-Demphis'
    )
  })
  test('An error is shown after invalid username', async () => {
    renderApp()
    const input = screen.getByRole('textbox', { name: 'search' })
    const submitBtn = screen.getByRole('button', { name: 'Ieškoti' })
    await user.clear(input)
    await user.type(input, 'User not found')
    await user.click(submitBtn)
    expect(
      await screen.findByText('Nėra tokio vartotojo: User not found')
    ).toBeInTheDocument()
  })
  test('An error is shown after failed request', async () => {
    renderApp()
    const input = screen.getByRole('textbox', { name: 'search' })
    const submitBtn = screen.getByRole('button', { name: 'Ieškoti' })
    await user.clear(input)
    await user.type(input, 'Ivyko klaida')
    await user.click(submitBtn)
    expect(await screen.findByText('Ivyko klaida')).toBeInTheDocument()
  })
})
