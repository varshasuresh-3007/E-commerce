import React from 'react'

const Footer = () => {
  return (
    <div className='mt-5'>
        <div className='w-full bg-pink-500 text-white h-70'>
            <div className='flex1'>
                <div>
                    <div>E-cart</div>
                    <div>Designed and build by Luminar Technolab</div>
                </div>
                <div>
                    <div>Links</div>
                    <div>Landing page</div>
                    <div>Home page</div>
                    <div>History Page</div>
                </div>
                 <div>
                    <div>Guides</div>
                    <div>React</div>
                    <div>React Bootstrap</div>
                    <div>React Router</div>
                </div>
                 <div>
                    <div>Contact Us</div>
                    <div><input className="border border-indigo-600 bg-white rounded px-2 py-1" type='text' placeholder='Enter your email here....'></input></div>
                    <div><a href=""><i class="fa-brands fa-instagram"></i></a>
                    <a href=""><i class="fa-brands fa-instagram"></i></a>
                    <a href=""><i class="fa-brands fa-instagram"></i></a>
                    <a href=""><i class="fa-brands fa-instagram"></i></a></div>
                    
                </div>

            </div>
        </div>
    </div>
  )
}

export default Footer