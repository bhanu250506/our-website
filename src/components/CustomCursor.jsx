import React, {useState, useEffect} from "react";
import {motion, useSpring, useMotionValue} from 'framer-motion';



const CustomerCursor = ()=> {
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);


    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const cursorX = useSpring(mouseX, {stiffness:300, damping:25});
    const cursorY = useSpring(mouseY, {stiffness:300, damping:25});


    const trailX = useSpring(mouseX, {stiffness:100, damping:20});
    const trailY = useSpring(mouseY, {stiffness:100, damping:20});

    useEffect(()=> {
        const moveCursor = (e) =>{
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const addHover = () => setIsHovering(true);
        const removeHover = () => setIsHovering(false);

        const onMouseDown = ()=> setIsClicking(true);
        const onMouseUp = ()=> setIsClicking(false);


        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        const interactiveElement = document.querySelectorAll(
            'a, button, input, textarea, select, [role="button"]'
        );

        interactiveElement.forEach((el) => {
            el.addEventListener('mouseenter', addHover);
            el.addEventListener('mouseleave', removeHover);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);

            interactiveElement.forEach((el)=> {
                el.removeEventListener('mouseenter', addHover);
                el.removeEventListener('mouseleave', removeHover);
            });
        }
    }, [mouseX, mouseY]);

    return (
        <>
        <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-indigo-300 opacity-30 pointer-events-none z-[9998]"
        style={
            {
                translateX: cursorX,
                translateY :cursorY,
            }
        }
        >

            <motion.div
                      className={`rounded-full border-2 border-white bg-indigo-500 mix-blend-difference`}
                      animate = {
                        {
                            width : isClicking ? 8 : isHovering ? 48 : 16,
                            height : isClicking ? 8 : isHovering ? 48 : 16,
                            transition : {type: 'spring', stiffness : 300, damping : 20},
                        }
                      }

            />

        </motion.div>
        </>
    )
};

export default CustomerCursor;