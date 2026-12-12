import { useRef } from "react";
import { Rise } from "@/components/site/Rise";
import { alsoInto, hobbies, type Hobby } from "@/data/portfolio";
import { settle, useScrollIn } from "@/hooks/use-scroll";

/**
 * A hobby card rises into place and its photo settles from a slight zoom, the
 * same motion as the project cards. Cards in a row start one after another.
 */
const HobbyCard = ({ hobby, column }: { hobby: Hobby; column: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const shift = column * 0.06;
  const e = settle(useScrollIn(ref, 1 + shift, 0.62 + shift));
  return (
    <li
      ref={ref}
      className="surface-card overflow-hidden"
      style={{ transform: `translateY(${(1 - e) * 56}px)`, opacity: 0.2 + 0.8 * e }}
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-line bg-surface-2">
        <img
          src={hobby.image.img.src}
          srcSet={hobby.image.sources.webp}
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 46vw, 92vw"
          width={hobby.image.img.w}
          height={hobby.image.img.h}
          alt={hobby.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={{ transform: `scale(${1.16 - 0.16 * e})` }}
        />
      </div>
      <div className="p-5">
        <h3 className="type-heading text-[1.125rem]" style={{ fontVariationSettings: `"wdth" ${74 + 32 * e}` }}>
          {hobby.title}
        </h3>
        <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-2">{hobby.description}</p>
      </div>
    </li>
  );
};

export const HobbiesSection = () => (
  <>
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hobbies.map((hobby, i) => (
        <HobbyCard key={hobby.id} hobby={hobby} column={i % 3} />
      ))}
    </ul>

    <Rise>
      <p className="mt-8 border-t border-line pt-6 text-[0.95rem] text-ink-2">
        <strong className="font-medium text-ink">Also into:</strong> {alsoInto.join(" · ")}
      </p>
    </Rise>
  </>
);
