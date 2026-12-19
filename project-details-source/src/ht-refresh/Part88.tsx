const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img2 = `${assetPathPrefix}/be30e480c513d537.png`;

export default function Frame() {
  return (
    <div className="bg-gradient-to-b content-stretch flex from-[#dee6ff] items-end justify-center pt-[60px] px-[40px] relative rounded-[40px] size-full to-[#f1f5fe]" data-node-id="40000962:40008">
      <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:40009">
        <div className="h-[513px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[680px]" data-node-id="40000962:40010" data-name="拜访 2">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[16px] rounded-tr-[16px]">
            <img loading="lazy" decoding="async" alt="" className="absolute h-[100.15%] left-0 max-w-none top-[0.02%] w-full" src={img2} />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0" data-node-id="40000962:40011">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:40012">
            <div className="bg-[#bdcdff] h-[22px] relative shrink-0 w-[10px]" data-node-id="40000962:40013" />
            <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40014">
              已有信息自动带入
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:40015">
            <div className="bg-[#c6e9da] h-[113px] relative shrink-0 w-[10px]" data-node-id="40000962:40016" />
            <div className="[word-break:break-word] font-['MiSans'] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40017">
              <p className="leading-[24px] mb-0">若走系统拜访酒店，则自动代入信息；</p>
              <p className="leading-[24px]">若未走系统，则业务自行选择</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="40000962:40018">
            <div className="bg-[#fbe1cc] h-[188px] relative shrink-0 w-[10px]" data-node-id="40000962:40019" />
            <div className="[word-break:break-word] font-['MiSans'] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40020">
              <p className="leading-[24px] mb-0">全部为必填信息：</p>
              <p className="leading-[24px] mb-0">若走系统拜访，则自动识别拜访内容填入相关信息（Remark除外）；</p>
              <p className="leading-[24px]">若未走系统，则业务自行填写</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:40021">
            <div className="bg-[#f9d0cc] h-[64px] relative shrink-0 w-[10px]" data-node-id="40000962:40022" />
            <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40023">
              选填信息，业务自行决定
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
