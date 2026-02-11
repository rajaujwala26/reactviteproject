import Home from "./Components/Home"
import Dashboard from "./Components/Dashboard"
import Login from "./Components/Login"
import {BrowserRouter,Routes,Route} from "react-router-dom" 
function App() {
<BrowserRouter>
       <Router>
      <Route path="/" element={<Home/>} />
           <Route path="/Login" element={<Login/>}/>
           <Route path="/dashboard" element={<Dashboard/>}/>
       </Router>
       </BrowserRouter>
}
export default App
