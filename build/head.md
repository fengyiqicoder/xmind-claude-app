# Xmind AI Alt: feature map against Xmind (desktop, current version, 2026-11-30)

Reference: the owner's own Xmind for Mac (Chinese UI, free plan, not signed in), captured hands-on on 2026-11-30 (launch window, template sheet, editor, panels, menus, context menus, settings), Xmind's own UI strings (en-US / zh-CN) and default key bindings read from the installed app, and xmind.com's user guide for the AI features. Captures stay in the builder's scratch folder; nothing of Xmind's artwork, templates or file names is in this app.

The rule (owner, 2026-11-30): **100% layout; commonly used features run as code; uncommonly used ones are carried out by AI behind the same control; plus a first-level entry to talk to Claude about the current file.** "Commonly used" = *many users + frequent* (quadrant method). Before the quadrant, a filter keeps as code what AI can't do: continuous manipulation (C), pickers you must see (P), exact file output (X) and live modes (L). Features that were already hand-built stay hand-built.

## 1. Typical tasks (walked from launch to saved result)

| # | Task | Path in Xmind | Path here |
|---|---|---|---|
| T1 | Start a new map and brainstorm | Home › New Map (新建导图) › Choose a Template › Mind Map › Create · type the central topic · Tab / Enter to add topics · drag to rearrange · Relationship / Boundary / Summary from the centre toolbar | same: Home › New Map › Choose a Template › Create; Tab, Enter, Shift+Enter, Cmd+Enter, drag, centre toolbar; the round + buttons on the topic |
| T2 | Open an existing .xmind, edit, save it back | Home › Open Local File (or a recent tile) · edit · Cmd+S · close (Save / Don't Save / Cancel) | same; the file opens in a tab; Cmd+S writes the .xmind (zipped only when the platform refuses the extension); closing an edited file asks Save / Don't Save / Cancel |
| T3 | Make it look right and export | select topics › Format panel › Style (shape, fill, text, branch) · Canvas tab (structure, color theme) · File › Export › PNG / PDF | same panels and sections; every export in Xmind's list, all free |
| T4 | Grow a topic with AI | select a topic › floating toolbar › Grow Ideas (扩展想法) › Auto / On Demand (needs Xmind sign-in + AI credits) | same place; Claude streams suggestions in as ghost topics; Enter keeps all, click to keep some, Esc discards; no sign-in |
| T5 | Create a map from a topic or a document | Home › Create with AI (一键生成) (needs sign-in) | Home › Create with AI: prompt, pasted text or dropped file; the map streams in and lands as a new map |
| T6 | Review / reorganize a map | Outliner (Shift+Cmd+M), fold branches, indent/outdent, Find & Replace, Show Branch Only | same; plus AI Chat (top-right AI, Cmd+J) and the command bar (Shift+Cmd+K) for anything else |

## 2. Screen parity (Rule 2)

| Screen | What Xmind shows, where | Here |
|---|---|---|
| Launch | Home window: sidebar (account row "登录", purple "一键生成", 最近 selected, 打开本地文件, 设置 at the bottom); main "最近" with a round search button top-right and a 4-column grid: dark "+ 新建导图" tile first, then one tile per file with its thumbnail and name | identical layout; the account slot is a local profile (initial avatar + name); thumbnails are real renders of the person's maps, kept in IndexedDB; first run seeds three of our own sample maps (Welcome, Weekend Trip Plan, Product Launch) |
| New | "选取模板" sheet over Home: 全部 ▾ filter top right; sections 最近使用, 基本 (思维导图, 逻辑图, 括号图, 组织结构图 …, › to see all), 知识管理, 会议和计划, 学习和教育, 项目管理, 娱乐和生活, 分析和决策, 创造力; 取消 / 创建 | same sheet, sections and filter; our own template content; no PRO badges |
| Editor top bar | Home icon, file title with "已编辑" under it; centre icons 联系 概要 外框 标注 标签 待办事项 "+ ▾"; right: smiley (marker panel), panel toggle, red 升级 pill | same; the upsell slot holds the AI button (chat with Claude about this map, Cmd+J); in a browser tab the menus sit in the window (Xmind's menu bar), in the installed Mac app they go to the system menu bar |
| Tab bar | none by default; View › Show Tab Bar (显示标签页栏) adds tabs of open files and + New Tab | same: off by default, View › Show Tab Bar / Settings turn it on; + and the Home icon then show Home inside the tab bar |
| Canvas | map; selected topic: blue outline, floating toolbar above (扩展想法 ▾, 联系, 标记/贴纸, 图片, 笔记, 待办, 样式刷), round + beside (subtopic) and below (topic) | same |
| Right panel | 样式 / 演说 / 画布 tabs; marker panel 标记 / 贴纸 / 插画 | same tabs and sections (see the inventory for the few not built) |
| Bottom | left: 画布 1 tabs, +; right: 主题: 1 / 5, zoom, shortcuts (?), 大纲, ZEN, 演说 | same order |
| Settings | 常规 / 编辑器 / 日历 / 分享 / 快捷键 | same tabs; General adds the local profile and the language switch |
| Empty / errors | — | every failure says what happened in plain words; AI failures leave the map untouched |

## 3. Cloud → local (Rule 5)

| Xmind (cloud) | Here (local) |
|---|---|
| 登录 / account row | local profile: name and initial avatar, Settings › General; no sign-in anywhere |
| Xmind Cloud / "All Maps" / sync | local library in IndexedDB (localStorage fallback) + real .xmind open/save; title shows "Edited", tooltip says it is kept on this computer |
| Recents and thumbnails | kept locally (IndexedDB, rendered by the same renderer) |
| 文件缓存 File Cache | versions kept on this computer (last 40, one every few minutes), restore or open as a copy |
| 分享 Share ▸ E-mail / Custom | E-mail opens the person's own mail app with the outline; Copy as Markdown / Outline Text / Image; labelled as such |
| Share links, collaboration, comments, Evernote | not shown (need a server or other people) |
| 升级 / Pro / PRO badges | not shown; every feature unlocked |
| AI sign-in and credits | none; Claude runs on the person's plan; only the text sent with an AI action leaves the computer |

## 4. AI entry points (Rule 4) and how they map to Xmind

| Xmind | Here | Behaviour |
|---|---|---|
| Home › 一键生成 Create with AI (sign-in) | Home › Create with AI | prompt / pasted text / dropped .txt .md .docx .html; Structure and Detail options; Claude streams an outline and the map grows on the canvas with a Generating… bar and Stop (Esc); lands as a new map with Undo; failures and malformed / cut answers are explained, a cut JSON answer keeps what parsed |
| Floating toolbar and right-click: 扩展想法 Grow Ideas ▾ Auto / On Demand, AI 工作分解 AI Work Breakdown ▾ Auto / On Demand | same places, same names | suggestions stream in as **ghost topics** (dimmed, dashed purple outline) attached to the topic, with a bar: Keep All (Enter), Discard (Esc), Try Again, a box to refine and retry; click ghosts to keep only some; keep is one undo step, discard leaves no trace; nothing is saved while suggestions are open |
| (Xmind's guide also lists Explain, Map Refine, Reorganize) | More AI… menu on the topic: Turn into To-Dos, Summarize Branch, Rephrase, Translate ▸, Explain; canvas right-click: Map Refine, Reorganize | text changes show old → new in place (old text struck through above the topic) with the same bar; summaries / explanations preview in the bar and go into the note |
| Xmind Agent panel beside the map | top-right AI button / Cmd+J: AI Chat panel beside the map, closed by default | knows the map and the selection; reads, answers and changes the map through `apply_operations`, `read_map`, `find_topics`; each request one undo step with a Revert |
| — | Shift+Cmd+K command bar over the canvas (also the search button beside AI) | finds built commands first; anything else goes to Claude; a one-line chip shows the change computed from a diff (added / moved / renamed / edited …) with Undo; "nothing on the map changed" contradicts a fake "done"; failures show Try Again |
| controls marked AI in the inventory (Task, Unify Sibling Topic Length, Customize Style, Map Refine, Reorganize) | the same control in the same place | runs a prepared request through the same tools: one undo step, verified chip, honest message when Claude is unavailable |

Naming: Xmind calls these "Create with AI / 一键生成", "Grow Ideas / 扩展想法", "AI Work Breakdown / AI 工作分解"; the top-bar entry is "AI". Settings › General › AI and About say the AI is Claude.

## 5. Glossary (Xmind's own terms)

| en-US | zh-CN |
|---|---|
| New Blank Map (Quick New) / New / New Tab / Open Home / Open Local File | 快速新建 / 新建 / 新建标签页 / 打开主页 / 打开本地文件 |
| Save / Save As / File Cache / Set File Password / Import / Export / Share / Print / Close Window | 保存 / 另存为 / 文件缓存 / 设置文件密码 / 导入 / 导出 / 分享 / 打印 / 关闭窗口 |
| Undo / Redo / Cut / Copy / Paste / Duplicate / Delete / Delete Single Topic / Indent / Outdent | 撤销 / 重做 / 剪切 / 拷贝 / 粘贴 / 复制 / 删除 / 删除单个主题 / 缩进 / 减少缩进 |
| Copy Style / Paste Style / Reset Style / Go to Central Topic / Select / Fold Subtopic / Fold All Sub-Branches / Arrange / Align Floating Topic / Find & Replace | 拷贝样式 / 粘贴样式 / 重设样式 / 前往中心主题 / 选择 / 折叠细分主题 / 折叠所有次级分支 / 排列 / 自由主题对齐 / 查找与替换 |
| Subtopic / Topic (After) / Topic (Before) / Parent Topic / Floating Topic / Callout / Relationship / Summary / Boundary | 细分主题 / 主题（之后）/ 主题（之前）/ 上级主题 / 自由主题 / 标注 / 联系 / 概要 / 外框 |
| Note / Label / To-Do / Task / Link / Attachment / Audio Note / Marker / Sticker / Illustration / Local Image / Equation / New Sheet / New Sheet From Topic | 笔记 / 标签 / 待办事项 / 任务 / 链接 / 附件 / 语音备注 / 标记 / 贴纸 / 插画 / 本地图片 / 方程 / 新画布 / 从主题新建画布 |
| Map Shot / Merge Xmind Files / Customize Style | Map Shot 截图 / 合并 Xmind 文件 / 创建/自定义风格 |
| Mind Map / Outliner / Zoom In / Zoom Out / Actual Size / Fit Map / Show Branch Only / ZEN Mode / Gantt Chart / Pitch Mode / Navigation Panel / Format Panel / Toolbar / Show Tab Bar / Hide Sheet Bar | 思维导图 / 大纲 / 放大 / 缩小 / 实际大小 / 适应画布 / 仅显示该分支 / ZEN 模式 / 甘特图 / 演说模式 / 导航面板 / 格式面板 / 工具栏 / 显示标签页栏 / 隐藏画布栏 |
| Create with AI / Grow Ideas / AI Work Breakdown / Auto / On Demand | 一键生成 / 扩展想法 / AI 工作分解 / 自动 / 输入提示 |
| Recents / New Map / Choose a Template / Recently Used / Basic / Cancel / Create / Edited / Don't Save | 最近 / 新建导图 / 选取模板 / 最近使用 / 基本 / 取消 / 创建 / 已编辑 / 不保存 |

## 6. Shortcuts

Xmind's default bindings (read from the app) are used, including Home Shift+Cmd+H, To-Do Option+Cmd+T, Underline Cmd+U, bigger/smaller text Shift+Cmd+. / ,, quick styles Shift+Option+1/2/3/0, Bring to Front / Send to Back Option+Cmd+↑/↓, Map/Outliner Shift+Cmd+M, previous/next sheet Shift+Cmd+[ / ], Ctrl+Tab between tabs, Cmd+T new tab, Cmd+W close (in a browser tab the browser keeps Cmd+T / Cmd+W), Redo Ctrl+Y on Windows, Insert = subtopic, Keep Text Only Shift+Cmd+-. Link is **Cmd/Ctrl+K**, exactly as in Xmind. Two additions, shown in Help and Settings › Shortcuts: **Shift+Cmd/Ctrl+K** opens the AI command bar (also the search button next to AI in the top bar) and **Cmd/Ctrl+J** opens AI Chat (both unused in Xmind). Every Cmd shortcut is Ctrl on Windows and labels follow the platform.

## 7. Control inventory

Users: many / few. Frequency: frequent / occasional. Evidence: D = on the default screen, T# = on a typical-task path, PRO = Xmind marks it PRO (evidence for "few"), P / C / X / L = the filter (picker, continuous, exact file output, live mode). Implementation: **CODE** (hand-built), **AI** (prepared Claude request behind the same control), **LOCAL** (local equivalent), **NO** (needs a server or other people; shown disabled with the reason or not shown), **GAP** (not built although no server is needed; there are none).

| Area | Control (en) | zh | Where in Xmind | Users | Frequency | Evidence | Quadrant | Implementation | How |
|---|---|---|---|---|---|---|---|---|---|
