import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";


function App() {

  return (
    <>
      <main>
        <img
          src="/gradient.png"
          alt="Gradient-Image"
          className="absolute top-0 right-0 opacity-60 -z-1 "
        />

        {/* {Blur Effect} */}
        <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]"> 
          
        </div>
        <Header/>
        <Hero/>
      </main>
    </>
  );
}

export default App;
