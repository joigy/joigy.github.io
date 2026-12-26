// Dates, individual contributions and evidence are kept together for both
// languages. Labels are drawn from the same records on the site and résumé.
export const github = 'https://github.com/joigy';
export const site = 'https://joigy.github.io';
export const repo = github + '/joigy.github.io';
export const packetRepo = github + '/lab1a';
export const fix = packetRepo + '/commit/f42151dfbb00d663476a4291ce4a388ed8bd50f4';
export const test = packetRepo + '/commit/9dfed46b8ae27a67a47f88d3154dee072c5aa3d2';
export const webtest = 'https://github.com/yuanjz22/webtest-agent';
export const tokenizer = 'https://github.com/openai/tiktoken';
const tests = repo + '/blob/main/_portfolio/check.cjs';
export const papers = [
  {title:'GSM-Symbolic', date:'2024.10', url:'https://arxiv.org/abs/2410.05229',
   note:['用同一模板构造不同题目，观察一次高分背后有多少波动。','Vary a question inside a fixed template to see how much a single score can hide.']},
  {title:'WebArena', date:'2023.07', url:'https://arxiv.org/abs/2307.13854',
   note:['一项网页任务究竟算不算完成？从页面最后留下的状态找证据。','What counts as a finished web task? Look for evidence in the state the agent leaves behind.']}
];

