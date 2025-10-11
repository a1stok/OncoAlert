import React from 'react';
import Slider from 'react-slick';
import './Slider.css'; 
import { useNavigate } from 'react-router-dom';
import './ButtonStyles.scss';

import oralImage from '../../images/oral_cancer.jpg';
import kidneyImage from '../../images/kidney_cancer.jpg';
import breastImage from '../../images/breastcancerphoto.jpg';
import brainImage from '../../images/braincancerphoto.jpg';

const images = [
  { src: oralImage, header: 'Oral Cancer', description: 'Cancer affecting mouth, lips, and throat. AI analysis improves early detection.' },
  { src: kidneyImage, header: 'Kidney Cancer', description: 'Malignant kidney tumors. AI imaging helps identify tumors early.' },
  { src: breastImage, header: 'Breast Cancer', description: 'Most common cancer in women. AI mammography provides accurate detection.' },
  { src: brainImage, header: 'Brain Cancer', description: 'Brain tumors and metastases. AI MRI analysis enables precise identification.' },
];

function ImageSlider() {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 1500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3750,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="slide">
            <img src={image.src} alt={`Slide ${index + 1}`} className="slider-image" />
            <div className="slide-content">
              <h2 className="slide-header">{image.header}</h2>
              <p className="slide-description">{image.description}</p>
              <button className="button" onClick={() => navigate('/test')}>
                Test Image
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ImageSlider;
