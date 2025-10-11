import React from 'react';
import './Info.css';

// Import images
import brainImage from '../images/braincancer_info.jpg';
import kidneyImage from '../images/kidneycancer_info.jpg';
import breastImage from '../images/breastcancer_info.jpg';
import oralImage from '../images/oralcancer_info.jpg';

const cancerInfo = [
  {
    image: brainImage,
    title: 'Brain Cancer',
    description: `Brain tumors develop in brain tissue or spread from other parts of the body. Common types include gliomas, meningiomas, and medulloblastomas. AI-enhanced MRI analysis enables precise tumor identification and treatment planning, significantly improving patient outcomes.`
  },
  {
    image: kidneyImage,
    title: 'Kidney Cancer',
    description: `Kidney cancer includes renal cell carcinoma (most common), transitional cell carcinoma, and Wilms' tumor in children. These tumors can spread to other organs if not detected early. Advanced AI imaging technology helps identify tumors in their early stages for better treatment success.`
  },
  {
    image: breastImage,
    title: 'Breast Cancer',
    description: `The most common cancer in women worldwide, including ductal and lobular carcinoma, triple-negative, and HER2-positive types. Early detection is crucial for successful treatment. AI-powered mammography analysis provides accurate early detection and significantly improved survival rates.`
  },
  {
    image: oralImage,
    title: 'Oral Cancer',
    description: `Cancer affecting the mouth, lips, tongue, and throat. Most common type is squamous cell carcinoma, with other types including verrucous carcinoma and salivary gland tumors. AI analysis of visual examinations improves early detection and treatment outcomes.`
  }
];

function Info() {
  return (
    <section id="info" className="info-section">
      {cancerInfo.map((item, index) => (
        <div
          key={index}
          className={`info-item ${index % 2 === 0 ? 'left' : 'right'} animate-item`}
          style={{ animationDelay: `${index * 0.3}s` }}
        >
          <img src={item.image} alt={item.title} className="info-image" />
          <div className="info-text">
            <h2 className="info-title">{item.title}</h2>
            <p className="info-description">{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Info;
