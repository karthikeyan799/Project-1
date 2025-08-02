import React from 'react'
import '../Folder/Navbar.css'
export default function Navbar() {
  return (
    <div>
            <nav className='navbar navbar-expand-sm stHead '>
                <div className='container'>
                    <ul className='nav'>
                        <li className='nav-item'><a className='nav-link'><i className='bi bi-book-fill'></i> Tutor</a></li>
                    </ul>
                    <ul className='nav'>
                        <li className='nav-item'><a className='nav-link' href="">Home</a></li>
                        <li className='nav-item'><a className='nav-link' href="">For Student</a></li>
                        <li className='nav-item'><a className='nav-link' href="">Placements</a></li>
                        <li className='nav-item'><a className='nav-link' href="">About US</a></li>
                        <li className='nav-item'><a className='nav-link' href="">Contact US</a></li>

                    </ul>
                    <ul className='nav end'>
                        <li className='nav-item'><a href="" className='nav-link'>Sign in</a></li>
                        <li className='nav-item'><a href="" className='nav-link register'>Register</a></li>
                    </ul>
                </div>

            </nav>
            <nav className='navbar bg-warning yelo '>

                <div className='container d-flex justify-content-center'>
                    <p>Are you a university or school students for sn online tutorial enter right ? <span>Talk for us</span></p>
                </div>
            </nav>
        </div>
  )
}
