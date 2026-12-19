const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img3 = `${assetPathPrefix}/8e2196a57c8098bf.png`;

export default function Frame() {
  return (
    <div className="bg-gradient-to-b content-stretch flex from-[#dee6ff] items-end justify-center pt-[60px] px-[40px] relative rounded-[40px] size-full to-[#f1f5fe]" data-node-id="40000962:39994">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="40000962:39995">
        <div className="col-1 h-[425px] ml-0 mt-0 relative rounded-tl-[16px] rounded-tr-[16px] row-1 w-[680px]" data-node-id="40000962:39996" data-name="抽屉 3">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[16px] rounded-tr-[16px] size-full" src={img3} />
        </div>
        <div className="col-1 content-stretch flex flex-col gap-[96px] items-start ml-[690px] mt-[20px] relative row-1 w-[154px]" data-node-id="40000962:39997">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="40000962:39998">
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:39999">
              <div className="bg-[#fbe1cc] h-[64px] relative shrink-0 w-[10px]" data-node-id="40000962:40000" />
              <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40001">
                价格劣势信息
              </p>
            </div>
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="40000962:40002">
              <div className="bg-[#c6e9da] h-[208px] relative shrink-0 w-[10px]" data-node-id="40000962:40003" />
              <div className="[word-break:break-word] font-['MiSans'] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[128px]" data-node-id="40000962:40004">
                <p className="leading-[24px] mb-0">价格明细对比：</p>
                <p className="leading-[24px]">可跳转具体房型自行对比二次确认</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="40000962:40005">
            <div className="bg-[#bdcdff] h-[28px] relative shrink-0 w-[10px]" data-node-id="40000962:40006" />
            <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="40000962:40007">
              任务操作
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
