
### Round 3 update to quadrant one (builder, 2026-11-30)

Status bar zoom is now Xmind's "100% ▾" menu (the − / + / Fit buttons are gone). Its row in the matrix above is re-tested by `alt-xmind/t/t10_layout.mjs` and by the adapted `q5_matrix` copy in `alt-xmind/qa/` (status − / + entries replaced by the menu's Zoom Out / Zoom In):

| Control | Entries tested | Cases | Result |
|---|---|---|---|
| Status bar: Zoom "100% ▾" | menu › 200%, 50%, Zoom In, Zoom Out, Actual Size, Fit Map; ⌘/Ctrl +, −, 0 | normal, empty (central topic only), large (1,000 topics); Mac ⌘ en-US light and Windows Ctrl zh-CN dark | PASS |

No other quadrant-one control changed in round 3. The new Settings, Calendar, Shortcuts, Pitch and panel controls are few-user / occasional (quadrant four) and are covered by t10.
