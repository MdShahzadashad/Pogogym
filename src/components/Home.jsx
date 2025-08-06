import React from 'react'
// import Navbar from './Navbar';
import Hero from './Hero';
import Details from './Details';
import Trainer from './Trainer';
import Contact from './Contact';
import Section from './Section';
// import Divider  from './Divider';

import gymImage from '../assets/gym.webp';
import powerliftImage from '../assets/powerlift.webp';
import yogaImage from '../assets/yoga.jpeg';
import acrobaticsImage from '../assets/acrobatics.jpg';


const Home = () => {
    return (
        <>

            {/* <Navbar/> */}
            <Hero />

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Details
                    image={gymImage}
                    title="GYM"
                    description="Shape your Body flex like a hunk"
                />
                <Details
                    image={powerliftImage}
                    title="POWER-LIFTING"
                    description="Become a monster to defeat the weight"
                />
                <Details
                    image={yogaImage}
                    title="YOGA"
                    description="Inhale the positivity and calmness with Yoga"
                />
                <Details
                    image={acrobaticsImage}
                    title="ACROBATICS"
                    description="Flexibility is the new way to slay"
                />
                {/* <Details
                    image={yogaImage}
                    title="YOGA"
                    description="Inhale the positivity and calmness with Yoga"
                /> */}
            </div>
            <Section />
            <div>

                <Trainer />
            </div>
            <Contact />
        </>

    )
}


export default Home;