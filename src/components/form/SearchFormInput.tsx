import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { type FormEvent } from 'react'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'

type FormInputProps = {
  userName: string
  setUserName: React.Dispatch<React.SetStateAction<string>>
}

function FormInput({ userName, setUserName }: FormInputProps) {
  const [inputText, setInputText] = useState(userName)
  const { toast } = useToast()
  const formSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (inputText === '') {
      console.log('Iveskite varda')
      toast({
        description: 'Įveskite Github vartotojo vardą',
        className: 'bg-slate-400 font-semibold',
      })
      return
    }
    setUserName(inputText)
  }
  return (
    <form
      onSubmit={formSearch}
      className="flex gap-2 w-full lg:w-1/3 items-center mb-5"
    >
      <Label htmlFor="search" className="sr-only">
        search
      </Label>
      <Input
        type="text"
        value={inputText}
        id="search"
        placeholder="Įvesti vartotojo vardą"
        className="flex-grow"
        onChange={(e) => setInputText(e.target.value)}
      />
      <Button type="submit">Ieškoti</Button>
    </form>
  )
}
export default FormInput
