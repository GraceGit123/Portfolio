const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img6 = `${assetPathPrefix}/b6298244aa0d4f2b.png`;
const imgSsdr11 = `${assetPathPrefix}/a5235755be9bbc3c.png`;

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative size-full" data-node-id="40000962:40032">
      <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9eaee] h-full items-start pt-[60px] px-[40px] relative rounded-[40px] shrink-0 to-[#f1f5fe] w-[640px]" data-node-id="40000962:40033">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-between min-h-px relative w-full" data-node-id="40000962:40034">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="40000962:40035">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="40000962:40036">
              <p className="[word-break:break-word] bg-clip-text bg-gradient-to-r font-['MiSans'] font-bold from-[#3264ff] leading-[normal] not-italic relative shrink-0 text-[24px] text-[transparent] to-black whitespace-nowrap" data-node-id="40000962:40037">
                Before
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40038">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40039">
                <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="40000962:40040">
                  所有信息采用纵向表格式排列，视觉层级失效，信息查找困难，阅读效率低下
                </p>
              </div>
            </div>
          </div>
          <div className="h-[429.98px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-[560px]" data-node-id="40000962:40041" data-name="旧 6">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[12px] rounded-tr-[12px] size-full" src={img6} />
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b content-stretch flex flex-[1_0_0] from-[#dee6ff] h-full items-start min-w-px pt-[60px] px-[40px] relative rounded-[40px] to-[#f1f5fe]" data-node-id="40000962:40042">
        <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-center justify-between min-w-px relative" data-node-id="40000962:40043">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="40000962:40044">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="40000962:40045">
              <p className="[word-break:break-word] bg-clip-text bg-gradient-to-r font-['MiSans'] font-bold from-[#3264ff] leading-[normal] not-italic relative shrink-0 text-[24px] text-[transparent] to-black whitespace-nowrap" data-node-id="40000962:40046">
                After
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40047">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:40048">
                <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="40000962:40049">
                  完全对齐业务“先找酒店，看任务类型，再处理任务” 的工作流，用户能快速筛选并切换任务，无需页面内滚动查找，分区管理，实现 “扫描”与“执行”的空间分离
                </p>
              </div>
            </div>
          </div>
          <div className="h-[418px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-[680px]" data-node-id="40000962:40050" data-name="ssdr 11">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[16px] rounded-tr-[16px]">
              <img loading="lazy" decoding="async" alt="" className="absolute h-[99.98%] left-0 max-w-none top-[0.02%] w-full" src={imgSsdr11} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
