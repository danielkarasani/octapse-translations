# Glossary: Chinese, Simplified (`zh-Hans`)

Mainland usage. Written to sound like good current mainland software: short, plain, calm.

## Conventions
- Form of address: "你", never "您" (current mainland productivity apps use "你"). Leave the pronoun out where Chinese reads naturally without it ("写下第一条笔记", not "你可以写下你的第一条笔记"). Buttons are short verbs or verb + object: "保存", "移到文件夹", "删除", "取消"; never "确定" for an action that has a name.
- Quotation marks: “…” (full-width curly double quotes) around names and titles, as mainland software does: 无法打开“{name}”. Nested quotes: ‘…’. Not 「」 or 《》 (book-title marks 《》 only for real book or work titles, which the app does not have).
- Punctuation: full-width in Chinese sentences: ，。、；：？（）……, and the dash ——. Ellipsis "…" at the end of a menu item or progress text ("正在加载…") stays the single character … as in the source, following mainland desktop software. Half-width punctuation stays inside code, Markdown syntax, file names, URLs, keys and placeholders' surroundings that are not Chinese prose. No exclamation marks.
- A colon before an error or a detail is full-width: 无法重新扫描：{message}. A list separator in the source such as " · " stays as given.
- Spacing: one half-width space between Chinese characters and Latin letters or numbers (and placeholders that stand for them): "同步到 WebDAV 服务器", "{count} 条笔记", "按 Ctrl + K". No space between Chinese and full-width punctuation, and no space between a number and %, °. No space is added inside a placeholder or around `#tag`, `[[…]]`, `@due(…)` when they touch full-width punctuation.
- Measure words with counts: 笔记 "{count} 条笔记", 任务 "{count} 个任务", 文件 "{count} 个文件", 文件夹 "{count} 个文件夹", 标签 "{count} 个标签", 笔记库 "{count} 个笔记库", 天 "{count} 天", 项 for items in general "{count} 项".
- Plurals: Chinese has only the CLDR form "other". Keep every key (plain, `.one`, `.other`, …) and translate each naturally; `.one` texts may say "1 条笔记".
- Capitalisation does not apply. Latin product and protocol names stay as written: Octapse, Markdown, WebDAV, Nextcloud, Obsidian, Logseq, Notion, PDF, CSV, ZIP.
- "Octapse" and its claim stay English. Markdown the user types stays as is: `[[…]]`, `#tag`, `@due(…)`, `- [ ]`. Keyboard keys stay as labelled: Ctrl, Shift, Alt, Enter, Esc, Tab, F11.
- Menu labels of other apps (export options of Joplin, Bear, …) stay as those apps show them; where the app has no Chinese label, keep its English label.
- Never transliterate; translate the meaning.

## Terms
| English | Chinese | Note |
|---|---|---|
| Vault | 笔记库 | The folder that holds the notes. Not 保险库, not 仓库. Counted with 个. |
| Note | 笔记 | Counted with 条: "1 条笔记". "New note" = 新建笔记. |
| Backlink | 反向链接 | Panel title "反向链接". |
| Link | 链接 | The `[[link]]`. Verb 链接到; "unlinked mention" = 未链接的提及. |
| Embed | 嵌入 | Verb and noun; the shown thing 嵌入内容. |
| Tag | 标签 | |
| Mention | 提及 | |
| Task | 任务 | Counted with 个. |
| Due date | 截止日期 | "due" = 到期; "overdue" = 已逾期; "due today" = 今天到期. |
| Capture | 速记 | Verb and noun: "速记一下", "速记" field. Not 捕获, not 抓取. |
| Inbox | 收集箱 | Where captured items wait. Not 收件箱 (that is e-mail). |
| Daily note | 日记 | The note for one day. |
| Today | 今天 | The view: "今天". |
| Planner | 日程 | The view that places tasks on days and hours; verb 安排. |
| Reminder | 提醒 | |
| Kanban board | 看板 | Columns 待办, 进行中, 已完成. Card 卡片, column 列. |
| Eisenhower matrix | 四象限 | Boxes by 紧急 / 重要. Full name 艾森豪威尔矩阵 only where the method must be named. |
| Canvas | 画布 | |
| Whiteboard | 白板 | |
| Mind map | 思维导图 | |
| Graph | 关系图谱 | The picture of linked notes. |
| Ink | 手写 | Handwriting and drawing; pen 笔, eraser 橡皮擦. |
| Template | 模板 | |
| Module | 模块 | Switched on in 设置. |
| Sync | 同步 | Verb and noun. |
| Backup | 备份 | Verb and noun. |
| Snapshot | 快照 | |
| Search | 搜索 | Button 搜索. |
| Command palette | 命令面板 | Short "palette" = 命令面板 too. |
| Quick switcher | 快速切换 | |
| Focus | 专注 | Mode 专注模式. |

