const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img1 = `${assetPathPrefix}/ab618999ec51af7b.png`;

export default function Frame() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9eaee] gap-[40px] items-center pt-[60px] px-[40px] relative rounded-[40px] size-full to-[#f1f5fe]" data-node-id="40000962:40024">
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="40000962:40025">
        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="40000962:40026">
          <p className="[word-break:break-word] bg-clip-text bg-gradient-to-r font-['MiSans'] font-bold from-[#3264ff] leading-[32px] not-italic relative shrink-0 text-[24px] text-[transparent] to-black whitespace-nowrap" data-node-id="40000962:40027">
            Before
          </p>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40028">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40029">
            <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="40000962:40030">
              多选框一直展示，与批量操作关联性低；使用率极低的操作却展示多个操作，占用空间大
            </p>
          </div>
        </div>
      </div>
      <div className="h-[250px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[680px]" data-node-id="40000962:40031" data-name="批量 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[16px] rounded-tr-[16px]">
          <img loading="lazy" decoding="async" alt="" className="absolute h-[178.3%] left-0 max-w-none top-[-78.4%] w-full" src={img1} />
        </div>
      </div>
    </div>
  );
}
