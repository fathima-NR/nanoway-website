import React from 'react'
import Navbar from '../../Component/Navbar/Navbar'
import Footer from '../../Component/Footer/Footer'
import ImageCarousel from '../../Component/Body/ImageCarousel'
import "./Home.css";
import About from '../../Component/Body/About';

import ServiceSlider from '../../Component/Body/Services';
import Whyus from '../../Component/Body/Whyus';

import PhotoBg from '../../Component/Body/PhotoBg';
import PhotoBg1 from '../../Component/Body/PhotoBg1';
import Sira from '../../Component/Body/Sira';
function Home() {
  return (
 <>
<div className='Extra'>
 
 <ImageCarousel/>
 <Sira/>
 <About/>

 <PhotoBg/>
 <div class="service-heading-container pt-0 pt-sm-5  pb-0 mt-4 mt-sm-0">
    <h2 class="service-heading">Our Services</h2>
</div>

 <ServiceSlider/>

<PhotoBg1/>

 <Whyus/>
 </div>

 
 </>
  )
}

export default Home