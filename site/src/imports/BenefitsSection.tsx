import svgPaths from "./svg-o1vp7xih11";
import imgHeroImage from "figma:asset/27594e92b9b432843319210cddc6514b6ee87450.png";

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="min-w-[inherit] size-full">
      <div className="content-stretch flex flex-col gap-[24px] items-start min-w-[inherit] pl-0 pr-[40px] py-[40px] relative w-full">{children}</div>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        {children}
      </svg>
    </div>
  );
}
type Text1Props = {
  text: string;
  text1: string;
};

function Text1({ text, text1 }: Text1Props) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Crimson_Text:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[18px] text-black tracking-[-0.54px] w-full">{text}</p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#6f6f6f] text-[15px] tracking-[-0.075px] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
        {text1}
      </p>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[50px] items-start pl-0 pr-[400px] py-0 relative w-full">
          <h2 className="block font-['Roboto_Mono:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#485c11] text-[12px] tracking-[-0.12px] w-[575.566px]">Benefits</h2>
          <p className="font-['Crimson_Text:Regular',sans-serif] leading-[0.9] min-w-full not-italic relative shrink-0 text-[60px] text-black tracking-[-1.8px] w-[min-content]">We’ve cracked the code.</p>
          <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#6f6f6f] text-[15px] tracking-[-0.075px] w-[min-content]" style={{ fontVariationSettings: "'opsz' 14" }}>
            Area provides real insights, without the data overload.
          </p>
        </div>
      </div>
    </div>
  );
}

function CableIcon() {
  return (
    <Wrapper>
      <g id="Cable icon">
        <path d={svgPaths.p37c59480} fill="var(--fill-0, black)" id="Vector" />
      </g>
    </Wrapper>
  );
}

function IconLockup() {
  return (
    <section aria-label="Area product benefit 1 of 4" className="basis-0 grow min-h-px min-w-[265px] relative shrink-0" data-name="Icon lockup 1">
      <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="min-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start min-w-[inherit] pl-0 pr-[20px] py-[40px] relative w-full">
          <CableIcon />
          <Text1 text="Amplify Insights" text1="Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth." />
        </div>
      </div>
    </section>
  );
}

function EarthIcon() {
  return (
    <Wrapper>
      <g id="Earth icon">
        <path d={svgPaths.p111c3080} fill="var(--fill-0, black)" id="Vector" />
      </g>
    </Wrapper>
  );
}

function IconLockup1() {
  return (
    <section aria-label="Area product benefit 2 of 4" className="basis-0 grow min-h-px min-w-[265px] relative shrink-0" data-name="Icon lockup 2">
      <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <div className="min-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[20px] items-start min-w-[inherit] pl-0 pr-[20px] py-[40px] relative w-full">
          <EarthIcon />
          <Text1 text="Control Your Global Presence" text1="Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere." />
        </div>
      </div>
    </section>
  );
}

function AccountIcon() {
  return (
    <Wrapper>
      <g id="Account icon">
        <path d={svgPaths.p1d817280} fill="var(--fill-0, black)" id="Vector" />
      </g>
    </Wrapper>
  );
}

function IconLockup2() {
  return (
    <section aria-label="Area product benefit 3 of 4" className="basis-0 grow min-h-px min-w-[265px] relative shrink-0" data-name="Icon lockup 3">
      <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Wrapper1>
        <AccountIcon />
        <Text1 text="Remove Language Barriers" text1="Adapt to diverse markets with built-in localization for clear communication and enhanced user experience." />
      </Wrapper1>
    </section>
  );
}

function ChartIcon() {
  return (
    <Wrapper>
      <g id="Chart icon">
        <path d={svgPaths.p3f011b00} fill="var(--fill-0, black)" id="Vector" />
      </g>
    </Wrapper>
  );
}

function IconLockup3() {
  return (
    <section aria-label="Area product benefit 4 of 4" className="basis-0 grow min-h-px min-w-[265px] relative shrink-0" data-name="Icon lockup 4">
      <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Wrapper1>
        <ChartIcon />
        <Text1 text="Visualize Growth" text1="Generate precise, visually compelling reports that illustrate your growth trajectories across all regions." />
      </Wrapper1>
    </section>
  );
}

function IconsModule() {
  return (
    <div className="content-start flex flex-wrap gap-[20px] items-start pb-0 pt-[40px] px-0 relative shrink-0 w-full" data-name="Icons module">
      <IconLockup />
      <IconLockup1 />
      <IconLockup2 />
      <IconLockup3 />
    </div>
  );
}

function HeadlineAndIcons() {
  return (
    <section className="content-stretch flex flex-col gap-[50px] items-start pb-[60px] pt-[80px] px-0 relative shrink-0 w-full" data-name="Headline and icons">
      <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[0.5px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Text />
      <IconsModule />
    </section>
  );
}

function HeroImage() {
  return (
    <div className="h-[620px] relative rounded-[30px] shrink-0 w-full" data-name="Hero Image">
      <img alt="A image that shows a mountain range" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[30px] size-full" src={imgHeroImage} />
    </div>
  );
}

export default function BenefitsSection() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[120px] pt-0 px-0 relative size-full" data-name="Benefits section">
      <HeadlineAndIcons />
      <HeroImage />
    </div>
  );
}