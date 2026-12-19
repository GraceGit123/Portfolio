const rows = [[["你目前主要负责哪些酒店相关工作？", "追问｜一天开始时通常先看什么？什么情况下进入任务页？"], ["找到目标之前，通常怎样调整条件？", "追问｜没有结果时，如何判断问题出在哪里？"], ["系统排序与你实际的处理顺序一致吗？", "追问｜最近一次不一致是什么情况？当时怎样处理？"], ["刚才哪些信息帮助你做出了判断？", "追问｜分别用来判断什么？还有什么需要确认？"]], [["刚才你先打开这个页面，当时希望查找什么？", "追问｜这项工作来自自主选择、团队安排，还是其他提醒？"], ["你会保存筛选条件吗？通常保存什么场景？", "追问｜怎样确认当前仍有哪些条件在生效？"], ["刚才先处理这家酒店，主要依据是什么？", "追问｜同一家酒店有多项任务时，先看哪一项？"], ["你如何理解页面中的任务 Value？", "追问｜什么信息可以辅助理解任务价值？"]], [["你通常如何找到需要跟进的酒店？", "追问｜更常用酒店名称还是 ID？为什么？"], ["刚才使用这些条件，希望缩小到什么范围？", "追问｜哪些条件经常一起使用？为什么？"], ["你在什么情况下会切换到下一家酒店？", "追问｜当前酒店有未完成任务时，会不会离开？什么情况离开？"], ["刚才进入详情页，是为了确认什么？", "追问｜通常什么信息会比较关注？"]]]
const columns = rows[0].map((_, index) => rows.map(row => row[index]));

export default function InterviewMarquee() {
  return <div className="ht-interview-marquee" data-node-id="40000962:40316" aria-label="调研访谈相关内容，整列对齐循环滚动">
    <div className="ht-interview-track">
      {[0, 1, 2].map(copy => <div className="ht-interview-set" key={copy} aria-hidden={copy > 0 ? true : undefined}>
        {columns.map((column, index) => <div className="ht-interview-column" key={index}>
          {column.map(([question, followup]) => <div className="ht-interview-item" key={question}><p>{question}</p><p>{followup}</p></div>)}
        </div>)}
      </div>)}
    </div>
  </div>;
}
