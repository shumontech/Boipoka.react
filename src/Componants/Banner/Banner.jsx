import React from 'react';
import Bookimage from '../../assets/books.jpg'

const Banner = () => {
    return (
<div className="hero bg-base-200 h-80">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={Bookimage}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Grow Your Knowledge!</h1>
      <p className="py-6 text-2xl ">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta alias, modi blanditiis nobis architecto labore earum nisi animi fugiat! Est!
      </p>
      <button className="btn btn-primary grayscale-800">Get Started</button>
    </div>
  </div>
</div>

    );
};

export default Banner;