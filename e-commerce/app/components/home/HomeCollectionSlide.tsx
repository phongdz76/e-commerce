import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { ResolvedHomeSlide } from "@/types/homepageContent";
import { homeHeroImage } from "@/utils/homeHeroImages";

interface HomeCollectionSlideProps {
  collection: ResolvedHomeSlide;
  first?: boolean;
}

const stripTrailingPeriod = (value: string) => value.replace(/\.+$/, "");

export default function HomeCollectionSlide({
  collection,
  first = false,
}: HomeCollectionSlideProps) {
  const Heading = first ? "h1" : "h2";
  const intro = collection.art === "intro";

  const eyebrow = stripTrailingPeriod(collection.eyebrow);
  const titleLines = collection.title.map(stripTrailingPeriod);
  const descriptionLines = collection.description.map(stripTrailingPeriod);

  return (
    <div
      className="home-hero relative isolate flex flex-col justify-between min-h-[440px] max-[800px]:min-h-[380px] max-[540px]:min-h-[560px] max-[350px]:min-h-[520px] overflow-hidden rounded-2xl bg-[#f4f7f7] p-7 sm:p-9 lg:p-11 pb-16 max-[540px]:pb-14"
      data-home-collection={intro ? undefined : collection.id}
    >

      <div className="home-heroCopy relative z-10 w-full sm:w-[54%] lg:w-[46%] my-auto pb-4">
        <span className="home-eyebrow inline-block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
          {eyebrow}
        </span>

        <Heading
          id={first ? "home-title" : undefined}
          className="home-collectionTitle mt-3 mb-3.5 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 leading-[1.12] [&_em]:text-teal-700 [&_em]:not-italic"
        >
          {titleLines[0]}
          <br />
          {titleLines[1]} <em>{titleLines[2]}</em>
        </Heading>

        <p className="mb-7 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
          {descriptionLines[0]}
          {descriptionLines[1] ? (
            <>
              <br />
              {descriptionLines[1]}
            </>
          ) : null}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            className="home-primaryButton inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
            href={collection.href}
          >
            <span>{collection.cta}</span>
            <FiArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

          {intro && (
            <Link
              href="/products"
              className="text-xs sm:text-sm font-medium text-slate-600 transition hover:text-teal-700"
            >
              View all deals
            </Link>
          )}
        </div>
      </div>

      <div
        className="home-heroArt pointer-events-none absolute z-[1] right-5 lg:right-8 top-6 bottom-8 w-[48%] lg:w-[50%] max-[540px]:relative max-[540px]:right-auto max-[540px]:top-auto max-[540px]:bottom-auto max-[540px]:w-full max-[540px]:max-w-[320px] max-[540px]:h-[210px] max-[540px]:mt-4 max-[540px]:mx-auto"
        data-art={collection.art}
        data-paired={Boolean(collection.companion)}
      >
        <div className="home-heroDevices relative h-full w-full">
          {/* Grounded contact shadow on the plinth */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 h-6 w-[76%] rounded-full bg-slate-900/12 blur-md"
          />

          <div
            className={`home-collectionMain absolute bottom-5 ${
              collection.companion
                ? "left-0 w-[80%] h-[84%]"
                : "inset-x-0 mx-auto w-[86%] h-[86%]"
            }`}
          >
            <Image
              src={homeHeroImage(collection.main.src)}
              alt={collection.main.alt}
              fill
              loading={first ? "eager" : "lazy"}
              fetchPriority={first ? "high" : "auto"}
              sizes="(max-width: 540px) 280px, (max-width: 800px) 46vw, 440px"
              className="object-contain object-bottom drop-shadow-[0_14px_20px_rgba(15,23,42,0.12)]"
            />
          </div>

          {collection.companion && (
            <div className="home-collectionCompanion absolute z-10 right-1 bottom-4 w-[36%] h-[58%]">
              <Image
                src={homeHeroImage(collection.companion.src)}
                alt={collection.companion.alt}
                fill
                sizes="(max-width: 540px) 130px, 190px"
                className="object-contain object-bottom drop-shadow-[0_12px_16px_rgba(15,23,42,0.16)]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