export const projects = [
  {
    key:'tokens', title:['符号切片','Token slices'], field:['大模型研究','LLM research'],
    role:['研究问题与交互实验','Research question and interactive study'],
    tech:'Python · tiktoken · JavaScript',
    pitch:['同一算式，换个变量名就从 11 个 token 变成了 17 个。试着改名，比较两套分词器的切分。','One equation, 11 or 17 tokens. Rename the variable and compare the input across two tokenizers.'],
    question:['给变量换个名字，模型读到的题变了吗？','Does renaming a variable change what a model reads?'],
    intro:['一道人能一眼看出答案的题，适合用来拆开输入端的问题。我固定算式和答案，只改变变量名，分别在两套词表下观察切分。','A trivial equation lets me isolate a question about the input. I keep the operations and answer fixed, rename the variable and inspect two encodings.'],
    contribution:['我设计了变量替换示例，提取两套词表在限定字符范围内的合并顺序，并用 JavaScript 在浏览器里复现切分。','I designed the variable substitutions, extracted the merge order for a restricted character set, and implemented token splitting in the browser.'],
    facts:[
      [['如何验证实现','Checking the implementation'],['选取 254 个不同的变量名，包括连续数字和字母数字交替的边界情况。在两套编码下，浏览器的变量切分与全题 token 数共 508 组，逐项与 Python 版 tiktoken 的结果一致。','I checked 254 distinct names, including long digit runs and alternating letters and digits. The browser matched Python tiktoken on the name segments and full prompt lengths in all 508 comparisons across both encodings.']],
      [['技术取舍','Implementation choice'],['限定输入为小写字母和数字后，浏览器只需加载相应的合并规则。输入留在本机，切换时无需调用模型。','Limiting names to lowercase letters and digits lets the page load just the relevant merge rules. Input stays on the device, with no model API calls.']],
      [['可复现的观察','Reproducible observation'],['使用 cl100k_base 时，把 x 换成 qzvax，题目从 11 个 token 增至 17 个。变量出现两次，每处多出 3 个 token，算式的答案仍然是 5。','With cl100k_base, replacing x with qzvax increases the prompt from 11 to 17 tokens. The two occurrences add three tokens each. The answer is still 5.']],
      [['下一步','Next step'],['要研究推理表现，还需要成组构造等价题，分别记录答案、变量绑定错误和多次运行的波动。仅靠切分长度无法判断哪种命名更好。','To study reasoning, I would run matched problems repeatedly and record answers, binding errors and variation. Token counts alone cannot rank naming choices.']]
    ],
    links:[[repo+'/blob/main/js/tokens.js','实验实现','Lab code'],[tests,'对照测试','Test suite'],[repo+'/blob/main/_portfolio/prepare.py','词表处理','Vocabulary script'],[tokenizer,'tiktoken 源码','tiktoken source']],
    resume:['在浏览器中实现 cl100k_base 与 o200k_base 的分词对照实验。固定算式并替换变量名，使用 254 个不同的名字验证切分和全题长度，508 组结果均与 Python 版 tiktoken 一致。','Built a browser experiment comparing cl100k_base and o200k_base. Held the equation constant and tested 254 distinct variable names. All 508 comparisons matched Python tiktoken on segmentation and prompt length.']
  },
  {
    key:'packets', title:['数据包观察器','Packet viewer'], field:['软件工具','Developer tools'],
    role:['桌面工具开发与回归测试','Desktop application and regression tests'],
    tech:'Python · Tkinter · libpcap',
    pitch:['开发图形化网络分析工具，修复离线筛选丢记录的问题，用 9 条样本验证条件切换。','A desktop network viewer. I fixed a filter that lost records and covered the bug with a nine-packet fixture.'],
    question:['清空筛选条件，消失的记录去哪了？','Why did clearing the filter fail to restore my records?'],
    intro:['第一次排查时，我发现问题发生在文件刚打开的那一刻。实时采集的条件被带到了离线读取阶段，一些记录根本没有进入显示列表背后的数据集。','The bug started when a file opened. A condition intended for live capture also ran during import, so some records never reached the data behind the table.'],
    contribution:['我用 Python、Tkinter 和 libpcap 开发了桌面工具，实现协议解析与 TCP 会话跟踪，并把实时捕获、离线读取和显示筛选的职责拆开。','I built the desktop viewer with Python, Tkinter and libpcap, implemented protocol decoding and TCP stream tracking, and separated capture, import and display filters.'],
    facts:[
      [['如何复现','Reproduction'],['保留一个实时捕获条件，再打开包含多种协议的离线文件。如果读入时就丢弃了不匹配的记录，之后选择“全部”也无法恢复它们。','Leave a capture filter set and open a file with mixed protocols. Records lost on import cannot be recovered by choosing All later.']],
      [['关键修改','Key change'],['打开文件时忽略实时捕获条件。显示层从完整记录中计算当前结果，刷新列表时同时清空旧详情和十六进制视图。','Ignore the live filter when loading a file. Derive the visible rows from the full set and clear stale details and hex views on refresh.']],
      [['回归测试','Regression tests'],['用同一组 9 条记录依次切换 UDP、HTTP、全部、ICMP 和 IPv6，预期显示 2、3、9、1、2 条。搜索 experiment1a 应返回 2 条，清空搜索后恢复 9 条。','Switch through UDP, HTTP, All, ICMP and IPv6 on one fixture. Expected row counts are 2, 3, 9, 1 and 2. Searching for experiment1a returns two rows. Clearing the search restores nine.']],
      [['如果继续做','Next step'],['桌面版目前把记录留在内存里。下一步我会用更大的文件测量打开时间和内存峰值，再决定是否需要按页读取。','The desktop viewer keeps records in memory. My next step would be to measure load time and peak memory on larger files before introducing paging.']]
    ],
    links:[[packetRepo,'项目源码','Source'],[fix,'修复提交','Bug fix'],[test,'回归测试','Regression tests']],
    resume:['实现协议解析、TCP 会话跟踪和离线筛选。修复导入时误用实时过滤条件、刷新后仍显示旧详情的问题。为 9 条样本编写协议切换与关键词搜索回归测试。','Implemented protocol decoding, TCP stream tracking and offline filtering. Fixed capture filters leaking into file import and stale details after refresh. Added regression tests for five filter states and keyword search on nine records.']
  },
  {
    key:'replay', title:['网页测试回放','Web test replay'], field:['智能体评测','Agent evaluation'],
    role:['场景改编与前端回放实现','Scenario adaptation and replay interface'],
    tech:'JavaScript · DOM · State machine',
    pitch:['把购物车测试改编成分步回放。编辑后的数字一样，保存结果却可能是通过、失败或证据不足。','A step-by-step cart replay. The same edit can lead to a pass, a failure or an inconclusive result.'],
    question:['点过保存，就能判定测试通过吗？','Did the test pass just because Save was clicked?'],
    intro:['我把一个购物车任务拆成四个可观察的时刻。先确认原值，修改数量，保存，最后对照页面上的结果。三个分支的差别只在保存之后出现。','I broke a cart task into four observations. Check the original value, edit the quantity, save, then verify the resulting page. The three paths diverge only after the save.'],
    contribution:['购物车任务来自 yuanjz22 的 WebTest Agent。我为这个网站重新实现了本地回放、三个结果分支和逐步证据面板。演示不调用智能体，也不会向真实商店下单。','The cart task comes from WebTest Agent by yuanjz22. I built the local replay, three outcomes and step-by-step evidence display for this site. It runs without a live agent or shop.'],
    facts:[
      [['原项目的分工','The original architecture'],['Planner 把要求拆成检查点，Actor 操作浏览器，Assertor 对照页面判断，Verifier 核查支撑判断的证据。回放集中展示最后两个角色面对的选择。','In the original project the Planner defines checkpoints, the Actor drives the browser, the Assertor compares observations and the Verifier checks evidence. This replay focuses on the final two decisions.']],
      [['我的取舍','My design choice'],['把编辑中和已提交的状态分开，避免用输入框里的临时数字当作保存成功的证明。固定商品与单价，便于专注于结果判定。','I separate a draft edit from the committed state so the input field cannot stand in for a saved result. The product and price stay constant.']],
      [['三条路径','Three paths'],['保存后数量为 2、总价为 50 元时通过。页面明确回到 1 本、25 元时失败。若没有拿到保存后的页面，则保留证据不足的结论。','Two notebooks and ¥50 after saving mean a pass. A return to one and ¥25 means failure. If no page is observed after saving, the result stays inconclusive.']],
      [['下一步','Next step'],['我会先给每个检查点关联真实测试中的时间戳和脱敏截图，再尝试从执行日志自动生成回放。','I would connect each checkpoint to a timestamp and redacted screenshot from a real test, then generate replays from the event log.']]
    ],
    links:[[repo+'/blob/main/js/experiments.js','本站回放实现','My replay code'],[webtest,'原项目与作者','Original project']],
    resume:['根据开源 WebTest Agent 的购物车任务，独立制作本站的前端交互回放。区分编辑态与已保存状态，演示通过、失败和证据不足三条路径。','Adapted a cart task from WebTest Agent into a local interactive replay. Distinguished draft edits from committed changes, with pass, fail and inconclusive paths.']
  }
];