## Other words the app uses
| English | Chinese | Note |
|---|---|---|
| Settings | 设置 | |
| Folder / subfolder | 文件夹 / 子文件夹 | |
| File | 文件 | |
| Attachment | 附件 | |
| Delete | 删除 | "Remove" from a list = 移除. |
| Trash | 回收站 | "Move to trash" = 移到回收站. |
| Cancel | 取消 | |
| Undo / Redo | 撤销 / 重做 | |
| Restore | 恢复 | For backups, snapshots, the trash. |
| Rename | 重命名 | |
| Export / Import | 导出 / 导入 | |
| Index / Rescan | 索引 / 重新扫描 | "Rebuild the index" = 重建索引. |
| Start page | 首页 | |
| Pin / Unpin | 固定 / 取消固定 | "Pinned" = 已固定. |
| Recent | 最近 | |
| Tutorial / Hint | 教程 / 提示 | |
| Sidebar / Panel / Pane / Tab | 侧边栏 / 面板 / 窗格 / 标签页 | Tab is 标签页, never 标签 (that is Tag). |
| Editor / Reading view | 编辑器 / 阅读视图 | |
| Heading / Outline | 标题 / 大纲 | |
| Callout | 标注块 | |
| Table / Column / Row | 表格 / 列 / 行 | |
| Formula / Maths | 公式 / 数学公式 | |
| Ranking | 排名 | "Rank these notes" = 给这些笔记排名. |
| Priority | 优先级 | |
| Repeat / Recurring | 重复 | |
| Filter / Sort | 筛选 / 排序 | |
| Conflict | 冲突 | |
| Preview | 预览 | |
| Theme / Accent colour | 主题 / 强调色 | |
| Front matter / Properties | Front Matter / 属性 | |
| Alias | 别名 | |
| Device / Phone / Tablet | 设备 / 手机 / 平板 | |
| Replace / Exact / Regular expression | 替换 / 精确 / 正则表达式 | Search and replace. |
| Damaged / Doesn’t match its check | 已损坏 / 校验不符 | |
| Order (folder order) | 顺序 | By hand 手动, Sorted 自动排序; order file 排序文件. |
| Outgoing links / Linked | 出链 / 已链接 | |
| Upcoming / Agenda | 即将到来 / 议程 | |
| Split side by side / stacked | 左右分屏 / 上下分屏 | |
| Tick box | 复选框 | |
| Markdown source / Live preview | Markdown 源码 / 实时预览 | |
| Note (callout type) / Comment | 备注 / 注释 | 备注 keeps the callout apart from 笔记. |
| Tier (ranking) | 档位 | Top 首选, Good 不错, Maybe 待定, Not now 暂不; take back 撤回. |
| Estimate | 预估时长 | Task duration. |
| Conflicted copy / Slash menu | 冲突副本 / 斜杠菜单 | |
| Tap / Click | 点按 / 点击 | |
| Welcome screen | 欢迎页 | |
| Footnote / Header row | 脚注 / 表头行 | |
