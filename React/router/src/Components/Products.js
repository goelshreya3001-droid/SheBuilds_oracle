import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Book from './Book'
import Mobile from './Mobile'
function Products() {
  return (
    <div className="prod">
      <ul>
        <li>
            <Link to="book">Books</Link>
        </li>
        <li>
            <Link to="mobile">Mobiles</Link>
        </li>
      </ul>
      <Outlet/>
    </div>
  )
}

export default Products
