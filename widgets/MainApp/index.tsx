import { MainWrap } from "@/shared/MainWrap";
import React from "react";

function MainApp() {
  return (
    <MainWrap>
      <h1 className='text-2xl font-bold'>Should Be Centered</h1>
      <p>max-width should stop expanding after 1082px.</p>
    </MainWrap>
  );
}

export default MainApp;
