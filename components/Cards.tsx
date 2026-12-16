import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/content/services";
import type { Course } from "@/lib/content/courses";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Button } from "@/components/Button";
import { TBC_LABEL } from "@/lib/site-config";
import { LoopVideo } from "@/components/fx/LoopVideo";
import { courseFx, serviceFx } from "@/lib/fx-map";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card card-hover group flex h-full flex-col" data-sfx-hover={serviceFx[service.slug]?.sfx}>
      {serviceFx[service.slug] ? (
        <div className="-mx-6 -mt-6 mb-5 aspect-[16/10] overflow-hidden border-b border-line bg-black">
          <LoopVideo name={serviceFx[service.slug].video} className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />
        </div>
      ) : (
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-tint text-brand-dark">
          <ServiceIcon name={service.icon} />
        </span>
      )}
      <h3 className="text-lg font-bold">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{service.short}</p>
      <Link href={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:text-brand-darker">
        Learn more<span className="sr-only"> about {service.title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function CourseCard({ course }: { course: Course }) {
  const d = course.details;
  const facts = [d.level, d.duration, d.mode].filter(Boolean).join(" • ");
  return (
    <article className="card card-hover group flex h-full flex-col" data-sfx-hover="arcade">
      {courseFx[course.slug] && (
        <div className="-mx-6 -mt-6 mb-5 aspect-square overflow-hidden border-b border-line bg-black">
          <LoopVideo name={courseFx[course.slug].video} className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />
        </div>
      )}
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-dark">12-module course</p>
      <h3 className="mt-2 text-lg font-bold">{course.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{course.outcome}</p>
      <p className="mt-4 text-xs text-muted">{facts || `Level, duration, mode and fee: ${TBC_LABEL.toLowerCase()}`}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href={`/courses/${course.slug}#syllabus`} className="text-sm font-semibold text-brand-dark hover:text-brand-darker">
          View syllabus<span className="sr-only"> for {course.title}</span>
        </Link>
        <Button href={`/contact?type=student&course=${course.slug}#student`} variant="secondary" className="!px-4 !py-2">
          Enquire / Enroll
        </Button>
      </div>
    </article>
  );
}
