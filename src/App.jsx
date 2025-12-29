import Login, {Profile, userName} from './UserComponent.jsx'
import './App.css'

function App() {
  return (
    <>
    <h1>Inside App Folder</h1>
    <Login />
    <Profile />
    <h3>My name is: {userName}</h3>
    </>
  )
}

export default App
