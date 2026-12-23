import React from 'react'
import './Layout.css'
import {Route,Routes,Link} from 'react-router-dom'
function Layout() {
  return (
    <div className="nav">
        <ul>
            <li>
                 <Link to="home">Home</Link>
            </li>

        <li>
           <Link to="about">About</Link> 
        </li>
      <li>
      <Link to="contact">Contact</Link>
      </li>
      <li>
        <Link to="product">Products</Link>
      </li>
      
      </ul>
    </div>
  )
}

export default Layout
