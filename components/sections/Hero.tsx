import Image from "next/image";
import Link from "next/link";

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 10h12m0 0l-4-4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BgEdgeSlice({
  viewBox,
  className = "",
}: {
  viewBox: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={`h-full w-full ${className}`}
    >
      <image href="/bg.png" x="0" y="0" width="1672" height="941" />
    </svg>
  );
}

const Hero = () => {
  return (
    <section
      aria-label="Phytoatomy featured botanical formulation"
      className="relative h-[calc(100svh-113px)] min-h-[540px] w-full overflow-hidden bg-[#C7B3A3] [container-type:size]"
    >
      {/* Scaled-down 16:9 Scene inside first 100vh under Navbar, with seamless top & side wall extensions */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end">
        {/* Top 14% seamless wall extension */}
        <div className="flex h-[14%] w-full items-stretch justify-center">
          <div className="relative h-full flex-1 overflow-hidden">
            <BgEdgeSlice viewBox="0 0 18 36" className="scale-x-[-1] scale-y-[-1]" />
          </div>
          <div className="relative h-full w-[calc(86cqh*16/9)] shrink-0 overflow-hidden">
            <BgEdgeSlice viewBox="0 0 1672 36" className="scale-y-[-1]" />
          </div>
          <div className="relative h-full flex-1 overflow-hidden">
            <BgEdgeSlice viewBox="1654 0 18 36" className="scale-x-[-1] scale-y-[-1]" />
          </div>
        </div>

        {/* Bottom 86% scaled 16:9 pedestal scene */}
        <div className="flex h-[86%] w-full items-stretch justify-center">
          {/* Seamless left edge extension */}
          <div className="relative h-full flex-1 overflow-hidden">
            <BgEdgeSlice viewBox="0 0 18 941" className="scale-x-[-1]" />
          </div>

          {/* Center 16:9 Scene: locks hero-product.png onto the travertine pedestal */}
          <div className="relative aspect-video h-full shrink-0">
            <Image
              src="/bg.png"
              alt="Warm travertine stone pedestal background"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 86vw"
              className="z-0 object-cover select-none"
            />

            {/* Outer diagonal penumbra shadow extending down-left across the pedestal */}
            <div
              aria-hidden="true"
              className="absolute bottom-[15.9%] left-[23.5%] z-[15] h-[3.8%] w-[27.5%] origin-right -rotate-[12deg] rounded-full bg-gradient-to-l from-[#2B1706]/45 via-[#3B240B]/28 to-transparent blur-[10px]"
            />

            {/* Inner diagonal core cast shadow anchored at the bottle base */}
            <div
              aria-hidden="true"
              className="absolute bottom-[16.5%] left-[30.5%] z-[16] h-[2.4%] w-[19%] origin-right -rotate-[10deg] rounded-full bg-gradient-to-l from-[#261305]/60 via-[#2E1808]/40 to-transparent blur-[4px]"
            />

            {/* Soft diagonal silhouette shadow cast behind-left onto the stone & wall */}
            <div
              aria-hidden="true"
              className="absolute bottom-[15.35%] left-[33.8%] z-[17] aspect-[3/4] w-[27%] -translate-x-[12%] translate-y-[2%] -skew-x-[8deg] scale-y-[0.97]"
            >
              <Image
                src="/hero-product.png"
                alt=""
                fill
                sizes="(max-width: 768px) 52vw, 27vw"
                className="object-contain select-none brightness-0 opacity-[0.16] blur-[10px]"
              />
            </div>

            {/* Tight ambient-occlusion contact shadow directly under the bottle base */}
            <div
              aria-hidden="true"
              className="absolute bottom-[16.85%] left-[38.8%] z-[18] h-[1.4%] w-[16.8%] rounded-full bg-[#241205]/70 blur-[2.5px]"
            />

            {/* Product Bottle positioned on the travertine pedestal */}
            <div className="absolute bottom-[15.35%] left-[33.8%] z-20 aspect-[3/4] w-[27%]">
              <Image
                src="/hero-product.png"
                alt="Phyto Signature Chandraprabha Vati Ayurvedic medicine bottle"
                fill
                priority
                sizes="(max-width: 768px) 52vw, 27vw"
                className="object-contain select-none [filter:drop-shadow(-10px_14px_18px_rgba(43,23,6,0.34))_drop-shadow(-3px_5px_8px_rgba(43,23,6,0.22))]"
              />
            </div>
          </div>

          {/* Seamless right edge extension */}
          <div className="relative h-full flex-1 overflow-hidden">
            <BgEdgeSlice viewBox="1654 0 18 941" className="scale-x-[-1]" />
          </div>
        </div>
      </div>

      {/* Giant Serif Brand Wordmark layered behind the bottle cap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[30%] z-10 flex justify-center px-3 sm:top-[25%] md:top-[22%]"
      >
        <span className="select-none whitespace-nowrap font-serif text-[12cqw] font-normal uppercase leading-[0.88] tracking-[-0.03em] text-white/95 sm:text-[12.2cqw]">
          PHYTOATOMY
        </span>
      </div>

      {/* Mobile readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-[#3B240B]/65 via-[#3B240B]/25 to-transparent md:hidden"
      />

      {/* Right-aligned Editorial Copy & CTA */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1400px] items-end px-5 pb-7 sm:px-8 sm:pb-9 md:items-center md:justify-end md:pb-0 md:pt-32 lg:px-12">
        <div className="w-full max-w-[350px] md:w-[30%] md:max-w-[330px] lg:mr-4 lg:w-[31%] xl:mr-8">
          <h1 className="sr-only">Phytoatomy Botanical Formulations</h1>
          <p className="font-sans text-[14.5px] font-normal leading-[1.55] text-[#FFFDF7] drop-shadow-[0_1px_12px_rgba(59,36,11,0.28)] sm:text-[15.5px]">
            Professionally formulated botanicals designed by practitioners and
            backed by tradition. Get what your body needs, delivered to your
            door.
          </p>

          <Link
            href="#shop"
            className="group mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#FCF8D9] px-6 py-3 font-sans text-[14px] font-medium text-[#3B240B] shadow-sm transition-all duration-200 hover:bg-[#FFFDF4] hover:shadow-md"
          >
            <span>Shop by Need</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
