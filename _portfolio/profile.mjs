// Public profile. Keep direct contact details and private files out of the site.
export const publication = {
  title: 'Breaking the Curse of High-Dimensionality: A Transformer-Based Approach to Software Configuration Performance Prediction',
  authors: ['Zhengyue Pan', 'Mingjie Tu', 'Shijie Li', 'Dandan Wang', 'Jie Chen'],
  doi: 'https://doi.org/10.1109/APSEC66846.2025.00058',
  abstract: 'https://openalex.org/W7131254396',
  venue: 'APSEC 2025',
  pages: '539–550',
  date: '2025-12-02',
  result: [
    '在 6 个真实可配置软件系统上评测，平均相对误差（MRE）较对照方法最高降低 79%。',
    'Across six real configurable systems, mean relative error (MRE) fell by up to 79% compared with baseline methods.'
  ]
};

export const education = [
  {
    dates: ['2026 – 2029（预计）', '2026 – 2029 (expected)'],
    title: ['中国科学院大学', 'University of Chinese Academy of Sciences'],
    program: ['中国科学院软件研究所 · 软件工程，学术型研究生', 'Institute of Software, Chinese Academy of Sciences · Graduate student in Software Engineering'],
    detail: ['我在搭建混合推理评测集，想弄清大模型答错题时，问题出在查错了关系、漏掉了属性，还是误解了逻辑条件。', 'I’m building a benchmark to trace errors in mixed reasoning. Did the model follow the wrong edge, miss an attribute or misread a logical condition?']
  },
  {
    dates: ['2022 – 2026', '2022 – 2026'],
    title: ['杭州电子科技大学', 'Hangzhou Dianzi University'],
    program: ['卓越学院（荣誉学院） · 智能计算与数据科学（计算机科学与技术），本科', 'Honors College · Undergraduate studies in Intelligent Computing and Data Science (Computer Science and Technology)'],
    detail: ['本科时做过农作物种植优化，也用 OpenCV 给智能车识别赛道。在软件性能预测研究中，我把注意力放在有限预算下的采样问题上。', 'I modeled crop plans and used OpenCV to detect a track for an autonomous car. My software performance research focused on sampling under a limited test budget.']
  }
];

export const internship = {
  dates: ['2026.03 – 2026.06', 'Mar – Jun 2026'],
  title: ['杭州博思芯宇科技', 'Hangzhou Bosi Xinyu Technology'],
  role: ['AI 算法实习生', 'AI Algorithm Intern'],
  detail: ['参与设计 GPU 多变量时序异常检测模型，开发 Burn-in 测试数据处理管线，并用 MLflow 统一归档模型、参数和指标。', 'I worked on multivariate GPU anomaly detection, built a pipeline for burn-in tests and used MLflow to archive models, parameters and metrics.']
};

export const contests = [
  {
    year: '2024', title: ['全国大学生数学建模竞赛', 'China Undergraduate Mathematical Contest in Modeling'],
    award: ['本科组全国一等奖', 'National First Prize'],
    paper: ['全国优秀论文', 'Outstanding Paper'],
    url: 'https://www.mcm.edu.cn/upload_cn/node/733/4rFKQqyT96ee1e63dd8d2408e56df8b2ec172125.pdf#page=3',
    cv: ['负责建模和编程，用蒙特卡洛模拟价格波动，结合线性规划与贪心算法制定种植方案。','Modeled crop plans with Monte Carlo simulation, linear programming and a greedy algorithm.'],
    summary: ['农产品价格会波动，可种植的土地也有限。我负责建模和编程，用蒙特卡洛方法模拟价格波动，再结合线性规划和贪心算法安排农作物种植。', 'I built and coded a crop planning model. Monte Carlo simulations represented price fluctuations, and linear programming and a greedy algorithm produced planting plans under land-use constraints.']
  },
  {
    year: '2025', title: ['美国大学生数学建模竞赛', 'COMAP Mathematical Modeling Contest (MCM/ICM)'],
    award: ['Finalist（特等奖提名）', 'Finalist'],
    cv: ['对 VCDB 安全事件聚类，绘制热力图，用格兰杰因果检验分析政策变化与事件发生的时序关联。','Clustered VCDB incidents and examined their temporal links with policy changes using Granger tests.'],
    summary: ['我对 VCDB 中的安全事件做聚类，绘制分布热力图，再用格兰杰因果检验分析政策变化与事件发生的时序关联。', 'I clustered security incidents from the VCDB dataset, mapped their distribution and used Granger causality tests to examine temporal associations with policy changes.']
  }
];
export const honors = [
  ['国家奖学金（2025）','National Scholarship (2025)'],
  ['浙江省优秀毕业生（2026）','Outstanding Graduate of Zhejiang Province (2026)'],
  ['校十佳大学生','HDU Top Ten Student'],
  ['浙江省政府奖学金','Zhejiang Provincial Government Scholarship']
];

