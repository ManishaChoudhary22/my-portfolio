import { useEffect, useState } from "react";
// stars[] is array of following elements id,size,x,y,opaccity,animationDuration 
export const StarBackground=()=>{
    const[stars,setStars]=useState([]);
    const[meteors,setMeteors]=useState([]);

    useEffect(()=>{
        generateStar();
        generateMeteor();
        const handleResize=()=>{
            generateStar();
        };
        window.addEventListener('resize',handleResize)

        return () => window.removeEventListener("resize",handleResize);
    },[]);
    
    const generateStar=()=>{
        const numberOfStars=Math.floor((window.innerWidth * window.innerHeight)/10000) // this will check the size of the window and then create number of stars accoringly  .. changing the number (10000) will increase or decrease the number of stars
        
        const newStars=[]

        for(let i=0;i<numberOfStars;i++){
            newStars.push({
                id: i,
                size: Math.random() * 1 + 1,
                x: Math.random() * 100, // 100 here is %
                y: Math.random() * 100,
                opacity: Math.random() * 0.4 + 0.2 ,
                animationDuration: Math.random() * 4 + 2,
            });
        }
        setStars(newStars);
    };

    const generateMeteor=()=>{
        const numberOfMeteors=4
        const newMeteors=[]

        for(let i=0;i<numberOfMeteors;i++){
            newMeteors.push({
                id: i,
                size: Math.random() * 1 + 1,
                x: Math.random() * 100, // 100 here is %
                y: Math.random() * 20,
                delay: Math.random() *15 ,
                animationDuration: Math.random() * 3 + 3,
            });
        }
        setMeteors(newMeteors);
    };

    return <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {stars.map((star)=>(
            <div key={star.id} className="star animate-pulse-subtle" style={{
                width: star.size+"px",
                height: star.size+"px",
                left: star.x+"%",
                top: star.y+"%",
                opacity:  star.opacity,
                animationDuration: star.animationDuration+"s",
            }} />
        ))}

         {meteors.map((meteor)=>(
            <div key={meteor.id} className="meteor animate-meteor" style={{
                width: meteor.size*30+"px",
                height: meteor.size*1+"px",
                left: meteor.x+"%",
                top: meteor.y+"%",
                animationDelay:  meteor.delay,
                animationDuration: meteor.animationDuration+"s",
            }} />
        ))}

    </div>
};