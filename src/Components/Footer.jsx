import React from 'react'
import "./Footer.css"
import Button from './Button'

const Footer = () => {
  return (
    <div>
        <main className='footer_main'>
            <section className='footer_section'>
                <div className='first'>
                    <p>English (UK)</p>
                    <a href='www.hausa.com'>Hausa</a>
                    <a href='www.france.com'>Français (France)</a>
                    <a href='www.portugal.com'>Português (Brasil)</a>
                    <a href='www.spain.com'>Espanol</a>
                    <a href='www.arabic.com'>العربية</a>
                    <a href='www.indonesia.com'>Bahasa Indonesia</a>
                    <a href='www.dutch.com'>Deutsch</a>
                    <a href='www.korea.com'>日本語</a>
                    <a href='www.italy.com'>Italiano</a>
                    <a href='www.india.com'>हिन्दी</a>
                    <Button text="+" className="plus" />
                </div>
                <hr></hr>
                <div className='second'> 
                    <a href='sign'>Sign Up</a>
                    <a href='Log'>Log in</a>
                    <a href='message'>Messenger</a>
                    <a href='facebook'>Facebook Lite</a>
                    <a href='video'>Video</a>
                    <a href='meta'>Meta Pay</a>
                    <a href='meta'>Meta Store</a> 
                    <a href='meta'> Meta Quest</a>
                    <a href='ray'>Ray-Ban Meta</a>
                    <a href='meta'>Meta AI</a>
                    <a href='meta'>Meta AI more connptent</a>
                    <a href='ins'>Instagram</a>
                    <a href='thread'>Threads</a>
                    <a href='vote'>Voting Information Centre</a>
                    <a href='private'>Privacy Policy</a>
                    <a href='private'>Privacy Centre</a>
                    <a href='about'>About</a>
                    <a href='create'>Create ad</a>
                    <a href='create'>Create Page</a>
                    <a href='dev'>Developers</a>
                    <a href='career'>Careers</a>
                    <a href='cookies'>Cookies</a>
                    <a href='choices'>AdChoices</a>
                    <a href='terms'>Terms</a>
                    <a href='help'>Help</a>
                    <a href='contact'>Contact uploading and non-usersSettings</a>
                </div>
                <div className='third'>
                    <p>Meta &copy; 2025</p>
                </div>
            </section>
        </main>
    </div>
  )
}

export default Footer
