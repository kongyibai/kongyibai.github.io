import{_ as n,o as a,c as t,a0 as l}from"./chunks/framework.jwovEGr5.js";const k=JSON.parse('{"title":"实验三：代码编辑器","description":"","frontmatter":{},"headers":[],"relativePath":"experiment3.md","filePath":"experiment3.md"}'),e={name:"experiment3.md"};function p(i,s,d,o,r,h){return a(),t("div",null,[...s[0]||(s[0]=[l(`<h1 id="实验三-代码编辑器" tabindex="-1">实验三：代码编辑器 <a class="header-anchor" href="#实验三-代码编辑器" aria-label="Permalink to &quot;实验三：代码编辑器&quot;">​</a></h1><h2 id="_1-实验目的" tabindex="-1">1. 实验目的 <a class="header-anchor" href="#_1-实验目的" aria-label="Permalink to &quot;1. 实验目的&quot;">​</a></h2><p>本次实验旨在安装并配置 Visual Studio Code 代码编辑器，通过安装 Markdown 相关插件，掌握代码编辑器的基本使用方法和插件扩展机制，并学习 Markdown 基础语法，能够使用 VS Code 完成文档的编写、预览和导出。</p><h2 id="_2-实验环境" tabindex="-1">2. 实验环境 <a class="header-anchor" href="#_2-实验环境" aria-label="Permalink to &quot;2. 实验环境&quot;">​</a></h2><table tabindex="0"><thead><tr><th style="text-align:left;">项目</th><th style="text-align:left;">版本/配置</th></tr></thead><tbody><tr><td style="text-align:left;">操作系统</td><td style="text-align:left;">Windows 11 专业版</td></tr><tr><td style="text-align:left;">代码编辑器</td><td style="text-align:left;">Visual Studio Code</td></tr><tr><td style="text-align:left;">核心插件</td><td style="text-align:left;">Markdown All in One、Markdown Preview Enhanced、Paste Image</td></tr><tr><td style="text-align:left;">可选插件</td><td style="text-align:left;">markdownlint</td></tr></tbody></table><h2 id="_3-实验过程" tabindex="-1">3. 实验过程 <a class="header-anchor" href="#_3-实验过程" aria-label="Permalink to &quot;3. 实验过程&quot;">​</a></h2><h3 id="步骤一-安装-visual-studio-code" tabindex="-1">步骤一：安装 Visual Studio Code <a class="header-anchor" href="#步骤一-安装-visual-studio-code" aria-label="Permalink to &quot;步骤一：安装 Visual Studio Code&quot;">​</a></h3><p>访问 VS Code 官网（<a href="https://code.visualstudio.com/%EF%BC%89%EF%BC%8C%E4%B8%8B%E8%BD%BD" target="_blank" rel="noreferrer">https://code.visualstudio.com/），下载</a> Windows 版本安装包。</p><p>双击安装包启动安装向导，在 <strong>&quot;选择附加任务&quot;</strong> 页面，务必勾选以下选项：</p><ul><li>✅ 创建桌面快捷方式</li><li>✅ 将&quot;通过 Code 打开&quot;操作添加到 Windows 资源管理器文件上下文菜单</li><li>✅ 将&quot;通过 Code 打开&quot;操作添加到 Windows 资源管理器目录上下文菜单</li><li>✅ 将 Code 注册为受支持的文件类型的编辑器</li><li>✅ <strong>添加到 PATH（必须勾选）</strong></li></ul><p>其余选项保持默认，点击&quot;安装&quot;完成安装。</p><p>![VS Code安装选项](// 实验三_VSCode安装.png)</p><p><em>图1：VS Code 安装时勾选&quot;添加到 PATH&quot;</em></p><h3 id="步骤二-首次运行与界面熟悉" tabindex="-1">步骤二：首次运行与界面熟悉 <a class="header-anchor" href="#步骤二-首次运行与界面熟悉" aria-label="Permalink to &quot;步骤二：首次运行与界面熟悉&quot;">​</a></h3><p>双击桌面上的 VS Code 快捷方式启动，熟悉主界面布局：</p><table tabindex="0"><thead><tr><th style="text-align:left;">区域</th><th style="text-align:left;">名称</th><th style="text-align:left;">功能</th></tr></thead><tbody><tr><td style="text-align:left;">最左侧竖条</td><td style="text-align:left;">活动栏</td><td style="text-align:left;">包含资源管理器、搜索、源代码管理、扩展等图标</td></tr><tr><td style="text-align:left;">活动栏右侧</td><td style="text-align:left;">侧边栏</td><td style="text-align:left;">显示当前活动工具的具体内容</td></tr><tr><td style="text-align:left;">中央区域</td><td style="text-align:left;">编辑器区域</td><td style="text-align:left;">编辑文件的主要区域</td></tr><tr><td style="text-align:left;">底部</td><td style="text-align:left;">面板</td><td style="text-align:left;">显示终端、输出、问题等</td></tr><tr><td style="text-align:left;">最底部</td><td style="text-align:left;">状态栏</td><td style="text-align:left;">显示文件信息、Git分支、编码格式等</td></tr></tbody></table><p>![VS Code主界面] (// 实验三_VSCode界面.png)</p><p><em>图2：VS Code 主界面布局</em></p><h3 id="步骤三-安装-markdown-相关插件" tabindex="-1">步骤三：安装 Markdown 相关插件 <a class="header-anchor" href="#步骤三-安装-markdown-相关插件" aria-label="Permalink to &quot;步骤三：安装 Markdown 相关插件&quot;">​</a></h3><p>点击左侧活动栏中的 <strong>扩展图标</strong>（四个小方块），或按快捷键 <code>Ctrl + Shift + X</code>，打开扩展面板。</p><p>依次搜索并安装以下插件：</p><p><strong>1. Markdown All in One</strong></p><ul><li>搜索：<code>Markdown All in One</code></li><li>功能：自动生成目录、快捷键支持、列表自动延续、任务列表等</li></ul><p><strong>2. Markdown Preview Enhanced</strong></p><ul><li>搜索：<code>Markdown Preview Enhanced</code></li><li>功能：实时预览、导出 PDF/HTML、支持 LaTeX 数学公式、支持 Mermaid 流程图</li></ul><p><strong>3. Paste Image</strong></p><ul><li>搜索：<code>Paste Image</code></li><li>功能：直接粘贴剪贴板中的图片到 Markdown 文件，自动保存到指定目录</li></ul><p><strong>4. markdownlint（可选）</strong></p><ul><li>搜索：<code>markdownlint</code></li><li>功能：检查 Markdown 语法错误和格式规范</li></ul><p>![插件安装界面] (// 实验三_插件安装.png)</p><p><em>图3：在扩展面板中安装 Markdown 插件</em></p><h3 id="步骤四-配置编辑器优化写作体验" tabindex="-1">步骤四：配置编辑器优化写作体验 <a class="header-anchor" href="#步骤四-配置编辑器优化写作体验" aria-label="Permalink to &quot;步骤四：配置编辑器优化写作体验&quot;">​</a></h3><p>按 <code>Ctrl + ,</code> 打开设置，搜索并修改以下配置项：</p><table tabindex="0"><thead><tr><th style="text-align:left;">配置项</th><th style="text-align:left;">搜索关键词</th><th style="text-align:left;">设置值</th><th style="text-align:left;">作用</th></tr></thead><tbody><tr><td style="text-align:left;">Files: Auto Save</td><td style="text-align:left;"><code>files.autosave</code></td><td style="text-align:left;"><code>afterDelay</code></td><td style="text-align:left;">自动保存文件，防止内容丢失</td></tr><tr><td style="text-align:left;">Editor: Word Wrap</td><td style="text-align:left;"><code>editor.wordwrap</code></td><td style="text-align:left;"><code>on</code></td><td style="text-align:left;">长文本自动换行显示</td></tr><tr><td style="text-align:left;">Paste Image: Path Type</td><td style="text-align:left;"><code>paste image path type</code></td><td style="text-align:left;"><code>relative</code></td><td style="text-align:left;">图片使用相对路径</td></tr></tbody></table><p>![自动保存配置](// 实验三_自动保存配置.png)</p><p><em>图4：配置自动保存</em></p><h3 id="步骤五-创建并编辑第一个-markdown-文件" tabindex="-1">步骤五：创建并编辑第一个 Markdown 文件 <a class="header-anchor" href="#步骤五-创建并编辑第一个-markdown-文件" aria-label="Permalink to &quot;步骤五：创建并编辑第一个 Markdown 文件&quot;">​</a></h3><ol><li>在 VS Code 中按 <code>Ctrl + N</code> 新建文件</li><li>按 <code>Ctrl + S</code> 保存为 <code>test.md</code></li><li>输入以下测试内容：</li></ol><div class="language-markdown vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;"># 我的第一个 Markdown 文档</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 什么是 Markdown？</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">Markdown 是一种</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**轻量级**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">的标记语言。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## Markdown 的核心特点</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **简洁性**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：仅需少量符号即可完成排版</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **可读性**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：纯文本仍然清晰易读</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">-</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **兼容性**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">：支持 GitHub、博客平台等多种场景</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## 代码示例</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`javascript</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> hello</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">() {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;Hello, Markdown!&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><h2 id="表格示例" tabindex="-1">表格示例 <a class="header-anchor" href="#表格示例" aria-label="Permalink to &quot;表格示例&quot;">​</a></h2><table tabindex="0"><thead><tr><th style="text-align:left;">语言</th><th style="text-align:left;">用途</th></tr></thead><tbody><tr><td style="text-align:left;">HTML</td><td style="text-align:left;">网页结构</td></tr><tr><td style="text-align:left;">CSS</td><td style="text-align:left;">页面样式</td></tr><tr><td style="text-align:left;">JavaScript</td><td style="text-align:left;">交互逻辑</td></tr></tbody></table><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 步骤六：实时预览 Markdown</span></span>
<span class="line"><span></span></span>
<span class="line"><span>按 \`Ctrl + K V\`（先按 Ctrl+K，松开后按 V），编辑器分为左右两栏：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 左栏：Markdown 源代码</span></span>
<span class="line"><span>- 右栏：实时渲染的预览效果</span></span>
<span class="line"><span></span></span>
<span class="line"><span>![Markdown实时预览](// 实验三_实时预览.png)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>*图5：Markdown 实时预览效果*</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 步骤七：测试截图粘贴功能</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1. 按 \`Win + Shift + S\` 截取屏幕的一部分</span></span>
<span class="line"><span>2. 回到 VS Code 的 \`test.md\` 中，按 \`Ctrl + Alt + V\`</span></span>
<span class="line"><span>3. 图片自动保存到项目根目录的 \`images/\` 文件夹</span></span>
<span class="line"><span>4. Markdown 中自动生成 \`![描述](/images/xxx.png)\`</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 步骤八：导出 PDF</span></span>
<span class="line"><span></span></span>
<span class="line"><span>在 Markdown 预览区域右键，选择 **&quot;Export to PDF&quot;**，即可将文档导出为 PDF 格式。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>![导出PDF](// 实验三_导出PDF.png)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>*图6：Markdown Preview Enhanced 导出 PDF*</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 4. 实验结果</span></span>
<span class="line"><span></span></span>
<span class="line"><span>| 测试项 | 预期结果 | 实际结果 |</span></span>
<span class="line"><span>|:---|:---|:---|</span></span>
<span class="line"><span>| VS Code 安装 | 成功安装并可启动 | ✅ 通过 |</span></span>
<span class="line"><span>| 添加到 PATH | 命令行可执行 \`code\` 命令 | ✅ 通过 |</span></span>
<span class="line"><span>| Markdown All in One 安装 | 插件显示已启用 | ✅ 通过 |</span></span>
<span class="line"><span>| Markdown Preview Enhanced 安装 | 插件显示已启用 | ✅ 通过 |</span></span>
<span class="line"><span>| Paste Image 安装 | 可粘贴截图 | ✅ 通过 |</span></span>
<span class="line"><span>| 实时预览 | 左右分栏显示 | ✅ 通过 |</span></span>
<span class="line"><span>| 导出 PDF | 成功生成 PDF 文件 | ✅ 通过 |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 5. 知识总结</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 代码编辑器 vs 集成开发环境（IDE）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>| 类型 | 特点 | 典型代表 |</span></span>
<span class="line"><span>|:---|:---|:---|</span></span>
<span class="line"><span>| **代码编辑器** | 轻量级、启动快、以编辑为核心、通过插件扩展能力 | VS Code、Sublime Text、Notepad++ |</span></span>
<span class="line"><span>| **集成开发环境（IDE）** | 功能全面、集成了编译/调试/构建/版本控制等全套工具链 | IntelliJ IDEA、PyCharm、Eclipse |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### 插件的作用</span></span>
<span class="line"><span></span></span>
<span class="line"><span>插件是 VS Code 最核心的扩展机制。通过安装不同插件，可以为编辑器增加：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 语法高亮</span></span>
<span class="line"><span>- 代码补全</span></span>
<span class="line"><span>- 格式化</span></span>
<span class="line"><span>- 预览</span></span>
<span class="line"><span>- 调试</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### Markdown 核心语法速查</span></span>
<span class="line"><span></span></span>
<span class="line"><span>| 语法 | 效果 |</span></span>
<span class="line"><span>|:---|:---|</span></span>
<span class="line"><span>| \`# 标题\` | 一级标题 |</span></span>
<span class="line"><span>| \`## 标题\` | 二级标题 |</span></span>
<span class="line"><span>| \`**加粗**\` | **加粗** |</span></span>
<span class="line"><span>| \`*斜体*\` | *斜体* |</span></span>
<span class="line"><span>| \`- 列表项\` | 无序列表 |</span></span>
<span class="line"><span>| \`1. 列表项\` | 有序列表 |</span></span>
<span class="line"><span>| \`[链接](url)\` | 超链接 |</span></span>
<span class="line"><span>| \`![图片](url)\` | 图片 |</span></span>
<span class="line"><span>| \`\` \`代码\` \`\` | 行内代码 |</span></span>
<span class="line"><span>| \` \`\`\`代码块\`\`\` \` | 代码块 |</span></span>
<span class="line"><span>| \`\\| 列1 \\| 列2 \\|\` | 表格 |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>### VS Code 核心配置项</span></span>
<span class="line"><span></span></span>
<span class="line"><span>| 配置项 | 作用 | 推荐值 |</span></span>
<span class="line"><span>|:---|:---|:---|</span></span>
<span class="line"><span>| \`files.autoSave\` | 自动保存 | \`afterDelay\` |</span></span>
<span class="line"><span>| \`editor.wordWrap\` | 自动换行 | \`on\` |</span></span>
<span class="line"><span>| \`editor.fontSize\` | 字体大小 | \`16\` |</span></span>
<span class="line"><span>| \`workbench.colorTheme\` | 颜色主题 | \`Default Dark+\` |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 6. 出现问题与解决</span></span>
<span class="line"><span></span></span>
<span class="line"><span>| 问题 | 原因 | 解决方案 |</span></span>
<span class="line"><span>|:---|:---|:---|</span></span>
<span class="line"><span>| \`&#39;code&#39; 不是内部或外部命令\` | 安装时未勾选&quot;添加到 PATH&quot; | 重新运行安装程序，勾选&quot;添加到 PATH&quot;；或手动将 VS Code 安装目录添加到系统环境变量 |</span></span>
<span class="line"><span>| 扩展面板搜索不到插件 | 网络问题或搜索关键词不准确 | 检查网络连接；使用准确的插件全名搜索 |</span></span>
<span class="line"><span>| 预览窗口不显示或显示异常 | 插件未正确安装或未启用 | 检查扩展面板中插件是否已启用；重启 VS Code |</span></span>
<span class="line"><span>| 预览中图片无法显示 | 图片路径错误 | 检查图片路径是否正确，建议使用相对路径 |</span></span>
<span class="line"><span>| \`[TOC]\` 不生成目录 | 未安装 Markdown All in One 插件 | 安装并启用 Markdown All in One 插件 |</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 7. 心得体会</span></span>
<span class="line"><span></span></span>
<span class="line"><span>通过本次实验，我掌握了 VS Code 的安装、配置和插件管理方法。VS Code 的轻量级设计和强大的插件生态让我印象深刻——从 Markdown 写作到代码开发，只需安装相应插件即可实现，无需安装多款独立软件。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Markdown 的简洁语法降低了文档编写的门槛，让我能够专注于内容本身而非排版细节。配合 VS Code 的实时预览和导出功能，文档写作变得高效且愉悦。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>&gt; **课程思政思考**：VS Code 是微软开发的开源编辑器，而 Markdown 的创造者 John Gruber 也将其免费开放给全世界使用。这些优秀的开源工具让我们能够零成本完成专业级的工作。同时，我们也看到国内涌现出越来越多的开源项目和开发者社区（如 Gitee、华为开源等），作为计算机专业的学生，我们应当积极拥抱开源文化，在学习和使用国外优秀工具的同时，也为国产软件和国内开源生态的发展贡献一份力量。</span></span></code></pre></div>`,42)])])}const g=n(e,[["render",p]]);export{k as __pageData,g as default};
