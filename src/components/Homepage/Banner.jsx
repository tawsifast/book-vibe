import React from 'react';
import bgimg from "../../../public/pngwing 1.png"

const Banner = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-[70vh] my-10 w-11/12 mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={bgimg}
      className="max-w-sm rounded-lg "
    />
    <div>
      <h1 className="text-5xl font-bold">Box Office News!</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-success text-white">View the list</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;