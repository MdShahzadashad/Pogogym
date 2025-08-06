import React, { useEffect } from "react";

const Hero = () => {
  useEffect(() => {
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".dot");
    let currentSlideIndex = 0;
    const totalSlides = slides.length;

    // Function to change the slide
    function changeSlide() {
      // Remove active class from the current slide and dot
      slides[currentSlideIndex].classList.remove("active-slide");
      dots[currentSlideIndex].classList.remove("active");

      // Increment the slide index, or reset to 0 if it's the last slide
      currentSlideIndex = (currentSlideIndex + 1) % totalSlides;

      // Add active class to the new slide and dot
      slides[currentSlideIndex].classList.add("active-slide");
      dots[currentSlideIndex].classList.add("active");
    }

    // Set the first slide to be visible
    slides[currentSlideIndex].classList.add("active-slide");
    dots[currentSlideIndex].classList.add("active");

    // Change slide every 3 seconds
    const slideInterval = setInterval(changeSlide, 3000);

    // Cleanup interval on component unmount
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <>
      <div className="hero-slider">
        {/* Slide 1 */}
        <div className="hero-slide">
          <img
            src="../src/assets/slide1.jpg"
            alt="Slide 1"
            className="hero-image"
          />
          <div className="hero-content">
            <h1>Discover Amazing Places</h1>
            <button className="hero-btn">Explore Now</button>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="hero-slide">
          <img
            src="../src/assets/slide2.jpg"
            alt="Slide 2"
            className="hero-image"
          />
          <div className="hero-content">
            <h1>Experience Adventure Like Never Before</h1>
            <button className="hero-btn">Start Journey</button>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="hero-slide">
          <img
            src="../src/assets/slide3.jpg"
            alt="Slide 3"
            className="hero-image"
          />
          <div className="hero-content">
            <h1>Live Your Best Life</h1>
            <button className="hero-btn">Discover More</button>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="dots">
          <div className="dot" data-index="0"></div>
          <div className="dot" data-index="1"></div>
          <div className="dot" data-index="2"></div>
        </div>
      </div>

      <style>
        {`
          /* Basic reset */
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body, html {
            font-family: Arial, sans-serif;
            height: 100%;
            width: 100%;
            
          }

          /* Container for the full-screen slider */
          .hero-slider {
            position: relative;
            width: 100%;
            height: 70vh; 
            
          }

          /* Style for each slide */
          .hero-slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            transition: opacity 1s ease-in-out;
          }

          .hero-image {
            width: 100%;
            height: 98%;
            object-fit: cover;
          }

          /* Center content within the slide */
          .hero-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            color: white;
          }

          .hero-content h1 {
            font-size: 3rem;
            margin-bottom: 20px;
          }

          .hero-btn {
            padding: 10px 30px;
            font-size: 1rem;
            background-color: #FF6347;
            border: none;
            color: white;
            cursor: pointer;
            border-radius: 5px;
            transition: background-color 0.3s ease;
          }

          .hero-btn:hover {
            background-color: #FF4500;
          }

          /* Default state for slides (opacity: 1) */
          .hero-slider .active-slide {
            opacity: 1;
          }

          /* Navigation Dots */
          .dots {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            justify-content: center;
          }

          .dot {
            width: 10px;
            height: 10px;
            margin: 0 5px;
            background-color: #fff;
            border-radius: 50%;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }

          .dot.active {
            background-color: #FF6347;
          }
        `}
      </style>
    </>
  );
};

export default Hero;
