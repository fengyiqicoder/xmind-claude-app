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
| Share links, collaboration, comments, Evernote, usage statistics, Xmind sign-in, News, Feedback, Upgrade | removed from the interface (need a server or other people) |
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
| Home | Account row (Sign In) | 登录 | Home sidebar, top | many | occasional | D | many+occasional | **LOCAL** | local profile: name + initial avatar; opens Settings › General › Profile, never a sign-in |
| Home | Create with AI | 一键生成 | Home sidebar, purple button | many | occasional | D, T5 | many+occasional | **CODE** | prompt / pasted text / dropped file → Claude streams the map in → new map; no sign-in, no credits |
| Home | Recents | 最近 | Home sidebar | many | frequent | D, T1-T6 | many+frequent | **CODE** | grid: New Map tile + one tile per file with a real thumbnail (IndexedDB) and name |
| Home | Open Local File | 打开本地文件 | Home sidebar | many | frequent | D, T2 | many+frequent | **CODE (X)** | file picker: .xmind .mm .opml .md .docx .txt .textbundle |
| Home | Settings | 设置 | Home sidebar, bottom | many | occasional | D | many+occasional | **CODE** | Settings window with General / Editor / Calendar / Share / Shortcuts tabs |
| Home | Search | 搜索 | Home, round button top right | many | occasional | D | many+occasional | **CODE** | filters the grid by name and content |
| Home | New Map tile | 新建导图 | Home grid, first tile | many | frequent | D, T1 | many+frequent | **CODE** | opens Choose a Template |
| Home | Tile right-click: Open / Open in New Tab / Rename / Duplicate / Save As / Export / File Cache / Delete | 打开 / 重命名 / 复制 / 删除 … | Home grid | many | occasional | T6 | many+occasional | **CODE** | context menu on a tile, keyboard (Enter, Shift+F10) too |
| Home | Choose a Template sheet: All ▾ filter, Recently Used, Basic, Knowledge Management, Meetings and Planning, Learning and Education, Project Management, Entertainment and Life, Analysis and Decision, Creativity; › expands a section; Cancel / Create | 选取模板 | Sheet over Home | many | frequent | T1, P | many+frequent | **CODE (P)** | real rendered thumbnails; Create disabled until a pick; double-click creates; our own template content |
| Window | Tab bar (tabs, + New Tab, close ×) | 标签页栏 | View › Show Tab Bar (off by default) | few | occasional |  | few+occasional | **CODE** | off by default as in Xmind; when on: one tab per open file, + shows Home in a tab, closing the last tab returns to Home |
| Window | "Edited" under the file name | 已编辑 | Title bar | many | frequent | D | many+frequent | **CODE** | Edited after a change; tooltip says it is kept on this computer; Cmd+S saves the .xmind |
| Window | Save-on-close dialog: Save / Don't Save / Cancel | 你需要保存当前修改吗? | Closing an edited file | many | occasional | T2 | many+occasional | **CODE (X)** | asked when the map belongs to a file and was edited since the last save |
| Toolbar | Relationship | 联系 | Centre toolbar | many | frequent | D | many+frequent | **CODE** | same order, icons only |
| Toolbar | Summary | 概要 | Centre toolbar | many | frequent | D | many+frequent | **CODE** | same order, icons only |
| Toolbar | Boundary | 外框 | Centre toolbar | many | frequent | D | many+frequent | **CODE** | same order, icons only |
| Toolbar | Callout | 标注 | Centre toolbar | many | occasional | D | many+occasional | **CODE** | same order, icons only |
| Toolbar | Label | 标签 | Centre toolbar | many | occasional | D | many+occasional | **CODE** | same order, icons only |
| Toolbar | To-Do | 待办事项 | Centre toolbar | many | occasional | D, PRO | many+occasional | **CODE** | free here; same order, icons only |
| Toolbar | + ▾ (Note, To-Do, Link ▸, Attachment, Audio Note, Sticker, Illustration, Local Image, Equation) | + ▾ | Centre toolbar, last | many | occasional | D | many+occasional | **CODE** | menu in Xmind's order; Attachment = CODE (see below) |
| Toolbar | Marker / Sticker / Illustration panel (smiley) | 标记 | Top right | many | frequent | D, P | many+frequent | **CODE (P)** |  |
| Toolbar | Format panel toggle | 格式面板 | Top right | many | frequent | D, P | many+frequent | **CODE (P)** |  |
| Toolbar | Upgrade pill | 升级 | Top right (free plan) | many | occasional | D | many+occasional | **AI** | replaced by the AI button: chat with Claude about this map (Cmd/Ctrl+J), panel beside the map |
| Toolbar | Home button + file title (rename) | 主页 / 文件名 | Top left | many | frequent | D | many+frequent | **CODE** |  |
| Floating toolbar | Grow Ideas ▾ (Auto / On Demand) | 扩展想法 | Above the selected topic; topic right-click | many | occasional | D, T4 | many+occasional | **AI** | Claude streams ghost subtopics; keep all (Enter), keep some (click), discard (Esc), try again; one undo step |
| Floating toolbar | AI Work Breakdown ▾ (Auto / On Demand) | AI 工作分解 | Grow Ideas ▾; topic right-click | few | occasional | T4 | few+occasional | **AI** | same review flow; On Demand sends the typed hint |
| Floating toolbar | Relationship | 联系 | Above the selected topic | many | frequent | D | many+frequent | **CODE** |  |
| Floating toolbar | Marker / Sticker | 标记/贴纸 | Above the selected topic | many | occasional | D | many+occasional | **CODE** |  |
| Floating toolbar | Image | 图片 | Above the selected topic | many | occasional | D | many+occasional | **CODE** |  |
| Floating toolbar | Note | 笔记 | Above the selected topic | many | frequent | D | many+frequent | **CODE** |  |
| Floating toolbar | To-Do | 待办 | Above the selected topic | many | occasional | D | many+occasional | **CODE** |  |
| Floating toolbar | Format Painter | 样式刷 | Above the selected topic | many | occasional | D | many+occasional | **CODE** |  |
| Floating toolbar | Round + buttons (subtopic beside, topic below) | 添加主题按钮 | On the selected topic | many | frequent | D, C | many+frequent | **CODE (C)** | Settings › Editor › Show Add Topic Button |
| Status bar | Sheet tabs + New Sheet | 画布 1 / + | Bottom | many | frequent | D | many+frequent | **CODE** |  |
| Status bar | Topics: selected / total | 主题: 1 / 5 | Bottom | many | frequent | D | many+frequent | **CODE** |  |
| Status bar | Zoom "100% ▾" menu: Zoom In, Zoom Out, 50–200%, Actual Size, Fit Map | 缩放 100% ▾ | Bottom | many | frequent | D, C | many+frequent | **CODE** |  |
| Status bar | Keyboard shortcuts (?) | 快捷键 | Bottom | many | occasional | D | many+occasional | **CODE** |  |
| Status bar | Outliner switch | 大纲 | Bottom | many | frequent | D | many+frequent | **CODE** |  |
| Status bar | ZEN | ZEN | Bottom | many | occasional | D | many+occasional | **CODE** |  |
| Status bar | Pitch: map view with a top-left pill (Exit, Settings) and a top-right preview card (previous, next, full screen) | 演说 | Bottom | many | occasional | D | many+occasional | **CODE** |  |
| Context menus | Topic menu: Insert ▸, Grow Ideas ▸, AI Work Breakdown ▸, Cut, Copy, Paste, Duplicate, Delete, Delete Single Topic, Clear Text, Copy/Paste/Reset Style, Select ▸ (All Subtopics, All Siblings, All Same Level Topics, Select All), Fold Subtopic, Fold All Sub-Branches, Export Branch To ▸, Print Branch, Show Branch Only, Arrange ▸, Align Floating Topic, New Sheet From Topic, Reset Position | 主题右键菜单 | Right-click a topic | many | frequent | T1-T4 | many+frequent | **CODE** | same order; AI items run through Claude |
| Context menus | Canvas menu: Paste, Create Zone, Insert Floating Topic, Insert Relationship, Fold All Sub-Branches, Go to Central Topic, Select ▸ (+ Map Refine, Reorganize) | 画布右键菜单 | Right-click the canvas | many | occasional |  | many+occasional | **CODE** | Map Refine and Reorganize are AI |
| Context menus | Sheet tab menu: Rename, Copy, Paste, Duplicate, Delete, New Sheet, Save Sheet As | 画布标签右键菜单 | Right-click a sheet tab | few | occasional |  | few+occasional | **CODE** |  |
| File menu | Quick New (New Blank Map) | 快速新建 | File | many | frequent | T1 | many+frequent | **CODE** | Central Topic + Main Topic 1-4, balanced, rainbow branches |
| File menu | New… | 新建 | File | many | frequent | T1 | many+frequent | **CODE** | Choose a Template |
| File menu | New Tab | 新建标签页 | File | many | occasional |  | many+occasional | **CODE** |  |
| File menu | Open Home | 打开主页 | File | many | occasional |  | many+occasional | **CODE** |  |
| File menu | Open Local File… | 打开本地文件 | File | many | frequent | T2, X | many+frequent | **CODE (X)** |  |
| File menu | Save | 保存 | File | many | frequent | T2, X | many+frequent | **CODE (X)** | back to the same .xmind (unknown fields kept) |
| File menu | Save As… | 另存为 | File | many | occasional | X | many+occasional | **CODE (X)** |  |
| File menu | File Cache | 文件缓存 | File | few | occasional |  | few+occasional | **LOCAL** | versions kept on this computer (last 40), restore or open as copy |
| File menu | Set File Password | 设置文件密码 | File | few | occasional | PRO | few+occasional | **LOCAL** | saves an encrypted copy (AES-256-GCM, PBKDF2 key) in our own format; only this app opens it, with the password; Xmind can't read it (stated in the dialog) |
| File menu | Import ▸ Other Mind Map Formats, Markdown, OPML, TextBundle, Word (DOCX Only) | 导入 | File | few | occasional | X | few+occasional | **CODE (X)** |  |
| File menu | Export ▸ PNG, JPEG, SVG, PDF, Markdown, Word, Excel, PowerPoint (Pitch), OPML, TextBundle, Excel (Task), Calendar (Task) | 导出 | File | many | occasional | T3, X, PRO for most | many+occasional | **CODE (X)** | all free; PowerPoint via PptxGenJS (loaded on demand) |
| File menu | Share ▸ E-mail, Custom | 分享 | File | few | occasional |  | few+occasional | **LOCAL** | E-mail opens your mail app with the outline; Copy as Markdown / Outline Text / Image |
| File menu | Print | 打印 | File | few | occasional | X | few+occasional | **CODE (X)** | saves a PDF |
| File menu | Close Window | 关闭窗口 | File | many | occasional |  | many+occasional | **CODE** | closes the tab (asks to save an edited file) |
| Edit menu | Undo / Redo | 撤销 / 重做 | Edit | many | frequent | T1-T6 | many+frequent | **CODE** |  |
| Edit menu | Cut / Copy / Paste / Duplicate | 剪切 / 拷贝 / 粘贴 / 复制 | Edit | many | frequent | T1 | many+frequent | **CODE** |  |
| Edit menu | Delete / Delete Single Topic | 删除 / 删除单个主题 | Edit | many | frequent | T1 | many+frequent | **CODE** |  |
| Edit menu | Indent / Outdent | 缩进 / 减少缩进 | Edit | many | occasional | T6 | many+occasional | **CODE** |  |
| Edit menu | Copy Style / Paste Style / Reset Style | 拷贝样式 / 粘贴样式 / 重设样式 | Edit | few | occasional |  | few+occasional | **CODE** | already hand-built |
| Edit menu | Go to Central Topic | 前往中心主题 | Edit | many | occasional |  | many+occasional | **CODE** |  |
| Edit menu | Select ▸ | 选择 | Edit | few | occasional | PRO (sub-items) | few+occasional | **CODE** | already hand-built |
| Edit menu | Fold Subtopic / Fold All Sub-Branches | 折叠细分主题 / 折叠所有次级分支 | Edit | many | frequent | T6 | many+frequent | **CODE** |  |
| Edit menu | Arrange ▸ Bring to Front, Send to Back, Move Forward, Move Backward | 排列 | Edit | few | occasional |  | few+occasional | **CODE** |  |
| Edit menu | Align Floating Topics | 自由主题对齐 | Edit | few | occasional | PRO | few+occasional | **CODE** | small; already built before the rule changed |
| Edit menu | Find & Replace | 查找与替换 | Edit | many | occasional |  | many+occasional | **CODE** |  |
| Insert menu | Subtopic / Topic (After) / Topic (Before) / Parent Topic / Floating Topic | 细分主题 / 主题（之后）/ 主题（之前）/ 上级主题 / 自由主题 | Insert | many | frequent | T1 | many+frequent | **CODE** |  |
| Insert menu | Callout / Relationship / Summary / Boundary | 标注 / 联系 / 概要 / 外框 | Insert | many | frequent | T1 | many+frequent | **CODE** |  |
| Insert menu | Note / Label / Link | 笔记 / 标签 / 链接 | Insert | many | frequent | T1 | many+frequent | **CODE** |  |
| Insert menu | To-Do | 待办事项 | Insert | many | occasional | PRO | many+occasional | **CODE** |  |
| Insert menu | Task | 任务 | Insert | few | occasional | PRO | few+occasional | **AI** | Claude adds a to-do and date / owner labels (no date fields in the model) |
| Insert menu | Attachment | 附件 | Insert | few | occasional | PRO | few+occasional | **CODE (X)** | pick a file (Insert › Attachment, topic menu › Insert, + ▾) or drop it on a topic; kept with the map on this computer; paperclip on the topic opens (saves) or removes it; one undo step; 10 MB limit (Xmind's own); .xmind: resources/<file> + the topic's "xap:resources/" link, read both ways |
| Insert menu | Audio Note | 语音备注 | Insert | few | occasional | PRO | few+occasional | **LOCAL** | dictation into the note where the platform offers dictation |
| Insert menu | Marker / Sticker / Illustration / Local Image | 标记 / 贴纸 / 插画 / 本地图片 | Insert | many | occasional | P | many+occasional | **CODE (P)** | stickers and illustrations are our own (emoji pictures), Xmind's artwork is not copied |
| Insert menu | Equation | 方程 | Insert | few | occasional | PRO | few+occasional | **CODE** | LaTeX via MathJax, already hand-built |
| Insert menu | New Sheet / New Sheet From Topic | 新画布 / 从主题新建画布 | Insert | few | occasional |  | few+occasional | **CODE** |  |
| Tools menu | Map Shot | Map Shot 截图 | Tools | few | occasional | X | few+occasional | **CODE (X)** |  |
| Tools menu | Merge Xmind Files | 合并 Xmind 文件 | Tools | few | occasional | X | few+occasional | **CODE (X)** | picked files become sheets of the open file |
| Tools menu | Create / Customize Style | 创建/自定义风格 | Tools | few | occasional | PRO | few+occasional | **AI** | Claude restyles the map from a description (colours, fonts, branch lines, shapes) |
| View menu | Mind Map / Outliner | 思维导图 / 大纲 | View | many | frequent | T6 | many+frequent | **CODE** |  |
| View menu | Zoom In / Zoom Out / Actual Size / Fit Map | 放大 / 缩小 / 实际大小 / 适应画布 | View | many | frequent | C | many+frequent | **CODE (C)** |  |
| View menu | Show Branch Only | 仅显示该分支 | View | few | occasional | PRO | few+occasional | **CODE** | already hand-built |
| View menu | ZEN Mode | ZEN 模式 | View | few | occasional |  | few+occasional | **CODE (L)** |  |
| View menu | Gantt Chart | 甘特图 | View | few | occasional | PRO | few+occasional | **LOCAL** | task-progress chart per branch (topics carry progress, not dates) |
| View menu | Pitch Mode | 演说模式 | View | few | occasional | L | few+occasional | **CODE (L)** |  |
| View menu | Navigation Panel | 导航面板 | View | few | occasional |  | few+occasional | **LOCAL** | switches to the Outliner (the topic tree) |
| View menu | Format Panel / Toolbar / Show Tab Bar / Hide Sheet Bar | 格式面板 / 工具栏 / 显示标签页栏 / 隐藏画布栏 | View | many | occasional |  | many+occasional | **CODE** |  |
| App and Help menus | About Xmind AI Alt / Settings / Open Quick Entry | 关于 / 设置 / 打开快捷输入 | Xmind / Help | many | occasional |  | many+occasional | **CODE** | Quick Entry: type an outline, get a map |
| App and Help menus | Upgrade | 升级 | Xmind / Help | many | occasional |  | many+occasional | **REMOVED** | paid plan upsell needs Xmind's server and an account; nothing in its place (everything is free) |
| App and Help menus | Help: Sign In | 登录 | Xmind / Help | many | occasional |  | many+occasional | **REMOVED** | Xmind account sign-in needs a server; the account slot on Home stays as the local profile (LOCAL) |
| App and Help menus | Help: News / Feedback | 资讯 / 反馈 | Xmind / Help | few | occasional |  | few+occasional | **REMOVED** | need Xmind's server; Help starts with User Guide |
| App and Help menus | Help: User Guide / Key Assist / Quick Start | 使用指南 / 快捷键助手 / 快速入门 | Xmind / Help | few | occasional |  | few+occasional | **CODE** | Quick Start opens the Welcome map |
| Format panel › Style | Quick Style (Very Important / Important / Cross Out / Default) | 快速样式 | Right panel, topic selected | many | occasional | P | many+occasional | **CODE (P)** | Shift+Alt+1/2/3/0 |
| Format panel › Style | Shape (Rectangle, Rounded, Underline, Double-Underline, Ellipse, Diamond, Parallelogram, Stadium, Hexagon, Octagon, …) | 形状 | Right panel, topic selected | many | frequent | P | many+frequent | **CODE (P)** |  |
| Format panel › Style | Fill (inside Shape) | 填充 | Right panel, topic selected | many | frequent | P | many+frequent | **CODE (P)** | shown inside the Shape section, as in Xmind |
| Format panel › Style | Border colour and pattern | 边框 | Right panel, topic selected | many | occasional | P | many+occasional | **CODE (P)** |  |
| Format panel › Style | Width (Auto / fixed) | 宽度 / 适应 | Right panel, topic selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Style | Text: font, size, B I S U, case, colour, align | 文本 | Right panel, topic selected | many | frequent | P | many+frequent | **CODE (P)** | font list is system fonts (Xmind's own fonts not copied) |
| Format panel › Style | Structure (per topic) + side | 结构 | Right panel, topic selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Style | Branch: line shape, pattern, width | 分支 | Right panel, topic selected | few | occasional | P | few+occasional | **CODE (P)** | with the central topic selected, the line shape applies to every branch of the map (moved here from the Canvas tab, as in Xmind) |
| Format panel › Style | Branch end: None / Arrow / Dot | 终点 | Right panel, topic selected | few | occasional | P | few+occasional | **CODE (P)** | drawn by the branch renderer |
| Format panel › Style | Colored Branch switch | 彩虹分支 | Right panel, topic selected | many | occasional | P | many+occasional | **CODE (P)** |  |
| Format panel › Style | Numbering | 编号 | Right panel, topic selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Style | Reset Style | 重设样式 | Right panel, topic selected | few | occasional |  | few+occasional | **CODE** |  |
| Format panel › Pitch | Preview thumbnail + Present (first, then Change Theme, Aspect Ratio, Topic as a Slide, Subtopics as a Slide, Delivery, Layout) | 演说模式预览 | Right panel, Pitch tab | few | occasional | L | few+occasional | **CODE (L)** | Xmind's section order |
| Format panel › Pitch | Change Theme | 更换风格 | Right panel, Pitch tab | few | occasional | P | few+occasional | **CODE (P)** | dark / light slides |
| Format panel › Pitch | Aspect Ratio | 长宽比 | Right panel, Pitch tab | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Pitch | Topic as a Slide | 主题幻灯片 | Right panel, Pitch tab | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Pitch | Subtopics as a Slide | 列表幻灯片 | Right panel, Pitch tab | few | occasional |  | few+occasional | **CODE** | Auto (slides list subtopics) |
| Format panel › Pitch | Delivery | 演说方式 | Right panel, Pitch tab | few | occasional | P | few+occasional | **CODE (P)** | slides / walk through the map |
| Format panel › Pitch | Layout (5 slide layouts) | 布局 | Right panel, Pitch tab | few | occasional | P | few+occasional | **CODE (P)** | Cards, List, Two Columns, Centered, Title Only |
| Format panel › Canvas | Structure card ▾ (skeleton grid) | 结构 | Right panel, nothing selected | many | occasional | D, P | many+occasional | **CODE (P)** | card with the current structure; opens the grid of 14 structures |
| Format panel › Canvas | Color Theme popover: Colorful / Classic tabs, named palettes with swatch strips, 6 variants, + custom | 配色方案（缤纷 / 经典） | Right panel, nothing selected | many | occasional | P | many+occasional | **CODE (P)** | 18 palettes of our own; variants are 6 style looks of the chosen palette; + opens Custom Themes (AI) |
| Format panel › Canvas | Background Color | 背景颜色 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Canvas | Global Font | 全局字体 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Canvas | CJK Font (after Advanced Options) | 中日韩字体 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** | font for Chinese, Japanese and Korean text |
| Format panel › Canvas | Color (rainbow colours, under Colored Branch) | 颜色 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** | opens the Colorful / Classic palettes |
| Format panel › Canvas | Branch Line Width | 分支线粗细 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** |  |
| Format panel › Canvas | Colored Branch | 彩虹分支 | Right panel, nothing selected | many | occasional | P | many+occasional | **CODE (P)** | plain rows after Branch Line Width, no heading, followed by Color; the dot grid lives in Settings › Editor; Spacing (Compact / Normal / Roomy) sits under Advanced Options |
| Format panel › Canvas | Map Style: Balanced Map switch / Compact Layout switch | 导图样式：平衡导图 / 紧凑型布局 | Right panel, nothing selected | few | occasional | PRO | few+occasional | **CODE** | Balanced off: unplaced main topics go clockwise on the right; Compact switch (Roomy spacing kept as an extra); free here |
| Format panel › Canvas | Unify Sibling Topic Length | 统一同级主题长度 | Right panel, nothing selected | few | occasional | PRO | few+occasional | **AI** | Claude sets one width per sibling group (one undo step, verified) |
| Format panel › Canvas | Show All Notes / Auto-Color Floating Topics / Relationship Color Follows Theme | 显示所有笔记 / 自动着色自由主题 / 线条颜色跟随主题 | Right panel, nothing selected | few | occasional | P | few+occasional | **CODE (P)** | renderer options: notes under topics; floats coloured from the palette (on by default); relationship lines take the start topic's colour (on by default) |
| Format panel › Canvas | Branch Free-Positioning / Flexible Floating Topic / Topic Overlap | 分支自由布局 / 灵活自由主题 / 主题层叠 | Right panel, nothing selected | few | occasional | C | few+occasional | **CODE (C)** | drag an attached topic to place it (per-topic offset, Reset Position clears); floating topics stay floating on drop (Alt attaches); Topic Overlap off nudges placed branches clear of other topics |
| Format panel › Canvas | Custom Themes | 自定义风格 | Right panel, nothing selected | few | occasional | PRO | few+occasional | **AI** | Customize Style… |
| Marker panel | Marker: Tag (7 colour dots), Priority, Task, Flag, Star, People, Symbols … + Show Legend | 标记：标签 / 优先级 / 任务 … / 显示图例 | Right panel, smiley | many | occasional | D, P | many+occasional | **CODE (P)** | our own drawings; tag markers round-trip in .xmind |
| Marker panel | Sticker | 贴纸 | Right panel, smiley | few | occasional | P | few+occasional | **CODE (P)** | emoji pictures |
| Marker panel | Illustration | 插画 | Right panel, smiley | few | occasional | P | few+occasional | **CODE (P)** | large emoji pictures (Xmind's packs are its artwork) |
| Marker panel | New Group (custom marker group) | 新建分组 | Right panel, smiley | few | occasional | P | few+occasional | **CODE (P)** | name + emoji markers, kept on this computer, deletable |
| Settings | General: profile, Appearance, Language | 常规：外观、语言 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** | Language switch: Automatic / English / 简体中文 |
| Settings | General: Toolbar Button Effect (Glass / Blur) | 工具栏按钮效果 | Xmind › Settings (Cmd+,) | few | occasional | P | few+occasional | **CODE (P)** | top bar and status bar look |
| Settings | General: Week Starts On | 一周开始于 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** | calendar grid |
| Settings | General: Check Spelling While Typing | 键入时检查拼写 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** | topic editor, notes, AI boxes |
| Settings | General: Launch Quick Entry at Login | 进入系统后启动快捷输入 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **REMOVED** | a web app can't start with the computer (non-network); Quick Entry itself stays in the app menu |
| Window menu | Minimize / Bring All to Front | 最小化 / 前置全部窗口 | Window | few | occasional |  | few+occasional | **REMOVED** | the page can't minimize or reorder system windows (non-network) |
| Settings | General: Send Usage Statistics | 自动发送使用统计 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **REMOVED** | sending usage statistics needs a server; nothing is sent |
| Settings | Editor: Default Zoom | 默认缩放级别 | Xmind › Settings (Cmd+,) | few | occasional | P | few+occasional | **CODE (P)** | Fit Map or 50–200% when a map opens |
| Settings | Editor: Use Last Skeleton and Color Theme | 使用上次的骨架和配色方案 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** | new blank maps take the last structure, theme and palette |
| Settings | Editor: Always Show Smart Guides | 始终显示智能辅助线 | Xmind › Settings (Cmd+,) | few | occasional | C | few+occasional | **CODE (C)** | alignment guides + snapping while moving a floating topic |
| Settings | Editor: Default CJK Font | 默认中日韩字体 | Xmind › Settings (Cmd+,) | few | occasional | P | few+occasional | **CODE (P)** |  |
| Settings | Editor: Show Floating Toolbar, Show Add Topic Button | 选中主题时：显示浮动工具栏 / 显示添加主题按钮 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** |  |
| Settings | Calendar: Base Calendar, month grid, Working Days, Exceptions (+) | 日历：基础日历 / 月历 / 工作日 / 例外 | Xmind › Settings (Cmd+,) | few | occasional | P | few+occasional | **CODE (P)** | kept on this computer; used when AI plans task dates (Insert › Task) |
| Settings | Share: Email | 分享：邮箱 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **LOCAL** | mail app |
| Settings | Share: Evernote | 分享：印象笔记 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **REMOVED** | needs an online Evernote account; Settings › Share keeps Email (opens your own mail app) |
| Settings | Shortcuts: filter, search, Reset All, editable keys | 快捷键：筛选 / 搜索 / 全部重设 / 可编辑按键 | Xmind › Settings (Cmd+,) | few | occasional |  | few+occasional | **CODE** | rebinding works on the next key press, is saved, detects conflicts, and menus show the new key |
| Window menu | Window menu: Zoom, Home, open files | 窗口 | Menu bar, between View and Help | few | occasional |  | few+occasional | **CODE** | Zoom toggles full screen; the list switches between open files; Minimize and Bring All to Front removed (row above) |
| Home | Menu button (browser tab only) | 菜单 | Home header (Xmind keeps the system menu bar) | few | occasional |  | few+occasional | **CODE** | in a browser tab Home covers the in-window menu bar, so a ☰ opens the same menus; hidden in the installed Mac app |
| Cloud | Share links, collaboration, comments, presence | 分享链接 / 协作 | account / cloud | few | occasional |  | few+occasional | **REMOVED** | need a server and other people |
| Cloud | Xmind Cloud sync / All Maps | 云同步 | account / cloud | few | occasional |  | few+occasional | **LOCAL** | local library in IndexedDB + real .xmind files |
| Cloud | AI credits / sign-in for AI | AI 点数 / 登录 | account / cloud | few | occasional |  | few+occasional | **LOCAL** | none: runs on the person's Claude plan |

## 8. Counts

| Quadrant | Controls | CODE | AI | LOCAL | NO | REMOVED | GAP |
|---|---|---|---|---|---|---|---|
| many+frequent | 35 | 35 | 0 | 0 | 0 | 0 | 0 |
| many+occasional | 41 | 36 | 2 | 1 | 0 | 2 | 0 |
| few+frequent | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| few+occasional | 74 | 54 | 5 | 9 | 0 | 6 | 0 |
| **Total** | 150 | 125 | 7 | 10 | 0 | 8 | 0 |

Many + frequent controls are all code. Most occasional and few-user controls are code too, because they were hand-built before the rule changed (kept, per the rule) or pass the filter (pickers you must see, continuous manipulation, exact file output, live modes). Work done after the rule went to AI (Task, Unify Sibling Topic Length, Customize Style, Map Refine, Reorganize) or to a local equivalent (Gantt Chart, Navigation Panel, Attachment, Audio Note, File Cache, Share, Set File Password).

## 9. Gaps and limits

- GAP count is 0. Networked controls are REMOVED from the interface (owner rule 2026-11-30, p24): Upgrade, Help › Sign In, Help › News, Help › Feedback, Settings › General › Send Usage Statistics, Settings › Share › Evernote, share links / collaboration. Controls that cannot work for a non-network reason are removed too (owner rule 2026-11-30, p25): Launch Quick Entry at Login, Window › Minimize, Window › Bring All to Front. Nothing is shown disabled.
- Stated limits: Set File Password writes an encrypted copy in our own format (AES-256-GCM with a PBKDF2 key); only this app opens it, and the dialog says Xmind can't. Free-position offsets, end arrows, notes-under-topic and the other new display options live in this app's storage and backups but are not written into .xmind files. Palettes, fonts, stickers and illustrations are our own, not Xmind's artwork.
- Not verified in the real installed window: the native Mac menu bar (tested with a stubbed desktop API only).

## 10. Files and migration

Open: .xmind (both content.json and legacy content.xml, every sheet), FreeMind .mm, OPML, Markdown, Word .docx, TextBundle, plain text, our JSON backup, our encrypted copy (with its password). Save: back to the same .xmind (unknown fields and attachments kept, clean round trip), Save As, Export PNG, JPEG, SVG, PDF, Markdown, Word, Excel, PowerPoint (Pitch), OPML, TextBundle, Excel (Task), Calendar (Task), FreeMind, plain text, JSON backup. Imported content is sanitized by field type at every entry point.

## Quadrant-one test matrix (independent QA, 2026-11-30)

Every many+frequent control, tested with real mouse and keyboard by `qa-bench-xmind/t/q5_matrix.mjs` in two full runs: **Mac ⌘ / en-US / light** and **Windows Ctrl / zh-CN / dark**. Cases: empty map (central topic only), normal map, large map (1,001 topics imported from Markdown), multi-selection where it applies, undo and redo after every change, page reload, and a .xmind save → reopen of a map carrying one change from every control. Chinese IME (Enter during composition) checked in topic text, note, label, title, Outliner, AI prompt, command bar and On Demand hint (q1, q2, q5). Typing into a topic, selection, drag/re-parent and panning were not in quadrant one although they are the most frequent actions of all; they are added below.

| Control (FEATURES.md row) | Entries tested | Cases | Checks | Result | Bug found |
|---|---|---|---|---|---|
| Home: Recents | Ctrl Shift+Mod+H shows Recents, thumbnails, ⌘ Shift+Mod+H shows Recents |  | 4 | PASS |  |
| Home: Open Local File | Home sidebar |  | 2 | PASS | P2 fixed: a multi-sheet .xmind opened on its last sheet (p20) |
| Home: New Map tile | opens Choose a Template |  | 2 | PASS |  |
| Home: Choose a Template sheet | Cancel, double-click card, pick + Create |  | 6 | PASS |  |
| Window: "Edited" under the file name | after an edit |  | 2 | PASS |  |
| Toolbar: Relationship | Ctrl Shift+Mod+R, Insert › Relationship, floating toolbar, toolbar, ⌘ Shift+Mod+R | large, large:redo, large:undo, normal, normal:redo, normal:undo | 48 | PASS |  |
| Toolbar: Summary | Ctrl Mod+], Insert › Summary, toolbar, toolbar multi, ⌘ Mod+] | large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 48 | PASS |  |
| Toolbar: Boundary | Ctrl Shift+Mod+B, Insert › Boundary, toolbar, toolbar multi, ⌘ Shift+Mod+B | large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 48 | PASS |  |
| Toolbar: Marker / Sticker / Illustration panel | click marker, floating toolbar Marker/Sticker, multi, redo, smiley opens panel, undo | empty, large, normal | 28 | PASS |  |
| Toolbar: Format panel toggle | Ctrl Mod+Alt+I, View › Format Panel, top-right button, ⌘ Mod+Alt+I |  | 6 | PASS |  |
| Toolbar: Home button + file title | Home button, title IME, title rename |  | 6 | PASS |  |
| Floating toolbar: Relationship | Ctrl Shift+Mod+R, Insert › Relationship, floating toolbar, toolbar, ⌘ Shift+Mod+R | large, large:redo, large:undo, normal, normal:redo, normal:undo | 48 | PASS |  |
| Floating toolbar: Note | + ▾ › Note, Ctrl Shift+Mod+N, IME, Insert › Note, context Insert › Note, floating toolbar Note, ⌘ Shift+Mod+N | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 92 | PASS |  |
| Floating toolbar: Round + buttons | Ctrl Mod+Enter (parent), Ctrl Shift+Enter, Enter, Insert key, Insert › Floating Topic, Insert › Parent Topic, Insert › Subtopic, Insert › Topic After, Insert › Topic Before, Tab, double-click canvas (floating), round + below, round + button, ⌘ Mod+Enter (parent), ⌘ Shift+Enter | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 186 | PASS |  |
| Status bar: Sheet tabs + New Sheet | + button, Ctrl Mod+Alt+N, Insert › New Sheet, click tab, context Delete, double-click rename, ⌘ Mod+Alt+N | normal | 12 | PASS after fix | P2 fixed: double-clicking a non-current sheet tab only switched sheets (rename box wiped by the re-render); verified after the fix (p20 §10) |
| Status bar: Topics selected / total | multi, status pill | empty, large, normal | 8 | PASS |  |
| Status bar: Zoom | % (actual size), Ctrl Mod+-, Ctrl Mod+0, Ctrl Mod+=, Fit, View › Fit Map, View › Zoom In, View › Zoom Out, status +, status −, ⌘ Mod+-, ⌘ Mod+0, ⌘ Mod+= | empty, large, normal | 60 | PASS |  |
| Status bar: Outliner switch | Ctrl Shift+Mod+M, Ctrl Shift+Mod+M back, Enter adds a row in Outliner, View › Mind Map, View › Outliner, status button, ⌘ Shift+Mod+M, ⌘ Shift+Mod+M back | empty, large, normal | 36 | PASS | P1 fixed: Shift+Cmd/Ctrl+M did not switch back from the Outliner (p20) |
| Context menus: Topic menu | right-click entries are listed in the rows below | | | covered | |
| File: Quick New / New Blank Map | Ctrl Mod+N, File menu, ⌘ Mod+N |  | 4 | PASS |  |
| File: New… | Ctrl Shift+Mod+N, opens Choose a Template, ⌘ Shift+Mod+N |  | 4 | PASS | P2 fixed: Esc left Choose a Template open over the editor and blocked the menus (p20 §14) |
| File: Open Local File… | Ctrl Mod+O, File › Open Local File…, ⌘ Mod+O |  | 4 | PASS | P2 fixed: same (first sheet now) |
| File: Save | Ctrl Mod+S writes .xmind, File › Save, ⌘ Mod+S writes .xmind |  | 4 | PASS |  |
| Edit: Undo / Redo | Ctrl Ctrl+Y to top, Ctrl Mod+Z to bottom, Edit › Redo, Edit › Undo, toolbar Redo, toolbar Undo, ⌘ Mod+Z to bottom, ⌘ Shift+Cmd+Z to top | large | 12 | PASS |  |
| Edit: Cut / Copy / Paste / Duplicate | Ctrl Mod+C, Mod+V, Ctrl Mod+D, Ctrl Mod+X, Ctrl Mod+X multi, Edit menu Copy+Paste, context Cut, context Duplicate, ⌘ Mod+C, Mod+V, ⌘ Mod+D, ⌘ Mod+X, ⌘ Mod+X multi | empty, empty:redo, empty:undo, large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 82 | PASS (⌘); Ctrl clipboard keys not testable here | Windows run: Ctrl+C/X/V are browser clipboard events that Chrome on this Mac host only fires for ⌘; Edit-menu and context-menu entries pass in the Windows run; the app listens to the native copy/cut/paste events, so real Windows is expected to work |
| Edit: Delete / Delete Single Topic | Backspace, Ctrl Mod+Backspace (single), Delete key, Edit › Delete, context › Delete, context › Delete Single Topic, ⌘ Mod+Backspace (single) | large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 84 | PASS |  |
| Edit: Fold Subtopic / Fold All Sub-Branches | Ctrl Mod+/, Ctrl Mod+/ multi, Ctrl Mod+Alt+/, Edit › Fold Subtopic, context Fold Subtopic, fold dot click, ⌘ Mod+/, ⌘ Mod+/ multi, ⌘ Mod+Alt+/ | large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 66 | PASS | P1 fixed: fold button invisible on hover and covered by the round + when selected (p20 §8) |
| Insert: Subtopic / Topic After / Before / Parent / Floating | Ctrl Mod+Enter (parent), Ctrl Shift+Enter, Enter, Insert key, Insert › Floating Topic, Insert › Parent Topic, Insert › Subtopic, Insert › Topic After, Insert › Topic Before, Tab, double-click canvas (floating), round + below, round + button, ⌘ Mod+Enter (parent), ⌘ Shift+Enter | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 186 | PASS |  |
| Insert: Callout / Relationship / Summary / Boundary | Ctrl Alt+Enter, Insert › Callout, toolbar Callout, ⌘ Alt+Enter | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 54 | PASS |  |
| Insert: Note / Label / Link | + ▾ › Note, Ctrl Mod+K, Ctrl Shift+Mod+L, Ctrl Shift+Mod+N, IME, Insert › Label, Insert › Link › Webpage, Insert › Note, context Insert › Note, floating toolbar Note, toolbar Label, ⌘ Mod+K, ⌘ Shift+Mod+L, ⌘ Shift+Mod+N | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 184 | PASS |  |
| View: Mind Map / Outliner | Ctrl Shift+Mod+M, Ctrl Shift+Mod+M back, Enter adds a row in Outliner, View › Mind Map, View › Outliner, status button, ⌘ Shift+Mod+M, ⌘ Shift+Mod+M back | empty, large, normal | 36 | PASS | P1 fixed: Shift+Cmd/Ctrl+M did not switch back from the Outliner (p20) |
| View: Zoom In / Out / Actual Size / Fit Map | % (actual size), Ctrl Mod+-, Ctrl Mod+0, Ctrl Mod+=, Fit, View › Fit Map, View › Zoom In, View › Zoom Out, status +, status −, ⌘ Mod+-, ⌘ Mod+0, ⌘ Mod+= | empty, large, normal | 60 | PASS |  |
| Style: Shape | shape button, shape multi | empty, empty:redo, empty:undo, large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 30 | PASS |  |
| Style: Fill | swatch, swatch multi | empty, empty:redo, empty:undo, large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 30 | PASS |  |
| Style: Text | Ctrl Mod+B, Ctrl Mod+B multi, Ctrl Mod+I, Ctrl Mod+U, Ctrl Shift+Mod+., font select, panel Bold, size L, text colour, ⌘ Mod+B, ⌘ Mod+B multi, ⌘ Mod+I, ⌘ Mod+U, ⌘ Shift+Mod+. | empty, empty:redo, empty:undo, large, large+multi, large:redo, large:undo, normal, normal+multi, normal:redo, normal:undo | 156 | PASS |  |
| ADDED (everyday, missing from quadrant one): typing into a topic | F2, IME, Space, double-click, type-to-replace | empty, empty:redo, empty:undo, large, large:redo, large:undo, normal, normal:redo, normal:undo | 74 | PASS |  |
| ADDED: select / multi-select / arrows | Ctrl Ctrl+click, Ctrl Mod+A, Ctrl Shift+click, arrow keys, click, ⌘ Cmd+click, ⌘ Mod+A, ⌘ Shift+click | empty, large, normal | 25 | PASS (⌘); Ctrl+click not testable here | On this Mac host Ctrl+click is a right-click, so the Windows run could not multi-select with Ctrl+click (Shift+click passes; ⌘+click passes in the Mac run) |
| ADDED: drag to re-parent / reorder, Alt+arrows | Ctrl Alt+Down, Ctrl Alt+Up, drag onto another topic, drag re-parents, ⌘ Alt+Down, ⌘ Alt+Up | large, large:redo, large:undo, normal, normal:redo, normal:undo | 38 | PASS |  |
| ADDED: pan the canvas | drag blank canvas, scroll wheel | normal | 4 | PASS |  |
| All rows: save-reload | bounds, col, fills, labels, links, n, notes, rels, shapes, snapshot, sums, txt | reload | 24 | PASS after fix | P1 fixed: an edit made <0.45 s before the window closed/reloaded was lost (debounced save, no flush) — p20 §12 flushes on pagehide + synchronous rescue copy |
| All rows: .xmind round trip | bounds, col, fills, labels, links, markers, n, notes, rels, shapes, snapshot, sums, txt | reload, xmind | 48 | PASS after fix | P1 fixed: Rectangle / Ellipse / Diamond / Parallelogram / Hexagon / Octagon / Double-Underline shapes were not written to .xmind and came back as default (p20 §11) |

### Round 3 update to quadrant one (builder, 2026-11-30)

Status bar zoom is now Xmind's "100% ▾" menu (the − / + / Fit buttons are gone). Its row in the matrix above is re-tested by `alt-xmind/t/t10_layout.mjs` and by the adapted `q5_matrix` copy in `alt-xmind/qa/` (status − / + entries replaced by the menu's Zoom Out / Zoom In):

