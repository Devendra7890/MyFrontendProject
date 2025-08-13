import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Top1 from '../../Components/Top1/Top1';
import Textcard from '../../Components/Sectioncard/Textcard';
import Textcard2 from '../../Components/Sectioncard/Textcard2';
import Icons from '../../Components/Sectioncard/Icons';
import Textcard3 from '../../Components/Sectioncard/Textcard3';
import Textside from '../../Components/Sectioncard/Textside';
import Textcard4 from '../../Components/Sectioncard/Textcard4';
import Textcard5 from '../../Components/Sectioncard/Textcard5';
import Textcard6 from '../../Components/Sectioncard/Textcard6';
import Detail from '../../Components/Sectioncard/Detail';
import Textcard7 from '../../Components/Sectioncard/Textcard7';
import Footer from '../../Components/Footer/Footer';

const HomePage = () => {
  return (
    <div className='container' style={{ overflow: 'hidden', position: 'relative' }}>   
         <Navbar />
        <Top1 />
        <Textcard />
        <Textcard2 />
        <Icons />
        <Textcard3 />
        <Textside />
        <Textcard4 />
        <Textcard5 />
        <Textcard6 />
        <Detail />
        <Textcard7 />
        <Footer /></div>
  )
}

export default HomePage