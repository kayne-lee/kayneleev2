import { Rise } from "@/components/site/Rise";
import { alsoInto, hobbies, type Hobby } from "@/data/portfolio";

const HobbyCard = ({ hobby }: { hobby: Hobby }) => (
  <li className="surface-card overflow-hidden">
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
      />
    </div>
    <div className="p-5">
      <h3 className="type-heading text-[1.125rem]">{hobby.title}</h3>
      <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-ink-2">{hobby.description}</p>
    </div>
  </li>
);

export const HobbiesSection = () => (
  <>
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} />
      ))}
    </ul>

    <Rise>
      <p className="mt-8 border-t border-line pt-6 text-[0.95rem] text-ink-2">
        <strong className="font-medium text-ink">Also into:</strong> {alsoInto.join(" · ")}
      </p>
    </Rise>
  </>
);
