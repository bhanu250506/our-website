import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

const useSmoothScroll = () => {
    useEffect(()=>{
        // Initialize Lenis for a smooth scrolling experience 
        const lenis = new Lenis({
            duration : 1.2,
            easing:(t) => Math.min(1,1.001 - Math.pow(2, -10*t)),
            smoothWheel : true,
        });

        // Animation frame function to update lenis 
        function raf(time){
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        // start the animation frame loop 
        requestAnimationFrame(raf);

        // cleanup function
        return ()=> {
            lenis.destroy();
        }
    }, []);
}

export default useSmoothScroll;


