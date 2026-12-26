# Joy Pan 作品集

本目录维护 GitHub Pages 站点的双语内容、静态模板和检查脚本。首页、项目、手记、面试速览、订阅源及总归档由同一份内容生成。2024 年文章及按年、月归档保留原地址。

## 更新内容

1. 在 `profile.mjs` 编辑论文、教育与实习、竞赛、荣誉、精选项目和技能。在 `content.mjs` 编辑其他交互实验、书架、技术手记。中英文文本使用成对的字符串。此仓库公开可读，请只放可公开的内容，保留私人简历和联系方式在本机。
2. 在 `build.mjs` 编辑主页介绍、导航、简历和页面布局。`prints.mjs` 生成三幅项目封面。`studies.mjs` 与 `labs.mjs` 提供控件，交互逻辑在 `js/`，样式在 `css/`。
3. 从仓库根目录运行以下命令，在浏览器打开 <http://127.0.0.1:8765/>。构建仅使用 Node.js 内置模块。

```sh
node _portfolio/build.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```

4. 简历更新时导出两份 PDF，首屏文字更新时同步导出分享封面。检查中英文切换、项目链接和打印预览后，将生成的静态文件和源文件一并提交。GitHub Pages 直接发布根目录下的静态文件。

## 复核交互和导出简历

本地测试需要 Playwright、Chromium 和 Python 的 tiktoken 0.14.0。保持预览服务运行，在另一个终端执行以下命令。已有环境可跳过安装。

```sh
python3 -m pip install tiktoken==0.14.0
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node _portfolio/check.cjs
node _portfolio/check.cjs --pdf --covers
```

可通过 `CHROMIUM_PATH` 指定本机 Chromium 可执行文件。若使用其他本地端口，请设置 `PORTFOLIO_URL`，例如 `http://127.0.0.1:8879/`。导出时使用支持中文的系统字体。参数 `--pdf` 输出到 `output/pdf/`，`--covers` 生成 `img/cover.jpg` 和 `img/cover-en.jpg`。发布前检查两份简历的页数、文本与超链接。

## 项目示例和数据来源

- 论文署名、会议和页码来自 [APSEC 2025 论文](https://doi.org/10.1109/APSEC66846.2025.00058)，6 个系统和 MRE 最高降低 79% 见[论文摘要](https://openalex.org/W7131254396)。数模全国一等奖见[组委会名单第 3 页](https://www.mcm.edu.cn/upload_cn/node/733/4rFKQqyT96ee1e63dd8d2408e56df8b2ec172125.pdf#page=3)。
- `js/studies.js` 中的关系图和成绩均为虚构。采样示例在 32 个二维点上计算最远点，GPU 曲线使用 24 个合成值和预设参考线。示例用来解释方法，实际实验结果单独注明。测试覆盖量词与边的六种组合、全部采样步骤和撤销、工况切换及两条跑道路径。

- `reference.py` 以固定种子构造 254 个不同的合法变量名，直接通过 tiktoken 切分变量并编码完整的两行算式。`check.cjs` 核对网页上两处变量、实际切分和全题 token 数，并测试非法输入、数据包筛选、搜索重置与三条购物车回放路径。
- 仅在变更词表时运行 `python3 _portfolio/prepare.py`。该脚本生成 `js/ranks.js`，按原始顺序保留实验字符集需要的合并规则。首次运行 tiktoken 可能需要下载词表。许可见 `tiktoken-license.txt`。
- 分词实验只比较输入，未进行模型答题测评。数据包视图使用合成样本。网页测试是基于原项目案例编写的本地回放。交互不向分析服务、模型或购物网站发送数据。