export const timeline = [
  {date:'NOW', title:['大模型的符号推理','Symbolic reasoning in language models'],
    body:['我在研究一个变量多次出现时，模型如何把名字和数值对应起来。现在从分词入手，设计只替换变量名的对照题。','I study how models keep a repeated name paired with its value. My current work starts with tokenization and matched problems that differ only in the names.']},
  {date:'2026.12', title:['中国科学院大学 · 软件与系统安全','University of Chinese Academy of Sciences'],
    body:['跟踪函数调用前后栈与寄存器的变化，结合调试记录完成课程实验报告和演示。','In the Software and System Security course lab, I traced stack and register changes through function calls and documented them in a report and demo.']},
  {date:'2026.11', title:['图形化网络分析工具','Desktop network viewer'],
    body:['把协议字段和 TCP 会话放在同一个窗口里查看。一次筛选数据缺失的问题，让我给状态切换补上了回归测试。','I put protocol fields and TCP streams in one window. A missing-records bug led me to write regression tests around changes in filter state.']},
  {date:'2024.03', title:['第一篇博客','First blog post'],
    body:['用 Hexo 和 GitHub Pages 搭了这个站。第一篇博客只有两句，后来它慢慢成了我摆放实验的地方。','I started this site with Hexo and GitHub Pages. What began with a two-line post has become a place for my experiments.']}
];

export const skills = [
  {key:'tokens', label:['模型与评测','Model evaluation'], tools:'Python · tiktoken', title:['把变量名变成可控条件','Isolate one variable'],
    text:['在同一道题里同时替换变量的定义和引用，比较两套编码的变化。先记录输入差异，再把模型回答留给独立的评测。','Rename both occurrences in a fixed equation. Compare encodings first, then evaluate model answers separately.']},
  {key:'packets', label:['系统工具','Systems tools'], tools:'Python · Tkinter · libpcap', title:['把原始数据与视图拆开','Separate data from its view'],
    text:['读取文件时保留完整记录。用一组固定样本验证协议过滤、搜索恢复和详情清空，防止修复后再次丢数据。','Keep the original records at import. A fixed fixture checks filtering, clearing a query and removing stale details.']},
  {key:'replay', label:['测试设计','Test design'], tools:'JavaScript · DOM', title:['给不确定性留一个状态','Represent uncertainty explicitly'],
    text:['用可回放的状态变化区分已执行的动作和已经验证的结果。检查点缺少页面证据时，不强行判定成功或失败。','Represent actions and confirmed outcomes as separate states. A missing observation should not silently turn into a pass or a failure.']},
  {key:'play', label:['创意编程','Creative coding'], tools:'WebGL · Canvas · SVG', title:['让公式变成一张能带走的图','Turn a formula into a print'],
    text:['按弧长重采样曲线，再沿曲线排列薄片。首页雕塑支持旋转和导出。下方的线条实验则用输入文字决定一幅画的形状。','Resample a curve by arc length, then arrange fins along it. The cover is a rotatable print. A second study converts a few letters into a field of lines.']}
];

