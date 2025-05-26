import { MainWrap } from "@/shared/MainWrap";
import React from "react";
import MainHeader from "./ui/header/MainHeader";
import Teams from "./ui/teams/Teams";
import Reviews from "./ui/reviews/Reviews";

function MainApp() {
  return (
    <MainWrap>
      <h1 className='text-2xl font-bold'>Should Be Centered</h1>
      <p>max-width should stop expanding after 1082px.</p>
      <MainHeader />
      <Teams />
      <Reviews />
    </MainWrap>
  );
}

export default MainApp;
