import { Entry } from "@/components/site/Entry";
import { Rise } from "@/components/site/Rise";
import { extracurriculars } from "@/data/portfolio";

export const ExtracurricularsSection = () => (
  <div>
    {extracurriculars.map((activity) => (
      <Rise key={activity.id} className="border-t border-line first:border-t-0 [&:first-child>article]:pt-0 [&:last-child>article]:pb-0">
      <Entry
        image={activity.image}
        title={activity.title}
        subtitle={activity.organization}
        meta={activity.period}
        body={activity.description}
        current={activity.current}
      />
      </Rise>
    ))}
  </div>
);
