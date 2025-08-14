import React, { useEffect } from 'react'
import HeroSection from '../components/landing/HeroSection'
import FeatureSection from '../components/landing/FeatureSection'
import PrincingSection from '../components/landing/PrincingSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'
import CTASection from '../components/landing/CTASection'
import FooterSection from '../components/landing/FooterSection'
import { features, princingPlans, testimonials } from '../assets/data'
import {useClerk, useUser} from '@clerk/clerk-react'
import {useNavigate} from 'react-router-dom'

const Landing = () => {

const {openSignIn, openSignUp}= useClerk();
const {isSignedIn} = useUser();
const navigate=useNavigate();

useEffect(()=>{
  if(isSignedIn){
    navigate("/dashboard");
  }
},[isSignedIn, navigate])


  return (
    <div className='landing-page bg-gradient-to-b from-gray-50 to-gray-100'>
      {/* Hero section  */}

      <HeroSection openSignIn={openSignIn} openSignUp={openSignUp}/> 

      {/* Features section  */}
      <FeatureSection features={features}/>

      {/* princing section  */}
      <PrincingSection princingPlans={princingPlans} openSignUp={openSignUp}/>

      {/* Testimonials section  */}
      <TestimonialsSection testimonials={testimonials}/>

      {/* CTA Section  */}
      <CTASection  openSignUp={openSignUp}/>

      {/* Footer section  */}
      <FooterSection/>
      
    </div>
  )
}

export default Landing