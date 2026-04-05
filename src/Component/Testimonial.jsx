import React from "react";
import { IoIosStar } from "react-icons/io";
import profileImg from "../assets/girl-imgae.jpg";

const Testimonial = () => {
  return (
    <div className="work-section-container" id='testimonials'>
      <div className="work-section-top">
        <p className="primary-subheading">Testimonials</p>
        <h1 className="primary-heading">What they are saying</h1>
        <p className="primary-text">
          lorem ipsum dolor sit amet consectetrur adupsidit elit rerum tempora
          sa
        </p>
      </div>
      <div className='testimonials-section-bottom'>
        <img src={profileImg} alt="" />
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae,
          fuga?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae,
          fuga?Lorem ipsum dolor, sit amet consectetur adipisicing elit. Beatae,
          fuga?
        </p>
        <div className="testimonials-star">
          <IoIosStar />
          <IoIosStar />
          <IoIosStar />
          <IoIosStar />
          <IoIosStar />
        </div>
        <h2>Ankita Yadav</h2>
      </div>
    </div>
  );
};

export default Testimonial;