export const notes = [
  {
    slug:'changing-names', key:'tokens', type:['研究笔记','Research'],
    title:['给变量改名之前，先固定什么？','What stays fixed when a variable changes its name?'],
    lead:['改名时，变量出现的次数、运算符旁的空格，甚至一个换行，都值得单独检查。','When I rename a variable, I check each occurrence, the spaces around the operators and even the line break.'],
    paragraphs:[
      [['先从一道小题开始','Start small'],['写下 x = 3，再问 x + 2 等于多少。把两个 x 都换成 qzvax，答案当然还是 5。可如果只改了第一行，第二行就引用了一个没定义过的变量。这是构造样本时最先要排除的错误。','Set x = 3 and ask for x + 2. Replace both instances of x with qzvax and the answer remains 5. Replace only the first and the question now references an undefined variable. That is the first dataset error to rule out.']],
      [['保留一个人眼难以察觉的细节','Watch the whitespace'],['在 cl100k_base 下，这两道题分别占 11 和 17 个 token。重命名之外，运算符前的空格和换行也可能改变切分。为了让对照有意义，我会从同一个模板生成两份文本，明确逐个字符检查允许变化的位置。','With cl100k_base these prompts take 11 and 17 tokens. Spaces around operators and line breaks can also affect segmentation. I generate both texts from one template and check which character spans are allowed to change.']],
      [['长度不能替模型作答','Counts are not answers'],['这次测量只回答了“输入有何不同”。要讨论推理表现，可以再找一组长度相同、名字不同的样本，和长度不同的样本一起测试。不同名字的常见程度仍然可能影响结果，值得单独记录。','This measurement only tells us how the inputs differ. To study reasoning, compare a group of different names with the same token count against a group where the count varies. Name frequency is another potential factor worth recording.']]
    ]
  },
  {
    slug:'filter-state', key:'packets', type:['工程复盘','Debugging'],
    title:['筛选后的两条记录，怎么变回九条？','How do two filtered rows become nine again?'],
    lead:['测试一个筛选器时，我现在更关心的是点完“全部”之后，屏幕上还剩什么。','The most revealing part of a filter test is often what happens after you select All.'],
    paragraphs:[
      [['同一条规则，两个时机','One rule, two moments'],['实时采集时，过滤条件决定哪些数据会被保留。打开已有文件时，用户通常希望先看到全部记录，再缩小显示范围。两处都可以写“只看 TCP”，但丢掉数据的代价完全不同。','A live capture filter decides what gets kept. Opening an existing file usually means loading everything and narrowing the view afterwards. Both controls might say “TCP only”, but discarding data has different consequences.']],
      [['先问原始集合有没有变','Check the source set'],['我改成在打开离线文件时忽略实时条件。此后每次刷新都从原始集合重新计算可见行，而不在上一次筛选结果里继续缩小。选中项消失时，旧详情和十六进制视图也要清空。','I changed offline loading to ignore the live filter. Each refresh now starts from the source set, not the previous subset. If the selection disappears, the details and hexadecimal view need to be cleared too.']],
      [['把操作顺序写进测试','Test a sequence'],['测试在同一份 9 条记录上连续切换条件。只看 UDP 时显示 2 条，切到 HTTP 时显示 3 条，再看全部应该是 9 条。每一步都检查底层集合仍长为 9。重新加载一次再测试下个条件，反而会掩盖这个问题。','The test switches filters on the same nine records. UDP shows two, HTTP shows three, and All restores nine. At every step it checks that the source still contains nine records. Reloading between checks would hide the very bug the test is meant to catch.']]
    ]
  },
  {
    slug:'missing-evidence', key:'replay', type:['测试设计','Testing'],
    title:['为什么要给“证据不足”留一个位置？','Why leave room for an inconclusive result?'],
    lead:['购物车的总价变成了 50 元。现在就可以宣布测试通过吗？','The cart total changed to ¥50. Is that enough to pass the test?'],
    paragraphs:[
      [['输入框里的 2','The 2 in the input field'],['把数量从 1 改成 2，总价立刻从 25 元变成 50 元。这时界面确实响应了操作，但服务器是否接受修改还不知道。用这一帧截图作结论，会把即时预览和持久化混为一谈。','Change the quantity from one to two and the total jumps from ¥25 to ¥50. The interface reacted, but the server may not have accepted the change. A screenshot at this point confuses a preview with persistence.']],
      [['我会在哪一刻取证','When to look'],['先固定验收条件。若任务要求保存后依然是两本，就要检查保存后的购物车。如果进一步要求刷新后仍保留修改，还得多做一次刷新。这是两个不同的测试承诺。','First state what is being tested. If two notebooks must remain after Save, inspect the cart after that action. If the change must survive a reload, actually reload. These are different guarantees.']],
      [['把未知留给下一步','Keep the unknown visible'],['页面回到一本，是能反驳预期的证据。页面没有返回，只说明这次没能观察到结果。我在回放里保留第三条路径，让人看到两者的区别。遇到后一种，我会先重新读取购物车，避免重复提交。','Seeing one notebook again contradicts the expected result. Getting no page back means the outcome was not observed. The replay keeps this third path visible. I would read the cart again before risking a duplicate submission.']]
    ]
  }
];
