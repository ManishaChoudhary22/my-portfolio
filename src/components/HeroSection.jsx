import { ArrowDown } from "lucide-react";
import { useState } from "react";

export const HeroSection= ()=>{
    // const[canScroll,setCanScroll]=useState(true)
    return(
        <section 
        id="hero" 
        className="relative min-h-screen flex flex-col items-center justify-center px-2"
        >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
               <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                <span className="opacity-0 animate-fade-in">Hi, I'm</span>
                <span className="text-primary opacity-0 animate-fade-in-delay-1">{" "}Manisha</span>
                <span className="text-gradient opacity-0 animate-fade-in-delay-2">{" "}Choudhary</span>
                </h1>

                <p className="text-l md:xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">a developer with a passion of Learning and creating web experiences that catchs your heart and exploring technologies that blows your mind</p>

                <p className="text-sm md:l text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">Available for internships / Job | React • Java • Frontend Enthusiast</p>

                <div className=" p-4 opacity-0 animate-fade-in-delay-4">
                    <a href="#projects" className="cosmic-button" >
                        View My Work
                    </a>
                </div>
            </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform-translate-x-1/2 flex flex-col items-center animate-bounce"><ArrowDown className="h-5 w-5 text-primary"/></div>
    </section>
)};