| Control | Entries tested | Cases | Result |
|---|---|---|---|
| Status bar: Zoom "100% ▾" | menu › 200%, 50%, Zoom In, Zoom Out, Actual Size, Fit Map; ⌘/Ctrl +, −, 0 | normal, empty (central topic only), large (1,000 topics); Mac ⌘ en-US light and Windows Ctrl zh-CN dark | PASS |

No other quadrant-one control changed in round 3. The new Settings, Calendar, Shortcuts, Pitch and panel controls are few-user / occasional (quadrant four) and are covered by t10.

Quadrant assignment check: four everyday actions were missing from quadrant one and are added above as many + frequent, CODE: typing into a topic (Space / F2 / double-click / type-to-replace), selecting (click, Shift/Cmd-click, arrows, Select All), moving a topic (drag to re-parent or reorder, Alt+arrows) and panning the canvas. Quadrant one is therefore 39 controls, not 35. Also fixed in the same pass (not quadrant one): menu bar Insert › Task now runs through Claude like the topic menu (it was a "not available" toast), dark-mode text of the map shown at launch, javascript:/data: links from imported Markdown/OPML are dropped, Window menu added, Xmind's English names (New Blank Map, All Subtopics / All Siblings / All Same Level Topics, Move Forward / Move Backward, Topic After / Topic Before), Create Zone ⌥⌘Z, Windows Ctrl+H = Home.

