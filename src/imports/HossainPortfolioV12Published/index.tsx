import svgPaths from "./svg-7wqutfqth2";

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_Arabic:SemiBold',sans-serif] font-semibold leading-[22.5px] relative shrink-0 text-[#f0f0f0] text-[15px] text-center tracking-[-0.15px] whitespace-nowrap" dir="auto" style={{ fontVariationSettings: '"opsz" 14' }}>
          حسین احمدلو
        </p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Medium',sans-serif] font-medium leading-[19.5px] relative shrink-0 text-[#808080] text-[13px] text-center whitespace-nowrap" dir="auto">
          / سنیور AI پروداکت دیزاینر
        </p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#f0f0f0] text-[14px] text-center whitespace-nowrap" dir="auto">
          نمونه کارها
        </p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-[rgba(0,0,0,0)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center pb-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[#808080] text-[14px] text-center whitespace-nowrap" dir="auto">
          درباره
        </p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d="M7 9.91667V1.75" id="Vector" stroke="var(--stroke-0, #F0F0F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pa874a00} id="Vector_2" stroke="var(--stroke-0, #F0F0F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M11.0833 12.25H2.91667" id="Vector_3" stroke="var(--stroke-0, #F0F0F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Link">
      <div aria-hidden className="absolute border border-[#1f1f1f] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center px-[17px] py-[9px] relative size-full">
        <Icon />
        <p className="[word-break:break-word] font-['DM_Sans:Medium','Noto_Sans_Arabic:Medium',sans-serif] font-medium leading-[19.5px] relative shrink-0 text-[#f0f0f0] text-[13px] whitespace-nowrap" dir="auto" style={{ fontVariationSettings: '"opsz" 14' }}>
          رزومه
        </p>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="relative shrink-0" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Button1 />
        <Button2 />
        <Link />
      </div>
    </div>
  );
}

function SharedNavbar() {
  return (
    <div className="content-stretch flex items-center justify-between max-w-[1200px] px-[32px] py-[20px] relative shrink-0 w-[1200px]" data-name="SharedNavbar">
      <Button />
      <Navigation />
    </div>
  );
}

function SharedNavbarMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="SharedNavbar:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <SharedNavbar />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(13,13,13,0.94)] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden className="absolute border-[#1f1f1f] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px relative size-full">
        <SharedNavbarMargin />
      </div>
    </div>
  );
}

function Container1() {
  return <div className="absolute bg-[#46a5ec] blur-[120px] h-[400px] left-[458.5px] opacity-10 rounded-[33554400px] top-[-80px] w-[500px]" data-name="Container" />;
}

function ParagraphMargin() {
  return (
    <div className="relative shrink-0" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_Arabic:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#808080] text-[12px] text-center tracking-[2.4px] uppercase whitespace-nowrap" dir="auto" style={{ fontVariationSettings: '"opsz" 9' }}>
          Works / نمونه‌کارها
        </p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:SemiBold',sans-serif] font-semibold leading-[60px] relative shrink-0 text-[#f0f0f0] text-[48px] text-center w-[610.128px]" dir="auto">
          طراحی با تصمیم،نه ویژوال
        </p>
      </div>
    </div>
  );
}

