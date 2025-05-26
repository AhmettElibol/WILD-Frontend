import React from "react";

function SwiperItem({ content }: { content: React.ReactNode }) {
  return (
    <li className='flex-shrink-0 h-full select-none'>{content && content}</li>
  );
}

export default SwiperItem;
