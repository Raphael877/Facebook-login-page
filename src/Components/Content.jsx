import React from 'react'
import "./Content.css"
import "./Button"


const Content = () => {
  return (
    <div>
      <main className='content_main'>
        <section className='content_section'>
            <div className='left_content'>
                <h1>facebook</h1>
                <p>Facebook helps you connect and share with the people in your life.</p>
            </div>
            <div className='right_content'>
                <div className='right_content_top'>
                    <div className='right_content_top_wrapper'>
                        <div className='inp'>
                            <input type='text' placeholder='Email address or phone number'/>
                            <input type='text' placeholder='Password'/>
                        </div>
                        <button className='loginBtn'>Log in</button>
                        <a href='www.the-curve.africa' className='forgotten'>Forgotten password?</a>
                        <hr></hr>
                        <button className='createBtn'>Create new account</button>
                    </div>
                </div>
                <div className='right_content_bottom'>
                    <p><span>Create a Page</span> for a celebrity, brand or business</p>
                </div>
            </div>
        </section>
      </main>
    </div>
  )
}

export default Content