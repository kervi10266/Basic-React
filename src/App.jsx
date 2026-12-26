import Greeting from './components/Greeting'
import Hello from './components/Hello'
import Profile from './components/Profile'
const App = () => {
  return (
    <div>
      <Hello />
      <Profile />
      <Greeting name="John Doe" />
      <Greeting name="qwer" />
      <Greeting name="jmkl" />
      <Greeting name="oknnk" />
    </div>
  )
}

export default App