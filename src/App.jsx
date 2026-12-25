// import Hello from './components/Hello'
// import Profile from './components/Profile'
// const App = () => {
//   return (
//     <div>
//       <Hello />
//       <Profile />
//     </div>
//   )
// }

// export default App

import Profile from './components/Profile'
import lionnn from './assets/lionnn.jpg'

function App() {
  return (
    <Profile
      image={lionnn}
      name="John Doe"
      role="React Learner"
      bio="I am learning React step by step."
    />
  );
}

export default App;