function ParagraphMargin1() {
  return (
    <div className="relative shrink-0" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[40px] relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[26px] relative shrink-0 text-[#808080] text-[16px] text-center w-[480px]" dir="auto">
          هر پروژه یه مسئله‌ی واقعی داشت — محدودیت، کاربر و فشار زمانی. اینجا نشون می‌دم چطور اون مسائل رو ساختار دادم.
        </p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#808080] text-[12px] text-center whitespace-nowrap" dir="auto">
          پروژه
        </p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold','Noto_Sans_Arabic:SemiBold',sans-serif] font-semibold leading-[28px] relative shrink-0 text-[#f0f0f0] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          ۴
        </p>
        <Text2 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#808080] text-[12px] text-center whitespace-nowrap" dir="auto">
          ابزار اصلی
        </p>
      </div>
    </div>
  );
}

function Container6() {
  return <div className="absolute bg-[#1f1f1f] h-[32px] left-[48.48px] top-0 w-px" data-name="Container" />;
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[28px] relative shrink-0 text-[#f0f0f0] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          Figma
        </p>
        <Text3 />
        <Container6 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#808080] text-[12px] text-center whitespace-nowrap" dir="auto">
          تخصص
        </p>
      </div>
    </div>
  );
}

function Container8() {
  return <div className="absolute bg-[#1f1f1f] h-[32px] left-[70.08px] top-0 w-px" data-name="Container" />;
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-center relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[28px] relative shrink-0 text-[#f0f0f0] text-[20px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
          AI Product
        </p>
        <Text4 />
        <Container8 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center relative size-full">
        <Container4 />
        <Container5 />
        <Container7 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[348.5px] max-w-[720px] pb-[64px] pt-[80px] px-[24px] top-0 w-[720px]" data-name="Container">
      <ParagraphMargin />
      <Heading />
      <ParagraphMargin1 />
      <Container3 />
    </div>
  );
}

function Section() {
  return (
    <div className="h-[459px] relative shrink-0 w-full" data-name="Section">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container1 />
        <Container2 />
      </div>
      <div aria-hidden className="absolute border-[#1f1f1f] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Icon1() {
  return <div className="absolute h-[158.625px] left-0 opacity-7 top-0 w-[282px]" data-name="Icon" />;
}

function Container11() {
  return <div className="absolute bg-[#46a5ec] blur-[64px] h-[95.172px] left-[56.39px] opacity-20 rounded-[33554400px] top-[31.72px] w-[169.188px]" data-name="Container" />;
}

function Thumbnail() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(150.642deg, rgb(17, 17, 17) 0%, rgb(26, 26, 26) 100%)" }} data-name="Thumbnail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon1 />
        <Container11 />
        <p className="[word-break:break-word] absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] left-[118.23px] text-[#46a5ec] text-[12px] top-[71.31px] tracking-[2.4px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          UX-01
        </p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.72)] left-[12px] rounded-[4px] top-[12px]" data-name="Text">
      <div aria-hidden className="absolute border border-[rgba(70,165,236,0.16)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Consolas:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#46a5ec] text-[10px] tracking-[1.5px] whitespace-nowrap">UX-01</p>
      </div>
    </div>
  );
}

function ProjectCard() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-[282px]" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Thumbnail />
        <Text5 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:SemiBold',sans-serif] font-semibold leading-[22px] relative shrink-0 text-[#f0f0f0] text-[16px] whitespace-nowrap" dir="auto">
          فلوی مرجوعی و تعویض کالا
        </p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-[242px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[22.75px] relative shrink-0 text-[#808080] text-[14px] text-right w-[242px]" dir="auto">
          طراحی فلوی کامل درخواست مرجوعی برای فروشگاه آنلاین لباس، همراه با مستندات برای تیم دولوپمنت.
        </p>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Error Handling
        </p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          UX Flow
        </p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" dir="auto" style={{ fontVariationSettings: '"opsz" 9' }}>
          Refund Management
        </p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-center flex flex-wrap gap-[6px] items-center justify-end pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Text6 />
      <Text7 />
      <Text8 />
    </div>
  );
}

function ContainerAlign() {
  return (
    <div className="relative shrink-0 w-[242px]" data-name="Container:align">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <Container12 />
      </div>
    </div>
  );
}

function ProjectCard1() {
  return (
    <div className="relative shrink-0 w-full" data-name="ProjectCard">
      <div className="flex flex-col items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-end p-[20px] relative size-full">
          <Heading1 />
          <Paragraph />
          <ContainerAlign />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#161616] col-3 justify-self-stretch relative rounded-[14px] row-1 self-start shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProjectCard />
        <ProjectCard1 />
      </div>
      <div aria-hidden className="absolute border border-[#222] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon2() {
  return <div className="absolute h-[158.625px] left-0 opacity-7 top-0 w-[282px]" data-name="Icon" />;
}

function Container14() {
  return <div className="absolute bg-[#37acac] blur-[64px] h-[95.172px] left-[56.39px] opacity-20 rounded-[33554400px] top-[31.72px] w-[169.188px]" data-name="Container" />;
}

function Thumbnail1() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(150.642deg, rgb(17, 17, 17) 0%, rgb(26, 26, 26) 100%)" }} data-name="Thumbnail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon2 />
        <Container14 />
        <p className="[word-break:break-word] absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] left-[118.17px] text-[#37acac] text-[12px] top-[71.31px] tracking-[2.4px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          DS-01
        </p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.72)] left-[12px] rounded-[4px] top-[12px]" data-name="Text">
      <div aria-hidden className="absolute border border-[rgba(55,172,172,0.16)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Consolas:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#37acac] text-[10px] tracking-[1.5px] whitespace-nowrap">DS-01</p>
      </div>
    </div>
  );
}

