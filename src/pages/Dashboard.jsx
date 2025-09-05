import React from 'react'
import Navbar from "../components/Navbar"
import Navbar2 from "../components/Navbar2"
import VideoConsulation from './VideoConsulation'
import ESanjeevaniPage from '../components/Benefits'
import Footer from '../components/Footer'
const Dashboard = () => {
  return (
    <>
    <Navbar />
    <Navbar2 />
    <VideoConsulation />
    <div>
        <img src="https://res.cloudinary.com/doficc2yl/image/upload/v1757063708/Gemini_Generated_Image_kbkqyskbkqyskbkq_m4pyid.png" alt=""  className='w-full  h-full object-cover'/>
    </div>
   <div class="relative flex items-center m-10 justify-center">

  <span class="absolute text-[150px] font-bold bg-gradient-to-r from-[#ff9933]/20 to-[#138808]/20 bg-clip-text text-transparent">
    #JeevanSetu
  </span>

  
  <span class="relative text-5xl font-bold bg-gradient-to-r from-[#ff9933] to-[#138808] bg-clip-text text-transparent">
    #JeevanSetu
  </span>
</div>
<ESanjeevaniPage />
<Footer />
    </>
  )
}

export default Dashboard