// MainWrap.tsx
import React from "react";
import clsx from "clsx";

type MainWrapProps = {
  children: React.ReactNode;
  className?: string;
};

export const MainWrap: React.FC<MainWrapProps> = ({ children, className }) => {
  return (
    <>
      <main className='container h-[100vh]  text-center'>
        <div className='relative h-[100%] flex gap-[10px]'>
          <div className='w-full flex justify-center'>
            <section
              className={clsx(
                "max-w-[1082px] w-full flex items-center flex-col",
                className
              )}
            >
              {children}
            </section>
          </div>
        </div>
      </main>
    </>
  );
};
