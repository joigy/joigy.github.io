# Joy Pan 作品集

本目录维护 GitHub Pages 站点的双语内容、静态模板和检查脚本。首页、项目、手记、面试速览、订阅源及总归档由同一份内容生成。2024 年文章及按年、月归档保留原地址。

## 更新内容

1. 在 `content.mjs` 编辑项目及证据、经历、技能、书架、技术手记。中英文文本使用成对的字符串。
2. 在 `build.mjs` 编辑主页介绍、导航、简历和页面布局。`labs.mjs` 维护演示控件。样式在 `css/`，浏览器端交互在 `js/`。
3. 从仓库根目录运行以下命令，在浏览器打开 <http://127.0.0.1:8765/>。构建仅使用 Node.js 内置模块。

```sh
node _portfolio/build.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```

4. 简历内容更新时，同步导出两份 PDF。检查中英文切换、项目链接和打印预览后，将生成的静态文件和源文件一并提交。GitHub Pages 直接发布根目录下的静态文件。

## 复核交互和导出简历

本地测试需要 Playwright、Chromium 和 Python 的 tiktoken 0.14.0。保持预览服务运行，在另一个终端执行以下命令。已有环境可跳过安装。

```sh
python3 -m pip install tiktoken==0.14.0
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node _portfolio/check.cjs
node _portfolio/check.cjs --pdf
```

可通过 `CHROMIUM_PATH` 指定本机 Chromium 可执行文件。导出时使用支持中文的系统字体，输出位于 `output/pdf/`。发布前检查两份文件的页数、文本与超链接。

- `reference.py` 以固定种子构造 254 个不同的合法变量名，直接通过 tiktoken 切分变量并编码完整的两行算式。`check.cjs` 核对网页上两处变量、实际切分和全题 token 数，并测试非法输入、数据包筛选、搜索重置与三条购物车回放路径。
- 仅在变更词表时运行 `python3 _portfolio/prepare.py`。该脚本生成 `js/ranks.js`，按原始顺序保留实验字符集需要的合并规则。首次运行 tiktoken 可能需要下载词表。许可见 `tiktoken-license.txt`。
- 分词实验只比较输入，未进行模型答题测评。数据包视图使用合成样本。网页测试是基于原项目案例编写的本地回放。交互不向分析服务、模型或购物网站发送数据。
