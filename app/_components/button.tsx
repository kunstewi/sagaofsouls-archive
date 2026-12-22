import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  plain: "",
  primary: "inline-flex items-center justify-center gap-2 rounded-full bg-[#9E1928] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B81D2E]",
  secondary: "inline-flex items-center justify-center gap-2 rounded-full border border-[#E8D5D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#9E1928] hover:bg-[#FDF6F6]",
};

type StyleProps = { variant?: keyof typeof variants; className?: string };

function buttonClasses(variant: keyof typeof variants, className: string) {
  return `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B81D2E] ${variants[variant]} ${className}`;
}

export function Button({ variant = "plain", type = "button", className = "", ...props }: ComponentProps<"button"> & StyleProps) {
  return <button {...props} type={type} className={buttonClasses(variant, className)} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & StyleProps) {
  return <Link {...props} className={buttonClasses(variant, className)} />;
}
