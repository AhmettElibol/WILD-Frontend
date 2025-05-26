import Swiper from "@/shared/ui/swiper/Swiper";
import React from "react";
const items = [1, 2, 3, 4, 5];
function Reviews() {
  return (
    <div className='w-[300px] h-36 bg-gray-100 rounded-sm p-2'>
      <h1>Swiper</h1>
      <Swiper
        countOfSlides={3}
        items={items.map((item) => (
          <div
            key={item}
            className='select-none w-[130px] rounded-2xl flex justify-center items-center text-nav-btn-text hover:opacity-90 hover:shadow h-14 p-3 '
          >
            {item}
          </div>
        ))}
      ></Swiper>
    </div>
  );
}

export default Reviews;
