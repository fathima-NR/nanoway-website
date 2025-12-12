import React from 'react'
import Navbar from '../../Component/Navbar/Navbar'
import About from '../../Component/Body/About'
import Aboutus from '../../Component/Body/Aboutus'
import Mission from '../../Component/Body/Mission'
import Whyus from '../../Component/Body/Whyus'
import Footer from '../../Component/Footer/Footer'

import Counter from '../../Component/Body/Counter'
import Banner from '../../Component/Body/Banner'

function AboutUs() {
  return (
  <>

  <div style={{overflowY:"hidden",overflowX:"hidden"}}>
  <Banner pageTitle="About Us"
    breadcrumbs={[
      { label: "Home", link: "/" },
      { label: "About Us", link: "/AboutUs" },
  
    ]} />
<Aboutus/>
<Mission/>
<Counter/>
<Whyus/>


</div>


  </>
  )
}

export default AboutUs