function ProjectCard2() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-[282px]" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Thumbnail1 />
        <Text9 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:SemiBold',sans-serif] font-semibold leading-[22px] relative shrink-0 text-[#f0f0f0] text-[16px] text-right whitespace-nowrap" dir="auto">
          پنل مدیریت لغو نوبت و بازپرداخت
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-[242px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[22.75px] relative shrink-0 text-[#808080] text-[14px] text-right w-[240px]" dir="auto">
          پنل ادمین برای مدیریت درخواست‌های لغو و بازپرداخت، با تمرکز روی جدول‌های داده‌محور و اکشن‌های سریع.
        </p>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[161.28px] px-[9px] py-[3px] rounded-[4px] top-[8px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Admin Panel
      </p>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[83.72px] px-[9px] py-[3px] rounded-[4px] top-[8px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Data Table
      </p>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[148.97px] px-[9px] py-[3px] rounded-[4px] top-[36.5px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Design System
      </p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[59px] relative shrink-0 w-[242px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text10 />
        <Text11 />
        <Text12 />
      </div>
    </div>
  );
}

function ProjectCard3() {
  return (
    <div className="relative shrink-0 w-full" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[20px] relative size-full">
        <Heading2 />
        <Paragraph1 />
        <Container15 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[#161616] col-2 justify-self-stretch relative rounded-[14px] row-1 self-start shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProjectCard2 />
        <ProjectCard3 />
      </div>
      <div aria-hidden className="absolute border border-[#222] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon3() {
  return <div className="absolute h-[158.625px] left-0 opacity-7 top-0 w-[282px]" data-name="Icon" />;
}

function Container17() {
  return <div className="absolute bg-[#a855f7] blur-[64px] h-[95.172px] left-[56.39px] opacity-20 rounded-[33554400px] top-[31.72px] w-[169.188px]" data-name="Container" />;
}

function Thumbnail2() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(150.642deg, rgb(17, 17, 17) 0%, rgb(26, 26, 26) 100%)" }} data-name="Thumbnail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon3 />
        <Container17 />
        <p className="[word-break:break-word] absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] left-[120.39px] text-[#a855f7] text-[12px] top-[71.31px] tracking-[2.4px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          AI-01
        </p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.72)] left-[12px] rounded-[4px] top-[12px]" data-name="Text">
      <div aria-hidden className="absolute border border-[rgba(168,85,247,0.16)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Consolas:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#a855f7] text-[10px] tracking-[1.5px] whitespace-nowrap">AI-01</p>
      </div>
    </div>
  );
}

function ProjectCard4() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-[282px]" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Thumbnail2 />
        <Text13 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:SemiBold',sans-serif] font-semibold leading-[22px] relative shrink-0 text-[#f0f0f0] text-[16px] whitespace-nowrap" dir="auto">
          نیروگاه مجازی من — گیمیفیکیشن
        </p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-[242px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[22.75px] relative shrink-0 text-[#808080] text-[14px] text-right w-[234px]" dir="auto">
          ماژول گیمیفیکیشن برای اپ مصرف برق؛ ده صفحه وایرفریم کم‌واسطه با تمرکز روی انگیزش رفتاری کاربر.
        </p>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[159.13px] px-[9px] py-[3px] rounded-[4px] top-[8px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Gamification
      </p>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[65.91px] px-[9px] py-[3px] rounded-[4px] top-[8px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Behavioral UX
      </p>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute bg-[#1a1a1a] content-stretch flex flex-col h-[22.5px] items-start left-[170.75px] px-[9px] py-[3px] rounded-[4px] top-[36.5px]" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
        Wireframe
      </p>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[59px] relative shrink-0 w-[242px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text14 />
        <Text15 />
        <Text16 />
      </div>
    </div>
  );
}

function ProjectCard5() {
  return (
    <div className="flex-[190.5_0_0] min-h-px relative w-full" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[20px] relative size-full">
        <Heading3 />
        <Paragraph2 />
        <Container18 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#161616] col-1 justify-self-stretch relative rounded-[14px] row-1 self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProjectCard4 />
        <ProjectCard5 />
      </div>
      <div aria-hidden className="absolute border border-[#222] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon4() {
  return <div className="absolute h-[158.625px] left-0 opacity-7 top-0 w-[282px]" data-name="Icon" />;
}

function Container20() {
  return <div className="absolute bg-[#d6a22a] blur-[64px] h-[95.172px] left-[56.39px] opacity-20 rounded-[33554400px] top-[31.72px] w-[169.188px]" data-name="Container" />;
}

function Thumbnail3() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(150.642deg, rgb(17, 17, 17) 0%, rgb(26, 26, 26) 100%)" }} data-name="Thumbnail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon4 />
        <Container20 />
        <p className="[word-break:break-word] absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] left-[119.14px] text-[#d6a22a] text-[12px] top-[71.31px] tracking-[2.4px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          LP-01
        </p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.72)] left-[12px] rounded-[4px] top-[12px]" data-name="Text">
      <div aria-hidden className="absolute border border-[rgba(214,162,42,0.16)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['Consolas:Regular',sans-serif] leading-[15px] not-italic relative shrink-0 text-[#d6a22a] text-[10px] tracking-[1.5px] whitespace-nowrap">LP-01</p>
      </div>
    </div>
  );
}

function ProjectCard6() {
  return (
    <div className="h-[158.625px] relative shrink-0 w-[282px]" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Thumbnail3 />
        <Text17 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:SemiBold',sans-serif] font-semibold leading-[22px] relative shrink-0 text-[#f0f0f0] text-[16px] whitespace-nowrap" dir="auto">
          لندینگ نکسوس گروپ
        </p>
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-[242px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[22.75px] relative shrink-0 text-[#808080] text-[14px] w-[238px]" dir="auto">
          لندینگ استخدامی با هویت بصری ادیتوریال، اسکرول انیمیشن پیشرفته و کرسر سفارشی.
        </p>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] self-stretch shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Landing Page
        </p>
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] self-stretch shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Motion
        </p>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[4px] self-stretch shrink-0" data-name="Text">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[9px] py-[3px] relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          Editorial
        </p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[31px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-start pt-[8px] relative size-full">
        <Text18 />
        <Text19 />
        <Text20 />
      </div>
    </div>
  );
}

function ProjectCard7() {
  return (
    <div className="flex-[162_0_0] min-h-px relative w-full" data-name="ProjectCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[20px] relative size-full">
        <Heading4 />
        <Paragraph3 />
        <Container21 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-[#161616] col-3 justify-self-stretch relative rounded-[14px] row-2 self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <ProjectCard6 />
        <ProjectCard7 />
      </div>
      <div aria-hidden className="absolute border border-[#222] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[33554400px] shrink-0 size-[32px]" data-name="Container">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-solid inset-0 pointer-events-none rounded-[33554400px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Vazirmatn:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#404040] text-[12px] whitespace-nowrap" dir="auto">
          پروژه بعدی در راه است
        </p>
      </div>
    </div>
  );
}

function AddCard() {
  return (
    <div className="bg-[#0f0f0f] h-[220px] min-h-[220px] relative rounded-[14px] shrink-0 w-full" data-name="AddCard">
      <div aria-hidden className="absolute border border-[#2a2a2a] border-dashed inset-0 pointer-events-none rounded-[14px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center min-h-[inherit] p-px relative size-full">
        <Container23 />
        <Text21 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="col-2 justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <AddCard />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[20px] gap-y-[20px] grid grid-cols-[___284px_284px_284px] grid-rows-[__fit-content(100%)_322.62px] relative size-full">
        <Container10 />
        <Container13 />
        <Container16 />
        <Container19 />
        <Container22 />
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[940px] px-[24px] py-[56px] relative shrink-0 w-[940px]" data-name="Section">
      <Container9 />
    </div>
  );
}

function SectionMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Section1 />
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular','Noto_Sans_Arabic:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#555] text-[12px] whitespace-nowrap" dir="auto" style={{ fontVariationSettings: '"opsz" 9' }}>
          © ۱۴۰۴ حسین احمدلو
        </p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#555] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 9' }}>
          hossain.ahmadloo@gmail.com
        </p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#080808] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden className="absolute border-[#1f1f1f] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[20px] pt-[21px] px-[24px] relative size-full">
          <Text22 />
          <Link1 />
        </div>
      </div>
    </div>
  );
}

function WorksPage() {
  return (
    <div className="bg-[#0d0d0d] min-h-[944px] relative shrink-0 w-full" data-name="WorksPage">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] relative size-full">
        <Header />
        <Section />
        <SectionMargin />
        <Footer />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#0d0d0d] h-[1381px] relative shrink-0 w-[1417px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <WorksPage />
      </div>
    </div>
  );
}

function CursorGlow() {
  return <div className="absolute bg-[#a359f4] blur-[75px] left-[1111.5px] opacity-15 rounded-[67.5px] size-[135px] top-[-64.5px]" data-name="CursorGlow" />;
}

export default function HossainPortfolioV12Published() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="hossain portfolio v1.2(Published)">
      <Container />
      <CursorGlow />
    </div>
  );
}