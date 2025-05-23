// MainWrap.tsx
import React from "react";
import clsx from "clsx";

type MainWrapProps = {
  children: React.ReactNode;
  className?: string;
};

export const MainWrap: React.FC<MainWrapProps> = ({ children, className }) => {
  return (
    <div className='w-full flex justify-center'>
      <section
        className={clsx("max-w-[1082px] w-full flex flex-col", className)}
      >
        {children}
      </section>
    </div>
  );
};