### Round 3 independent re-check (QA, 2026-11-30)

Re-tested with real mouse and keyboard in both setups (Mac ⌘ / en-US / light and Windows Ctrl / zh-CN / dark) after `p21_layout.py` and the QA fix patch `p22_qa.py`:

| Quadrant-one row | What changed in round 3 | Entries / cases re-tested | Result | Bug found |
|---|---|---|---|---|
| Status bar: Zoom / View › Zoom | "100% ▾" menu replaces − / + / Fit | menu 50%, 200%, Zoom In, Zoom Out, Actual Size, Fit Map; ⌘/Ctrl =, −, 0; View menu; empty, normal, 1,001-topic maps (49 checks per setup) | PASS | |
| Outliner switch / View › Mind Map, Outliner | Outliner now hides the Format panel and the centre toolbar becomes Indent / Outdent / + ▾ (p22) | status button, ⇧⌘M / Ctrl+Shift+M both ways, View menu, Enter adds a row, Indent / Outdent buttons (one undo step each, focus stays in the outline), panel restored on return | PASS after fix | Layout miss fixed: Outliner kept the map toolbar and the panel (p22 §4e) |
| Toolbar: Home button + file title; "Edited" | "Edited" / "Saved on this device" moved under the file name (p22) | title rename, title IME, Home button, Edited after an edit | PASS | |
| Toolbar: Format panel toggle | — | button, ⌥⌘I / Ctrl+Alt+I, View › Format Panel | PASS | |
| Save-reload / .xmind round trip (all quadrant-one edits) | — | reload + save → reopen | PASS | |
| Style › Shape / Fill / Text (panel) | Width moved after Shape; Colored Branch gained its Color row (p22) | Color row: open, pick, one undo step, undo exact | PASS after fix | P1 fixed: after flipping a panel switch or picking from a panel drop-down, ⌘Z / Ctrl+Z did nothing (focus stayed on the control) (p22 §1) |

