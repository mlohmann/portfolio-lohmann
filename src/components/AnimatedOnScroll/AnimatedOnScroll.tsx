import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeEntrance } from "./observeEntrance";

type Props = {
  children: ReactNode;
  animationIn: string;
  delay?: number;
};

/** Reveal the content once when it enters the viewport. */
const AnimatedOnScroll = ({ children, animationIn, delay }: Props) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return elementRef.current ? observeEntrance(elementRef.current) : undefined;
  }, [animationIn]);

  return (
    <div
      ref={elementRef}
      className="scroll-animation"
      data-entrance={animationIn}
      style={delay === undefined ? undefined : { "--entrance-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
};

export default AnimatedOnScroll;
