import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

interface AccordinProps {
  children: React.ReactNode;
  variant?: "default" | "bordered";
  size?: "small" | "large";
}

const accordionStyle = cva("space-y-2", {
  variants: {
    variant: {
      default: "bg-white",
      bordered: "border border-gray-300 rounded-lg"
    },
    size: {
      small: "text-sm",
      large: "text-lg",
    },
    defaultvariants: {
      variant: "default",
      size: "large",
    }
  }
});

const Accordion = ({ children, variant, size }: AccordinProps) => {
  return (
    <div className={twMerge(accordionStyle({ variant, size }))}>{children}</div>
  );
};
export default Accordion;