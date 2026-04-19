import { Outlet } from 'react-router';
import Navbar from './components/pages/Navbar/Navbar';
import './App.css'


const App = ({user, setUser}) => {


  return (
    <div className="content">
      
        <Navbar user={user} setUser={setUser} />
        <Outlet context={{ user,setUser }}/>
      
      
    </div>
  );
};

export default App;