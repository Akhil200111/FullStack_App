import './App.css'
import axios from 'axios'

function App() {

  const handleClick =async () => {
    const res =await axios.get("http://localhost:5000/api/user")
    console.log("User info ==", res.data);
  }
  return (
   <div>APP
      <div>
        <button 
           onClick={handleClick}
        >
          User Credentials
        </button>
      </div>

   </div>
  )
}

export default App
