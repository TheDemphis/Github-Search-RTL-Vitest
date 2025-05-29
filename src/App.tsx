import { useState } from 'react'
import SearchFormInput from './components/form/SearchFormInput'
import UserField from './components/user/UserField'

function App() {
  const [userName, setUserName] = useState('kentcdodds')
  return (
    <div className="px-8 py-20 max-w-5xl mx-auto">
      <SearchFormInput userName={userName} setUserName={setUserName} />
      <UserField userName={userName} />
    </div>
  )
}
export default App
