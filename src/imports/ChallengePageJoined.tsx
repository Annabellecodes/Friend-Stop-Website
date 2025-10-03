import svgPaths from "./svg-a4vbfhfy26";
import imgEllipse3 from "figma:asset/fe7e68a6d6ad81d6f7426535822e1fbef38c8f2a.png";
import imgFrame237 from "figma:asset/b0005a8f1ee05e714f722447595bf557e5c0a1fb.png";

function UserDetails() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center leading-[0] relative shrink-0" data-name="User Details">
      <div className="font-['Lato:Bold',_sans-serif] not-italic relative shrink-0 text-[#1b1d21] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Annabellehartwich</p>
      </div>
      <div className="font-['SF_Pro:Regular',_sans-serif] font-normal relative shrink-0 text-[#8593a3] text-[12px] w-[105px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Yesterday</p>
      </div>
    </div>
  );
}

function UserInfo() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="User Info">
      <div className="relative shrink-0 size-[34px]">
        <img alt="" className="block max-w-none size-full" height="34" src={imgEllipse3} width="34" />
      </div>
      <UserDetails />
    </div>
  );
}

function Frame237() {
  return <div className="bg-center bg-cover bg-no-repeat h-[108px] shrink-0 w-full" style={{ backgroundImage: `url('${imgFrame237}')` }} />;
}

function Frame2055246680() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 w-full">
      <div className="font-['Lato:Bold',_sans-serif] relative shrink-0 text-[#1b1d21] text-[16px] w-full">
        <p className="leading-[normal]">City Scape Editing Challenge</p>
      </div>
      <div className="-webkit-box css-g2befu font-['Lato:Regular',_sans-serif] h-[36px] overflow-ellipsis overflow-hidden relative shrink-0 text-[#8593a3] text-[14px] w-full">
        <p className="leading-[normal]">Transform an image using specific color rules—highlight a single hue, invert the palette, or completely change the mood using color edits.</p>
      </div>
    </div>
  );
}

function LucideAlarmClock() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/alarm-clock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/alarm-clock">
          <path d={svgPaths.p337ee500} id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame2055246685() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <LucideAlarmClock />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">5 min timer</p>
      </div>
    </div>
  );
}

function LucideBlend() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/blend">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_1_1809)" id="lucide/blend">
          <g id="Vector">
            <path d={svgPaths.p30be0f40} stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p7664300} stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1809">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame2055246677() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <LucideBlend />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">Filter Challenge</p>
      </div>
    </div>
  );
}

function LucideUsers() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/users">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/users">
          <path d={svgPaths.p1f6978c0} id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame2055246679() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <LucideUsers />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">2/2 Players</p>
      </div>
    </div>
  );
}

function Frame2055246681() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <Frame2055246685 />
      <Frame2055246677 />
      <Frame2055246679 />
    </div>
  );
}

function Frame2055246682() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame2055246680 />
      <Frame2055246681 />
    </div>
  );
}

function Frame244() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
          <Frame2055246682 />
        </div>
      </div>
    </div>
  );
}

function Frame2055246696() {
  return (
    <div className="box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
      <Frame237 />
      <Frame244 />
    </div>
  );
}

function Frame2055246695() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
          <UserInfo />
          <Frame2055246696 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#dee4eb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function UserDetails1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center leading-[0] relative shrink-0" data-name="User Details">
      <div className="font-['Lato:Bold',_sans-serif] not-italic relative shrink-0 text-[#1b1d21] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Annabellehartwich</p>
      </div>
      <div className="font-['SF_Pro:Regular',_sans-serif] font-normal relative shrink-0 text-[#8593a3] text-[12px] w-[105px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Yesterday</p>
      </div>
    </div>
  );
}

function UserInfo1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="User Info">
      <div className="relative shrink-0 size-[34px]">
        <img alt="" className="block max-w-none size-full" height="34" src={imgEllipse3} width="34" />
      </div>
      <UserDetails1 />
    </div>
  );
}

function Frame238() {
  return <div className="bg-center bg-cover bg-no-repeat h-[108px] shrink-0 w-full" style={{ backgroundImage: `url('${imgFrame237}')` }} />;
}

function Frame2055246686() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start leading-[0] not-italic relative shrink-0 w-full">
      <div className="font-['Lato:Bold',_sans-serif] relative shrink-0 text-[#1b1d21] text-[16px] w-full">
        <p className="leading-[normal]">City Scape Editing Challenge</p>
      </div>
      <div className="-webkit-box css-g2befu font-['Lato:Regular',_sans-serif] h-[36px] overflow-ellipsis overflow-hidden relative shrink-0 text-[#8593a3] text-[14px] w-full">
        <p className="leading-[normal]">Transform an image using specific color rules—highlight a single hue, invert the palette, or completely change the mood using color edits.</p>
      </div>
    </div>
  );
}

