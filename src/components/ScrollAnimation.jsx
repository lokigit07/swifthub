import { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';

const ScrollAnimation = ({ children, animation = 'fade-in-up', delay = 0, duration = 0.8 }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const elementRef = useRef(null);

  useEffect(() => {
    if (inView && elementRef.current) {
      const element = elementRef.current;
      
      // Reset animation
      gsap.set(element, { clearProps: "all" });

      const animationProps = {
        opacity: 1,
        duration: duration,
        delay: delay * 0.2,
        ease: "power3.out",
        overwrite: true
      };

      switch (animation) {
        case 'fade-in-up':
          gsap.fromTo(element, 
            { opacity: 0, y: 80 },
            { ...animationProps, y: 0 }
          );
          break;
        case 'slide-in-left':
          gsap.fromTo(element,
            { opacity: 0, x: -80 },
            { ...animationProps, x: 0 }
          );
          break;
        case 'slide-in-right':
          gsap.fromTo(element,
            { opacity: 0, x: 80 },
            { ...animationProps, x: 0 }
          );
          break;
        case 'scale-in':
          gsap.fromTo(element,
            { opacity: 0, scale: 0.6, rotation: -5 },
            { ...animationProps, scale: 1, rotation: 0 }
          );
          break;
        case 'bounce-in':
          gsap.fromTo(element,
            { opacity: 0, y: 100, scale: 0.8 },
            { 
              ...animationProps, 
              y: 0, 
              scale: 1,
              ease: "elastic.out(1, 0.8)"
            }
          );
          break;
        default:
          gsap.fromTo(element,
            { opacity: 0, y: 50 },
            { ...animationProps, y: 0 }
          );
      }
    }
  }, [inView, animation, delay, duration]);

  return (
    <div
      ref={(node) => {
        ref(node);
        elementRef.current = node;
      }}
      style={{ opacity: 0 }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimation;