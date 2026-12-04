import imgImage1 from "./fb5ddaf90c12da76f72ac4337db0db7a833e4ec3.png";
import imgImage2 from "./03b53322b9979ebd475525fa8da275cdbb503436.png";
import imgImage3 from "./63ca099727262ee8cc68b062f3f6815e32ea341a.png";
import imgImage4 from "./9b3238636e6ad6917f909ad132a979e592173b37.png";
import imgImage5 from "./20cd389cd1ae54d4b819a1872ab48010ecd9a98b.png";
import imgImage6 from "./1968255662becca85def411d88d720a4a5a98d56.png";
import imgImage7 from "./2c485907fb3367e5f89f27580f9dcc083c23c281.png";

function Frame2() {
  return (
    <div className="absolute h-[2992.904px] left-[26.41px] overflow-clip top-[6704.33px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[2992.904px] left-[26.41px] overflow-clip top-[3213.92px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[2992.904px] left-[26.41px] overflow-clip top-0 w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[2992.904px] left-[26.41px] overflow-clip top-[9904.46px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[2992.904px] left-[26.41px] overflow-clip top-[13041.62px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 5">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[2992.904px] left-0 overflow-clip top-[16343.57px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute h-[2992.904px] left-0 overflow-clip top-[19588.16px] w-[4489.356px]">
      <div className="absolute h-[2992.904px] left-0 top-0 w-[4489.356px]" data-name="image 7">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <Frame2 />
      <Frame1 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
    </div>
  );
}