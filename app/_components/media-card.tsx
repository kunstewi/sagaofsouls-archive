import Image from "next/image";
import { Camera, Play } from "lucide-react";
import { Button, ButtonLink } from "./button";

type MediaCardProps = {
  title: string;
  subtitle?: string;
  image: string;
  category?: string;
  location: string;
  date?: string;
  badge: string;
  compact?: boolean;
} & ({ href: string; onClick?: never; active?: never } | { href?: never; onClick: () => void; active?: boolean });

export function MediaCard({ title, subtitle, image, category, location, date, badge, compact, href, onClick, active }: MediaCardProps) {
  const Icon = href ? Camera : Play;
  const className = "group flex w-full cursor-pointer flex-col items-stretch text-left";
  const content = (
    <>
      <span className={`relative block w-full overflow-hidden border bg-[#181112] transition-shadow group-hover:shadow-lg ${compact ? "aspect-square" : "aspect-video"} ${active ? "border-[#9E1928] ring-4 ring-[#9E1928]/15" : "border-[#E8D5D7]"}`}>
        <Image src={image} alt="" fill unoptimized sizes={compact ? "(min-width: 1024px) 20vw, 50vw" : "(min-width: 768px) 50vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#181112]/75 via-[#181112]/10 to-transparent" />
        {!compact && (
          <>
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className={`grid size-16 place-items-center rounded-full border-2 border-white text-white backdrop-blur-xs transition-all group-hover:scale-110 group-hover:bg-[#9E1928] ${active ? "bg-[#9E1928]" : "bg-white/15"}`}>
                <Icon className={`size-7 ${href ? "" : "ml-1 fill-current"}`} />
              </span>
            </span>
            <span className="font-editorial absolute inset-x-3 bottom-3 text-center text-xl font-semibold tracking-wider text-white uppercase" aria-hidden="true">{title}</span>
          </>
        )}
        <span className="absolute top-3 right-3 bg-[#181112]/75 px-2.5 py-0.5 text-[11px] tracking-wider text-white uppercase">{badge}</span>
      </span>
      <span className="block pt-3">
        <span className={`block font-semibold group-hover:text-[#9E1928] ${compact ? "text-sm" : "font-editorial text-2xl"}`}>{title}</span>
        {subtitle && <span className="block text-sm text-[#5C4A4D]">{subtitle}</span>}
        <span className="mt-1 flex flex-wrap gap-x-2 text-xs text-[#5C4A4D]">
          {category && <span className="font-semibold text-[#9E1928]">{category}</span>}
          <span>{location}</span>
          {date && <span>{date}</span>}
        </span>
      </span>
    </>
  );

  return href ? (
    <ButtonLink href={href} variant="plain" className={className}>{content}</ButtonLink>
  ) : (
    <Button onClick={onClick} aria-pressed={active} className={className}>{content}</Button>
  );
}
