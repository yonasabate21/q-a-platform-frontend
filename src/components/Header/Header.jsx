import React from 'react'
import './Header.css'
import { Link,useNavigate } from 'react-router-dom'
function Header() {
    const token=localStorage.getItem("token");
    const navigate=useNavigate();

    const handleLogout=()=>{
        localStorage.removeItem("token");
        navigate("/login");
    }
  return (
   <header className='header'>
        <div className="logo">
            
            <h2>Q&A FORUM</h2>
        </div>
        <nav className='nav-link'>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                    <Link to="/How">How it works</Link>
                   {!token?
                    (<button><Link to ="/login" className='btn'>Login</Link></button>):
                    (<button onClick={handleLogout} className="btn">
                             LOG OUT
                   </button>)
                    }
                     
     
                </li>
            </ul>

        </nav>

   </header>
  )
}

export default Header