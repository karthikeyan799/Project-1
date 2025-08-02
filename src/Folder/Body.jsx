import React from 'react'
import '../Folder/Body.css'
import g1 from '../assets/g-3.jpg'
import g2 from '../assets/g-4.jpg'
import g3 from '../assets/g-5.jpg'
import g4 from '../assets/g-6.jpg'
export default function Body() {
  return (
  <div>
            <div className='container d-flex p-5'>
                <div className='col-6'>

                    <p className='text-danger'>100% SAT SEARCHING & JARANTEE</p>
                    <h1 className='find'>Find Your Perfect Tutor</h1>
                    <p>We help you find perfect, tutor for 1-on-1 lessongs.
                        It is completely free and private
                    </p>
                    <ul className='nav gap-3'>
                        <li className='nav-item get'><i></i>Get Cource</li>
                        <li className='nav-item play'><i className='bi bi-play-circle playBi'></i>Start Works</li>
                    </ul>
                </div>
                <div className='col-6 img'>
                    <img src={g1} alt="G-1 alter" className='g1' />
                    <img src={g2} alt="G-2 alter" className='g2' />
                    <img src={g3} alt="G-3 alter" className='g3' />
                    <img src={g4} alt="G-4 alter" className='g4' />
                </div>

            </div>
            <div className='container-fluid blue'>
                <div className='container '>
                    <ul className='nav d-flex justify-content-between'>
                        <li className='text-white'><h2>870</h2>
                            <p>Expert Futur</p></li>
                         <li className='text-white' ><h2>20,000+</h2>
                            <p>Hour tutors</p>
                        </li>
                        <li className='text-white'><h2>298</h2>
                            <p>Subject one cources</p>
                        </li>
                        <li className='text-white'><h2>72,920</h2>
                            <p>Active students</p>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='container d-flex justify-content-center p-3'>
                <p>WHY CHOOSE US</p>
                <h3>Benefits of online tutoring services with us</h3>
                <ul className='nav'>
                    <li><i className=''></i>
                    <div>
                        <h2>One-onone Teaching</h2>
                        <p>All of our specis education encrage from a degree is epesis education</p></div></li>
                </ul>
            </div>
        </div>
  )
}