Not quadrant one, also re-checked: Balanced Map / Compact Map switches (one undo step, undo and redo exact after the fix, reload); Color row and CJK Font on the Canvas tab; Tag markers (7 dots, first group, multi-selection, kept in the .xmind round trip); Settings › General (Toolbar Button Effect, Week Starts On, Spell Check; Launch Quick Entry and Usage Statistics disabled, with the reason shown); Settings › Editor (Default Zoom, Use Last Skeleton and Color Theme, Default CJK Font, Show Floating Toolbar now an Always / Never drop-down); Settings › Calendar (base calendar, working days, exceptions in the month grid); Settings › Shortcuts (search with IME, conflicts, rebinding, menus show the new key, kept after reload, Reset All, poisoned stored bindings); Pitch (⌥⌘P, arrows, Shift+arrows, Space, A, Esc, full screen, 1,001-topic map, dimmed topics restored). Fixed in p22: a rebound command still answered to its old key when File › New… shared it (⇧⌘N); bare keys (Tab, letters) can no longer be bound, and are dropped from stored bindings.

QA p23 (2026-11-30): the Canvas tab now shows exactly Xmind's sections in Xmind's order (structure card, Color Theme, Background Color, Global Font, Branch Line Width, Colored Branch + Color, Map Style, Topic Display, Relationship, Advanced Options, CJK Font, Customize Style). Nothing was removed: the map-wide branch line shape moved to Style › Branch for the central topic, Spacing to Advanced Options, the dot grid to Settings › Editor (already there). Balanced Map off is saved in .xmind as Xmind's unbalanced map (right-number = all main topics) and read back; an invalid Calendar exception date now says so. Branch line shapes (map-wide and per topic) are still not written into .xmind (stated limit).

**Rule (owner, 2026-11-30, followed from now on):** a control that cannot work — for a network reason or any other — is removed from the interface (a FEATURES.md row marked REMOVED keeps the inventory at 100%), unless the owner asks for it to be built; nothing is ever shown disabled. Context-dependent disabling (e.g. Group Floating Topics into Zone with no floating topic selected) stays, as in Xmind. p25: Insert › Attachment is now built (CODE).

**.xmind files and the real Xmind (p26, after the maintainer's check in Xmind 26.05):** a file saved here declares Xmind's current structure (metadata.json: dataStructureVersion 3, layoutEngineVersion 5, creator "Xmind AI Alt"), gets a new sheet revisionId on every save and a Thumbnails/thumbnail.png, so Xmind no longer warns "created with an older version". A file that came from Xmind keeps its own metadata values and its sheet fields (theme, zones, arrangeableLayerOrder, root extensions, titleUnedited…) on re-save; revisionId and the thumbnail are renewed, as Xmind does. Fixture test: a genuine Xmind 26.05 file opened, edited, saved and reopened (qa/q10_realxmind.mjs).
