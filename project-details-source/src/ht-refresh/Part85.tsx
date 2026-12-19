const assetPathPrefix = "/Portfolio/projects/assets/ht-figma";
const img7 = `${assetPathPrefix}/b6298244aa0d4f2b.png`;
const img06 = `${assetPathPrefix}/09ba2cd12467a932.png`;

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative size-full" data-node-id="40000962:39973">
      <div className="bg-gradient-to-b content-stretch flex flex-col from-[#e9eaee] h-full items-start pt-[60px] px-[40px] relative rounded-[40px] shrink-0 to-[#f1f5fe] w-[640px]" data-node-id="40000962:39974">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-between min-h-px relative w-full" data-node-id="40000962:39975">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="40000962:39976">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="40000962:39977">
              <p className="[word-break:break-word] bg-clip-text bg-gradient-to-r font-['MiSans'] font-bold from-[#3264ff] leading-[32px] not-italic relative shrink-0 text-[24px] text-[transparent] to-black whitespace-nowrap" data-node-id="40000962:39978">
                Before
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:39979">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:39980">
                <p className="[word-break:break-word] font-['MiSans'] font-light leading-[24px] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="40000962:39981">
                  默认展示全部任务，但顶部筛选只展示子类，且组件选用错误，不仅易产生歧义，且只能刷新回到全部任务；筛选的标签信息 与已存标签 位置关联度低，操作及认知复杂
                </p>
              </div>
            </div>
          </div>
          <div className="h-[164px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-[560px]" data-node-id="40000962:39982" data-name="旧 7">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[12px] rounded-tr-[12px]">
              <img loading="lazy" decoding="async" alt="" className="absolute h-[306.52%] left-[-15.24%] max-w-none top-[-13.35%] w-[116.91%]" src={img7} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-b content-stretch flex flex-[1_0_0] from-[#dee6ff] h-full items-start min-w-px pt-[60px] px-[40px] relative rounded-[40px] to-[#f1f5fe]" data-node-id="40000962:39983">
        <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-center justify-between min-w-px relative" data-node-id="40000962:39984">
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="40000962:39985">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="40000962:39986">
              <p className="[word-break:break-word] bg-clip-text bg-gradient-to-r font-['MiSans'] font-bold from-[#3264ff] leading-[32px] not-italic relative shrink-0 text-[24px] text-[transparent] to-black whitespace-nowrap" data-node-id="40000962:39987">
                After
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:39988">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="40000962:39989">
                <div className="[word-break:break-word] font-['MiSans'] font-light leading-[0] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="40000962:39990">
                  <p className="leading-[24px] mb-0">经使用数据及用户调研发现，所有筛选项均有使用，但使用率差异较大，默认展示占比82%的前4个筛选项；</p>
                  <p className="leading-[24px] mb-0">筛选形成的字标签与已存标签 位置归类，点击“保存”后直接展示在下方，增强关联性，降低认知负荷；</p>
                  <p className="leading-[24px]">操作遵循从左至右的形式，时间展示信息归</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[161.099px] relative rounded-tl-[12px] rounded-tr-[12px] shrink-0 w-[680px]" data-node-id="40000962:39991" data-name="层级0 6">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-tl-[12px] rounded-tr-[12px]">
              <img loading="lazy" decoding="async" alt="" className="absolute h-[298.8%] left-[-15.18%] max-w-none top-[-15.47%] w-[115.18%]" src={img06} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
