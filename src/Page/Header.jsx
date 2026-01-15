import React from 'react'
import { NavLink } from 'react-router-dom'
function Header() {
  return (
    <div className='flex justify-between items-center m-2'>
      <NavLink to='/'
      className={'font-bold text-xl'}>TanStack</NavLink>
      <ul className='flex justify-between items-center gap-4'>
        <li>
          <NavLink to='/'>Home</NavLink>
        </li>
        <li>
          <NavLink to='/old'>OldFetch</NavLink>
        </li>
        <li>
          <NavLink to='/new'>NewFetch</NavLink>
        </li>
      </ul>
    </div>
  )
}

export default Header