import ScopeLogo from '@/assets/scopeLogo.svg';

export function Logo() {
  return (
    <div className="flex items-center gap-2 drop-shadow-[0_0_25px_#FFFFFF80]">
      <ScopeLogo className="drop-shadow-[0_0_60px_#FFFFFF80]" />
      <h1 className="grid text-[36px] font-adam">
        <span aria-hidden className="col-start-1 row-start-1 select-none text-white [-webkit-text-stroke:8px_#fff] [text-shadow:0_0_50px_#FFFFFF80]">
          Wubble
        </span>
        <span className="col-start-1 row-start-1 text-gblue">
          Wubble
        </span>
      </h1>
    </div>
  );
}