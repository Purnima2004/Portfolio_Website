import {
  useRef,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
} from "react";
import { useIsTouch, usePrefersReducedMotion } from "../../hooks/useMedia";

type Shared = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type AsButton = Shared &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AsAnchor = Shared &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function MagneticButton(props: AsButton | AsAnchor) {
  const { children, className, strength = 4, ...rest } = props;
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const disabled = touch || reduced;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const pad = 135;
    if (
      e.clientX < rect.left - pad ||
      e.clientX > rect.right + pad ||
      e.clientY < rect.top - pad ||
      e.clientY > rect.bottom + pad
    ) {
      return;
    }
    const x = (e.clientX - (rect.left + rect.width / 2)) / strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) / strength;
    ref.current.style.transition = "transform 0.3s ease-out";
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 0.6s ease-in-out";
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const shared = {
    className,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    style: { willChange: disabled ? undefined : "transform" },
  };

  if ("href" in props && props.href) {
    const { href, target, rel, ...anchorRest } =
      rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        {...shared}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      type="button"
      {...shared}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