export const featured = [
  {
    key:'reasoning', title:['图与逻辑推理','Graph & logic'], field:['大模型研究','LLM research'],
    role:['研究生科研项目','Graduate research'],
    tech:'Python · LangChain · AST',
    pitch:['把“所有”换成“至少一个”，谁还符合条件？我把大模型的推理过程拆成能逐步检查的查询。','One word can change the answer. I break a question into graph lookups and logical tests that can be checked individually.'],
    question:['找到合作者后，如何筛选？','Once we find the right people, what do we check?'],
    intro:['“和林合作过的人里，谁通过了所有测试？”要回答这道题，得先沿合作关系找到候选人，查出每个人的测试记录，最后判断“所有”是否成立。','“Which of Lin’s collaborators passed every test?” The answer depends on a relationship, each person’s test records and the meaning of “every.”'],
    contribution:['我构建了一个混合推理评测集，用 LangChain 搭建推理流程。模型先把问题拆成子问题，再抽取关系谓词、属性谓词和逻辑算子。我用抽象语法树（AST）判断每一步适合图查询还是一阶逻辑推理。','I built a benchmark and a LangChain pipeline for mixed reasoning. The model decomposes the question and extracts relation predicates, attribute predicates and logical operators. I use an abstract syntax tree (AST) to route each part to a graph query or first-order logic.'],
    facts:[
      [['查关系','Follow a relationship'],['把合作关系写成一条边。先找与林直接相连的人，只有这组人会进入后面的逻辑判断。图里还有一个通过了两项测试的人，看看加上新边后答案会怎样变化。','Represent collaboration as an edge. Only direct neighbors of Lin enter the logical test. One other person passed both tests. Add an edge and see how the answer changes.']],
      [['读属性','Read attributes'],['为每位候选人查两项测试各自的结果。保留 A、B 两列，才能在问题改变时重新判断，也能追到具体是哪项测试让人落选。','Look up results for tests A and B separately. Keeping both columns lets us change the question and pinpoint the test that ruled a person out.']],
      [['换量词','Change the quantifier'],['“全部通过”要求两项都通过。“至少一项”允许只通过其中一项。“都没通过”则要求两项都未通过。切换条件时，图上的合作关系保持不变。','“All” requires two passes. “Any” accepts one or two. “None” accepts only two failures. The collaboration graph stays fixed when the quantifier changes.']],
      [['定位错误','Locate the error'],['如果候选名单里多了人，可以检查关系抽取。如果候选人没错，答案却不同，可以逐步检查属性读取、量词和作用域。这个小例子将三步分开显示。','An extra candidate points to relation extraction. If the candidates match, check the attribute values and the scope of the quantifier. The example shows these decisions separately.']]
    ],
    cvTitle:['大模型的图查询与一阶逻辑混合推理','Graph queries and first-order logic in LLMs'],
    resume:['构建混合推理评测集。用 LangChain 拆解复杂查询，提取关系谓词、属性谓词与逻辑算子，根据抽象语法树（AST）将子问题转换为图查询或一阶逻辑表达式。','Built a mixed-reasoning benchmark and a LangChain pipeline. Extracted predicates and logical operators, then used abstract syntax trees to route subqueries to graph lookups or first-order logic.'],
    links:[], related:['tokens','另一个推理实验','Another language experiment']
  },
  {
    key:'sampling', title:['软件性能预测','Performance prediction'], field:['APSEC 2025 一作','APSEC 2025 · First author'],
    role:['APSEC 2025 · 第一作者','APSEC 2025 · First author'],
    tech:'Transformer · FTA · DAGS',
    pitch:['软件开关太多，组合测不完。我研究先测哪些配置，再用有限的样本预测其余配置的性能。','When testing every configuration is too expensive, which ones should we measure first? I studied sampling and prediction together.'],
    question:['只够再测一次，该选哪个配置？','With one test left, which configuration should we try?'],
    intro:['20 个独立的二进制开关就有超过 100 万种组合。实际测试只能覆盖其中一部分。我在 APSEC 2025 发表的第一作者论文研究了两个问题，如何挑选样本，又如何表示高维配置。','Just 20 independent switches allow over a million combinations. My first-author APSEC 2025 paper asks how to choose a small sample and how to represent high-dimensional configurations.'],
    contribution:['我设计了距离感知贪心采样策略（DAGS），优先测量离当前采样中心较远的配置。研究中还用 Transformer 自编码器（FTA）学习紧凑表征，再结合模糊推理进行预测。','I designed Distance-Aware Greedy Sampling (DAGS) to prioritize configurations far from the current sample center. We used a Feature Transformer AutoEncoder (FTA) to learn compact representations and applied fuzzy inference to predict performance.'],
    facts:[
      [['测试成本','Testing cost'],['打开或关闭一个选项，可能会改变其他选项对性能的影响。只逐个试开关，很难覆盖它们同时生效的情况，穷举又需要太多实际测量。','One option can change how another affects performance. Toggling one at a time misses interactions, while measuring every combination is too expensive.']],
      [['挑选下一点','Choose the next point'],['在示意图里，每个点代表一个候选配置。计算已测点的中心，选出距离中心最远的未测点，加入样本后重算中心。真实配置有更多维度。','Each dot in the illustration represents a configuration. Find the center of measured points, add the most distant unmeasured point and recompute the center. Actual configurations have many more dimensions.']],
      [['学习表征','Learn a representation'],['FTA 通过自监督训练压缩高维的二进制配置特征。注意力机制可以捕捉相隔较远的选项之间的依赖，为后续的性能预测提供输入。','FTA uses self-supervised training to compress high-dimensional binary features. Attention captures dependencies between distant options before performance prediction.']],
      [['如何读这个结果','Reading the result'],['MRE 对每个配置的相对误差取平均。论文报告的 79% 是相较对照方法的最大降幅，具体降幅随系统和对照方法而异。','MRE averages the relative errors over configurations. The reported 79% is the largest reduction against a baseline. The improvement varies by system and comparison method.']]
    ],
    cvTitle:['基于 Transformer 的高维软件配置性能预测','Software configuration performance prediction'],
    resume:['设计距离感知贪心采样策略（DAGS），结合 Transformer 自编码器（FTA）与模糊推理预测性能。'+publication.result[0],'Designed distance-aware greedy sampling (DAGS) and used a Transformer autoencoder (FTA) with fuzzy inference. '+publication.result[1]],
    links:[[publication.doi,'论文 DOI','Paper DOI'],[publication.abstract,'查看摘要','Abstract']],
    related:['reasoning','另一个研究项目','More research']
  },
  {
    key:'gpu', title:['GPU 异常检测','GPU anomaly detection'], field:['算法实习','AI internship'],
    role:[internship.title[0]+' · '+internship.role[0],internship.title[1]+' · '+internship.role[1]],
    tech:'PyTorch · LSTM · DCGM · MLflow',
    pitch:['负载切换时，正常曲线也会跳变。我参与设计时序模型，结合工况信息判断变化是否异常。','A healthy GPU signal can jump when the load changes. I helped design a model that uses workload data to interpret those shifts.'],
    question:['负载变了，曲线跳一下算异常吗？','Should a workload change trigger an alert?'],
    intro:['2026 年 3 月至 6 月，我在杭州博思芯宇科技做 AI 算法实习。GPU 压力测试会切换工况。若模型把不同工况都重构到同一个平均水平，正常切换也可能产生很大的误差。','From March to June 2026, I interned at Hangzhou Bosi Xinyu Technology. During GPU stress tests, a model that reconstructs different workloads near a single average can assign a large error to a healthy transition.'],
    contribution:['我参与设计基于堆叠 LSTM 编解码器的多变量异常检测模型，把物理量和工况条件拆成两类通道，改进多维异常评分。我还负责 Burn-in 数据处理和 MLflow 实验归档。','I helped design a stacked LSTM encoder–decoder, separated physical measurements from operating conditions and worked on multivariate anomaly scoring. I also built the burn-in data pipeline and MLflow experiment archiving.'],
    facts:[
      [['测试数据','Test data'],['我开发了 GPU Burn-in 测试的数据处理管线，将 DCGM 采集的时序数据解析、标准化、可视化并自动入库。','I built a pipeline to parse and standardize DCGM time series from GPU burn-in tests, visualize the signals and write the processed data to storage.']],
      [['工况与物理量','Conditions and measurements'],['物理量记录设备当前的表现，工况描述测试正在做什么。分通道处理这两类输入，让模型在重构物理信号时利用对应的工况。','Measurements describe the device, while operating conditions describe the test. Separate channels let the model use the conditions when reconstructing physical signals.']],
      [['异常评分','Anomaly scoring'],['我参与改进了多维异常评分机制。交互示例把问题简化为单条曲线，方便观察同一个观测值在两种参考水平下如何产生不同的偏差。','I worked on scoring anomalies across multiple signals. The example isolates one trace to show how the same observation can have a different error under two references.']],
      [['实验管理','Experiment tracking'],['基于 MLflow 重构实验跟踪器，为训练参数、指标和模型文件开发自动归档接口，集中管理各次训练产生的记录。','I refactored the experiment tracker with MLflow and built interfaces to archive training parameters, metrics and model artifacts together in the cloud.']]
    ],
    cvTitle:internship.title.map((name,i)=>name+' · '+internship.role[i]),
    resume:['参与设计 GPU 时序异常检测模型，用堆叠 LSTM 分通道处理物理量与工况，改进多维异常评分。开发 Burn-in 测试的 DCGM 数据管线，用 MLflow 归档参数、指标和模型。','Helped design a stacked LSTM for GPU anomaly detection with separate measurement and workload channels. Built a DCGM data pipeline and automated experiment archiving with MLflow.'],
    links:[], related:['packets','另一个工程案例','Another engineering project']
  }
];