function LucideAlarmClock1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/alarm-clock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/alarm-clock">
          <path d={svgPaths.p337ee500} id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame2055246687() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <LucideAlarmClock1 />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">5 min timer</p>
      </div>
    </div>
  );
}

function LucideBlend1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/blend">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_1_1809)" id="lucide/blend">
          <g id="Vector">
            <path d={svgPaths.p30be0f40} stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p7664300} stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1809">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame2055246678() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <LucideBlend1 />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">Filter Challenge</p>
      </div>
    </div>
  );
}

function LucideUsers1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="lucide/users">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/users">
          <path d={svgPaths.p1f6978c0} id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame2055246688() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0">
      <LucideUsers1 />
      <div className="font-['Lato:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[14px] text-black text-nowrap">
        <p className="leading-[normal] whitespace-pre">2/2 Players</p>
      </div>
    </div>
  );
}

function Frame2055246689() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0">
      <Frame2055246687 />
      <Frame2055246678 />
      <Frame2055246688 />
    </div>
  );
}

function Frame2055246690() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame2055246686 />
      <Frame2055246689 />
    </div>
  );
}

function Frame245() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
          <Frame2055246690 />
        </div>
      </div>
    </div>
  );
}

function Frame2055246697() {
  return (
    <div className="box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
      <Frame238 />
      <Frame245 />
    </div>
  );
}

function LikesInfo() {
  return <div className="h-[24px] shrink-0 w-[60px]" data-name="Likes Info" />;
}

function Frame2055246698() {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
          <UserInfo1 />
          <Frame2055246697 />
          <LikesInfo />
        </div>
      </div>
    </div>
  );
}

function Frame2055246700() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-[128px] w-[393px]">
      <Frame2055246695 />
      <Frame2055246698 />
    </div>
  );
}

function LucidePlus() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/plus">
          <path d="M5 12H19M12 5V19" id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame2055246684() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <LucidePlus />
      <div className="font-['Lato:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#4358f6] text-[14px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Create Challenge</p>
      </div>
    </div>
  );
}

function Frame253() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[88px] w-[361px]">
      <div className="font-['Lato:Bold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#1b1d21] text-[20px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Challenges</p>
      </div>
      <Frame2055246684 />
    </div>
  );
}

function Frame2055246683() {
  return (
    <div className="absolute bg-white h-[128px] left-0 top-0 w-[393px]">
      <div className="h-[128px] overflow-clip relative w-[393px]">
        <Frame253 />
      </div>
      <div aria-hidden="true" className="absolute border-[#dee4eb] border-[0px_0px_1px] border-solid bottom-[-1px] left-0 pointer-events-none right-0 top-0" />
    </div>
  );
}

function LucideHouse() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/house">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/house">
          <path d={svgPaths.p1efda400} id="Vector" stroke="var(--stroke-0, #505862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Home">
      <LucideHouse />
      <div className="font-['Lato:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505862] text-[12px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Home</p>
      </div>
    </div>
  );
}

function LucideTrophy() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/trophy">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/trophy">
          <path d={svgPaths.p17b79580} id="Vector" stroke="var(--stroke-0, #4358F6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Challenges() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Challenges">
      <LucideTrophy />
      <div className="font-['Lato:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#4358f6] text-[12px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Challenges</p>
      </div>
    </div>
  );
}

function LucideImages() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/images">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/images">
          <path d={svgPaths.p344b5200} id="Vector" stroke="var(--stroke-0, #505862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Portfolio">
      <LucideImages />
      <div className="font-['Lato:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505862] text-[12px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Portfolio</p>
      </div>
    </div>
  );
}

function LucideMessageCircle() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/message-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/message-circle">
          <path d={svgPaths.p1023c700} id="Vector" stroke="var(--stroke-0, #505862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Challenges1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Challenges">
      <LucideMessageCircle />
      <div className="font-['Lato:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505862] text-[12px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Messages</p>
      </div>
    </div>
  );
}

function LucideUserRound() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/user-round">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/user-round">
          <path d={svgPaths.pea1e2e0} id="Vector" stroke="var(--stroke-0, #505862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Profile() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Profile">
      <LucideUserRound />
      <div className="font-['Lato:SemiBold',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#505862] text-[12px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Profile</p>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="absolute bg-white box-border content-stretch flex gap-[8px] h-[87px] items-center left-0 px-[16px] py-[24px] top-[832px] w-[393px]" data-name="Bottom Nav">
      <div aria-hidden="true" className="absolute border-[#d2d5da] border-[1px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Home />
      <Challenges />
      <Portfolio />
      <Challenges1 />
      <Profile />
    </div>
  );
}

export default function ChallengePageJoined() {
  return (
    <div className="bg-[#eff2f5] relative size-full" data-name="Challenge Page (joined)">
      <Frame2055246700 />
      <Frame2055246683 />
      <BottomNav />
    </div>
  );
}