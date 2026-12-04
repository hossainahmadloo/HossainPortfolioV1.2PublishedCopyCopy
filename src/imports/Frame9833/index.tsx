import svgPaths from "./svg-ip3umicrqs";
import imgImage36 from "./bf973370db8f79a6087533ac5797644f26818ffd.png";
import { imgVector3 } from "./svg-y8dzs";

function MaskGroup1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[14.29px] mt-[-14.65px] place-items-start relative row-1" data-name="Mask group">
      <div className="col-1 h-[464.695px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-30.482px_14.385px] mask-size-[356.263px_418.527px] mix-blend-screen ml-[15.93px] mt-0 relative row-1 w-[306.744px]" style={{ maskImage: `url("${imgVector3}")` }} data-name="image 36">
        <img alt="" className="absolute inset-0 max-w-none object-cover opacity-30 pointer-events-none size-full" src={imgImage36} />
      </div>
      <div className="col-1 h-[464.695px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-14.554px_10.668px] mask-size-[356.263px_418.527px] mix-blend-screen ml-0 mt-[3.72px] relative row-1 w-[306.744px]" style={{ maskImage: `url("${imgVector3}")` }} data-name="image 38">
        <img alt="" className="absolute inset-0 max-w-none object-cover opacity-30 pointer-events-none size-full" src={imgImage36} />
      </div>
      <div className="col-1 h-[445.466px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-31.061px_7.168px] mask-size-[356.263px_418.527px] ml-[16.51px] mt-[7.22px] relative row-1 w-[293.884px]" style={{ maskImage: `url("${imgVector3}")` }} data-name="image 37">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage36} />
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Mask group">
      <div className="col-1 h-[417.996px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.266px_-0.265px] mask-size-[356.263px_418.527px] ml-0 mt-0 relative row-1 w-[355.732px]" style={{ maskImage: `url("${imgVector3}")` }}>
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 355.732 417.996">
          <path d={svgPaths.p8c68270} fill="url(#paint0_radial_8001_22)" id="Vector 3" />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(184.503 217.687) rotate(-91.4165) scale(268.474 233.419)" gradientUnits="userSpaceOnUse" id="paint0_radial_8001_22" r="1">
              <stop stopColor="#46A5EC" />
              <stop offset="1" stopColor="#37ACAC" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <MaskGroup1 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-0 top-[322.96px]">
      <div className="absolute bg-[#2e2956] h-[95.039px] left-0 rounded-[21.238px] top-[322.96px] w-[99.913px]" />
      <div className="absolute flex h-[25.831px] items-center justify-center left-[44.35px] top-[333.68px] w-[27.293px]">
        <div className="flex-none rotate-180">
          <div className="h-[25.831px] relative rounded-[6.371px] w-[27.293px]" style={{ backgroundImage: "linear-gradient(45.6338deg, rgb(46, 41, 86) 8.051%, rgb(101, 90, 188) 169.14%)" }} />
        </div>
      </div>
      <div className="absolute h-[25.831px] left-[53.61px] rounded-[6.371px] top-[362.44px] w-[27.293px]" style={{ backgroundImage: "linear-gradient(45.6338deg, rgb(46, 41, 86) 8.051%, rgb(101, 90, 188) 169.14%)" }} />
      <div className="absolute h-[46.301px] left-[12.18px] rounded-[6.371px] top-[353.66px] w-[48.738px]" style={{ backgroundImage: "linear-gradient(45.7417deg, rgb(46, 41, 86) 8.051%, rgb(101, 90, 188) 169.14%)" }} />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[5.309px] items-start justify-end relative size-full">
      <div className="absolute h-[411.481px] left-[-5.84px] top-[10.09px] w-[353.608px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 353.608 411.481">
          <path d={svgPaths.p3c4cdd00} fill="var(--fill-0, #D9D9D9)" id="Vector 2" />
        </svg>
      </div>
      <MaskGroup />
      <Group />
    </div>
  );
}