export const skills = [
  {key:'reasoning', label:['大模型推理','LLM reasoning'], tools:'Python · LangChain · AST', title:['先查关系，再判断条件','Find the relation, then test the rule'],
    text:['把一句话拆成能检查的子问题。先找到与目标相连的实体，再读取属性，最后用量词和逻辑运算判断哪些实体符合要求。','Break a question into checkable parts. Look up related entities, retrieve their attributes, then apply quantifiers to decide which ones qualify.']},
  {key:'sampling', label:['机器学习','Machine learning'], tools:'PyTorch · scikit-learn · Transformer', title:['把测试预算花在哪些配置上？','Where should the test budget go?'],
    text:['给一个固定的测量预算，用采样策略挑选配置，再学习高维配置的紧凑表达。用平均相对误差衡量预测与实测之间的偏差。','Choose configurations within a fixed measurement budget, learn a compact representation and compare predictions to real measurements using mean relative error.']},
  {key:'gpu', label:['数据与工程','Data engineering'], tools:'DCGM · PostgreSQL · MLflow', title:['从原始时序到一次可追溯的训练','From raw signals to a traceable run'],
    text:['把压力测试数据从解析、标准化到入库串起来，将训练参数、指标和模型文件关联到同一次实验。','Connect parsing, normalization and storage for stress-test data. Keep parameters, metrics and model artifacts together for each training run.']},
  {key:'play', label:['创意编程','Creative coding'], tools:'WebGL · Canvas · SVG', title:['让公式变成一张能带走的图','Turn a formula into a print'],
    text:['按弧长重采样曲线，再沿曲线排列薄片。首页雕塑支持旋转和导出。下方的线条实验则用输入文字决定一幅画的形状。','Resample a curve by arc length, then arrange fins along it. The cover is a rotatable print. A second study converts a few letters into a field of lines.']}
];
