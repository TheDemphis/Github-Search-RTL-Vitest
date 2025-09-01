import { render, screen } from '@testing-library/react'
import SearchFormInput from '../components/form/SearchFormInput'
import userEvent, { UserEvent } from '@testing-library/user-event'
import { vi } from 'vitest'

const mockToast = vi.fn()
const mockSetUsername = vi.fn()
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: mockToast,
  }),
}))

export const getFormElements = () => {
  return {
    input: screen.getByRole('textbox', { name: 'search' }),
    submitBtn: screen.getByRole('button', { name: 'Ieškoti' }),
  }
}

describe('SearchForm is working as expected', () => {
  let user: UserEvent = userEvent.setup()
  beforeEach(() => {
    vi.clearAllMocks()
  })
  test('SearchForm is rendered', () => {
    render(
      <SearchFormInput setUserName={mockSetUsername} userName="The-Demphis" />
    )
    const { input, submitBtn } = getFormElements()
    expect(input).toHaveValue('The-Demphis')
    expect(submitBtn).toBeInTheDocument()
  })
  test('SearchForm displays empty input if there is no username', () => {
    render(<SearchFormInput setUserName={mockSetUsername} userName="" />)
    const { input } = getFormElements()
    expect(input).toHaveValue('')
  })
  test('SearchForm input is updated after typing in it', async () => {
    render(<SearchFormInput setUserName={mockSetUsername} userName="" />)
    const { input } = getFormElements()
    await user.type(input, 'Testing')
    expect(input).toHaveValue('Testing')
  })
  test('Form is returning a toast if no value is provided when trying to submit', async () => {
    render(<SearchFormInput setUserName={mockSetUsername} userName="" />)
    const { submitBtn } = getFormElements()
    await user.click(submitBtn)
    expect(mockToast).toHaveBeenCalledWith({
      description: 'Įveskite Github vartotojo vardą',
      className: 'bg-slate-400 font-semibold',
    })
    expect(mockSetUsername).not.toHaveBeenCalled()
  })
  test('setUserName is called when form is submitted with correct values', async () => {
    render(<SearchFormInput setUserName={mockSetUsername} userName="" />)
    const { input, submitBtn } = getFormElements()
    await user.type(input, 'The-Demphis')
    await user.click(submitBtn)
    expect(mockSetUsername).toHaveBeenCalledWith('The-Demphis')
    expect(mockToast).not.toHaveBeenCalled()
  })
})
