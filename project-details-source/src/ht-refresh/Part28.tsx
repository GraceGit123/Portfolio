const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img = `${assetPathPrefix}/d3bbec78acc1ea1d.svg`;

export default function Frame() {
  return (
    <div className="bg-[#3264ff] relative rounded-[40px] size-full" data-node-id="40000962:39700">
      <div className="[word-break:break-word] absolute font-['MiSans'] font-black leading-[0] left-[80px] not-italic text-[100px] text-white top-[calc(50%-130px)] whitespace-nowrap" data-node-id="40000962:39701">
        <p className="leading-[130px] mb-0">设计</p>
        <p className="leading-[130px]">目标 。</p>
      </div>
      <div className="absolute h-[360px] left-[584px] top-[2px] w-[130px]" data-node-id="40000962:39702" data-name="{">
        <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
      </div>
      <div className="absolute bg-black content-stretch flex h-[60px] items-center justify-center left-[321px] px-[16px] py-[12px] rounded-[16px] top-[60px]" data-node-id="40000962:39703">
        <p className="[word-break:break-word] font-['MiSans'] font-bold h-full leading-[40px] not-italic relative shrink-0 text-[32px] text-white w-[128px]" data-node-id="40000962:39704">
          全局视角
        </p>
      </div>
    </div>
  );
}
