import Image from "next/image";
import { clubTestimonials } from "@/lib/club-testimonials";

export default function ClubTestimonials({ locale }: { locale: string }) {
  const language = locale === "en" ? "en" : "zh";

  return (
    <div id="member-voices" className="container mx-auto mt-12 max-w-5xl scroll-mt-28 px-4 md:mt-16" data-testid="club-testimonials">
      <h2 className="mb-8 text-3xl font-bold text-gray-900">
        {language === "zh" ? "会员声音" : "Member Voices"}
      </h2>
      <div className="grid gap-x-12 md:grid-cols-2">
        {clubTestimonials.map((member, index) => (
          <figure key={member.id} className={`m-0 border-t border-gray-200 py-8 ${clubTestimonials.length % 2 === 1 && index === clubTestimonials.length - 1 ? "md:col-span-2" : ""}`} data-member={member.id}>
            <figcaption className="flex min-h-16 items-center gap-4">
              <Image
                src={`/images/news/office-opening-christmas-2026-${member.id}-portrait.jpg`}
                alt={member.name}
                width={64}
                height={64}
                sizes="64px"
                className="h-16 w-16 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-snug text-gray-900">{member.name}</p>
                <p className="mt-1 break-words text-sm leading-relaxed text-gray-600">
                  {member.company} · {member.title[language]}
                </p>
              </div>
            </figcaption>
            {member.context && (
              <p className="mt-5 text-sm leading-relaxed text-gray-500">{member.context[language]}</p>
            )}
            <blockquote className="mt-5 text-base leading-8 text-gray-700">
              <p>“{member.quote[language]}”</p>
            </blockquote>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-500">
        {language === "zh"
          ? "采访内容经口语整理，保留原意。"
          : "Interview excerpts have been edited for readability while retaining their meaning. English quotations are translations of the Chinese excerpts."}
      </p>
    </div>
  );
}
