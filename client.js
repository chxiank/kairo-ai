/* 开罗AI · Kairo AI Office — browser half.
 * A zero-build React module: a floating pixel office in `shell.overlay`, plus a
 * compact header button that opens the office on the current session's project.
 */
window.__ModuleLoader__.load({
  id: '@local/kairo-ai',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, useCallback } = React;

    const NS = 'kairo-ai';
    const PREFS_KEY = 'kairo-ai:prefs-v1';
    const SEEN_KEY = 'kairo-ai:seen-v1';
    const OVERLAY_Z = 1700;

    const DICT = {
      zh: {
        lang: 'zh',
        appTitle: '开罗AI',
        appSubtitle: 'AI 办公室 · 今天也在认真营业',
        loading: '正在布置办公室…',
        offline: '暂时联系不上办公室',
        live: '实时同步中',
        retry: '再试一次',
        noProject: '还没有可以观察的项目',
        noProjectHint: '先去和一个 Agent 聊两句吧。',
        project: '项目',
        pause: '歇业',
        resume: '继续营业',
        pausedBanner: '办公室歇业中 · 动画暂停，消息照常记录',
        pausedShort: '歇业中',
        speed: '演出节奏',
        speedSlow: '慢悠悠',
        speedNormal: '正好',
        speedFast: '赶工',
        showOnlyWorking: '只看干活中的',
        showEveryone: '显示待命中',
        replay: '回放互动',
        soundOn: '音效：开',
        soundOff: '音效：关',
        queue: '待演 {n} 段',
        queueEmpty: '镜头跟上啦',
        openOffice: '打开开罗AI办公室',
        open: '展开',
        close: '收起',
        expand: '铺满屏幕',
        restore: '恢复小窗',
        rootName: '店长',
        helperName: '新同事',
        roleManager: '总负责人',
        roleScout: '调研员',
        roleCoder: '工程师',
        roleTester: '质检员',
        roleDesigner: '设计师',
        roleWriter: '文书',
        rolePlanner: '调度员',
        roleHelper: '多面手',
        deptScout: '洞察署',
        deptCoder: '工程署',
        deptTester: '质检署',
        deptDesigner: '设计署',
        deptWriter: '文墨署',
        deptPlanner: '统筹署',
        deptHelper: '百事署',
        'bubble.thinking': '托腮思考中…',
        'bubble.reading': '阅读任务中…',
        'bubble.readingInbox': '收到新消息…',
        'bubble.idle': '喝茶看报，等你吩咐',
        'bubble.waiting': '待命中，喝口咖啡',
        'bubble.done': '报告已交付，待命中',
        'bubble.error': '遇到麻烦了…',
        'bubble.toolError': '工具出了点状况…',
        'bubble.unknown': '忙忙碌碌中…',
        'tool.edit': '改稿搬砖中…',
        'tool.read': '翻资料中…',
        'tool.search': '翻箱倒柜找线索…',
        'tool.shell': '做实验跑命令中…',
        'tool.web': '出门查情报中…',
        'tool.spawn': '招募新同事中…',
        'tool.message': '写纸条串门中…',
        'tool.workflow': '调度流水线中…',
        'tool.skill': '研读秘籍中…',
        'tool.plan': '更新小白板中…',
        'tool.image': '端详图纸中…',
        'tool.other': '摆弄「{tool}」中…',
        'say.assignStart': '有新委托！交给你啦',
        'say.assignArrive': '收到！马上开工',
        'say.reportStart': '报告写好啦，这就去汇报！',
        'say.reportArrive': '报告收到！干得漂亮',
        'say.chatStart': '嘿，聊两句～',
        'say.chatArrive': '原来如此，记下啦！',
        'move.assign': '委托单',
        'move.report': '报告',
        'move.chat': '悄悄话',
        'stamp.assign': '收到！',
        'stamp.report': '已阅！',
        'stamp.chat': '明白～',
        feedTitle: '今日快报',
        feedEmpty: '办公室静悄悄，等你发号施令。',
        'feed.tool': '{agent}：{action} — {detail}',
        'feed.assign': '{agent} 派工给 {target}：{detail}',
        'feed.report': '{agent} 向 {target} 递交报告：{detail}',
        'feed.chat': '{agent} 找 {target} 聊天：{detail}',
        dossierTitle: '员工观察窗',
        dossierHover: '悬停预览',
        dossierPinned: '已盯住',
        dossierRoot: '店长本人',
        actionNow: '此刻在忙',
        currentTask: '当前任务',
        noTask: '还没有留下任务说明',
        recent: '最近动静',
        noRecent: '这里还很安静',
        metricTools: '工具',
        metricEdits: '改动',
        metricSearches: '查找',
        metricCommands: '命令',
        metricMessages: '传话',
        metricSpawns: '招募',
        backToManager: '回到店长',
        clickToFollow: '点一下小人，可以盯住他',
        hoverToPreview: '把鼠标停在气泡上，能看到具体在忙什么',
        detailLabel: '具体动作',
        pauseTitle: '暂停/继续动画演出（消息仍会实时记录）',
        statusRunning: '干活中',
        statusIdle: '待命中',
        statusDone: '已交付',
        statusError: '卡住了',
        statusCancelled: '已取消',
        noneWorking: '小伙伴们正在待命，暂时没人忙活',
        recruitEmpty: '等第一位小伙伴来报到…',
        recruitHint: '子agent一开工，就会搬着小桌子出现在这里',
        idleHiddenHint: '点下方「显示待命中」，就能看到在岗的小伙伴',
        workingSummary: '在岗 {active} / 共 {total} 位',
        elapsedSec: '{s} 秒',
        elapsedMin: '{m} 分 {s} 秒',
        elapsedHour: '{h} 小时 {m} 分',
        taskLabel: '任务',
        hoverHint: '悬停气泡看详情 · 点小人盯住他',
        detailTool: '工具：{tool}',
        detailToolNone: '还没开始用工具',
        followAgent: '盯住 {name}',
        unfollowAgent: '不再盯住',
        errorPrefix: '办公室出了点小状况',
        rootTaskEmpty: '等待你的下一句话',
        moreAgents: '+{n} 位外勤',
        orgTitle: '今日团队树',
        orgLegend: '{teams} 个小组 · {people} 位伙伴 · 最深 L{levels}',
        orgSingle: '1 位伙伴 · 最深 L{levels}',
        teamDirect: '店长直辖',
        teamReportsTo: '向 {name} 汇报',
        teamLevel: 'L{n}',
        teamLead: '带队 {n} 人',
        chainTitle: '汇报链',
        chainRootMeta: '统管 {n} 位伙伴 · 最深 L{levels}',
        chainRootEmpty: '等新伙伴来报到，一起把事做好',
        chainMeta: '直属上级：{parent} · 第 {depth} 层',
        chainLead: '带着 {n} 位伙伴一起干',
        hoverRank: '第 {depth} 层 · 向 {parent} 汇报',
        hoverRootRank: '办公室主理人 · 大家向你汇报',
        followMode: '跟随对话',
        fixedMode: '固定项目',
        followSwitchTitle: '跟随当前对话：换一个对话，办公室也会自动跟过去',
        fixedSwitchTitle: '固定一个项目：办公室停在这里，不随对话切换',
        followWaitingTitle: '还没找到你正在看的对话',
        followWaitingHint: '打开一个对话，办公室就会自动跟过去；也可以切到「固定项目」。',
        followSynced: '办公室跟着当前对话走',
        fixedSynced: '办公室固定在所选项目',
        missionLabel: '收到的小委托',
        missionFallback: '把今天的小事认真办好',
        meaningTitle: '这件事的意义',
        meaningHint: '看懂了为什么做，再来看具体命令',
        commandLabel: '具体命令',
        journalOpen: '工作手账',
        journalOpenTitle: '双击小人，翻看他的工作手账',
        journalFor: '{name}的工作手账',
        journalSubtitle: '每一条命令背后，都有一点小心思',
        journalLoading: '正在翻开手账…',
        journalError: '手账暂时翻不开',
        journalRetry: '重新翻翻',
        journalRefresh: '刷新手账',
        journalClose: '合上手账',
        journalOmitted: '更早的 {n} 件事已收进档案盒',
        journalEmpty: '手账还是空白页，等第一件小事落笔。',
        journalDelegated: '收到的委托',
        journalDelegatedBy: '来自 {name} 的委托',
        journalRootBrief: '店长的今日任务',
        journalNoBrief: '还没有正式的委托便签',
        journalReport: '交付回执',
        journalReportDelivered: '报告已稳稳送到 {name} 手上',
        journalReportOutgoing: '报告已寄出，等对方查收',
        journalReportPending: '还在认真办事，报告尚未交付',
        journalReportUnconfirmed: '暂未查到交付回执',
        journalSummary: '记了 {tools} 件小事 · {ok} 件办妥 · {bad} 件出了小状况',
        journalOlder: '再看 {n} 件更早的事',
        journalResult: '查看这条命令的回执',
        journalDuration: '用时 {d}',
        journalToolPending: '正在做',
        journalToolOk: '办妥了',
        journalToolError: '遇到小状况',
        journalToolIncomplete: '没有等到回执',
        journalToolOrphan: '只有回执的小纸条',
        journalMysteryMessage: '一条悄悄话',
        journalDelivered: '交付回执',
        journalSubagentSettled: '同事送来的汇报',
        journalFromAgent: '同事捎来的话',
        journalAssistantNote: '工作随笔',
        journalYou: '你',
        journalScene: '场景',
        sceneMorning: '🌤 晨光',
        sceneRain: '🌧 雨日',
        sceneSunset: '🌇 落日',
        sceneNight: '🌙 夜灯',
        doubleClickHistory: '双击看工作手账',
        journalAll: '全部',
        journalTools: '工具',
        journalNotes: '对话',
        journalBriefFull: '查看委托全文',
        journalLoadingHint: '正在把做过的每件小事轻轻理好…',
      },
      en: {
        lang: 'en',
        appTitle: 'Kairo AI',
        appSubtitle: 'AI office · open for business',
        loading: 'Setting up the office…',
        offline: 'Can’t reach the office right now',
        live: 'Live sync',
        retry: 'Try again',
        noProject: 'No project to watch yet',
        noProjectHint: 'Start a conversation with an agent first.',
        project: 'Project',
        pause: 'Pause',
        resume: 'Resume',
        pausedBanner: 'Office paused · animations take five, records still arrive',
        pausedShort: 'Paused',
        speed: 'Show pace',
        speedSlow: 'Leisurely',
        speedNormal: 'Just right',
        speedFast: 'Rush',
        showOnlyWorking: 'Only working',
        showEveryone: 'Show everyone',
        replay: 'Replay moves',
        soundOn: 'Sound: on',
        soundOff: 'Sound: off',
        queue: '{n} to play',
        queueEmpty: 'All caught up',
        openOffice: 'Open Kairo AI office',
        open: 'Open',
        close: 'Minimize',
        expand: 'Fill screen',
        restore: 'Restore window',
        rootName: 'Manager',
        helperName: 'New colleague',
        roleManager: 'Team lead',
        roleScout: 'Researcher',
        roleCoder: 'Engineer',
        roleTester: 'QA',
        roleDesigner: 'Designer',
        roleWriter: 'Writer',
        rolePlanner: 'Coordinator',
        roleHelper: 'Generalist',
        deptScout: 'Insight Desk',
        deptCoder: 'Build Desk',
        deptTester: 'Quality Desk',
        deptDesigner: 'Design Desk',
        deptWriter: 'Story Desk',
        deptPlanner: 'Planning Desk',
        deptHelper: 'General Desk',
        'bubble.thinking': 'Thinking it over…',
        'bubble.reading': 'Reading the brief…',
        'bubble.readingInbox': 'New message…',
        'bubble.idle': 'Tea break — at your service',
        'bubble.waiting': 'On standby — coffee break',
        'bubble.done': 'Report delivered — on standby',
        'bubble.error': 'Hit a snag…',
        'bubble.toolError': 'Tool hiccup…',
        'bubble.unknown': 'Busy around the office…',
        'tool.edit': 'Typing away…',
        'tool.read': 'Reading docs…',
        'tool.search': 'Digging for clues…',
        'tool.shell': 'Running experiments…',
        'tool.web': 'Scouting the web…',
        'tool.spawn': 'Recruiting a helper…',
        'tool.message': 'Sending a note…',
        'tool.workflow': 'Running the pipeline…',
        'tool.skill': 'Studying the manual…',
        'tool.plan': 'Updating the board…',
        'tool.image': 'Inspecting a picture…',
        'tool.other': 'Fiddling with {tool}…',
        'say.assignStart': 'New assignment — over to you!',
        'say.assignArrive': 'Got it — starting now!',
        'say.reportStart': 'Report’s ready — off to check in!',
        'say.reportArrive': 'Report received — great work!',
        'say.chatStart': 'Hey — got a sec?',
        'say.chatArrive': 'Got it — thanks for the chat!',
        'move.assign': 'BRIEF',
        'move.report': 'REPORT',
        'move.chat': 'NOTE',
        'stamp.assign': 'GOT IT!',
        'stamp.report': 'READ!',
        'stamp.chat': 'CHEERS',
        feedTitle: 'Office buzz',
        feedEmpty: 'All quiet. Waiting for your next instruction.',
        'feed.tool': '{agent}: {action} — {detail}',
        'feed.assign': '{agent} assigned {target}: {detail}',
        'feed.report': '{agent} handed {target} a report: {detail}',
        'feed.chat': '{agent} dropped by {target}: {detail}',
        dossierTitle: 'Worker watch',
        dossierHover: 'Hover preview',
        dossierPinned: 'Following',
        dossierRoot: 'The manager',
        actionNow: 'Right now',
        currentTask: 'Current task',
        noTask: 'No brief captured yet',
        recent: 'Recent moves',
        noRecent: 'Quiet over here',
        metricTools: 'Tools',
        metricEdits: 'Edits',
        metricSearches: 'Searches',
        metricCommands: 'Commands',
        metricMessages: 'Notes',
        metricSpawns: 'Recruits',
        backToManager: 'Back to manager',
        clickToFollow: 'Click a worker to follow them',
        hoverToPreview: 'Hover a speech bubble to see exactly what they are doing',
        detailLabel: 'Exact action',
        pauseTitle: 'Pause or resume show animation (records keep arriving)',
        statusRunning: 'Working',
        statusIdle: 'Standing by',
        statusDone: 'Delivered',
        statusError: 'Stuck',
        statusCancelled: 'Cancelled',
        noneWorking: 'Everyone is on standby — nobody is busy right now',
        recruitEmpty: 'Waiting for the first teammate…',
        recruitHint: 'Helpers move in here as soon as they start working',
        idleHiddenHint: 'Turn on “Show idle” below to see everyone on the roster',
        workingSummary: '{active} of {total} busy',
        elapsedSec: '{s}s',
        elapsedMin: '{m}m {s}s',
        elapsedHour: '{h}h {m}m',
        taskLabel: 'Task',
        hoverHint: 'Hover a bubble for details · click a worker to follow',
        detailTool: 'Tool: {tool}',
        detailToolNone: 'No tool in hand yet',
        followAgent: 'Follow {name}',
        unfollowAgent: 'Stop following',
        errorPrefix: 'The office hit a small snag',
        rootTaskEmpty: 'Waiting for your next word',
        moreAgents: '+{n} more',
        orgTitle: 'Today’s team tree',
        orgLegend: '{teams} teams · {people} people · deepest L{levels}',
        orgSingle: '1 teammate · deepest L{levels}',
        teamDirect: 'Reports to the manager',
        teamReportsTo: 'Reports to {name}',
        teamLevel: 'L{n}',
        teamLead: 'leads {n}',
        chainTitle: 'Reporting line',
        chainRootMeta: 'Guiding {n} teammates · deepest L{levels}',
        chainRootEmpty: 'Waiting for teammates to join the fun',
        chainMeta: 'Reports to {parent} · level {depth}',
        chainLead: 'guiding {n} teammates',
        hoverRank: 'Level {depth} · reports to {parent}',
        hoverRootRank: 'Office steward · everyone reports here',
        followMode: 'Follow chat',
        fixedMode: 'Pin project',
        followSwitchTitle: 'Follow the current chat: the office moves along when you switch conversations',
        fixedSwitchTitle: 'Pin one project: the office stays right here',
        followWaitingTitle: 'No active conversation in view yet',
        followWaitingHint: 'Open a chat and the office will follow along. You can also switch to a pinned project.',
        followSynced: 'The office is following your current chat',
        fixedSynced: 'The office is pinned to the chosen project',
        missionLabel: 'Little assignment',
        missionFallback: 'Do today’s little tasks with care',
        meaningTitle: 'Why this matters',
        meaningHint: 'See the purpose first, then the exact command',
        commandLabel: 'Exact command',
        journalOpen: 'Work journal',
        journalOpenTitle: 'Double-click a worker to open their work journal',
        journalFor: '{name}’s work journal',
        journalSubtitle: 'Behind every command is a little bit of care',
        journalLoading: 'Opening the journal…',
        journalError: 'Couldn’t open the journal',
        journalRetry: 'Try flipping again',
        journalRefresh: 'Refresh journal',
        journalClose: 'Close journal',
        journalOmitted: '{n} earlier moments are tucked in the archive box',
        journalEmpty: 'These pages are still blank — waiting for the first small task.',
        journalDelegated: 'The assignment',
        journalDelegatedBy: 'A note from {name}',
        journalRootBrief: 'The manager’s brief',
        journalNoBrief: 'No formal assignment note yet',
        journalReport: 'Delivery receipt',
        journalReportDelivered: 'The report reached {name} safely',
        journalReportOutgoing: 'The report is on its way',
        journalReportPending: 'Still working — the report is not delivered yet',
        journalReportUnconfirmed: 'No delivery receipt found yet',
        journalSummary: '{tools} moments logged · {ok} wrapped up · {bad} little hiccups',
        journalOlder: 'Show {n} earlier moments',
        journalResult: 'View this command’s receipt',
        journalDuration: 'took {d}',
        journalToolPending: 'In progress',
        journalToolOk: 'Done',
        journalToolError: 'Small hiccup',
        journalToolIncomplete: 'No receipt arrived',
        journalToolOrphan: 'A receipt without its note',
        journalMysteryMessage: 'A quiet note',
        journalDelivered: 'Delivery receipt',
        journalSubagentSettled: 'A report from a teammate',
        journalFromAgent: 'A note from a teammate',
        journalAssistantNote: 'Work note',
        journalYou: 'You',
        journalScene: 'Scene',
        sceneMorning: '🌤 Morning',
        sceneRain: '🌧 Rainy day',
        sceneSunset: '🌇 Sunset',
        sceneNight: '🌙 Lantern night',
        doubleClickHistory: 'Double-click for the work journal',
        journalAll: 'All',
        journalTools: 'Tools',
        journalNotes: 'Notes',
        journalBriefFull: 'Read the full assignment',
        journalLoadingHint: 'Tucking every little moment neatly into place…',
      },
    };

    const GROUP_ICON = { edit: '⌨️', read: '📖', search: '🗂️', shell: '🧪', web: '🔎', spawn: '🤝', message: '💌', workflow: '🏭', skill: '📜', plan: '📝', image: '🖼️', other: '🛠️' };
    const ACTION_ICON = { thinking: '💭', reading: '📨', readingInbox: '💌', idle: '🍵', waiting: '☕', done: '✅', error: '💦', toolError: '🧯', unknown: '🌀' };
    const SPEED_MULT = { slow: 1.35, normal: 1, fast: 0.6 };
    const COLORS = [
      { shirt: '#e66f51', hair: '#3e2c26', pants: '#38445e', skin: '#ffd8b1', acc: '#f6c84c' },
      { shirt: '#4b9ca5', hair: '#6b3e22', pants: '#4b3d55', skin: '#f5c9a2', acc: '#f4e7c5' },
      { shirt: '#7b70c9', hair: '#2e2b39', pants: '#3f4c5a', skin: '#ffd6ae', acc: '#f29c38' },
      { shirt: '#f1a54a', hair: '#60412a', pants: '#334c66', skin: '#f3c698', acc: '#58a75e' },
      { shirt: '#64b369', hair: '#9b5b32', pants: '#4a4351', skin: '#ffd7b9', acc: '#f26f65' },
      { shirt: '#c96593', hair: '#2c2c3a', pants: '#3d465d', skin: '#f5cfaf', acc: '#f6cc59' },
      { shirt: '#5e8fd1', hair: '#d6a554', pants: '#4a3e54', skin: '#f5caa2', acc: '#e8685e' },
      { shirt: '#d97959', hair: '#2d4942', pants: '#4e4056', skin: '#f6d2af', acc: '#5ab5b1' },
    ];
    // Stable, project-local personas: a proper name and a job title for every
    // teammate. They are derived from the session id, so a worker keeps the
    // same identity across refreshes and animations.
    const PERSONA_NAMES = {
      zh: {
        roleScout: ['闻溪', '陆遥', '青禾', '云舟', '鹿鸣', '林溪'],
        roleCoder: ['思齐', '知行', '景行', '知远', '予安', '子墨'],
        roleTester: ['明玥', '秋毫', '若衡', '嘉言', '安然', '书宁'],
        roleDesigner: ['丹青', '晴川', '星遥', '云舒', '南乔', '画屏'],
        roleWriter: ['语桐', '清和', '墨白', '文澜', '知微', '诗雨'],
        rolePlanner: ['持衡', '经纬', '望远', '同心', '行舟', '时宜'],
        roleHelper: ['灵犀', '小满', '如意', '朝颜', '多乐', '福来'],
      },
      en: {
        roleScout: ['Willa', 'Rowan', 'Linnet', 'Milo', 'Juniper', 'Sage'],
        roleCoder: ['Theo', 'Arden', 'Elliot', 'Nolan', 'Bennett', 'Silas'],
        roleTester: ['Clara', 'Owen', 'Ivy', 'Mason', 'Nora', 'Toby'],
        roleDesigner: ['Cleo', 'Iris', 'Juno', 'Lena', 'Remy', 'Tessa'],
        roleWriter: ['Alice', 'Arthur', 'Dahlia', 'Emery', 'Lucian', 'June'],
        rolePlanner: ['Cora', 'Felix', 'Harper', 'Linus', 'Mabel', 'Otto'],
        roleHelper: ['Pippin', 'Blythe', 'Teddy', 'Maisie', 'Wren', 'Hazel'],
      },
    };
    const PERSONA_TITLES = {
      zh: {
        roleScout: { member: ['首席洞察官', '线索品鉴师', '好奇心领航员'], lead: ['洞察署署长', '首席洞察官', '寻宝总管'] },
        roleCoder: { member: ['代码建筑师', '像素修理工', '逻辑工程师'], lead: ['工程署署长', '代码总架构师', '首席工程师'] },
        roleTester: { member: ['品质侦探', '细节验收官', '放心质检员'], lead: ['质检署署长', '首席质量官', '验收总管'] },
        roleDesigner: { member: ['色彩魔法师', '界面造梦师', '像素审美官'], lead: ['设计署署长', '首席审美官', '灵感总管'] },
        roleWriter: { member: ['故事酿造师', '文字整理师', '标题炼金师'], lead: ['文墨署署长', '首席撰稿官', '文字总管'] },
        rolePlanner: { member: ['日程编排师', '任务调度官', '节奏指挥官'], lead: ['统筹署署长', '首席调度官', '节奏总管'] },
        roleHelper: { member: ['百事通专员', '灵巧事务官', '多面手专员'], lead: ['百事署署长', '万能事务官', '综合总管'] },
      },
      en: {
        roleScout: { member: ['Chief Insight Officer', 'Clue Curator', 'Curiosity Navigator'], lead: ['Head of Insight', 'Director of Discovery', 'Lead Pathfinder'] },
        roleCoder: { member: ['Code Architect', 'Pixel Mechanic', 'Logic Engineer'], lead: ['Head of Build', 'Chief Code Architect', 'Engineering Lead'] },
        roleTester: { member: ['Quality Detective', 'Detail Gatekeeper', 'Bug Whisperer'], lead: ['Head of Quality', 'Chief Assurance Officer', 'QA Lead'] },
        roleDesigner: { member: ['Color Alchemist', 'Interface Dreamer', 'Pixel Aesthetician'], lead: ['Head of Design', 'Chief Aesthetic Officer', 'Creative Lead'] },
        roleWriter: { member: ['Story Brewer', 'Wordsmith Extraordinaire', 'Headline Alchemist'], lead: ['Head of Story', 'Chief Copy Officer', 'Editorial Lead'] },
        rolePlanner: { member: ['Schedule Choreographer', 'Task Conductor', 'Pace Keeper'], lead: ['Head of Planning', 'Chief Coordination Officer', 'Flow Lead'] },
        roleHelper: { member: ['All-Round Specialist', 'Curious Fixer', 'Office Swiss Army Knife'], lead: ['Head of Everything', 'Chief Generalist', 'All-Round Lead'] },
      },
    };
    const ROLE_TONE = {
      roleScout: 'mint', roleCoder: 'sky', roleTester: 'lemon', roleDesigner: 'rose',
      roleWriter: 'lilac', rolePlanner: 'peach', roleHelper: 'sage', roleManager: 'gold',
    };
    const ROLE_ICON = {
      roleScout: '🔭', roleCoder: '🛠️', roleTester: '🧪', roleDesigner: '🎨',
      roleWriter: '✒️', rolePlanner: '🗂️', roleHelper: '✨', roleManager: '🏪',
    };

    function safeParse(raw) {
      try { return JSON.parse(raw); } catch { return null; }
    }
    function clean(value, max = 240) {
      if (value == null) return '';
      const text = String(value).replace(/\s+/g, ' ').trim();
      return text.length > max ? text.slice(0, max - 1) + '…' : text;
    }
    function short(value, max) {
      const text = clean(value, max + 1);
      return text.length > max ? text.slice(0, max - 1) + '…' : text;
    }
    function speedMult(speed) { return SPEED_MULT[speed] || 1; }
    function formatElapsed(ms, t) {
      const s = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
      if (s < 60) return t('elapsedSec', { s });
      if (s < 3600) return t('elapsedMin', { m: Math.floor(s / 60), s: s % 60 });
      return t('elapsedHour', { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60) });
    }
    function roleKey(node) {
      if (!node) return 'roleHelper';
      if (node.isRoot) return 'roleManager';
      const detect = (hay) => {
      // Order matters: a QA brief often mentions the word "report" or "UI",
      // so check the most specific crafts before the broader ones.
      if (/(test|qa\b|verify|validat|lint|check|测试|质检|质量|验收|验证|回归|排错)/.test(hay) && !/latest/.test(hay)) return 'roleTester';
      if (/(research|search|scout|explor|investigat|analy|survei|调研|搜索|检索|搜集|资料|调查|探索|截图|截屏)/.test(hay)) return 'roleScout';
      if (/(design|frontend|front-end|ui\b|ux\b|style|visual|artist|绘图|设计|配色|排版|审美|插画|图标|像素|美工|原画)/.test(hay)) return 'roleDesigner';
      if (/(doc|write|writer|report|copy|content|note|文案|写作|撰写|文字|文档|撰稿|标题|开场白|校对|标点)/.test(hay)) return 'roleWriter';
      if (/(plan|coord|orchestr|schedul|manage|dispatch|计划|规划|统筹|协调|调度|排期|分工)/.test(hay)) return 'rolePlanner';
      if (/(code|coder|dev\b|implement|engineer|build|fix|patch|backend|开发|工程|程序|代码|编程|修复|重构|脚本)/.test(hay)) return 'roleCoder';
      return 'roleHelper';
      };
      // A worker's name / supplied label is the strongest signal. The task
      // text is only a fallback, so "write a UI caption" still reads as writing.
      // Only use this worker's own basename: a full subagent path contains
      // ancestor names (e.g. news-scout/sketch-artist) and would otherwise
      // make every descendant inherit the first ancestor's profession.
      const ownPath = String(node.path || '').split(/[\\/]/).filter(Boolean).pop() || '';
      const head = ((node.name || '') + ' ' + (node.label || '') + ' ' + ownPath).toLowerCase();
      return detect(head) !== 'roleHelper' ? detect(head) : detect(String(node.task || '').toLowerCase());
    }
    function displayName(node, t) {
      if (!node) return '';
      if (node.isRoot) return t('rootName');
      if (node.personaName) return node.personaName;
      const name = clean(node.label || node.name || '', 28);
      return name || t('helperName');
    }
    function personaTitle(node, t) {
      if (!node) return '';
      if (node.personaTitle) return node.personaTitle;
      return t(node.personaRole || roleKey(node));
    }
    function hashString(text) {
      let hash = 2166136261;
      const s = String(text || '');
      for (let i = 0; i < s.length; i++) {
        hash ^= s.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    }
    function decorateAgents(rawAgents, t) {
      const lang = t('lang') === 'en' ? 'en' : 'zh';
      const agents = (Array.isArray(rawAgents) ? rawAgents : []).map((a) => Object.assign({}, a));
      const root = agents.find((a) => a.isRoot) || agents[0] || null;
      if (!root) return agents;
      const rootId = root.id;
      root.isRoot = true;
      const byId = new Map(agents.map((a) => [a.id, a]));
      for (const node of agents) {
        if (node.id === rootId) { node.orgParentId = null; continue; }
        let pid = node.parentId;
        if (!byId.has(pid) || pid === node.id) pid = rootId;
        node.orgParentId = pid;
      }
      // Guard against malformed/cyclic parent links: the visual tree always
      // stays a real tree rooted at the manager.
      for (const node of agents) {
        if (node.id === rootId) continue;
        const seen = new Set([node.id]);
        let cursor = node.orgParentId;
        while (cursor && cursor !== rootId) {
          if (seen.has(cursor)) { node.orgParentId = rootId; break; }
          seen.add(cursor);
          const parent = byId.get(cursor);
          cursor = parent ? parent.orgParentId : rootId;
        }
      }
      const memo = new Map([[rootId, 0]]);
      const depthOf = (node, stack = new Set()) => {
        if (!node) return 0;
        if (memo.has(node.id)) return memo.get(node.id);
        if (stack.has(node.id)) { node.orgParentId = rootId; return 1; }
        stack.add(node.id);
        const parent = byId.get(node.orgParentId);
        const depth = Math.min(99, 1 + (parent ? depthOf(parent, stack) : 0));
        stack.delete(node.id);
        memo.set(node.id, depth);
        return depth;
      };
      const kidCount = new Map();
      for (const node of agents) {
        if (node.id !== rootId) kidCount.set(node.orgParentId, (kidCount.get(node.orgParentId) || 0) + 1);
      }
      for (const node of agents) node.orgDepth = node.id === rootId ? 0 : depthOf(node);
      root.personaName = t('rootName');
      root.personaTitle = t('roleManager');
      root.personaRole = 'roleManager';
      root.roleTone = 'gold';
      root.deptKey = '';
      root.childCount = kidCount.get(rootId) || 0;
      const used = new Set([root.personaName]);
      for (const node of agents) {
        if (node.id === rootId) continue;
        const role = roleKey(node);
        const pool = (PERSONA_NAMES[lang] && PERSONA_NAMES[lang][role]) || PERSONA_NAMES[lang].roleHelper;
        const allNames = [].concat.apply([], Object.keys(PERSONA_NAMES[lang]).map((key) => PERSONA_NAMES[lang][key]));
        let nameIndex = hashString(node.id + '|' + role + '|name') % pool.length;
        let name = '';
        for (let step = 0; step < pool.length; step++) {
          const candidate = pool[(nameIndex + step) % pool.length];
          if (!used.has(candidate)) { name = candidate; break; }
        }
        if (!name) {
          const offset = hashString(node.id + '|name') % allNames.length;
          for (let step = 0; step < allNames.length; step++) {
            const candidate = allNames[(offset + step) % allNames.length];
            if (!used.has(candidate)) { name = candidate; break; }
          }
        }
        if (!name) name = (lang === 'zh' ? '同仁' : 'Teammate') + (used.size + 1);
        used.add(name);
        node.personaName = name;
        node.personaRole = role;
        node.roleTone = ROLE_TONE[role] || 'sage';
        node.deptKey = 'dept' + role.slice(4);
        node.childCount = kidCount.get(node.id) || 0;
        const variants = (PERSONA_TITLES[lang] && PERSONA_TITLES[lang][role]) || PERSONA_TITLES[lang].roleHelper;
        const titles = node.childCount > 0 ? variants.lead : variants.member;
        node.personaTitle = titles[hashString(node.id + '|' + role + '|title') % titles.length];
      }
      return agents;
    }
    function buildVisibleForest(agents, rootId, showIdle) {
      const byParent = new Map();
      for (const node of agents) {
        if (!node || node.id === rootId || !node.orgParentId) continue;
        if (!byParent.has(node.orgParentId)) byParent.set(node.orgParentId, []);
        byParent.get(node.orgParentId).push(node);
      }
      for (const list of byParent.values()) {
        list.sort((a, b) => (a.colorIndex || 0) - (b.colorIndex || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')) || String(a.id).localeCompare(String(b.id)));
      }
      const isVisible = (node) => showIdle || node.status === 'running' || node.status === 'error' || (node.current && node.current.kind === 'tool');
      const walk = (parentId) => {
        const out = [];
        for (const child of byParent.get(parentId) || []) {
          const children = walk(child.id);
          if (isVisible(child)) out.push({ node: child, children });
          else out.push(...children);
        }
        return out;
      };
      return walk(rootId);
    }
    function flattenForest(forest) {
      const out = [];
      const walk = (entries) => { for (const entry of entries) { out.push(entry.node); walk(entry.children); } };
      walk(forest);
      return out;
    }
    function chainOf(node, byId) {
      const out = [];
      const seen = new Set();
      let cur = node;
      while (cur && !seen.has(cur.id)) {
        out.push(cur);
        seen.add(cur.id);
        cur = cur.orgParentId ? byId.get(cur.orgParentId) : null;
      }
      return out.reverse();
    }
    function statusKey(node) {
      if (!node) return 'statusIdle';
      if (node.status === 'running') return 'statusRunning';
      if (node.status === 'error') return 'statusError';
      if (node.status === 'done') return 'statusDone';
      if (node.status === 'cancelled') return 'statusCancelled';
      return 'statusIdle';
    }
    function bubbleInfo(node, t) {
      if (!node) return { text: '', icon: '💭', tone: 'idle', working: false };
      const cur = node.current || { kind: 'idle' };
      const kind = cur.kind || 'idle';
      if (kind === 'tool' && node.status !== 'error') {
        const group = cur.group || 'other';
        const key = 'tool.' + (['edit', 'read', 'search', 'shell', 'web', 'spawn', 'message', 'workflow', 'skill', 'plan', 'image', 'other'].includes(group) ? group : 'other');
        return { text: t(key, { tool: short(cur.tool || 'tool', 18) }), icon: GROUP_ICON[group] || GROUP_ICON.other, tone: 'work', working: true };
      }
      if (node.status === 'error' || kind === 'error') return { text: t('bubble.error'), icon: ACTION_ICON.error, tone: 'error', working: false };
      if (kind === 'toolError') return { text: t('bubble.toolError'), icon: ACTION_ICON.toolError, tone: 'error', working: false };
      if (node.status === 'done' || kind === 'done') return { text: t('bubble.done'), icon: ACTION_ICON.done, tone: 'done', working: false };
      if (kind === 'thinking') return { text: t('bubble.thinking'), icon: ACTION_ICON.thinking, tone: 'work', working: true };
      if (kind === 'reading') return { text: t('bubble.reading'), icon: ACTION_ICON.reading, tone: 'work', working: true };
      if (kind === 'readingInbox') return { text: t('bubble.readingInbox'), icon: ACTION_ICON.readingInbox, tone: 'work', working: true };
      if (kind === 'idle') return { text: t('bubble.idle'), icon: ACTION_ICON.idle, tone: 'idle', working: false };
      if (kind === 'waiting') return { text: t('bubble.waiting'), icon: ACTION_ICON.waiting, tone: 'idle', working: false };
      if (node.status === 'running') return { text: t('bubble.unknown'), icon: ACTION_ICON.unknown, tone: 'work', working: true };
      return { text: t('bubble.waiting'), icon: ACTION_ICON.waiting, tone: 'idle', working: false };
    }
    const SCENES = ['morning', 'rain', 'sunset', 'night'];
    const MISSION_FALLBACK = {
      zh: {
        roleScout: '去给大家找新灵感', roleDesigner: '去画一张新图纸', roleWriter: '去把好故事写下来',
        roleTester: '去给作品做做体检', rolePlanner: '去把今天的活排整齐', roleCoder: '去敲出新的小机关', roleHelper: '去帮大家搭把手',
      },
      en: {
        roleScout: 'Go find a fresh spark', roleDesigner: 'Go sketch a bright idea', roleWriter: 'Go spin a lovely tale',
        roleTester: 'Go give it a gentle check-up', rolePlanner: 'Go line up today’s little steps', roleCoder: 'Go build a clever little gadget', roleHelper: 'Go lend a helping hand',
      },
    };
    const MEANING_FALLBACK = {
      zh: {
        read: '先把资料看明白，后面的主意才有根有据。', search: '在信息里翻找线索，给下一步指个方向。',
        edit: '把想法落成具体的改动，让作品再往前走一步。', shell: '跑一遍检查，看看手上的活儿有没有小疏漏。',
        web: '上网找找灵感，看看外面有什么新点子。', spawn: '请来新的搭档，把任务分给合适的人。',
        message: '和伙伴通个气，把消息和想法稳稳接上。', workflow: '让多双手一起配合，把事情推进一大步。',
        skill: '翻开工作秘籍，照着好办法把事做稳。', plan: '先把路线画清楚，再稳稳地开工。',
        image: '看一眼画面，确认细节都在该在的位置。', other: '认真处理好手边这件小事，为大目标添一块砖。',
      },
      en: {
        read: 'Understand the material first, so the next idea has solid ground to stand on.',
        search: 'Look through the clues and point the next step in a useful direction.',
        edit: 'Turn an idea into a real change and move the work one step forward.',
        shell: 'Run a quick check to make sure nothing small slipped through.',
        web: 'Look outside for fresh inspiration and a new angle.',
        spawn: 'Invite a new teammate and hand the right task to the right hands.',
        message: 'Check in with a teammate and pass the thought along.',
        workflow: 'Bring several pairs of hands together for a bigger step.',
        skill: 'Open the trusted playbook and follow a well-tested way of working.',
        plan: 'Draw the route clearly before setting off.',
        image: 'Take a look at the picture and make sure every detail sits just right.',
        other: 'Take good care of this small task and add one more brick to the bigger goal.',
      },
    };

    function missionText(node, t) {
      if (!node) return '';
      const lang = t('lang') === 'en' ? 'en' : 'zh';
      const role = node.personaRole || roleKey(node);
      const raw = node.delegation && (node.delegation.description || node.delegation.prompt)
        ? (node.delegation.description || node.delegation.prompt)
        : (node.task || '');
      const fallback = (MISSION_FALLBACK[lang] && MISSION_FALLBACK[lang][role]) || t('missionFallback');
      let text = clean(raw, 1400);
      if (!text) return fallback;
      if (lang === 'zh') {
        text = text.replace(/^\[[^\]]{1,24}\]\s*/, '')
          .replace(/^(?:任务|目标|要求|委托|请求|task|goal|request)\s*[:：]\s*/i, '')
          .replace(/^(?:请你|请|麻烦你|麻烦|帮我|帮忙帮忙|帮忙|我们现在|我们|你现在|你|现在|先|可以的话)\s*/i, '')
          .replace(/^[`"'“”‘’]+|[`"'“”‘’]+$/g, '');
        // A first clause is usually the clearest, friendliest summary of the brief.
        const firstClause = text.split(/[\n\r。！？!?；;，,]/).map((part) => part.trim()).find(Boolean) || '';
        if (firstClause && firstClause.length >= 4) text = firstClause;
        const verbMap = [
          [/^(?:检索|搜索|查找|搜集|调研|调查|寻找)(?:一下|一些)?/, '去找'],
          [/^(?:审查|检查|核对|验证|验收|排查)(?:一下)?/, '去检查'],
          [/^(?:修复|修改|更新|优化|整理|改进|调整|打磨)(?:一下)?/, '去打磨'],
          [/^(?:运行|执行)(?:一遍|一下|一次|一轮)?/, '去跑跑'],
          [/^(?:编写|撰写|起草)(?:一份|一个|一篇)?/, '去写'],
          [/^写(?:一份|一个|一篇|一段)?/, '去写'],
          [/^(?:设计|绘制|制作)(?:一份|一个|一张|一套)?/, '去画'],
          [/^画(?:一份|一个|一张|一套)?/, '去画'],
          [/^(?:分析|研究|琢磨)(?:一下)?/, '去琢磨'],
          [/^(?:部署|发布|上传|推送)(?:一下)?/, '去上线'],
          [/^(?:测试|做实验)(?:一下)?/, '去试试'],
        ];
        let changed = false;
        for (const [pattern, replacement] of verbMap) {
          if (pattern.test(text)) { text = text.replace(pattern, replacement); changed = true; break; }
        }
        if (!changed) text = '去' + text.replace(/^去/, '');
        text = text.replace(/(一份|一个|一篇|一张|一套|一下|一些|能够|可以|非常|相当|足够|更加|尽可能|尽量|相关的|有关的|并且|而且|同时|然后)/g, '')
          .replace(/\s+/g, '').replace(/^去+/, '去');
        const chars = Array.from(text);
        if (chars.length > 12) {
          let short = chars.slice(0, 11).join('');
          // Do not leave half a version number or a half-finished English word.
          if (/[A-Za-z0-9×]$/.test(short)) short = short.replace(/[A-Za-z0-9×._-]+$/u, '');
          short = short.replace(/[，,、的得地和与及把被在就都还也又很太更最]$/u, '');
          text = short + '…';
        }
        return text;
      }
      text = text.replace(/^(?:please\s+|kindly\s+|can you\s+|could you\s+|would you\s+|help me\s+|i need you to\s+)+/i, '')
        .replace(/^[`"'“”‘’]+|[`"'“”‘’]+$/g, '');
      const sentence = text.split(/[\n\r.!?;]/).map((part) => part.trim()).find(Boolean) || '';
      if (sentence) text = sentence;
      text = text.replace(/\s+/g, ' ');
      if (text) text = text[0].toUpperCase() + text.slice(1);
      if (text.length > 34) text = text.slice(0, 33).replace(/\s+\S*$/, '') + '…';
      return text || fallback;
    }

    function agentBubbleInfo(node, t) {
      const base = bubbleInfo(node, t);
      if (!node || node.isRoot || !base.working) return base;
      const mission = missionText(node, t);
      if (!mission) return base;
      return { text: mission, icon: ROLE_ICON[node.personaRole || roleKey(node)] || base.icon, tone: 'mission', working: true };
    }

    function currentMeaning(node, t) {
      if (!node || !node.current || node.current.kind !== 'tool') return '';
      const cur = node.current;
      const given = clean(cur.meaning || '', 280);
      if (given) return given;
      const lang = t('lang') === 'en' ? 'en' : 'zh';
      const group = cur.group && MEANING_FALLBACK[lang][cur.group] ? cur.group : 'other';
      return MEANING_FALLBACK[lang][group];
    }

    function currentDetail(node, max = 600) {
      if (!node) return '';
      const cur = node.current || {};
      if (cur.kind === 'tool') return clean(cur.detail || cur.summary || '', max);
      if (cur.kind === 'idle') return '';
      if (cur.kind === 'done' || cur.kind === 'waiting') return node.lastAssistant ? clean(node.lastAssistant, max) : '';
      if (cur.kind === 'error' || cur.kind === 'toolError' || cur.kind === 'reading' || cur.kind === 'readingInbox') {
        const preview = clean(cur.preview || '', max);
        if (preview && !['error', 'done', 'cancelled', 'waiting', 'idle', 'toolError'].includes(preview)) return preview;
        return node.lastAssistant ? clean(node.lastAssistant, max) : '';
      }
      return '';
    }
    function currentSummary(node, t) {
      if (!node) return '';
      const info = bubbleInfo(node, t);
      const cur = node.current || {};
      let line = info.text;
      if (cur.kind === 'tool') line = (cur.tool ? cur.tool + ' · ' : '') + (cur.detail || cur.summary || info.text);
      else {
        const detail = currentDetail(node, 120);
        if (detail) line = detail;
      }
      return line;
    }
    function feedSentence(item, nameOf, t) {
      if (!item) return '';
      if (item.kind === 'tool') {
        const node = { current: { kind: 'tool', group: item.group || 'other', tool: item.tool || 'tool' }, status: 'running' };
        return t('feed.tool', { agent: nameOf(item.agentId), action: bubbleInfo(node, t).text, detail: short(item.detail || '', 80) });
      }
      if (item.kind === 'assign') return t('feed.assign', { agent: nameOf(item.agentId), target: nameOf(item.targetId), detail: short(item.detail || '', 80) });
      if (item.kind === 'report') return t('feed.report', { agent: nameOf(item.agentId), target: nameOf(item.targetId), detail: short(item.detail || '', 80) });
      if (item.kind === 'chat') return t('feed.chat', { agent: nameOf(item.agentId), target: nameOf(item.targetId), detail: short(item.detail || '', 80) });
      return item.detail || '';
    }

    // ---------------------------------------------------------------------
    // Shared store + slow interaction engine
    // ---------------------------------------------------------------------
    const bus = {
      state: {
        open: true, rootId: null, snapshot: null, loading: true, error: null,
        mode: 'follow', fixedRootId: null, scene: 'morning',
        paused: false, speed: 'normal', sound: false, showIdle: true, maximized: false,
        pos: null, selectedId: null, activeMove: null, queueCount: 0,
        transients: {}, flash: null,
        history: { open: false, agentId: null, loading: false, error: null, data: null },
      },
      listeners: new Set(),
      translate: null,
      lang: 'zh',
      seen: new Set(),
      pointResolver: null,
      pollTimer: null,
      inFlight: false,
      fetchAgain: false,
      fetchSeq: 0,
      audio: null,
      _mainList: null,
      _unsubMain: null,
      _syncMain: null,
      _mainId: undefined,
      _observedMainId: null,
      historySeq: 0,

      getState() { return this.state; },
      subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); },
      emit() { for (const fn of Array.from(this.listeners)) { try { fn(); } catch {} } },
      set(patch) { this.state = Object.assign({}, this.state, patch); this.emit(); },
      tr(key, params) {
        if (this.translate) return this.translate(key, params);
        let template = (DICT.zh[key] != null ? DICT.zh[key] : key);
        if (params) template = template.replace(/\{(\w+)\}/g, (m, k) => params[k] != null ? String(params[k]) : m);
        return template;
      },

      engine: null,

      initEngine() {
        const b = this;
        this.engine = {
          bus: b, queue: [], busy: false, active: null, timers: new Set(),
          transients: new Map(), transientTimers: new Map(), token: 0, saySeq: 0,
          flashSeq: 0, kickTimer: null,

          ms(base) { return Math.round(base * speedMult(b.state.speed)); },
          travelMs() { return this.ms(3200); },
          holdMs() { return this.ms(1150); },
          gapMs() { return this.ms(420); },

          reset() {
            this.cancelKick();
            for (const timer of Array.from(this.timers)) this.cancelTimer(timer);
            this.queue = []; this.busy = false; this.active = null;
            this.transients.clear(); this.transientTimers.clear();
            this.token++;
            b.set({ activeMove: null, queueCount: 0, transients: {}, flash: null });
          },
          cancelKick() { if (this.kickTimer) { clearTimeout(this.kickTimer); this.kickTimer = null; } },
          cancelTimer(timer) {
            if (!timer) return;
            timer.cancelled = true;
            if (timer.id) { clearTimeout(timer.id); timer.id = null; }
            this.timers.delete(timer);
          },
          startTimer(timer) {
            if (timer.done || timer.cancelled) return;
            timer.startedAt = Date.now();
            timer.id = setTimeout(() => {
              if (timer.done || timer.cancelled) return;
              timer.done = true; timer.id = null; this.timers.delete(timer);
              try { timer.fn(); } catch (error) { if (typeof console !== 'undefined') console.warn('[kairo-ai]', error); }
            }, Math.max(0, timer.remaining));
          },
          schedule(fn, ms) {
            const timer = { fn, remaining: Math.max(0, ms), startedAt: 0, id: null, done: false, cancelled: false };
            this.timers.add(timer);
            if (!b.state.paused) this.startTimer(timer);
            return timer;
          },
          pause() {
            for (const timer of Array.from(this.timers)) {
              if (!timer.id) continue;
              clearTimeout(timer.id); timer.id = null;
              timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
            }
          },
          resume() {
            for (const timer of Array.from(this.timers)) if (!timer.id) this.startTimer(timer);
            this.kick(0);
          },
          kick(delay) {
            this.cancelKick();
            this.kickTimer = setTimeout(() => { this.kickTimer = null; this.pump(); }, delay == null ? 0 : delay);
          },
          enqueueAll(events, defer) {
            if (!Array.isArray(events) || !events.length) return;
            const sorted = events.slice().sort((a, b2) => (a.at || 0) - (b2.at || 0));
            for (const event of sorted) {
              if (!event || !event.id) continue;
              if (this.queue.some((q) => q.id === event.id)) continue;
              this.queue.push(event);
            }
            if (this.queue.length > 18) this.queue.splice(0, this.queue.length - 18);
            b.set({ queueCount: this.queue.length });
            this.kick(defer ? 600 : 20);
          },
          pump() {
            if (b.state.paused || this.busy) return;
            if (!this.queue.length) return;
            const event = this.queue.shift();
            b.set({ queueCount: this.queue.length });
            this.start(event);
          },
          say(agentId, text, tone, ms) {
            if (!agentId || !text) return;
            const old = this.transientTimers.get(agentId);
            if (old) this.cancelTimer(old);
            const key = ++this.saySeq;
            this.transients.set(agentId, { key, text, tone });
            const plain = {};
            for (const [id, value] of this.transients) plain[id] = value;
            b.set({ transients: plain });
            const timer = this.schedule(() => {
              if (this.transients.get(agentId)?.key === key) {
                this.transients.delete(agentId);
                const next = {};
                for (const [id, value] of this.transients) next[id] = value;
                b.set({ transients: next });
              }
            }, ms);
            this.transientTimers.set(agentId, timer);
          },
          start(event) {
            this.busy = true; this.active = event;
            const token = ++this.token;
            const fallbackFrom = { x: 130, y: 290 };
            const fallbackTo = { x: 340, y: 240 };
            let from = fallbackFrom;
            let to = fallbackTo;
            try {
              from = b.pointResolver ? (b.pointResolver(event.from) || fallbackFrom) : fallbackFrom;
              to = b.pointResolver ? (b.pointResolver(event.to) || fallbackTo) : fallbackTo;
            } catch {}
            const travel = this.travelMs();
            b.set({
              activeMove: {
                token, eventId: event.id, kind: event.kind, detail: event.detail || '',
                from: event.from, to: event.to, phase: 'travel', dur: travel,
                sx: Math.round(from.x), sy: Math.round(from.y), ex: Math.round(to.x), ey: Math.round(to.y),
                reverse: to.x < from.x,
              },
            });
            this.say(event.from, b.tr('say.' + event.kind + 'Start'), event.kind, Math.min(2600, travel * 0.62));
            b.playTone('send');
            this.schedule(() => this.arrive(event, token), travel);
          },
          arrive(event, token) {
            if (token !== this.token || !this.active || this.active.id !== event.id) return;
            const move = b.state.activeMove;
            b.set({ activeMove: move && move.eventId === event.id ? Object.assign({}, move, { phase: 'arrive' }) : move });
            this.say(event.to, b.tr('say.' + event.kind + 'Arrive'), event.kind, 2300);
            const flashKey = ++this.flashSeq;
            b.set({ flash: { id: event.to, key: flashKey, kind: event.kind } });
            this.schedule(() => {
              if (b.state.flash && b.state.flash.key === flashKey) b.set({ flash: null });
            }, 1350);
            b.playTone('arrive');
            this.schedule(() => this.finish(event, token), this.holdMs());
          },
          finish(event, token) {
            if (token !== this.token) return;
            this.active = null; this.busy = false;
            if (b.state.activeMove && b.state.activeMove.eventId === event.id) b.set({ activeMove: null });
            this.schedule(() => this.pump(), this.gapMs());
          },
        };
      },

      readPrefs() {
        let saved = {};
        try { saved = safeParse(window.localStorage.getItem(PREFS_KEY)) || {}; } catch {}
        let firstRun = false;
        try {
          firstRun = window.localStorage.getItem(SEEN_KEY) !== '1';
          window.localStorage.setItem(SEEN_KEY, '1');
        } catch {}
        const speed = saved.speed === 'slow' || saved.speed === 'normal' || saved.speed === 'fast' ? saved.speed : 'normal';
        const scene = SCENES.includes(saved.scene) ? saved.scene : 'morning';
        let mode = saved.mode === 'fixed' || saved.mode === 'follow' ? saved.mode : null;
        let fixedRootId = typeof saved.fixedRootId === 'string' && saved.fixedRootId ? saved.fixedRootId : null;
        if (!mode) {
          // Older versions always remembered a project. Keep it pinned, but a
          // fresh install now follows whichever conversation is in view.
          if (typeof saved.rootId === 'string' && saved.rootId) { mode = 'fixed'; fixedRootId = fixedRootId || saved.rootId; }
          else mode = 'follow';
        }
        if (mode === 'fixed' && !fixedRootId) mode = 'follow';
        return {
          open: firstRun ? true : saved.open !== false,
          rootId: mode === 'fixed' ? fixedRootId : null,
          fixedRootId,
          mode,
          scene,
          paused: !!saved.paused,
          speed,
          sound: !!saved.sound,
          showIdle: saved.showIdle !== false,
          maximized: !!saved.maximized,
          pos: saved.pos && Number.isFinite(saved.pos.left) && Number.isFinite(saved.pos.top) ? { left: saved.pos.left, top: saved.pos.top } : null,
        };
      },
      savePrefs() {
        try {
          const s = this.state;
          window.localStorage.setItem(PREFS_KEY, JSON.stringify({
            open: s.open, rootId: s.fixedRootId, mode: s.mode, fixedRootId: s.fixedRootId, scene: s.scene,
            paused: s.paused, speed: s.speed, sound: s.sound, showIdle: s.showIdle, maximized: s.maximized, pos: s.pos,
          }));
        } catch {}
      },

      setPaused(value) {
        const paused = !!value;
        if (paused === this.state.paused) return;
        if (paused) { this.set({ paused: true }); this.engine.pause(); }
        else { this.set({ paused: false }); this.engine.resume(); }
        this.savePrefs();
      },
      setSpeed(speed) {
        if (!SPEED_MULT[speed] || speed === this.state.speed) return;
        this.set({ speed }); this.savePrefs();
      },
      toggleSound() {
        const sound = !this.state.sound;
        this.set({ sound }); this.savePrefs();
        if (sound) this.playTone('arrive');
      },
      toggleIdle() {
        this.set({ showIdle: !this.state.showIdle }); this.savePrefs();
      },
      toggleMaximized() {
        this.set({ maximized: !this.state.maximized }); this.savePrefs();
      },
      setPos(pos) { this.set({ pos }); },
      setScene(scene) {
        if (!SCENES.includes(scene) || scene === this.state.scene) return;
        this.set({ scene }); this.savePrefs();
      },
      _closedHistory() {
        this.historySeq++;
        return { open: false, agentId: null, loading: false, error: null, data: null };
      },
      retarget(rootId) {
        const next = rootId || null;
        if (next === this.state.rootId) return;
        this.fetchSeq++;
        this.engine.reset();
        this.seen = new Set();
        this.set({
          rootId: next, snapshot: null, loading: !!next, error: null, selectedId: null,
          activeMove: null, queueCount: 0, transients: {}, flash: null, history: this._closedHistory(),
        });
        if (next) this.fetchNow();
      },
      setFixedProject(rootId) {
        if (!rootId) return;
        this.set({ open: true, mode: 'fixed', fixedRootId: rootId });
        this.savePrefs();
        if (rootId !== this.state.rootId) this.retarget(rootId);
      },
      setRoot(rootId) { this.setFixedProject(rootId); },
      setFollowMode(follow) {
        const on = !!follow;
        if (on) {
          if (this.state.mode === 'follow') return;
          this.set({ mode: 'follow' }); this.savePrefs();
          if (this._mainId !== undefined) this.retarget(this._mainId);
          return;
        }
        if (this.state.mode === 'fixed') return;
        const freeze = this.state.fixedRootId || (this.state.snapshot && this.state.snapshot.rootId)
          || this.state.rootId || (this._mainId || null) || this._observedMainId || null;
        this.set({ mode: 'fixed', fixedRootId: freeze || null }); this.savePrefs();
        if (freeze && freeze !== this.state.rootId) this.retarget(freeze);
      },
      toggleFollow() { this.setFollowMode(this.state.mode !== 'follow'); },
      openOffice(rootId) {
        if (rootId) { this.setFixedProject(rootId); return; }
        this.set({ open: true }); this.savePrefs();
      },
      closeOffice() { this.set({ open: false }); this.savePrefs(); },
      selectAgent(id) { this.set({ selectedId: id || null }); },
      replay() {
        const snap = this.state.snapshot;
        if (!snap || !Array.isArray(snap.interactions) || !snap.interactions.length) return;
        this.engine.reset();
        this.seen = new Set(snap.interactions.map((i) => i.id));
        this.engine.enqueueAll(snap.interactions.slice(-6), true);
      },

      applySnapshot(snap) {
        if (!snap || snap.ok === false) {
          this.set({ loading: false, error: (snap && snap.message) || 'invalid snapshot' });
          return;
        }
        const old = this.state.snapshot;
        const sameRoot = old && old.rootId === snap.rootId;
        const interactions = Array.isArray(snap.interactions) ? snap.interactions : [];
        if (!sameRoot) {
          this.engine.reset();
          this.seen = new Set(interactions.map((i) => i.id));
          this.set({
            snapshot: snap, loading: false, error: null,
            selectedId: null, activeMove: null, queueCount: 0, transients: {}, flash: null,
          });
          this.engine.enqueueAll(interactions.slice(-3), true);
        } else {
          const unseen = interactions.filter((i) => i && i.id && !this.seen.has(i.id));
          for (const item of interactions) if (item && item.id) this.seen.add(item.id);
          this.set({ snapshot: snap, loading: false, error: null });
          if (unseen.length) this.engine.enqueueAll(unseen, false);
        }
      },

      async fetchNow() {
        // With the session watcher attached, a null target means “waiting for
        // the next main-view conversation”. Don't fall back to some unrelated
        // project while following an empty screen.
        if (!this.state.rootId && this._mainList) { this.fetchAgain = false; return; }
        if (this.inFlight) { this.fetchAgain = true; return; }
        this.inFlight = true;
        const requestedRoot = this.state.rootId;
        const seq = ++this.fetchSeq;
        try {
          const url = '/api/kairo-ai/state' + (requestedRoot ? '?root=' + encodeURIComponent(requestedRoot) : '');
          const response = await fetch(url, { method: 'GET', credentials: 'same-origin', cache: 'no-store', headers: { accept: 'application/json' } });
          if (!response.ok) throw new Error('HTTP ' + response.status);
          const data = await response.json();
          if (seq !== this.fetchSeq) return;
          if (this.state.rootId !== requestedRoot) return;
          this.applySnapshot(data);
        } catch (error) {
          if (seq === this.fetchSeq && this.state.rootId === requestedRoot) {
            this.set({ loading: false, error: clean(error && error.message ? error.message : error, 120) });
          }
        } finally {
          this.inFlight = false;
          const again = this.fetchAgain;
          this.fetchAgain = false;
          if (again && (this.state.rootId || !this._mainList)) this.fetchNow();
        }
      },

      openHistory(agentId) {
        if (!agentId) return;
        const previous = this.state.history || {};
        const keep = previous.open && previous.agentId === agentId ? previous.data : null;
        const seq = ++this.historySeq;
        this.set({ history: { open: true, agentId, loading: true, error: null, data: keep } });
        this.loadHistory(agentId, seq);
      },
      async loadHistory(agentId, seq) {
        const root = this.state.rootId || '';
        const url = '/api/kairo-ai/history?agentId=' + encodeURIComponent(agentId)
          + (root ? '&root=' + encodeURIComponent(root) : '');
        try {
          const response = await fetch(url, { method: 'GET', credentials: 'same-origin', cache: 'no-store', headers: { accept: 'application/json' } });
          const data = await response.json().catch(() => null);
          if (!response.ok || !data || data.ok === false) throw new Error((data && (data.message || data.error)) || ('HTTP ' + response.status));
          if (seq !== this.historySeq) return;
          const current = this.state.history;
          if (!current.open || current.agentId !== agentId) return;
          this.set({ history: { open: true, agentId, loading: false, error: null, data } });
        } catch (error) {
          if (seq !== this.historySeq) return;
          const current = this.state.history;
          if (!current.open || current.agentId !== agentId) return;
          this.set({ history: { open: true, agentId, loading: false, error: clean(error && error.message ? error.message : error, 180), data: null } });
        }
      },
      refreshHistory() {
        const history = this.state.history;
        if (!history || !history.open || !history.agentId) return;
        const seq = ++this.historySeq;
        this.set({ history: Object.assign({}, history, { loading: true, error: null }) });
        this.loadHistory(history.agentId, seq);
      },
      closeHistory() { this.set({ history: this._closedHistory() }); },

      readMainTarget() {
        try {
          const list = this._mainList;
          const snap = list && typeof list.getSnapshot === 'function' ? list.getSnapshot() : null;
          const byId = snap && snap.byId && typeof snap.byId === 'object' ? snap.byId : null;
          if (!byId) return undefined;
          const isMain = (row) => !!(row && typeof row === 'object' && ((row.retainedBy && Number(row.retainedBy.mainView) > 0) || Number(row.mainView) > 0));
          // The controller exposes mainView through retainedBy references. Keep
          // the previous target while it is still retained, so the brief overlap
          // during an A -> B navigation doesn't flash in the wrong office.
          const prev = this._mainId;
          let next = typeof prev === 'string' && byId[prev] && isMain(byId[prev]) ? prev : undefined;
          if (next === undefined) next = Object.keys(byId).find((id) => isMain(byId[id]));
          return next === undefined ? null : next;
        } catch { return undefined; }
      },
      syncMain() {
        const next = this.readMainTarget();
        if (next === undefined) return;
        this._mainId = next;
        if (next) this._observedMainId = next;
        if (this.state.mode === 'follow' && this.state.rootId !== next) this.retarget(next);
      },
      attachMainWatcher(ctx) {
        const list = ctx && ctx.sessions && ctx.sessions.list;
        if (!list || typeof list.getSnapshot !== 'function' || typeof list.subscribe !== 'function') return false;
        this._mainList = list;
        this._syncMain = () => this.syncMain();
        try {
          const off = list.subscribe(this._syncMain);
          this._unsubMain = typeof off === 'function' ? off : null;
        } catch { this._unsubMain = null; }
        this.syncMain();
        return true;
      },

      playTone(kind) {
        if (!this.state.sound) return;
        try {
          const AudioCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtor) return;
          if (!this.audio) this.audio = new AudioCtor();
          const audio = this.audio;
          if (audio.state === 'suspended') audio.resume();
          const notes = kind === 'send' ? [620, 760] : kind === 'arrive' ? [740, 880, 1040] : [520];
          const now = audio.currentTime;
          notes.forEach((frequency, index) => {
            const osc = audio.createOscillator();
            const gain = audio.createGain();
            osc.type = 'square';
            osc.frequency.value = frequency;
            gain.gain.setValueAtTime(0.0001, now + index * 0.085);
            gain.gain.exponentialRampToValueAtTime(0.035, now + index * 0.085 + 0.012);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.085 + 0.095);
            osc.connect(gain).connect(audio.destination);
            osc.start(now + index * 0.085);
            osc.stop(now + index * 0.085 + 0.11);
          });
        } catch {}
      },

      start(ctx) {
        this.initEngine();
        const prefs = this.readPrefs();
        this.state = Object.assign({}, this.state, prefs, {
          snapshot: null, loading: prefs.mode === 'fixed' && !!prefs.rootId, error: null, selectedId: null,
          activeMove: null, queueCount: 0, transients: {}, flash: null,
          history: { open: false, agentId: null, loading: false, error: null, data: null },
        });
        this._mainList = null; this._unsubMain = null; this._syncMain = null; this._mainId = undefined; this._observedMainId = null;
        if (prefs.paused) this.engine.pause();
        this.emit();
        this._onOpen = (event) => {
          try {
            const detail = event && event.detail ? event.detail : {};
            this.openOffice(detail.rootId || null);
          } catch {}
        };
        window.addEventListener('kairo-ai:open-root', this._onOpen);
        const watching = this.attachMainWatcher(ctx);
        this.pollTimer = setInterval(() => { this.fetchNow(); }, 950);
        if (prefs.mode === 'fixed' && prefs.rootId) this.fetchNow();
        else if (!watching) this.fetchNow();
        if (!prefs.paused) this.engine.kick(0);
      },
      stop() {
        if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
        if (this._onOpen) { window.removeEventListener('kairo-ai:open-root', this._onOpen); this._onOpen = null; }
        if (this._unsubMain) { try { this._unsubMain(); } catch {} this._unsubMain = null; }
        this._mainList = null; this._syncMain = null; this._mainId = undefined; this._observedMainId = null;
        if (this.engine) this.engine.reset();
        this.inFlight = false; this.fetchAgain = false; this.fetchSeq++;
      },
    };

    // ---------------------------------------------------------------------
    // React hooks and tiny visual building blocks
    // ---------------------------------------------------------------------
    function useBusState() {
      const [state, setState] = useState(() => bus.getState());
      useEffect(() => bus.subscribe(() => setState(bus.getState())), []);
      return state;
    }
    function useNow(ms, active = true) {
      const [now, setNow] = useState(() => Date.now());
      useEffect(() => {
        if (!active) return undefined;
        setNow(Date.now());
        const timer = setInterval(() => setNow(Date.now()), ms);
        return () => clearInterval(timer);
      }, [ms, active]);
      return now;
    }
    function useViewport() {
      const read = () => ({ w: typeof window !== 'undefined' ? window.innerWidth : 1280, h: typeof window !== 'undefined' ? window.innerHeight : 900 });
      const [size, setSize] = useState(read);
      useEffect(() => {
        const onResize = () => setSize(read());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, []);
      return size;
    }
    function clamp(value, low, high) { return Math.min(Math.max(value, low), high); }

    function KairoIcon({ size = 24 }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, shapeRendering: 'crispEdges',
        'aria-hidden': 'true', focusable: 'false', style: { display: 'block' },
      },
        h('rect', { x: 5, y: 2, width: 14, height: 3, fill: '#e9973d' }),
        h('rect', { x: 6, y: 3, width: 5, height: 1, fill: '#ffc66b' }),
        h('rect', { x: 3, y: 5, width: 18, height: 2, fill: '#bd6b28' }),
        h('rect', { x: 4, y: 7, width: 2, height: 7, fill: '#70421f' }),
        h('rect', { x: 18, y: 7, width: 2, height: 7, fill: '#70421f' }),
        h('rect', { x: 4, y: 11, width: 2, height: 3, fill: '#ffd8ae' }),
        h('rect', { x: 18, y: 11, width: 2, height: 3, fill: '#ffd8ae' }),
        h('rect', { x: 6, y: 7, width: 12, height: 11, fill: '#ffd8ae' }),
        h('rect', { x: 8, y: 10, width: 2, height: 3, fill: '#3d2b20' }),
        h('rect', { x: 14, y: 10, width: 2, height: 3, fill: '#3d2b20' }),
        h('rect', { x: 8, y: 10, width: 1, height: 1, fill: '#fff7e6' }),
        h('rect', { x: 14, y: 10, width: 1, height: 1, fill: '#fff7e6' }),
        h('rect', { x: 6, y: 14, width: 2, height: 1, fill: '#ef9e86' }),
        h('rect', { x: 16, y: 14, width: 2, height: 1, fill: '#ef9e86' }),
        h('rect', { x: 11, y: 15, width: 2, height: 1, fill: '#a65a45' }),
        h('rect', { x: 4, y: 18, width: 16, height: 4, fill: '#3b8981' }),
        h('rect', { x: 10, y: 18, width: 4, height: 1, fill: '#ffd8ae' }),
        h('rect', { x: 11, y: 20, width: 2, height: 1, fill: '#f6c85c' })
      );
    }

    function PixelPerson({ variant = 0, state = 'idle', isRoot = false, walking = false }) {
      const p = COLORS[Math.abs(variant || 0) % COLORS.length];
      let seq = 0;
      const R = (x, y, w, hh, fill, cls, extra) => h('rect', Object.assign({
        key: 'p' + (seq++), x, y, width: w, height: hh, fill, className: cls || undefined,
      }, extra || {}));
      const style = Math.abs(variant || 0) % 3;
      const acc = Math.abs(variant || 0) % 4;
      const cls = 'kairo-person is-' + state + (isRoot ? ' is-root' : '') + (walking ? ' is-walking' : '');
      return h('svg', {
        className: cls, viewBox: '0 0 16 24', width: '100%', height: '100%',
        shapeRendering: 'crispEdges', 'aria-hidden': 'true', focusable: 'false',
      },
        R(4, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-l'),
        R(9, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-r'),
        R(3, 21, 4, 2, '#3b2c26', 'kairo-shoe kairo-shoe-l'),
        R(9, 21, 4, 2, '#3b2c26', 'kairo-shoe kairo-shoe-r'),
        h('g', { className: 'kairo-p-body' },
          R(2, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-l'),
          R(2, 16, 2, 2, p.skin, 'kairo-hand'),
          R(12, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-r'),
          R(12, 16, 2, 2, p.skin, 'kairo-hand'),
          R(4, 12, 8, 7, p.shirt, 'kairo-torso'),
          R(5, 12, 6, 1, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.22 }),
          R(4, 18, 8, 1, '#403746', 'kairo-belt', { fillOpacity: 0.35 }),
          R(4, 14, 2, 2, p.acc, 'kairo-badge'),
          R(3, 6, 1, 2, p.skin), R(12, 6, 1, 2, p.skin),
          R(4, 4, 8, 7, p.skin, 'kairo-face'),
          R(3, 2, 10, 3, p.hair, 'kairo-hair'),
          R(3, 4, 1, 2, p.hair), R(12, 4, 1, 2, p.hair),
          style === 0
            ? [R(4, 1, 2, 1, p.hair), R(9, 1, 3, 1, p.hair)]
            : style === 1
              ? [R(2, 1, 2, 2, p.hair), R(12, 1, 2, 2, p.hair), R(5, 4, 2, 1, p.hair), R(9, 4, 1, 1, p.hair)]
              : [R(3, 4, 1, 3, p.hair), R(12, 4, 1, 3, p.hair), R(4, 4, 2, 1, p.hair), R(9, 4, 3, 1, p.hair)],
          isRoot
            ? [
                R(4, 1, 8, 2, p.acc, 'kairo-cap'),
                R(5, 1, 3, 1, '#fff0bc'),
                R(3, 3, 10, 1, '#b96d29', 'kairo-cap-brim'),
                R(7, 2, 2, 1, '#fff0bc'),
              ]
            : acc === 1
              ? [R(3, 5, 1, 3, p.acc, 'kairo-headset'), R(12, 5, 1, 3, p.acc, 'kairo-headset'), R(9, 9, 3, 1, p.acc, 'kairo-headset')]
              : acc === 2
                ? [R(5, 6, 3, 3, 'none', 'kairo-glasses', { stroke: '#46382f', strokeWidth: 0.55 }), R(8, 6, 3, 3, 'none', 'kairo-glasses', { stroke: '#46382f', strokeWidth: 0.55 }), R(8, 7, 1, 1, '#46382f')]
                : acc === 3
                  ? [R(4, 4, 8, 1, p.acc, 'kairo-headband')]
                  : null,
          R(6, 7, 1, 2, '#2f2622', 'kairo-eye kairo-eye-l'),
          R(9, 7, 1, 2, '#2f2622', 'kairo-eye kairo-eye-r'),
          R(5, 9, 1, 1, '#f3a58e', 'kairo-cheek'),
          R(10, 9, 1, 1, '#f3a58e', 'kairo-cheek'),
          R(7, 10, 2, 1, '#ad5e4b', 'kairo-mouth')
        )
      );
    }

    function Sparkles({ kind, t }) {
      const bits = [[-34, -16, -20], [30, -22, 18], [-22, 14, 10], [40, 10, -16], [6, -32, 8], [-48, 4, 22], [56, -5, -8]];
      return h('span', { className: 'kairo-sparkles', 'aria-hidden': 'true' },
        bits.map((b, i) => h('i', {
          key: i, className: 'kairo-sparkle',
          style: { '--dx': b[0] + 'px', '--dy': b[1] + 'px', '--rot': b[2] + 'deg', '--i': i },
        }, i % 2 ? '✦' : '★')),
        h('span', { className: 'kairo-stamp' }, t('stamp.' + (kind || 'chat')))
      );
    }

    function Worker({
      node, isRoot = false, selected = false, hovered = false, transient = null, flash = null,
      registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, t,
    }) {
      const info = agentBubbleInfo(node, t);
      const active = transient && transient.text ? transient : null;
      const text = active ? active.text : info.text;
      const tone = active ? active.tone : info.tone;
      const icon = active
        ? (active.tone === 'assign' ? '📨' : active.tone === 'report' ? '📄' : '💬')
        : info.icon;
      const personState = node.status === 'running' ? 'working' : node.status === 'error' ? 'error' : node.status === 'done' ? 'done' : 'idle';
      const name = displayName(node, t);
      const role = personaTitle(node, t);
      const className = 'kairo-worker' + (isRoot ? ' kairo-root-worker' : '') + (selected ? ' is-selected' : '') + (hovered ? ' is-hovered' : '');
      const choose = () => onSelect(node.id);
      return h('div', {
        className, role: 'button', tabIndex: 0, 'aria-label': name + ' · ' + role + ' · ' + text,
        'aria-pressed': selected, 'aria-haspopup': onOpenHistory ? 'dialog' : undefined,
        'data-agent-id': node.id, 'data-depth': node.orgDepth || 0, 'data-role': node.personaRole || roleKey(node),
        ref: (el) => registerRef(node.id, el),
        onClick: (event) => { if (event && event.detail > 1) return; choose(); },
        onDoubleClick: (event) => {
          if (event) { event.preventDefault(); event.stopPropagation(); }
          if (onOpenHistory) onOpenHistory(node.id);
        },
        onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); } },
        onMouseEnter: () => onHoverAgent(node.id),
        onMouseLeave: () => onLeaveAgent(node.id),
      },
        flash ? h(Sparkles, { key: flash.key, kind: flash.kind, t }) : null,
        h('div', {
          className: 'kairo-bubble tone-' + tone,
          onMouseEnter: (event) => {
            onHoverAgent(node.id);
            onShowTip(node.id, event.currentTarget.getBoundingClientRect());
          },
          onMouseLeave: (event) => {
            onHideTip(node.id);
          },
        },
          h('span', { className: 'kairo-bubble-icon', 'aria-hidden': 'true' }, icon),
          h('span', { className: 'kairo-bubble-text' }, text)
        ),
        h('div', { className: 'kairo-person-wrap' },
          h(PixelPerson, { variant: node.colorIndex || 0, state: info.working ? 'working' : personState, isRoot })
        ),
        h('div', { className: 'kairo-desk', 'aria-hidden': 'true' },
          h('span', { className: 'kairo-monitor' }, h('i'), h('b')),
          h('span', { className: 'kairo-keyboard' }),
          h('span', { className: 'kairo-mug' })
        ),
        h('span', { className: 'kairo-nameplate' },
          h('b', { className: 'kairo-nameplate-name' }, name),
          h('small', { className: 'kairo-nameplate-title' }, role)
        )
      );
    }

    function Courier({ move, t, paused }) {
      if (!move || move.phase !== 'travel') return null;
      const icons = { assign: '✉️', report: '📄', chat: '💬' };
      const variant = String(move.eventId || 'k').split('').reduce((a, ch) => a + ch.charCodeAt(0), 0) % COLORS.length;
      return h('div', {
        className: 'kairo-courier kairo-courier-' + move.kind + (move.reverse ? ' is-left' : '') + (paused ? ' is-paused' : ''),
        'aria-hidden': 'true',
        style: {
          '--sx': move.sx + 'px', '--sy': move.sy + 'px', '--ex': move.ex + 'px', '--ey': move.ey + 'px',
          '--dur': move.dur + 'ms',
        },
      },
        h('span', { className: 'kairo-courier-tag' }, t('move.' + move.kind)),
        h('span', { className: 'kairo-courier-buddy' }, h(PixelPerson, { variant, state: 'working', walking: true })),
        h('span', { className: 'kairo-courier-item' }, icons[move.kind] || '📨')
      );
    }

    function Backdrop() {
      const R = (key, x, y, w, hh, fill, extra) => h('rect', Object.assign({ key, x, y, width: w, height: hh, fill }, extra || {}));
      const parts = [];
      parts.push(R('wall', 0, 0, 600, 176, 'url(#kairo-wall)'));
      parts.push(R('wainscot', 0, 148, 600, 26, '#cb9a66'));
      parts.push(R('trim', 0, 143, 600, 5, '#95653d'));
      parts.push(R('baseboard', 0, 174, 600, 8, '#7b4e2d'));
      parts.push(R('floor', 0, 182, 600, 318, 'url(#kairo-floor)'));
      parts.push(R('floorShade', 0, 182, 600, 5, '#b07c49', { opacity: 0.32 }));

      // Two sunny windows.
      [364, 464].forEach((x, wi) => {
        const y = 20, w = 92, hh = 78, k = 'win' + wi;
        parts.push(R(k + 'f', x, y, w, hh, '#825331'));
        parts.push(R(k + 'i', x + 5, y + 5, w - 10, hh - 10, '#9ed9e6'));
        parts.push(R(k + 'sky', x + 5, y + 5, w - 10, 26, '#b6e4ed'));
        parts.push(R(k + 'c1', x + 12, y + 31, 22, 4, '#f8fbf2', { opacity: 0.9 }));
        parts.push(R(k + 'c2', x + 17, y + 27, 10, 4, '#f8fbf2', { opacity: 0.9 }));
        parts.push(R(k + 'c3', x + 61, y + 49, 20, 4, '#f8fbf2', { opacity: 0.8 }));
        parts.push(R(k + 'c4', x + 66, y + 45, 10, 4, '#f8fbf2', { opacity: 0.8 }));
        parts.push(R(k + 'mv', x + 46, y + 5, 3, hh - 10, '#825331'));
        parts.push(R(k + 'mh', x + 5, y + 43, w - 10, 3, '#825331'));
        parts.push(R(k + 'sill', x - 4, y + hh - 3, w + 8, 5, '#a86d3e'));
        parts.push(R(k + 'lip', x - 4, y + hh + 2, w + 8, 2, '#754827', { opacity: 0.55 }));
        parts.push(R(k + 'glint', x + 10, y + 9, 5, 16, '#ffffff', { opacity: 0.22 }));
      });
      // A small potted plant by the windows.
      parts.push(R('leaf1', 560, 78, 8, 30, '#3d8a59'));
      parts.push(R('leaf2', 568, 65, 9, 43, '#57a970'));
      parts.push(R('leaf3', 578, 73, 8, 35, '#4a9865'));
      parts.push(R('leaf4', 587, 84, 7, 24, '#6ab67c'));
      parts.push(R('leaf5', 553, 91, 8, 17, '#55a470'));
      parts.push(R('pot', 566, 108, 28, 28, '#c77a50'));
      parts.push(R('potRim', 562, 104, 36, 7, '#e19a6a'));
      parts.push(R('potStripe', 570, 116, 20, 3, '#df9569'));

      // Whiteboard with notes and a tiny bar chart.
      parts.push(R('wbFrame', 177, 24, 176, 92, '#865938'));
      parts.push(R('wbBoard', 183, 30, 164, 78, '#fff9e6'));
      parts.push(R('wbShine', 186, 33, 44, 2, '#ffffff', { opacity: 0.75 }));
      parts.push(R('wbTray', 224, 118, 82, 5, '#a36b40'));
      parts.push(R('wbMarkerA', 232, 114, 11, 4, '#d36e51', { rx: 1 }));
      parts.push(R('wbMarkerB', 247, 114, 11, 4, '#4f95a0', { rx: 1 }));
      parts.push(R('wbMarkerC', 262, 114, 8, 4, '#e8b13e', { rx: 1 }));
      parts.push(h('text', {
        key: 'wbTitle', x: 192, y: 49, fontSize: 11, fontFamily: 'monospace', fontWeight: 800,
        fill: '#5e6653', letterSpacing: 1.1,
      }, 'KAIRO STUDIO'));
      parts.push(R('wbLine1', 192, 57, 48, 3, '#d8c8a9'));
      parts.push(R('wbLine2', 192, 64, 66, 3, '#e3d4b9'));
      parts.push(R('wbLine3', 192, 71, 35, 3, '#e3d4b9'));
      [10, 19, 8, 22, 15].forEach((barH, bi) => {
        parts.push(R('wbBar' + bi, 194 + bi * 10, 99 - barH, 6, barH, bi === 3 ? '#e6a858' : '#b9cfb5'));
      });
      parts.push(R('wbBase', 191, 99, 55, 2, '#bca98c'));
      parts.push(R('noteA', 256, 52, 28, 25, '#ffe075'));
      parts.push(R('noteALine1', 261, 60, 18, 2, '#c49a36'));
      parts.push(R('noteALine2', 261, 66, 12, 2, '#c49a36'));
      parts.push(R('noteAStripe', 256, 52, 28, 5, '#f0c552'));
      parts.push(R('noteB', 288, 57, 25, 22, '#f5aaa1'));
      parts.push(R('noteBLine1', 292, 65, 16, 2, '#bb6c63'));
      parts.push(R('noteBLine2', 292, 70, 9, 2, '#bb6c63'));
      parts.push(R('noteBTape', 297, 55, 7, 3, '#fff1cf'));
      parts.push(R('noteC', 317, 53, 22, 26, '#b9e1cb'));
      parts.push(R('noteCLine1', 321, 63, 13, 2, '#5f967a'));
      parts.push(R('noteCLine2', 321, 69, 8, 2, '#5f967a'));
      parts.push(R('noteCTape', 324, 51, 8, 3, '#fff1cf'));

      // Bookshelf, with four rows of colourful pixel spines.
      parts.push(R('shelf', 14, 28, 86, 121, '#75492b'));
      parts.push(R('shelfIn', 19, 33, 76, 111, '#8e5c39'));
      const bookColors = ['#d66b52', '#f0b748', '#4e9aa2', '#7a70c5', '#e58a58', '#5cad72', '#e9dbb2', '#c96593'];
      for (let row = 0; row < 4; row++) {
        const base = 35 + row * 27;
        let bx = 22;
        let bi = row * 3;
        while (bx < 89) {
          const bw = 4 + ((bi * 3 + row) % 4);
          const bh = 15 + ((bi * 5 + row) % 6);
          if (bx + bw > 92) break;
          parts.push(R('bk' + row + '_' + bi, bx, base + 22 - bh, bw, bh, bookColors[bi % bookColors.length]));
          if (bi % 3 === 0) parts.push(R('bkl' + row + '_' + bi, bx + 1, base + 22 - bh + 3, bw - 2, 2, '#ffffff', { opacity: 0.3 }));
          bx += bw + 1;
          bi++;
        }
        parts.push(R('shelfBar' + row, 19, base + 22, 76, 4, '#704729'));
      }

      // Wall clock (hands tick slowly via CSS).
      parts.push(h('g', { key: 'clock' },
        h('circle', { cx: 147, cy: 68, r: 26, fill: '#6d462b' }),
        h('circle', { cx: 147, cy: 68, r: 21, fill: '#fff4d6' }),
        h('circle', { cx: 147, cy: 68, r: 18, fill: 'none', stroke: '#ddc49a', strokeWidth: 1 }),
        h('line', { className: 'kairo-clock-hand', x1: 147, y1: 68, x2: 147, y2: 52, stroke: '#61442e', strokeWidth: 2 }),
        h('line', { className: 'kairo-clock-hand kairo-clock-hand-hour', x1: 147, y1: 68, x2: 147, y2: 57, stroke: '#61442e', strokeWidth: 3 }),
        h('circle', { cx: 147, cy: 68, r: 2.8, fill: '#c6783e' })
      ));
      // Little bell caps on top of the clock.
      parts.push(R('clkBellL', 126, 35, 10, 5, '#d49544', { rx: 2 }));
      parts.push(R('clkBellR', 158, 35, 10, 5, '#d49544', { rx: 2 }));
      parts.push(h('circle', { key: 'clkDome', cx: 147, cy: 37, r: 10, fill: '#d49544' }));

      // Cozy rug under the manager's desk.
      parts.push(R('rug', 12, 230, 222, 252, '#bdd2a4', { rx: 22, stroke: '#789168', strokeWidth: 4 }));
      parts.push(R('rugIn', 22, 240, 202, 232, 'url(#kairo-rug)', { rx: 15, stroke: '#91a97d', strokeWidth: 3 }));
      parts.push(R('rugTag', 117, 458, 24, 7, '#fff1cd', { rx: 2, opacity: 0.7 }));

      // A warm floor mat marks the helpers' work area.
      parts.push(R('mat', 247, 194, 344, 278, '#f2ddb5', { rx: 14, opacity: 0.5 }));
      parts.push(R('matEdge', 247, 194, 344, 278, 'none', { rx: 14, stroke: '#d2ad76', strokeWidth: 2, opacity: 0.6 }));

      // Scattered floor accents.
      parts.push(R('sparkA', 286, 472, 8, 3, '#fff0c5', { opacity: 0.8 }));
      parts.push(R('sparkB', 296, 466, 3, 8, '#fff0c5', { opacity: 0.8 }));
      parts.push(R('sparkC', 560, 228, 8, 3, '#fff0c5', { opacity: 0.7 }));
      parts.push(R('sparkD', 566, 222, 3, 8, '#fff0c5', { opacity: 0.7 }));

      return h('svg', {
        className: 'kairo-backdrop', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice',
        'aria-hidden': 'true', focusable: 'false',
      },
        h('defs', null,
          h('pattern', { id: 'kairo-wall', width: 24, height: 24, patternUnits: 'userSpaceOnUse' },
            h('rect', { width: 24, height: 24, fill: '#f3ddaf' }),
            h('rect', { width: 12, height: 24, fill: '#f6e4b8' }),
            h('rect', { y: 11, width: 24, height: 1, fill: '#ebd29f' })
          ),
          h('pattern', { id: 'kairo-floor', width: 80, height: 40, patternUnits: 'userSpaceOnUse' },
            h('rect', { width: 80, height: 40, fill: '#e6bf88' }),
            h('rect', { y: 0, width: 80, height: 2, fill: '#d3a871' }),
            h('rect', { y: 20, width: 80, height: 2, fill: '#d3a871' }),
            h('rect', { x: 40, width: 2, height: 20, fill: '#d2a66e' }),
            h('rect', { x: 14, y: 22, width: 2, height: 18, fill: '#d2a66e' }),
            h('rect', { x: 4, y: 8, width: 22, height: 3, fill: '#efcd9a', opacity: 0.55 })
          ),
          h('pattern', { id: 'kairo-rug', width: 28, height: 28, patternUnits: 'userSpaceOnUse' },
            h('rect', { width: 28, height: 28, fill: '#d7e3b9' }),
            h('rect', { width: 28, height: 3, fill: '#b9cc9b' }),
            h('rect', { width: 3, height: 28, fill: '#b9cc9b' }),
            h('rect', { x: 11, y: 11, width: 6, height: 6, fill: '#c3d5a5' })
          )
        ),
        parts
      );
    }

    function SceneFx({ scene }) {
      if (scene === 'rain') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-rain', 'aria-hidden': 'true' },
          h('span', { className: 'kairo-rain-glass kairo-rain-glass-l' }),
          h('span', { className: 'kairo-rain-glass kairo-rain-glass-r' }),
          h('span', { className: 'kairo-rain-ripple kairo-rain-ripple-0' }),
          h('span', { className: 'kairo-rain-ripple kairo-rain-ripple-1' }),
          h('span', { className: 'kairo-rain-ripple kairo-rain-ripple-2' }),
          h('span', { className: 'kairo-rain-ripple kairo-rain-ripple-3' })
        );
      }
      if (scene === 'sunset') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-sunset', 'aria-hidden': 'true' },
          h('span', { className: 'kairo-dusk-sun' }),
          h('span', { className: 'kairo-dusk-haze' }),
          ['a', 'b', 'c', 'd', 'e'].map((key) => h('span', { key, className: 'kairo-dusk-leaf kairo-dusk-leaf-' + key }))
        );
      }
      if (scene === 'night') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-night', 'aria-hidden': 'true' },
          Array.from({ length: 18 }, (_, i) => h('i', {
            key: 'star' + i, className: 'kairo-star',
            style: {
              left: ((i % 2 ? 78.7 : 62) + ((i * 7 + 3) % 12)) + '%',
              top: (5.5 + ((i * 5 + 1) % 12)) + '%',
              animationDelay: ((-i * 0.37) % 3).toFixed(2) + 's',
            },
          })),
          h('span', { className: 'kairo-moon' }),
          h('div', { className: 'kairo-lanterns' }, Array.from({ length: 9 }, (_, i) => h('i', { key: i }))),
          [0, 1, 2, 3].map((i) => h('span', { key: 'fly' + i, className: 'kairo-firefly kairo-firefly-' + i }))
        );
      }
      return h('div', { className: 'kairo-scene-fx kairo-fx-morning', 'aria-hidden': 'true' },
        h('span', { className: 'kairo-sunbeam kairo-sunbeam-a' }),
        h('span', { className: 'kairo-sunbeam kairo-sunbeam-b' }),
        Array.from({ length: 9 }, (_, i) => h('i', {
          key: 'mote' + i, className: 'kairo-mote',
          style: { left: ((i * 31 + 14) % 93) + '%', top: ((i * 17 + 8) % 72) + '%', animationDelay: ((-i * 0.7) % 5).toFixed(2) + 's' },
        }))
      );
    }

    function TeamBranch({ entry, byId, t, selectedId, hoveredId, transients, flash, registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory }) {
      const node = entry.node;
      const parent = node.orgParentId ? byId.get(node.orgParentId) : null;
      const direct = !parent || parent.isRoot;
      const parentName = parent ? displayName(parent, t) : t('rootName');
      const route = direct ? '· ' + t('teamDirect') : '↳ ' + parentName;
      const fullRoute = direct ? t('teamDirect') : t('teamReportsTo', { name: parentName });
      const depth = node.orgDepth || 1;
      const title = personaTitle(node, t);
      const shared = { byId, t, selectedId, hoveredId, transients, flash, registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory };
      return h('section', {
        className: 'kairo-team ' + (entry.children.length ? 'is-branch' : 'is-leaf') + (direct ? ' is-direct' : ' is-nested'),
        'data-agent-id': node.id, 'data-depth': depth, 'data-tone': node.roleTone || 'sage',
        'aria-label': displayName(node, t) + ' · ' + title + ' · ' + t('teamLevel', { n: depth }),
      },
        h('header', { className: 'kairo-team-head' },
          h('span', { className: 'kairo-team-icon', 'aria-hidden': 'true' }, ROLE_ICON[node.personaRole] || '✨'),
          h('b', { className: 'kairo-team-name' }, t(node.deptKey || 'deptHelper')),
          h('span', { className: 'kairo-team-route', title: fullRoute }, route),
          h('span', { className: 'kairo-team-level' }, t('teamLevel', { n: depth }))
        ),
        h(Worker, {
          node, isRoot: false, selected: selectedId === node.id, hovered: hoveredId === node.id,
          transient: transients[node.id] || null, flash: flash && flash.id === node.id ? flash : null,
          registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, t,
        }),
        entry.children.length
          ? h('div', { className: 'kairo-team-kids' },
              entry.children.map((child) => h(TeamBranch, Object.assign({ key: child.node.id, entry: child }, shared)))
            )
          : null
      );
    }

    function Dossier({ node, snapshot, agents, byId, nameOf, t, now, onBack, pinned = false, onPin, onOpenHistory }) {
      if (!node) return null;
      const cur = node.current || {};
      const info = agentBubbleInfo(node, t);
      const meaning = currentMeaning(node, t);
      const teamAgents = Array.isArray(agents) ? agents : [];
      const chain = chainOf(node, byId);
      const parent = node.orgParentId ? byId.get(node.orgParentId) : null;
      const kidCount = teamAgents.filter((a) => a.orgParentId === node.id).length;
      const maxDepth = teamAgents.reduce((m, a) => Math.max(m, a.isRoot ? 0 : (a.orgDepth || 0)), 0);
      const chainParts = [];
      chain.forEach((a, index) => {
        if (index) chainParts.push(h('span', { key: a.id + '-arrow', className: 'kairo-chain-arrow', 'aria-hidden': 'true' }, '›'));
        chainParts.push(h('button', {
          key: a.id, type: 'button', className: 'kairo-chain-chip' + (a.id === node.id ? ' is-current' : ''),
          onClick: () => onPin(a.id), title: displayName(a, t) + ' · ' + personaTitle(a, t),
          'aria-current': a.id === node.id ? 'true' : undefined,
        }, (a.isRoot ? '🏪 ' : '') + displayName(a, t)));
      });
      const chainMeta = node.isRoot
        ? (kidCount ? t('chainRootMeta', { n: kidCount, levels: maxDepth }) : t('chainRootEmpty'))
        : t('chainMeta', { parent: parent ? displayName(parent, t) : t('rootName'), depth: node.orgDepth || 1 }) + (kidCount ? ' · ' + t('chainLead', { n: kidCount }) : '');
      const recent = ((snapshot && snapshot.feed) || [])
        .filter((item) => item.agentId === node.id || item.targetId === node.id)
        .slice(-6).reverse();
      const activeMs = node.status === 'running' && node.startedAt ? Math.max(0, now - node.startedAt) : 0;
      const taskText = clean(node.task, 420) || (node.isRoot ? t('rootTaskEmpty') : t('noTask'));
      const stats = node.stats || {};
      const metrics = [
        ['tools', stats.tools], ['edits', stats.edits], ['searches', stats.searches],
        ['commands', stats.commands], ['messages', stats.messages], ['spawns', stats.spawns],
      ];
      const statusClass = node.status === 'running' ? 'is-running' : node.status === 'error' ? 'is-error' : node.status === 'done' ? 'is-done' : '';
      return h('aside', { className: 'kairo-dossier', 'aria-label': t('dossierTitle') },
        h('div', { className: 'kairo-dossier-scroll' },
          h('div', { className: 'kairo-dossier-top' },
            h('span', { className: 'kairo-eyebrow' }, t('dossierTitle')),
            h('span', { className: 'kairo-view-chip' }, node.isRoot ? t('dossierRoot') : (pinned ? t('dossierPinned') : t('dossierHover')))
          ),
          h('div', { className: 'kairo-dossier-person' },
            h('div', { className: 'kairo-dossier-avatar' },
              h(PixelPerson, { variant: node.colorIndex || 0, state: info.working ? 'working' : 'idle', isRoot: node.isRoot })
            ),
            h('div', { className: 'kairo-dossier-name' },
              h('strong', { title: personaTitle(node, t) + ' · DSH: ' + (node.name || nameOf(node.id)) }, displayName(node, t)),
              h('small', { title: clean(node.path || node.name || '', 80) }, personaTitle(node, t))
            ),
            h('span', { className: 'kairo-status ' + statusClass }, t(statusKey(node)))
          ),
          h('div', { className: 'kairo-dossier-card kairo-chain-card' },
            h('div', { className: 'kairo-chain-head' },
              h('span', { className: 'kairo-card-label' }, t('chainTitle')),
              h('span', { className: 'kairo-chain-level' }, t('teamLevel', { n: node.orgDepth || 0 }))
            ),
            h('div', { className: 'kairo-chain' }, chainParts),
            h('div', { className: 'kairo-chain-meta' }, chainMeta)
          ),
          h('div', { className: 'kairo-dossier-card kairo-now-card' },
            h('span', { className: 'kairo-card-label' }, t('actionNow')),
            h('div', { className: 'kairo-now-line' },
              h('span', { className: 'kairo-now-icon', 'aria-hidden': 'true' }, info.icon),
              h('strong', null, info.text)
            ),
            cur.kind === 'tool'
              ? h('div', null,
                  h('div', { className: 'kairo-meaning' },
                    h('span', { className: 'kairo-meaning-kicker' }, '💡 ' + t('meaningTitle')),
                    h('p', { className: 'kairo-meaning-text' }, meaning)
                  ),
                  h('span', { className: 'kairo-command-label' }, '⌨ ' + t('commandLabel')),
                  h('div', { className: 'kairo-command-line' },
                    h('span', { className: 'kairo-detail-code', title: cur.tool || '' }, cur.tool || 'tool')
                  ),
                  h('p', { className: 'kairo-detail' }, clean(cur.detail || cur.summary || '', 600) || t('detailToolNone'))
                )
              : (currentDetail(node, 600) ? h('p', { className: 'kairo-detail' }, currentDetail(node, 600)) : null)
          ),
          h('div', { className: 'kairo-dossier-card' },
            h('span', { className: 'kairo-card-label' }, t('currentTask')),
            h('p', { className: 'kairo-task-text' }, taskText),
            activeMs > 0 ? h('span', { className: 'kairo-elapsed' }, '⏱ ' + formatElapsed(activeMs, t)) : null
          ),
          h('div', { className: 'kairo-metrics' },
            metrics.map(([key, value]) => h('div', { key, className: 'kairo-metric' },
              h('b', null, Number(value) || 0),
              h('span', null, t('metric' + key.charAt(0).toUpperCase() + key.slice(1)))
            ))
          ),
          h('div', { className: 'kairo-dossier-recent' },
            h('span', { className: 'kairo-card-label' }, t('recent')),
            recent.length
              ? h('ul', null, recent.map((item) => h('li', { key: item.id },
                  h('i', { className: 'kairo-feed-dot is-' + item.kind }),
                  h('span', null, feedSentence(item, nameOf, t))
                )))
              : h('p', { className: 'kairo-empty-small' }, t('noRecent'))
          )
        ),
        h('div', { className: 'kairo-dossier-foot' },
          h('div', { className: 'kairo-dossier-actions' },
            !node.isRoot
              ? h('button', { type: 'button', className: 'kairo-dossier-btn', onClick: onBack }, '← ' + t('backToManager'))
              : null,
            h('button', {
              type: 'button', className: 'kairo-dossier-btn kairo-journal-btn',
              onClick: () => { if (onOpenHistory) onOpenHistory(node.id); }, title: t('journalOpenTitle'),
            }, '📒 ' + t('journalOpen'))
          ),
          node.isRoot ? h('p', { className: 'kairo-empty-small' }, t('hoverHint')) : null
        )
      );
    }

    function HoverCard({ tip, node, snapshot, byId, nameOf, t, vw, vh }) {
      if (!tip || !node) return null;
      const cur = node.current || {};
      const info = agentBubbleInfo(node, t);
      const meaning = currentMeaning(node, t);
      const parent = node.orgParentId ? byId.get(node.orgParentId) : null;
      const rank = node.isRoot
        ? t('hoverRootRank')
        : t('hoverRank', { depth: node.orgDepth || 1, parent: parent ? displayName(parent, t) : t('rootName') }) + (node.childCount ? ' · ' + t('teamLead', { n: node.childCount }) : '');
      const width = Math.min(326, vw - 16);
      const left = clamp(tip.rect.left + tip.rect.width / 2 - width / 2, 8, Math.max(8, vw - width - 8));
      const estimate = meaning ? 292 : 190;
      let top = tip.rect.top - estimate;
      if (top < 8) top = tip.rect.bottom + 10;
      top = clamp(top, 8, Math.max(8, vh - Math.min(estimate, vh - 16) - 8));
      const task = clean(node.task, 320) || (node.isRoot ? t('rootTaskEmpty') : t('noTask'));
      const detail = currentDetail(node, 600) || t('hoverToPreview');
      return h('div', { className: 'kairo-hovercard', role: 'tooltip', style: { left, top, width } },
        h('div', { className: 'kairo-hovercard-top' },
          h('span', { className: 'kairo-hovercard-kicker' }, '🔎 ' + t('detailLabel')),
          h('span', { className: 'kairo-view-chip' }, t(statusKey(node)))
        ),
        h('div', { className: 'kairo-hovercard-name' },
          h('span', null, displayName(node, t)),
          h('small', null, personaTitle(node, t))
        ),
        h('div', { className: 'kairo-hovercard-rank' }, '🌿 ' + rank),
        h('div', { className: 'kairo-hovercard-main' },
          h('span', { 'aria-hidden': 'true' }, info.icon),
          h('span', null, info.text)
        ),
        meaning ? h('div', { className: 'kairo-hover-meaning' },
          h('span', { className: 'kairo-meaning-kicker' }, '💡 ' + t('meaningTitle')),
          h('p', { className: 'kairo-meaning-text' }, meaning)
        ) : null,
        cur.kind === 'tool' ? h('code', { className: 'kairo-hovercard-code' }, t('detailTool', { tool: cur.tool || 'tool' })) : null,
        h('div', { className: 'kairo-hovercard-detail' }, detail),
        h('div', { className: 'kairo-hovercard-rule' }),
        h('div', { className: 'kairo-hovercard-task' }, '📌 ' + task),
        h('div', { className: 'kairo-hovercard-hint' },
          h('span', null, t('clickToFollow')),
          h('span', null, '📒 ' + t('doubleClickHistory')),
          node.status === 'running' && node.startedAt ? h('span', null, '⏱ ' + formatElapsed(Math.max(0, Date.now() - node.startedAt), t)) : null
        )
      );
    }

    // ---------------------------------------------------------------------
    // Styles (kept in one injected tag; no build step or external fonts)
    // ---------------------------------------------------------------------
    const CSS = `
.kairo-root, .kairo-root * { box-sizing: border-box; }
.kairo-root { font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", "Segoe UI", system-ui, sans-serif; -webkit-font-smoothing: antialiased; text-align: left; line-height: 1.35; }
.kairo-root button, .kairo-root select { font: inherit; }
.kairo-root button { cursor: pointer; }
.kairo-root button:disabled { cursor: not-allowed; opacity: .48; }
.kairo-root :focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, #e69a35); outline-offset: 2px; }

.kairo-pill { position: fixed; right: 18px; bottom: 18px; z-index: 1700; pointer-events: auto; display: flex; align-items: center; gap: 9px; border: 2px solid #6b4b2e; border-radius: 14px; background: #fff6e0; color: #372515; padding: 8px 12px 8px 8px; box-shadow: 0 3px 0 #4e341f, 0 10px 24px rgba(0, 0, 0, .25); transition: transform .14s ease, box-shadow .14s ease; font-family: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; line-height: 1.15; text-align: left; }
.kairo-pill:hover { transform: translateY(-2px); box-shadow: 0 5px 0 #4e341f, 0 14px 28px rgba(0, 0, 0, .28); }
.kairo-pill:active { transform: translateY(2px); box-shadow: 0 1px 0 #4e341f, 0 5px 12px rgba(0, 0, 0, .2); }
.kairo-pill-icon { display: flex; flex: 0 0 auto; filter: drop-shadow(0 2px 0 rgba(70, 40, 20, .22)); }
.kairo-pill-text { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }
.kairo-pill-text b { font: 800 13px/1.1 "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; color: #3c2a1b; letter-spacing: .4px; white-space: nowrap; }
.kairo-pill-text small { font: 600 10.5px/1.15 "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; color: #745a3f; white-space: nowrap; }
.kairo-pill-dot { width: 7px; height: 7px; border-radius: 50%; background: #53a568; box-shadow: 0 0 0 2px rgba(83, 165, 104, .2); animation: kairo-blink 2.2s steps(2, end) infinite; flex: 0 0 auto; align-self: flex-start; margin-top: 3px; }
.kairo-pill-dot.is-offline { background: #bd5943; animation: none; }
.kairo-pill-dot.is-loading { background: #b18a4b; }

.kairo-header-btn { display: inline-flex; align-items: center; gap: 6px; height: 27px; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2, #c8b9a6); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #faf4e8); color: var(--dsw-alias-label-primary, #35281b); font: 600 12px/1 "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; cursor: pointer; white-space: nowrap; transition: background .12s ease, transform .12s ease, border-color .12s ease; }
.kairo-header-btn:hover { background: var(--dsw-alias-bg-layer-2, #fff7e7); border-color: #c89a5f; transform: translateY(-1px); }
.kairo-header-btn:active { transform: translateY(1px); }
.kairo-header-btn.is-active { background: #ffe3ae; border-color: #b98546; color: #4a3016; box-shadow: inset 0 0 0 1px rgba(255, 245, 219, .55); }
.kairo-header-btn svg { flex: 0 0 auto; }

.kairo-panel { position: fixed; right: 18px; bottom: 18px; z-index: 1700; pointer-events: auto; width: min(900px, calc(100vw - 24px)); height: min(680px, calc(100vh - 24px)); min-height: 430px; display: flex; flex-direction: column; overflow: hidden; border: 3px solid #5a3e28; border-radius: 16px; background: var(--dsw-alias-bg-overlay, #fbf4e7); color: var(--dsw-alias-label-primary, #30251b); box-shadow: 0 5px 0 #33241a, 0 24px 56px rgba(0, 0, 0, .34), 0 0 0 2px rgba(255, 244, 220, .16); }
.kairo-panel.is-maximized { left: 10px !important; top: 10px !important; right: 10px !important; bottom: 10px !important; width: auto !important; height: auto !important; min-height: 0; }

.kairo-titlebar { display: flex; align-items: center; gap: 10px; height: 52px; min-height: 52px; padding: 0 9px 0 12px; background: linear-gradient(180deg, #ffd88f 0, #f5bd65 100%); border-bottom: 3px solid #7c512e; color: #3a2715; user-select: none; touch-action: none; cursor: grab; }
.kairo-titlebar:active { cursor: grabbing; }
.kairo-title-brand { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; min-width: 0; }
.kairo-title-icon { display: flex; flex: 0 0 auto; filter: drop-shadow(0 2px 0 rgba(80, 45, 20, .25)); }
.kairo-title-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.kairo-title-text b { font-size: 17px; line-height: 1.1; letter-spacing: 1px; font-weight: 800; color: #382411; text-shadow: 0 1px 0 rgba(255, 255, 255, .35); white-space: nowrap; }
.kairo-title-text small { display: flex; align-items: center; gap: 4px; font-size: 10px; color: #6c4825; white-space: nowrap; }
.kairo-live-dot { width: 6px; height: 6px; border-radius: 50%; background: #3d9b58; display: inline-block; animation: kairo-blink 2.2s steps(2, end) infinite; flex: 0 0 auto; }
.kairo-live-dot.is-offline { background: #bd5943; animation: none; }
.kairo-live-dot.is-loading { background: #a57a36; }
.kairo-project-wrap { display: flex; align-items: center; gap: 6px; flex: 1 1 auto; min-width: 0; justify-content: flex-end; }
.kairo-project-label { flex: 0 0 auto; font-size: 10px; font-weight: 700; color: #7a5129; white-space: nowrap; background: rgba(255, 255, 255, .35); border: 1px solid rgba(110, 72, 35, .24); border-radius: 6px; padding: 2px 6px; }
.kairo-project-select { min-width: 0; max-width: 330px; width: 100%; height: 29px; border: 2px solid #8a5a32; border-radius: 7px; background: #fff7e6; color: #3a2818; font-size: 12px; font-weight: 600; padding: 0 8px; cursor: pointer; box-shadow: 0 2px 0 rgba(90, 52, 25, .25); }
.kairo-project-select:disabled { opacity: .65; cursor: default; }
.kairo-window-btns { display: flex; gap: 5px; flex: 0 0 auto; margin-left: 4px; }
.kairo-window-btn { width: 28px; height: 28px; display: grid; place-items: center; border: 2px solid #82552f; border-radius: 7px; background: #fff0cf; color: #56361e; font-size: 15px; font-weight: 800; line-height: 1; box-shadow: 0 2px 0 #9a6b3e; padding: 0; }
.kairo-window-btn:hover { background: #fff9ea; }
.kairo-window-btn:active { transform: translateY(2px); box-shadow: none; }
.kairo-window-btn.is-close:hover { background: #f5b1a2; }

.kairo-body { position: relative; flex: 1 1 auto; min-height: 0; display: flex; overflow: hidden; background: var(--dsw-alias-bg-base, #f2e6ce); }
.kairo-main { position: relative; flex: 1 1 auto; min-width: 0; min-height: 0; overflow: hidden; }
        .kairo-state { width: 100%; height: 100%; min-height: 240px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 24px; text-align: center; color: #7a6247; background: radial-gradient(circle at 50% 30%, #fffaf0 0%, #f8ebd0 64%, #eddcb9 100%); }
.kairo-state-icon { font-size: 32px; line-height: 1; animation: kairo-float 2.4s steps(4, end) infinite; }
.kairo-state-title { font-size: 15px; font-weight: 700; color: var(--dsw-alias-label-primary, #3c2d20); }
.kairo-state-hint { font-size: 12px; max-width: 300px; line-height: 1.6; }
.kairo-paused-banner { position: absolute; left: 50%; top: 8px; transform: translateX(-50%); z-index: 90; max-width: calc(100% - 24px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border: 2px solid #6e5436; background: #fff4d6; color: #4d3921; border-radius: 999px; padding: 5px 12px; font-size: 11px; font-weight: 700; box-shadow: 0 3px 0 rgba(70, 45, 20, .22); pointer-events: none; }

.kairo-scene { position: relative; width: 100%; height: 100%; overflow: hidden; isolation: isolate; background: #ecd6a1; }
.kairo-backdrop { position: absolute; inset: 0; width: 100%; height: 100%; display: block; image-rendering: pixelated; pointer-events: none; user-select: none; }
.kairo-root-zone { position: absolute; left: 1.5%; top: 26%; width: 29%; bottom: 5%; display: flex; align-items: flex-end; justify-content: center; z-index: 4; pointer-events: none; }
.kairo-root-zone > .kairo-worker { pointer-events: auto; }
.kairo-agents-zone { position: absolute; left: 32%; right: 1.2%; top: 15.5%; bottom: 2.2%; z-index: 5; overflow-y: auto; overflow-x: hidden; display: flex; align-items: flex-start; justify-content: center; scrollbar-width: thin; scrollbar-color: #b78d5a transparent; padding: 2px 3px 4px 2px; }
.kairo-org { width: 100%; column-count: 2; column-gap: 7px; column-fill: balance; }
  .kairo-org.is-wide { column-count: 3; }
  .kairo-org.is-wide.is-deep { column-count: 2; }
.kairo-org.is-single { column-count: 1; max-width: 330px; margin: 0 auto; }
.kairo-org-head { column-span: all; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 1px 7px; padding: 4px 9px; border: 1.5px solid #c6a473; border-radius: 8px; background: rgba(255, 249, 229, .92); box-shadow: 0 2px 0 rgba(90, 60, 30, .10); color: #5a4129; font-size: 10px; line-height: 1.35; break-inside: avoid; }
.kairo-org-head b { font-size: 11px; letter-spacing: .3px; color: #4c3520; white-space: nowrap; }
.kairo-org-legend { color: #765b3e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kairo-org.is-wide .kairo-org-head { font-size: 11px; padding: 5px 11px; }
.kairo-org.is-wide .kairo-org-head b { font-size: 12px; }

.kairo-team { --team-edge: #8aad87; --team-bg: #eef5e8; display: block; width: 100%; margin: 0 0 8px; padding: 0 2px 2px; border: 1.5px solid #b3966e; border-top: 4px solid var(--team-edge); border-radius: 10px; background: linear-gradient(180deg, var(--team-bg) 0%, rgba(255, 251, 237, .88) 86%); box-shadow: 0 2px 0 rgba(80, 55, 30, .14); overflow: hidden; break-inside: avoid; break-inside: avoid-column; }
.kairo-team[data-tone="mint"] { --team-edge: #7daf92; --team-bg: #e9f5e9; }
.kairo-team[data-tone="sky"] { --team-edge: #7ca4c8; --team-bg: #e8f2fa; }
.kairo-team[data-tone="lemon"] { --team-edge: #cfb052; --team-bg: #faf3d3; }
.kairo-team[data-tone="rose"] { --team-edge: #d39298; --team-bg: #faeae9; }
.kairo-team[data-tone="lilac"] { --team-edge: #aa91c2; --team-bg: #f2ebf8; }
.kairo-team[data-tone="peach"] { --team-edge: #d99d6c; --team-bg: #fbefdf; }
.kairo-team[data-tone="sage"] { --team-edge: #96aa82; --team-bg: #eef3e3; }
.kairo-team[data-tone="gold"] { --team-edge: #cda047; --team-bg: #fff0c6; }
.kairo-team-head { display: flex; align-items: center; gap: 3px; padding: 3px 3px 0; min-height: 19px; font-size: 9.5px; line-height: 1.35; color: #6c5137; white-space: nowrap; overflow: hidden; }
.kairo-team-icon { flex: 0 0 auto; font-size: 11px; line-height: 1; }
.kairo-team-name { flex: 0 0 auto; font-size: 10px; font-weight: 800; color: #49331e; }
.kairo-team-route { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; color: #765b3d; }
.kairo-team-level { flex: 0 0 auto; padding: 0 5px; border: 1px solid #caae79; border-radius: 999px; background: #fff6d9; color: #6e4d28; font-size: 8.5px; font-weight: 800; line-height: 1.35; }
.kairo-team > .kairo-worker { width: 100%; max-width: none; padding-left: 2px; padding-right: 2px; }
  .kairo-team-kids { position: relative; display: flex; flex-direction: column; margin: 0 0 2px 6px; padding-left: 5px; border-left: 2px dashed var(--team-edge, #b5a17c); }
.kairo-team-kids > .kairo-team { position: relative; margin-bottom: 4px; border-width: 1.5px; border-top-width: 3px; border-radius: 8px; background: rgba(255, 252, 244, .84); box-shadow: none; padding: 0 1px 1px; }
  .kairo-team-kids > .kairo-team::before { content: ""; position: absolute; left: -7px; top: 16px; width: 7px; border-top: 2px dashed var(--team-edge, #b5a17c); }
.kairo-team.is-nested > .kairo-team-head { min-height: 17px; padding-top: 2px; font-size: 9px; }
.kairo-team.is-nested > .kairo-team-head .kairo-team-name { font-size: 9.5px; }

.kairo-worker { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 0; padding: 20px 2px 32px; min-width: 0; cursor: pointer; outline: none; border-radius: 12px; transition: background .12s ease; -webkit-tap-highlight-color: transparent; }
.kairo-worker:hover, .kairo-worker.is-hovered { background: radial-gradient(ellipse at 50% 74%, rgba(255, 246, 210, .42), transparent 70%); }
.kairo-worker:focus-visible { outline: 2px solid #ffcf63; outline-offset: -2px; background: rgba(255, 244, 203, .28); }
.kairo-root-worker { width: 100%; max-width: 240px; padding: 22px 4px 34px; }
.kairo-worker.is-selected .kairo-nameplate { background: #ffd56a; border-color: #5b3b1f; box-shadow: 0 0 0 2px rgba(255, 213, 106, .5); }

.kairo-bubble { position: relative; z-index: 6; display: inline-flex; align-items: center; gap: 4px; max-width: 100%; margin-bottom: 1px; padding: 4px 7px 4px 6px; border: 2px solid #5d4530; border-radius: 9px; background: #fffdf4; color: #3e2e20; font-size: 11px; font-weight: 650; line-height: 1.25; white-space: nowrap; box-shadow: 0 2px 0 rgba(74, 50, 28, .2); transition: transform .14s ease, background .14s ease, border-color .14s ease; flex: 0 0 auto; cursor: help; }
.kairo-bubble::after { content: ""; position: absolute; left: 50%; bottom: -6px; width: 8px; height: 8px; background: inherit; border-right: 2px solid #5d4530; border-bottom: 2px solid #5d4530; transform: translateX(-50%) rotate(45deg); border-bottom-right-radius: 1px; }
.kairo-bubble-icon { font-size: 11px; line-height: 1; flex: 0 0 auto; }
.kairo-bubble-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.kairo-bubble.tone-idle { background: #f6eedf; color: #76614a; border-color: #8c745b; font-weight: 500; }
.kairo-bubble.tone-idle::after { background: #f6eedf; border-color: #8c745b; }
.kairo-bubble.tone-done { background: #e3f4db; border-color: #4e7a4b; color: #315332; }
.kairo-bubble.tone-done::after { background: #e3f4db; border-color: #4e7a4b; }
.kairo-bubble.tone-error { background: #ffe5da; border-color: #a8503f; color: #7a2f22; }
.kairo-bubble.tone-error::after { background: #ffe5da; border-color: #a8503f; }
.kairo-bubble.tone-assign { background: #ffe7a9; border-color: #8e5a22; color: #4c2d10; animation: kairo-pop .28s steps(3, end); }
.kairo-bubble.tone-assign::after { background: #ffe7a9; border-color: #8e5a22; }
.kairo-bubble.tone-report { background: #d8f2f0; border-color: #2f7878; color: #1f4d4e; animation: kairo-pop .28s steps(3, end); }
.kairo-bubble.tone-report::after { background: #d8f2f0; border-color: #2f7878; }
.kairo-bubble.tone-chat { background: #f3ddf5; border-color: #80508f; color: #55305e; animation: kairo-pop .28s steps(3, end); }
.kairo-bubble.tone-chat::after { background: #f3ddf5; border-color: #80508f; }
.kairo-worker:hover .kairo-bubble, .kairo-worker.is-hovered .kairo-bubble { transform: translateY(-2px); }
.kairo-root-worker .kairo-bubble { font-size: 12px; padding: 5px 9px; max-width: 96%; }

.kairo-person-wrap { position: relative; z-index: 3; width: 46px; height: 68px; margin-bottom: -10px; display: flex; align-items: flex-end; justify-content: center; flex: 0 0 auto; transition: transform .14s ease; filter: drop-shadow(0 3px 0 rgba(65, 40, 20, .18)); }
.kairo-root-worker .kairo-person-wrap { width: 64px; height: 96px; margin-bottom: -13px; }
.kairo-worker:hover .kairo-person-wrap, .kairo-worker.is-hovered .kairo-person-wrap { transform: translateY(-2px); }
.kairo-person { display: block; width: 100%; height: 100%; overflow: visible; }
.kairo-person.is-working .kairo-p-body { animation: kairo-bob .9s steps(2, end) infinite; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-working .kairo-arm-r { animation: kairo-type .3s steps(2, end) infinite alternate; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-working .kairo-arm-l { animation: kairo-type .42s steps(2, end) infinite alternate-reverse; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-idle .kairo-p-body { animation: kairo-breathe 2.8s steps(2, end) infinite; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-idle .kairo-eye { transform-box: fill-box; transform-origin: center; animation: kairo-eyeblink 4.6s steps(1, end) infinite; }
.kairo-person.is-done .kairo-arm-r { animation: kairo-cheer 1.1s steps(2, end) 2; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-error .kairo-p-body { animation: kairo-shake .36s steps(2, end) 3; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-walking .kairo-leg-l { animation: kairo-step .28s steps(2, end) infinite alternate; transform-box: fill-box; }
.kairo-person.is-walking .kairo-leg-r { animation: kairo-step .28s steps(2, end) infinite alternate-reverse; transform-box: fill-box; }
.kairo-person.is-walking .kairo-p-body { animation: kairo-walkbob .56s steps(2, end) infinite alternate; transform-box: fill-box; transform-origin: center bottom; }
.kairo-person.is-walking.is-working .kairo-arm-r, .kairo-person.is-walking.is-working .kairo-arm-l { animation: none; }

.kairo-desk { position: relative; z-index: 4; width: 82%; max-width: 92px; min-width: 72px; height: 22px; border: 2px solid #5b3a22; border-radius: 4px 4px 3px 3px; background: linear-gradient(#e6ae6e 0, #e6ae6e 6px, #c98849 6px, #bf7d40 100%); box-shadow: inset 0 2px 0 rgba(255, 230, 185, .55), 0 3px 0 rgba(67, 42, 22, .26); margin-top: -10px; flex: 0 0 auto; }
.kairo-root-worker .kairo-desk { width: 88%; max-width: 130px; height: 26px; margin-top: -12px; }
.kairo-desk::before { content: ""; position: absolute; left: 6px; right: 6px; top: 8px; height: 1px; background: rgba(94, 56, 28, .25); }
.kairo-monitor { position: absolute; left: 7px; bottom: 12px; width: 24px; height: 19px; background: #4e5a63; border: 2px solid #2f353a; border-radius: 3px; box-shadow: 0 1px 0 rgba(0, 0, 0, .25); display: block; transform: rotate(-2deg); }
.kairo-monitor > i { position: absolute; left: 2px; right: 2px; top: 2px; height: 8px; background: linear-gradient(135deg, #8dd1d5 0, #bfe2d0 45%, #ffdc86 100%); box-shadow: 0 0 0 1px #242b2e; display: block; }
.kairo-monitor > b { position: absolute; left: 50%; bottom: -5px; width: 8px; height: 5px; background: #394247; transform: translateX(-50%); display: block; }
.kairo-root-worker .kairo-monitor { left: 9px; bottom: 14px; width: 30px; height: 23px; }
.kairo-root-worker .kairo-monitor > i { height: 10px; }
.kairo-keyboard { position: absolute; left: 50%; bottom: 4px; width: 26px; height: 5px; transform: translateX(-50%); background: repeating-linear-gradient(90deg, #e8dbc1 0 3px, #bda889 3px 4px); border: 1px solid #8e6b4c; border-radius: 2px; display: block; }
.kairo-mug { position: absolute; right: 9px; bottom: 11px; width: 9px; height: 10px; background: #f4eee1; border: 2px solid #6f5a46; border-radius: 2px 2px 3px 3px; display: block; }
.kairo-mug::after { content: ""; position: absolute; right: -5px; top: 1px; width: 5px; height: 5px; border: 2px solid #6f5a46; border-left: none; border-radius: 0 3px 3px 0; }

.kairo-nameplate { position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); max-width: 98%; overflow: hidden; z-index: 7; padding: 1px 7px 2px; border-radius: 6px; background: #fff4d9; border: 1.5px solid #72502f; color: #4a3320; line-height: 1.15; box-shadow: 0 1px 0 rgba(66, 43, 22, .2); pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 0; }
.kairo-nameplate-name { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10.5px; font-weight: 800; color: #493120; }
.kairo-nameplate-title { display: block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 8.5px; font-weight: 650; color: #7d5f3f; letter-spacing: .1px; }
.kairo-root-worker .kairo-nameplate { padding: 2px 10px 3px; background: #ffe7a8; }
.kairo-root-worker .kairo-nameplate-name { font-size: 12px; }
.kairo-root-worker .kairo-nameplate-title { font-size: 9px; }

.kairo-org.is-dense .kairo-worker { padding: 6px 1px 21px; }
.kairo-org.is-dense .kairo-bubble { font-size: 10px; padding: 3px 5px; max-width: 100%; gap: 3px; white-space: normal; align-items: flex-start; }
.kairo-org.is-dense .kairo-bubble-icon { font-size: 10px; }
.kairo-org.is-dense .kairo-bubble-text { white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; text-overflow: clip; overflow-wrap: anywhere; word-break: break-word; line-height: 1.25; }
.kairo-org.is-dense .kairo-person-wrap { width: 34px; height: 48px; margin-bottom: -7px; }
.kairo-org.is-dense .kairo-desk { min-width: 62px; max-width: 78px; height: 18px; margin-top: -8px; }
.kairo-org.is-dense .kairo-monitor { width: 20px; height: 15px; bottom: 10px; left: 5px; }
.kairo-org.is-dense .kairo-monitor > i { height: 6px; }
.kairo-org.is-dense .kairo-mug { width: 7px; height: 8px; bottom: 9px; right: 6px; }
.kairo-org.is-dense .kairo-nameplate { padding: 0 5px 1px; }
.kairo-org.is-dense .kairo-nameplate-name { font-size: 9.5px; }
.kairo-org.is-dense .kairo-nameplate-title { font-size: 8px; }
.kairo-org.is-dense .kairo-org-head { margin-bottom: 5px; }
.kairo-org.is-dense .kairo-team { margin-bottom: 6px; }
.kairo-org.is-dense .kairo-team-kids > .kairo-team { margin-bottom: 3px; }

.kairo-recruit-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; padding: 14px; margin: auto; color: #6a5037; max-width: 260px; }
.kairo-recruit-face { font-size: 28px; line-height: 1; animation: kairo-float 2.6s steps(4, end) infinite; }
.kairo-recruit-empty b { font-size: 13px; font-weight: 700; color: #4a3420; }
.kairo-recruit-empty small { font-size: 11px; line-height: 1.45; color: #7a6045; }

.kairo-sparkles { position: absolute; left: 50%; top: 6px; width: 1px; height: 1px; z-index: 20; pointer-events: none; }
.kairo-sparkle { position: absolute; left: 0; top: 0; font-style: normal; font-size: 13px; color: #eaa131; text-shadow: 1px 1px 0 #fff4c0; animation: kairo-sparkle .9s steps(5, end) both; animation-delay: calc(var(--i) * .03s); opacity: 0; }
.kairo-stamp { position: absolute; left: 50%; top: 6px; transform: translateX(-50%) rotate(-7deg); padding: 2px 7px; border: 2px solid #bd5b43; border-radius: 4px; background: #fff2d0; color: #b14a34; font: 800 11px/1.15 "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; letter-spacing: 1px; white-space: nowrap; box-shadow: 0 2px 0 rgba(70, 40, 20, .2); animation: kairo-stamp .3s steps(2, end) both; }

.kairo-courier { position: absolute; left: var(--ex); top: var(--ey); z-index: 40; display: flex; flex-direction: column; align-items: center; gap: 1px; pointer-events: none; animation: kairo-travel var(--dur) cubic-bezier(.42, 0, .32, 1) both; will-change: left, top; filter: drop-shadow(0 3px 0 rgba(64, 40, 20, .22)); }
.kairo-courier.is-paused { animation-play-state: paused; }
.kairo-courier-tag { display: inline-block; background: #493120; color: #fff2d6; font-size: 9px; font-weight: 800; letter-spacing: .6px; border-radius: 5px; padding: 2px 6px; white-space: nowrap; line-height: 1.2; border: 1.5px solid #2f1f13; box-shadow: 0 2px 0 rgba(60, 38, 20, .18); margin-bottom: -2px; }
.kairo-courier-report .kairo-courier-tag { background: #245e60; border-color: #163e40; }
.kairo-courier-chat .kairo-courier-tag { background: #6a4279; border-color: #432850; }
.kairo-courier-buddy { position: relative; width: 24px; height: 36px; }
.kairo-courier-buddy .kairo-person { width: 100%; height: 100%; }
.kairo-courier.is-left .kairo-courier-buddy { transform: scaleX(-1); }
.kairo-courier-item { position: absolute; right: -9px; top: 10px; font-size: 15px; line-height: 1; filter: drop-shadow(0 1px 0 rgba(0, 0, 0, .2)); animation: kairo-itembob .5s steps(2, end) infinite alternate; }
.kairo-courier.is-left .kairo-courier-item { right: auto; left: -9px; }

    .kairo-dossier { flex: 0 0 258px; width: 258px; min-height: 0; overflow: hidden; padding: 0; background: var(--dsw-alias-bg-layer-1, #f7f0e2); border-left: 3px solid #8f653e; color: var(--dsw-alias-label-primary, #33261b); display: flex; flex-direction: column; }
    .kairo-dossier-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 9px; padding: 12px 12px 8px; scrollbar-width: thin; scrollbar-color: #b58c5c transparent; }
    .kairo-dossier-foot { flex: 0 0 auto; padding: 4px 12px 10px; border-top: 1px dashed rgba(143, 101, 62, .28); }
.kairo-dossier-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.kairo-eyebrow { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; color: var(--dsw-alias-label-secondary, #7a5d41); }
.kairo-view-chip { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: #ffe3a3; color: #63401c; border: 1px solid #c49a55; white-space: nowrap; }
.kairo-dossier-person { display: flex; align-items: center; gap: 9px; padding: 8px; border: 2px solid #b48c60; border-radius: 10px; background: var(--dsw-alias-bg-layer-2, #fffaf0); box-shadow: 0 2px 0 rgba(90, 60, 30, .12); }
.kairo-dossier-avatar { width: 40px; height: 56px; flex: 0 0 auto; display: flex; align-items: flex-end; justify-content: center; background: #f2e3c6; border: 2px solid #b78f62; border-radius: 8px; overflow: hidden; padding-bottom: 2px; }
.kairo-dossier-avatar .kairo-person { width: 40px; height: 55px; }
.kairo-dossier-name { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 auto; }
.kairo-dossier-name strong { font-size: 15px; line-height: 1.2; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kairo-dossier-name small { font-size: 10.5px; color: var(--dsw-alias-label-secondary, #7a624c); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kairo-status { flex: 0 0 auto; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 6px; background: #ebe1d0; color: #68543d; border: 1px solid #b7a185; white-space: nowrap; }
.kairo-status.is-running { background: #dbefcf; color: #2f5d2f; border-color: #84aa74; }
.kairo-status.is-done { background: #d7ece8; color: #235b5b; border-color: #7fb1ab; }
.kairo-status.is-error { background: #f9d9cf; color: #873727; border-color: #cc8a7c; }
.kairo-dossier-card { border: 2px solid #b38b60; border-radius: 10px; background: var(--dsw-alias-bg-layer-2, #fffaf0); padding: 8px 9px; box-shadow: 0 2px 0 rgba(90, 60, 30, .10); }
.kairo-chain-card { padding: 7px 8px; }
.kairo-chain-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 5px; }
.kairo-chain-head .kairo-card-label { margin-bottom: 0; }
.kairo-chain-level { flex: 0 0 auto; padding: 0 6px; border: 1px solid #c8aa74; border-radius: 999px; background: #fff0c7; color: #6d4c28; font-size: 9px; font-weight: 800; line-height: 1.45; }
.kairo-chain { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 3px; }
.kairo-chain-chip { border: 1.5px solid #b08b5e; border-radius: 999px; background: #fff8e7; color: #553d27; padding: 2px 7px; font-size: 10.5px; font-weight: 700; line-height: 1.25; cursor: pointer; transition: background .12s ease, transform .12s ease; }
.kairo-chain-chip:hover { background: #fff1c7; transform: translateY(-1px); }
.kairo-chain-chip.is-current { background: #ffe39a; border-color: #78522c; box-shadow: 0 1px 0 rgba(80, 50, 20, .18); }
.kairo-chain-arrow { color: #a8845a; font-size: 11px; font-weight: 800; }
.kairo-chain-meta { margin-top: 5px; font-size: 10.5px; line-height: 1.4; color: #71583d; }
.kairo-card-label { display: block; font-size: 10px; font-weight: 800; letter-spacing: .7px; color: var(--dsw-alias-label-secondary, #7a5d41); margin-bottom: 5px; }
.kairo-now-line { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; line-height: 1.35; color: var(--dsw-alias-label-primary, #33261b); }
.kairo-now-icon { font-size: 15px; flex: 0 0 auto; }
.kairo-now-line strong { min-width: 0; overflow-wrap: anywhere; }
.kairo-detail-code { display: inline-block; margin-top: 6px; padding: 1px 5px; border: 1px solid var(--dsw-alias-border-l2, #bca687); border-radius: 4px; background: var(--dsw-alias-bg-layer-3, #f4ecdd); font: 600 10px/1.5 ui-monospace, Consolas, monospace; color: var(--dsw-alias-label-primary, #3f3023); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; vertical-align: middle; }
.kairo-detail { margin: 6px 0 0; padding-top: 6px; border-top: 1px dashed var(--dsw-alias-border-l2, #bca687); font-size: 11.5px; line-height: 1.45; color: var(--dsw-alias-label-secondary, #64523e); overflow-wrap: anywhere; max-height: 82px; overflow-y: auto; }
.kairo-task-text { margin: 0; font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-primary, #3f3023); white-space: pre-wrap; overflow-wrap: anywhere; max-height: 96px; overflow-y: auto; }
.kairo-elapsed { display: inline-block; margin-top: 6px; font-size: 10px; font-weight: 700; color: #7e5b33; background: #f5e3bd; border: 1px solid #cab083; border-radius: 5px; padding: 1px 6px; }
.kairo-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }
.kairo-metric { display: flex; flex-direction: column; align-items: center; gap: 0; padding: 5px 2px; border: 2px solid #bd9a71; border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #fffaf0); min-width: 0; }
.kairo-metric b { font-size: 15px; line-height: 1.15; font-weight: 800; color: var(--dsw-alias-label-primary, #3f2b19); }
.kairo-metric span { font-size: 9.5px; color: var(--dsw-alias-label-secondary, #7a5d41); white-space: nowrap; }
    .kairo-dossier-recent { display: flex; flex-direction: column; flex: 0 0 auto; }
.kairo-dossier-recent ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
.kairo-dossier-recent li { display: flex; gap: 6px; align-items: flex-start; font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary, #5e4c38); }
.kairo-feed-dot { width: 6px; height: 6px; border-radius: 50%; margin-top: 4px; flex: 0 0 auto; background: #bf8c4e; }
.kairo-feed-dot.is-assign { background: #e09a3e; }
.kairo-feed-dot.is-report { background: #3e9999; }
.kairo-feed-dot.is-chat { background: #9a61aa; }
.kairo-empty-small { margin: 0; font-size: 11px; line-height: 1.45; color: var(--dsw-alias-label-secondary, #8a7760); }
    .kairo-dossier-btn { flex: 0 0 auto; align-self: flex-start; border: 2px solid #8e6238; background: #fff0cf; color: #4e341b; border-radius: 8px; font-size: 11px; font-weight: 700; padding: 4px 9px; box-shadow: 0 2px 0 rgba(80, 50, 25, .2); }
.kairo-dossier-btn:hover { background: #fff8e6; }

.kairo-hovercard { position: fixed; z-index: 2000; pointer-events: none; background: #fffaf0; color: #362719; border: 3px solid #5a3e28; border-radius: 11px; padding: 9px 11px; box-shadow: 0 4px 0 #3c2918, 0 14px 28px rgba(0, 0, 0, .28); font-family: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; line-height: 1.4; text-align: left; animation: kairo-tipin .12s ease-out both; max-height: calc(100vh - 16px); overflow-y: auto; }
.kairo-hovercard-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 5px; }
.kairo-hovercard-kicker { font-size: 10px; font-weight: 800; letter-spacing: .7px; color: #875c2d; }
.kairo-hovercard-name { font-size: 13px; font-weight: 800; color: #33210f; margin-bottom: 5px; display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.kairo-hovercard-name > span { flex: 0 0 auto; }
.kairo-hovercard-name small { font-size: 10px; font-weight: 600; color: #806448; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.kairo-hovercard-rank { display: inline-block; margin-bottom: 6px; padding: 1px 6px; border: 1px solid #cbb183; border-radius: 5px; background: #f8ecd3; color: #6d5031; font-size: 10px; font-weight: 700; line-height: 1.5; }
.kairo-hovercard-main { font-size: 12.5px; font-weight: 700; color: #3b2b1c; display: flex; align-items: center; gap: 6px; margin-bottom: 4px; overflow-wrap: anywhere; }
.kairo-hovercard-code { font: 600 10.5px/1.5 ui-monospace, Consolas, monospace; background: #f4e9d5; border: 1px solid #c3a57e; border-radius: 4px; padding: 1px 5px; color: #5c4229; display: inline-block; margin: 1px 0 4px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.kairo-hovercard-detail { font-size: 11.5px; line-height: 1.5; color: #5d4833; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.kairo-hovercard-rule { border-top: 1px dashed #c5a77e; margin: 6px 0 5px; }
.kairo-hovercard-task { font-size: 11px; line-height: 1.45; color: #6b553d; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.kairo-hovercard-hint { margin-top: 6px; font-size: 10px; color: #8a6b47; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 2px 8px; }

.kairo-ticker { display: flex; align-items: center; gap: 8px; min-height: 34px; flex: 0 0 34px; padding: 0 12px; border-top: 2px solid #9b7247; background: var(--dsw-alias-bg-layer-1, #f4e7cf); color: var(--dsw-alias-label-primary, #3e2d1c); overflow: hidden; }
.kairo-ticker-label { flex: 0 0 auto; font-size: 10px; font-weight: 800; letter-spacing: .4px; background: #5a3c25; color: #ffedcd; border-radius: 5px; padding: 2px 7px; white-space: nowrap; }
.kairo-ticker-text { min-width: 0; flex: 1 1 auto; font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--dsw-alias-label-primary, #45331f); animation: kairo-feedin .25s ease-out both; }

.kairo-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 6px 10px; flex: 0 0 auto; flex-wrap: wrap; padding: 6px 10px; border-top: 2px solid #9b7247; background: var(--dsw-alias-bg-layer-2, #fbf2e1); color: var(--dsw-alias-label-primary, #3e2d1c); min-height: 42px; }
.kairo-tool-group { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; min-width: 0; }
.kairo-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 27px; border: 1.5px solid var(--dsw-alias-border-l2, #b59b79); border-radius: 7px; background: var(--dsw-alias-bg-layer-1, #fff7e7); color: var(--dsw-alias-label-primary, #44311f); padding: 0 8px; font-size: 11.5px; font-weight: 650; white-space: nowrap; line-height: 1; transition: transform .1s ease, background .1s ease; }
.kairo-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2, #fffdf5); transform: translateY(-1px); }
.kairo-btn:active:not(:disabled) { transform: translateY(1px); }
.kairo-btn.is-on { background: #ffe1a1; border-color: #a1702f; color: #4c3012; }
.kairo-btn.is-pause { min-width: 76px; font-weight: 700; background: #5a3d26; color: #fff2d8; border-color: #3e2918; box-shadow: 0 2px 0 #2e1e12; }
.kairo-btn.is-pause:hover:not(:disabled) { background: #6d4a2d; }
.kairo-btn.is-pause.is-paused { background: #3e8055; border-color: #285b38; box-shadow: 0 2px 0 #1d4429; }
.kairo-btn.is-pause.is-paused:hover:not(:disabled) { background: #4a9063; }
.kairo-toolbar-sep { width: 1px; height: 18px; background: var(--dsw-alias-border-l2, #c9b393); margin: 0 1px; }
.kairo-speed-label { font-size: 10px; font-weight: 700; color: var(--dsw-alias-label-secondary, #7a5d41); white-space: nowrap; }
.kairo-seg { display: inline-flex; border: 1.5px solid var(--dsw-alias-border-l2, #b59b79); border-radius: 7px; overflow: hidden; background: var(--dsw-alias-bg-layer-1, #fff7e7); height: 27px; }
.kairo-seg-btn { border: 0; background: transparent; color: var(--dsw-alias-label-secondary, #6f563a); padding: 0 7px; font-size: 11px; font-weight: 650; white-space: nowrap; height: 100%; border-radius: 0; }
.kairo-seg-btn + .kairo-seg-btn { border-left: 1px solid var(--dsw-alias-border-l2, #c9b393); }
.kairo-seg-btn:hover { background: var(--dsw-alias-bg-layer-2, #fffdf5); }
.kairo-seg-btn.is-on { background: #ffd985; color: #4e3213; font-weight: 800; }
.kairo-btn.kairo-icon-btn { width: 29px; padding: 0; font-size: 13px; }
.kairo-toolbar-right { margin-left: auto; justify-content: flex-end; }
.kairo-queue { font-size: 10px; font-weight: 700; color: var(--dsw-alias-label-secondary, #7a5d41); white-space: nowrap; padding: 2px 5px; border-radius: 5px; background: var(--dsw-alias-bg-layer-1, #f6ead7); border: 1px dashed var(--dsw-alias-border-l2, #c0a681); }
.kairo-queue.is-waiting { color: #775018; background: #ffe8b6; border-style: solid; border-color: #d7ae66; }

.kairo-clock-hand { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-clock 24s linear infinite; }
.kairo-clock-hand-hour { animation-duration: 150s; }

.kairo-follow-switch { display: inline-flex; align-items: center; gap: 2px; flex: 0 0 auto; padding: 2px; border: 2px solid #8f633a; border-radius: 9px; background: #f4dfb5; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45); }
.kairo-follow-btn { display: inline-flex; align-items: center; justify-content: center; gap: 3px; height: 23px; padding: 0 6px; border: 0; border-radius: 6px; background: transparent; color: #6c5035; font-size: 10px; font-weight: 700; line-height: 1; white-space: nowrap; cursor: pointer; box-shadow: none; }
.kairo-follow-btn:hover { background: rgba(255, 248, 229, .64); }
.kairo-follow-btn.is-on { background: #fff7e5; color: #4b311a; font-weight: 800; box-shadow: 0 1px 0 rgba(96, 62, 31, .28); }
.kairo-follow-btn:focus-visible, .kairo-scene-select:focus-visible, .kairo-journal-btn:focus-visible, .kairo-journal-icon-btn:focus-visible, .kairo-journal-filter:focus-visible, .kairo-journal-brief-full summary:focus-visible, .kairo-journal-receipt summary:focus-visible { outline: 2px solid #d0872e; outline-offset: 1px; }
.kairo-scene-picker { position: relative; display: inline-flex; align-items: center; height: 27px; padding: 0 0 0 5px; border: 1.5px solid #b59b79; border-radius: 7px; background: #fff7e7; flex: 0 0 auto; }
.kairo-scene-glyph { font-size: 12px; line-height: 1; }
.kairo-scene-select { height: 24px; max-width: 102px; padding: 0 2px 0 2px; border: 0; outline: none; background: transparent; color: #44311f; font-size: 11px; font-weight: 650; cursor: pointer; }

.kairo-meaning { display: flex; flex-direction: column; gap: 2px; margin: 6px 0 5px; padding: 6px 7px 7px; border: 1.5px solid #d8b56c; border-radius: 7px; background: linear-gradient(135deg, #fff6d9, #fffbea); box-shadow: 0 1px 0 rgba(120, 86, 34, .12); }
.kairo-meaning-kicker { font-size: 9.5px; font-weight: 800; color: #89601f; letter-spacing: .3px; }
.kairo-meaning-text { margin: 0; font-size: 11.5px; line-height: 1.48; color: #45311c; font-weight: 600; overflow-wrap: anywhere; }
.kairo-command-label { display: block; margin-top: 4px; font-size: 9.5px; font-weight: 800; color: #8a6b47; letter-spacing: .25px; }
.kairo-command-line { display: flex; align-items: center; gap: 4px; margin-top: 2px; flex-wrap: wrap; min-width: 0; }
.kairo-command-line .kairo-detail-code { margin-top: 0; max-width: 100%; }
.kairo-hover-meaning { margin: 5px 0 4px; padding: 5px 7px 6px; border: 1.5px solid #d9b879; border-radius: 7px; background: #fff4d6; }
.kairo-hover-meaning .kairo-meaning-text { font-size: 11px; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }

.kairo-dossier-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 2px; }
.kairo-dossier-actions .kairo-dossier-btn { margin-left: 0; }
.kairo-dossier-btn.kairo-journal-btn { margin-left: auto; background: #e6f2de; border-color: #67855c; color: #365232; }
.kairo-dossier-btn.kairo-journal-btn:hover { background: #f1faeb; }
.kairo-dossier-foot .kairo-empty-small { margin-top: 2px; line-height: 1.35; }

.kairo-scene-fx { position: absolute; inset: 0; z-index: 2; overflow: hidden; pointer-events: none; border-radius: inherit; }
.kairo-sunbeam { position: absolute; top: 3.5%; width: 90px; height: 74%; background: linear-gradient(108deg, rgba(255, 244, 190, .38), rgba(255, 245, 200, .16) 48%, rgba(255, 247, 214, 0) 76%); filter: blur(2.5px); transform-origin: top left; animation: kairo-beam 7s ease-in-out infinite alternate; }
.kairo-sunbeam-a { left: 63%; transform: rotate(21deg); }
.kairo-sunbeam-b { left: 83%; opacity: .72; transform: rotate(19deg) scale(.86); animation-delay: -3s; }
.kairo-mote { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #fff8c9; box-shadow: 0 0 7px 2px rgba(255, 233, 150, .7); opacity: .65; animation: kairo-mote 6s ease-in-out infinite alternate; }
.kairo-mote-0 { left: 68%; top: 36%; animation-delay: -1s; }
.kairo-mote-1 { left: 75%; top: 47%; animation-delay: -4s; }
.kairo-mote-2 { left: 58%; top: 55%; animation-delay: -2.5s; }
.kairo-mote-3 { left: 87%; top: 42%; animation-delay: -5s; }
.kairo-mote-4 { left: 80%; top: 64%; animation-delay: -3s; }
.kairo-mote-5 { left: 46%; top: 65%; animation-delay: -0.6s; }
.kairo-mote-6 { left: 64%; top: 75%; animation-delay: -4.6s; }
.kairo-mote-7 { left: 91%; top: 70%; animation-delay: -2s; }
.kairo-mote-8 { left: 72%; top: 26%; animation-delay: -5.4s; }

.kairo-fx-rain { background: linear-gradient(180deg, rgba(69, 105, 141, .16), rgba(73, 112, 149, .06) 54%, rgba(69, 100, 127, .02)); }
.kairo-rain-glass { position: absolute; top: 5.1%; height: 13.7%; overflow: hidden; border-radius: 3px; opacity: .8; background-image: repeating-linear-gradient(103deg, transparent 0 8px, rgba(226, 244, 255, .78) 8px 9px, transparent 9px 19px); background-size: 140% 100%; animation: kairo-rainfall .55s linear infinite; }
.kairo-rain-glass-l { left: 61.6%; width: 13.6%; }
.kairo-rain-glass-r { left: 78.2%; width: 13.6%; }
.kairo-rain-ripple { position: absolute; width: 22px; height: 8px; border: 1.5px solid rgba(206, 233, 247, .64); border-radius: 50%; animation: kairo-ripple 2.8s ease-out infinite; }
.kairo-rain-ripple-0 { left: 40%; top: 66%; animation-delay: -0.3s; }
.kairo-rain-ripple-1 { left: 63%; top: 76%; animation-delay: -1.7s; }
.kairo-rain-ripple-2 { left: 84%; top: 58%; animation-delay: -0.9s; }
.kairo-rain-ripple-3 { left: 28%; top: 82%; animation-delay: -2.2s; }

.kairo-fx-sunset { background: linear-gradient(158deg, rgba(255, 143, 83, .22), rgba(255, 175, 103, .11) 46%, rgba(255, 191, 121, 0) 78%); }
.kairo-dusk-sun { position: absolute; left: 67%; top: 6%; width: 31px; height: 31px; border-radius: 50%; background: radial-gradient(circle at 37% 34%, #fffbe0, #ffe08a 58%, #ffad5c); box-shadow: 0 0 22px 8px rgba(255, 167, 88, .52); animation: kairo-glow 4.2s ease-in-out infinite; }
.kairo-dusk-haze { position: absolute; left: 0; right: 0; bottom: 0; height: 58%; background: linear-gradient(0deg, rgba(172, 85, 67, .16), rgba(255, 167, 103, 0)); }
.kairo-dusk-leaf { position: absolute; top: -8%; width: 10px; height: 7px; border-radius: 75% 0 75% 0; opacity: .88; animation: kairo-leaf-fall 10s linear infinite; }
.kairo-dusk-leaf-a { left: 35%; background: #dc8846; animation-delay: -1.5s; animation-duration: 11s; }
.kairo-dusk-leaf-b { left: 53%; background: #e9a854; animation-delay: -6.4s; animation-duration: 9s; }
.kairo-dusk-leaf-c { left: 70%; background: #c96e49; animation-delay: -3.8s; animation-duration: 12s; }
.kairo-dusk-leaf-d { left: 83%; background: #e19a52; animation-delay: -8.2s; animation-duration: 13s; }
.kairo-dusk-leaf-e { left: 45%; background: #d47b50; animation-delay: -4.8s; animation-duration: 8s; }

.kairo-fx-night { background: radial-gradient(ellipse at 60% 18%, rgba(103, 131, 183, .22), transparent 56%), linear-gradient(180deg, rgba(18, 29, 70, .66), rgba(27, 37, 82, .52) 48%, rgba(37, 30, 71, .48)); }
.kairo-star { position: absolute; width: 2px; height: 2px; border-radius: 50%; background: #fff8c7; box-shadow: 0 0 5px 1.5px rgba(255, 237, 154, .85); animation: kairo-twinkle 2.4s ease-in-out infinite alternate; }
.kairo-moon { position: absolute; left: 84.2%; top: 5.7%; width: 24px; height: 24px; border-radius: 50%; background: radial-gradient(circle at 36% 34%, #fffde9, #ffe99c 62%, #f6c568); box-shadow: 0 0 18px 5px rgba(255, 224, 138, .72); animation: kairo-glow 4.4s ease-in-out infinite; }
.kairo-lanterns { position: absolute; left: 5%; right: 3%; top: 3px; height: 20px; display: flex; align-items: flex-start; justify-content: space-between; padding: 0 3%; }
.kairo-lanterns::before { content: ""; position: absolute; left: 0; right: 0; top: 5px; border-top: 2px dotted rgba(255, 223, 147, .6); }
.kairo-lanterns i { position: relative; display: block; width: 8px; height: 10px; margin-top: 5px; border-radius: 50% 50% 45% 45%; background: radial-gradient(circle at 40% 30%, #fff5b8, #ffc75d 60%, #e79045); box-shadow: 0 0 10px 3px rgba(255, 195, 96, .64); animation: kairo-glow 3s ease-in-out infinite; }
.kairo-lanterns i:nth-child(odd) { margin-top: 10px; animation-delay: -1.4s; }
.kairo-lanterns i:nth-child(3n) { margin-top: 7px; animation-delay: -0.6s; }
.kairo-firefly { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #fff0a0; box-shadow: 0 0 8px 3px rgba(255, 221, 110, .82); animation: kairo-firefly 4.5s ease-in-out infinite alternate; }
.kairo-firefly-0 { left: 27%; top: 70%; animation-delay: -1s; }
.kairo-firefly-1 { left: 49%; top: 59%; animation-delay: -3.2s; }
.kairo-firefly-2 { left: 72%; top: 82%; animation-delay: -2s; }
.kairo-firefly-3 { left: 88%; top: 66%; animation-delay: -4s; }
.kairo-panel[data-scene="night"] .kairo-titlebar { background: linear-gradient(180deg, #40507f, #2a3761); border-bottom-color: #1c2747; }
.kairo-panel[data-scene="night"] .kairo-title-text b { color: #fff2d0; text-shadow: 0 1px 0 rgba(0, 0, 0, .35); }
.kairo-panel[data-scene="night"] .kairo-title-text small { color: #ead9b2; }
.kairo-panel[data-scene="night"] .kairo-window-btn { background: #f3e3c2; border-color: #8f6f50; }
.kairo-panel[data-scene="sunset"] .kairo-titlebar { background: linear-gradient(180deg, #f5bf83, #eaa36d); }

.kairo-journal-layer { position: absolute; inset: 0; z-index: 80; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(47, 33, 20, .48); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border-radius: inherit; }
.kairo-journal { width: min(690px, 100%); height: min(570px, 100%); max-height: 100%; display: flex; flex-direction: column; overflow: hidden; border: 3px solid #5a3e28; border-radius: 14px; background: #fff7e6; color: #3a2a1a; box-shadow: 0 5px 0 #2f2116, 0 18px 40px rgba(0, 0, 0, .35); font-family: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", system-ui, sans-serif; line-height: 1.4; text-align: left; animation: kairo-pop .16s ease-out both; }
.kairo-journal-head { display: flex; align-items: center; gap: 11px; flex: 0 0 auto; padding: 9px 12px; border-bottom: 2px solid #c69a5e; background: linear-gradient(180deg, #ffe2a4, #f9cb7f); }
.kairo-journal-avatar { width: 42px; height: 52px; flex: 0 0 auto; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; border: 2px solid #b48655; border-radius: 9px; background: #fff2d3; box-shadow: 0 2px 0 rgba(80, 50, 20, .2); }
.kairo-journal-avatar .kairo-person-wrap { width: 36px; height: 48px; flex: 0 0 auto; }
.kairo-journal-avatar .kairo-person { width: 100%; height: 100%; }
.kairo-journal-heading { min-width: 0; flex: 1 1 auto; }
.kairo-journal-heading h2 { margin: 0; font-size: 15.5px; line-height: 1.3; font-weight: 800; color: #3d2a18; letter-spacing: .2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kairo-journal-role { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; margin: 2px 0 0; font-size: 10.5px; font-weight: 700; color: #705330; line-height: 1.4; }
.kairo-journal-role span { font-weight: 500; color: #80633e; }
.kairo-journal-head-actions { display: flex; gap: 5px; flex: 0 0 auto; }
.kairo-journal-icon-btn { width: 29px; height: 29px; display: grid; place-items: center; padding: 0; border: 2px solid #8f633a; border-radius: 8px; background: #fff4d9; color: #56371f; font-size: 15px; font-weight: 800; line-height: 1; cursor: pointer; box-shadow: 0 2px 0 #996b3d; }
.kairo-journal-icon-btn:hover:not(:disabled) { background: #fffaf0; }
.kairo-journal-icon-btn:active:not(:disabled) { transform: translateY(2px); box-shadow: none; }
.kairo-journal-icon-btn:disabled { opacity: .5; cursor: default; }
.kairo-journal-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 13px 15px 18px; background-color: #fffaf0; background-image: linear-gradient(rgba(160, 130, 85, .075) 1px, transparent 1px); background-size: 100% 24px; }
.kairo-journal-state { height: 100%; min-height: 190px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; padding: 24px; color: #6c5439; text-align: center; }
.kairo-journal-state .kairo-journal-state-icon { font-size: 34px; line-height: 1.2; }
.kairo-journal-state b { font-size: 13px; color: #4c3520; overflow-wrap: anywhere; }
.kairo-journal-state p { margin: 0 0 4px; font-size: 11px; color: #7e6448; max-width: 420px; line-height: 1.5; }
.kairo-journal-warn { margin: 0 0 8px; padding: 5px 8px; border: 1.5px solid #d99b7e; border-radius: 7px; background: #fff0e6; color: #844f35; font-size: 10.5px; overflow-wrap: anywhere; }
.kairo-journal-brief { position: relative; margin: 0 0 9px; padding: 9px 12px 10px; border: 2px solid #d4b178; border-radius: 10px; background: linear-gradient(135deg, #fff3cf, #fff9e8); box-shadow: 0 2px 0 rgba(100, 70, 30, .1); }
.kairo-journal-brief::before { content: ""; position: absolute; top: -6px; left: 17px; width: 36px; height: 10px; border-radius: 2px; background: rgba(242, 170, 90, .72); transform: rotate(-2deg); box-shadow: 0 1px 0 rgba(120, 74, 35, .15); }
.kairo-journal-brief-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 2px; font-size: 10px; color: #7a5b36; }
.kairo-journal-brief-top b { font-size: 10.5px; font-weight: 800; color: #664324; letter-spacing: .25px; }
.kairo-journal-brief-top span { flex: 0 0 auto; }
.kairo-journal-from { margin-bottom: 3px; font-size: 10px; color: #826440; }
.kairo-journal-brief-title { margin: 0; font-size: 14.5px; line-height: 1.45; font-weight: 800; color: #3d2a17; overflow-wrap: anywhere; }
.kairo-journal-brief-empty { margin: 0; font-size: 12px; font-weight: 600; color: #6e563c; line-height: 1.5; }
.kairo-journal-brief-full { margin-top: 5px; font-size: 10.5px; line-height: 1.5; color: #6e563c; }
.kairo-journal-brief-full summary { color: #805b2e; font-weight: 700; cursor: pointer; }
.kairo-journal-brief-full p { margin: 4px 0 0; padding: 5px 7px; max-height: 95px; overflow-y: auto; border-left: 2px solid #d8b071; background: rgba(255, 253, 244, .6); white-space: pre-wrap; overflow-wrap: anywhere; }
.kairo-journal-report { display: flex; align-items: flex-start; gap: 6px; margin: 0 0 9px; padding: 6px 9px; border: 1.5px solid #8bb0a0; border-radius: 8px; background: #e9f5e4; color: #335a38; font-size: 11px; line-height: 1.45; }
.kairo-journal-report > span { flex: 0 0 auto; }
.kairo-journal-report b { flex: 0 0 auto; font-weight: 800; }
.kairo-journal-report.is-outgoing { border-color: #c5b37e; background: #fbf5de; color: #69562b; }
.kairo-journal-report.is-pending, .kairo-journal-report.is-unconfirmed { border-color: #c5b37e; background: #fbf5de; color: #69562b; }
.kairo-journal-report.is-error { border-color: #d8a394; background: #fff0e7; color: #824a39; }
.kairo-journal-filters { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin: 0 0 9px; }
.kairo-journal-filter { height: 25px; padding: 0 9px; border: 1.5px solid #bfa47e; border-radius: 20px; background: #fff8e9; color: #6e5334; font-size: 11px; font-weight: 650; line-height: 1; cursor: pointer; white-space: nowrap; }
.kairo-journal-filter:hover { background: #fffdf5; }
.kairo-journal-filter.is-on { border-color: #9a6a30; background: #ffdc94; color: #4f3213; font-weight: 800; box-shadow: 0 1px 0 rgba(100, 65, 25, .18); }
.kairo-journal-tally { margin-left: auto; font-size: 10px; color: #806342; white-space: nowrap; }
.kairo-journal-omitted { margin: 0 0 8px; font-size: 10px; color: #8a6b47; }
.kairo-journal-empty { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 28px 16px; color: #876b4b; font-size: 11px; text-align: center; }
.kairo-journal-empty .kairo-journal-empty-icon { font-size: 26px; }
.kairo-journal-timeline { display: flex; flex-direction: column; gap: 8px; }
.kairo-journal-event { padding: 8px 10px 9px; border: 1.5px solid #c8aa7e; border-left-width: 4px; border-radius: 9px; background: #fffdf7; box-shadow: 0 2px 0 rgba(85, 60, 30, .08); }
.kairo-journal-event.is-pending { border-left-color: #dfae4e; }
.kairo-journal-event.is-ok { border-left-color: #70a176; }
.kairo-journal-event.is-error { border-left-color: #cf7865; }
.kairo-journal-event.is-incomplete { border-left-color: #b99a72; }
.kairo-journal-event-top { display: flex; align-items: flex-start; gap: 7px; }
.kairo-journal-event-icon { width: 25px; height: 25px; flex: 0 0 auto; display: grid; place-items: center; border: 1px solid #d2b88f; border-radius: 6px; background: #f7e8cc; font-size: 13px; line-height: 1; }
.kairo-journal-event-head { flex: 1 1 auto; min-width: 0; }
.kairo-journal-event-head b { display: block; font-size: 12.5px; line-height: 1.4; font-weight: 800; color: #3f2c19; overflow-wrap: anywhere; }
.kairo-journal-event-head small { display: block; margin-top: 1px; font-size: 10px; color: #856748; line-height: 1.4; }
.kairo-journal-status { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px; margin-top: 1px; padding: 2px 6px; border: 1px solid #c8aa7e; border-radius: 5px; font-size: 9.5px; font-weight: 700; line-height: 1.3; white-space: nowrap; background: #faf0dd; color: #745534; }
.kairo-journal-status.is-ok { border-color: #9cbf9b; background: #eaf5e4; color: #396340; }
.kairo-journal-status.is-error { border-color: #dba493; background: #fff0e8; color: #894f3b; }
.kairo-journal-status.is-pending { border-color: #ddbf7b; background: #fff5d8; color: #7d5b21; }
.kairo-journal-command-row { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin: 6px 0 0 32px; }
.kairo-journal-command-tag { flex: 0 0 auto; padding: 2px 5px; border: 1px solid #d2bda0; border-radius: 4px; background: #f6ecda; color: #75583a; font-size: 9.5px; font-weight: 700; white-space: nowrap; }
.kairo-journal-command-row code { min-width: 0; max-width: 100%; padding: 2px 5px; border: 1px solid #d2bca0; border-radius: 4px; background: #f8f0e1; color: #5e452c; font: 600 10px/1.45 ui-monospace, Consolas, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kairo-journal-event-detail { margin: 4px 0 0 32px; font-size: 11px; line-height: 1.55; color: #6c543b; overflow-wrap: anywhere; }
.kairo-journal-receipt { margin: 6px 0 0 32px; font-size: 10.5px; color: #71593f; }
.kairo-journal-receipt summary { cursor: pointer; font-weight: 700; color: #80613e; }
.kairo-journal-receipt pre { margin: 4px 0 0; padding: 6px 7px; max-height: 125px; overflow: auto; border: 1px solid #d4bea1; border-radius: 5px; background: #fcf6eb; color: #513e2c; font: 10px/1.5 ui-monospace, Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
.kairo-journal-note { padding: 7px 10px 8px; border: 1.5px solid #d6bf9c; border-radius: 9px; background: #fff9ed; box-shadow: 0 2px 0 rgba(85, 60, 30, .06); }
.kairo-journal-note.is-assistant { border-color: #9fc2c8; background: #f2fbf8; }
.kairo-journal-note.is-user { border-color: #d9b888; background: #fff6e2; }
.kairo-journal-note-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 10.5px; color: #73593d; }
.kairo-journal-note-top b { font-size: 11px; font-weight: 800; color: #4c3824; }
.kairo-journal-note-top span { flex: 0 0 auto; font-size: 9.5px; color: #8a6e50; }
.kairo-journal-note p { margin: 4px 0 0; font-size: 11.5px; line-height: 1.6; color: #513d2a; white-space: pre-wrap; overflow-wrap: anywhere; }

@keyframes kairo-beam { from { opacity: .5; } to { opacity: .9; } }
@keyframes kairo-mote { from { transform: translate(0, 0); opacity: .35; } to { transform: translate(11px, -13px); opacity: .8; } }
@keyframes kairo-rainfall { from { background-position: 0 0; } to { background-position: 18px 42px; } }
@keyframes kairo-ripple { 0% { transform: scale(.55); opacity: .75; } 100% { transform: scale(1.65); opacity: 0; } }
@keyframes kairo-glow { 0%, 100% { filter: brightness(1); opacity: .92; } 50% { filter: brightness(1.13); opacity: 1; } }
@keyframes kairo-leaf-fall { 0% { transform: translate(0, 0) rotate(18deg); } 35% { transform: translate(16px, 36vh) rotate(160deg); } 70% { transform: translate(-10px, 72vh) rotate(310deg); } 100% { transform: translate(13px, 108vh) rotate(480deg); } }
@keyframes kairo-twinkle { from { opacity: .35; transform: scale(.8); } to { opacity: 1; transform: scale(1.15); } }
@keyframes kairo-firefly { 0% { transform: translate(0, 0); opacity: .35; } 50% { opacity: 1; } 100% { transform: translate(12px, -15px); opacity: .45; } }

@keyframes kairo-blink { 0%, 65% { opacity: 1; } 66%, 100% { opacity: .3; } }
@keyframes kairo-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@keyframes kairo-pop { 0% { transform: scale(.86) translateY(2px); } 60% { transform: scale(1.05); } 100% { transform: scale(1); } }
@keyframes kairo-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
@keyframes kairo-type { from { transform: translateY(0); } to { transform: translateY(-1.5px); } }
@keyframes kairo-breathe { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1px); } }
@keyframes kairo-eyeblink { 0%, 94%, 100% { transform: scaleY(1); } 96%, 98% { transform: scaleY(.15); } }
@keyframes kairo-cheer { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@keyframes kairo-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-1.5px); } 75% { transform: translateX(1.5px); } }
@keyframes kairo-step { from { transform: translateY(0); } to { transform: translateY(-2px); } }
@keyframes kairo-walkbob { from { transform: translateY(0); } to { transform: translateY(-2px); } }
@keyframes kairo-clock { to { transform: rotate(360deg); } }
@keyframes kairo-sparkle { 0% { opacity: 0; transform: translate(0, 0) scale(.4) rotate(0); } 25% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.15) rotate(var(--rot)); } }
@keyframes kairo-stamp { 0% { opacity: 0; transform: translateX(-50%) rotate(-7deg) scale(1.6); } 70% { opacity: 1; transform: translateX(-50%) rotate(-7deg) scale(.95); } 100% { opacity: 1; transform: translateX(-50%) rotate(-7deg) scale(1); } }
@keyframes kairo-travel { 0% { left: var(--sx); top: var(--sy); } 100% { left: var(--ex); top: var(--ey); } }
@keyframes kairo-itembob { from { transform: translateY(0); } to { transform: translateY(-3px); } }
@keyframes kairo-tipin { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
@keyframes kairo-feedin { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 760px) {
  .kairo-dossier { display: none; }
  .kairo-main { width: 100%; }
  .kairo-title-text small { display: none; }
  .kairo-title-text b { font-size: 15px; letter-spacing: .4px; }
  .kairo-project-label { display: none; }
  .kairo-project-select { max-width: 220px; }
  .kairo-follow-label { display: none; }
  .kairo-follow-btn { padding: 0 5px; }
  .kairo-titlebar { gap: 7px; padding: 0 7px 0 9px; }
  .kairo-window-btn { width: 26px; height: 26px; }
  .kairo-toolbar { padding: 5px 7px; }
  .kairo-queue { display: none; }
  .kairo-root-worker .kairo-bubble { font-size: 11px; }
  .kairo-journal-layer { padding: 8px; }
  .kairo-journal { width: 100%; height: 100%; }
}
@media (max-width: 540px) {
  .kairo-panel { right: 6px; bottom: 6px; width: calc(100vw - 12px); height: min(680px, calc(100vh - 12px)); border-radius: 12px; }
  .kairo-pill { right: 10px; bottom: 10px; }
  .kairo-org, .kairo-org.is-wide, .kairo-org.is-wide.is-deep { column-count: 1; }
  .kairo-org.is-single { max-width: none; }
  .kairo-org-head { font-size: 9.5px; padding: 4px 6px; gap: 4px; }
  .kairo-org-head b { font-size: 10px; }
  .kairo-title-icon svg { width: 24px; height: 24px; }
  .kairo-title-text b { font-size: 14px; letter-spacing: 0; }
  .kairo-project-select { height: 27px; font-size: 11px; padding: 0 5px; }
  .kairo-scene-picker { padding-left: 2px; }
  .kairo-scene-glyph { display: none; }
  .kairo-scene-select { max-width: 72px; font-size: 10px; }
  .kairo-btn { padding: 0 6px; font-size: 10.5px; }
  .kairo-seg-btn { padding: 0 5px; font-size: 10px; }
  .kairo-speed-label, .kairo-toolbar-sep { display: none; }
  .kairo-btn.is-pause { min-width: 66px; }
  .kairo-bubble { font-size: 10px; padding: 3px 5px; }
  .kairo-person-wrap { width: 40px; height: 58px; }
  .kairo-root-worker .kairo-person-wrap { width: 52px; height: 78px; }
  .kairo-desk { min-width: 64px; max-width: 78px; height: 19px; }
  .kairo-root-worker .kairo-desk { max-width: 104px; }
  .kairo-ticker { padding: 0 7px; gap: 5px; }
  .kairo-ticker-text { font-size: 11px; }
  .kairo-journal-layer { padding: 4px; }
  .kairo-journal-head { padding: 7px 8px; gap: 7px; }
  .kairo-journal-heading h2 { font-size: 13px; }
  .kairo-journal-role { font-size: 10px; }
  .kairo-journal-body { padding: 10px 9px 14px; }
  .kairo-journal-tally { width: 100%; margin-left: 0; }
  .kairo-journal-command-row, .kairo-journal-event-detail, .kairo-journal-receipt { margin-left: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .kairo-root *, .kairo-root *::before, .kairo-root *::after, .kairo-hovercard, .kairo-pill, .kairo-header-btn { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}
`;
    function StyleTag() { return h('style', { 'data-kairo-ai': 'true' }, CSS); }

    function KairoPill({ s, t, onOpen }) {
      const agents = (s.snapshot && s.snapshot.agents) || [];
      const working = agents.filter((a) => a.status === 'running').length;
      const text = s.error && !s.snapshot ? t('offline') : (s.loading && !s.snapshot) ? t('loading') : agents.length ? t('workingSummary', { active: working, total: agents.length }) : t('live');
      return h('button', { type: 'button', className: 'kairo-pill', onClick: onOpen, title: t('openOffice'), 'aria-label': t('openOffice') },
        h('span', { className: 'kairo-pill-icon' }, h(KairoIcon, { size: 29 })),
        h('span', { className: 'kairo-pill-text' }, h('b', null, t('appTitle')), h('small', null, text)),
        h('span', { className: 'kairo-pill-dot' + (s.error && !s.snapshot ? ' is-offline' : (s.loading && !s.snapshot) ? ' is-loading' : '') })
      );
    }

    function KairoHeaderButton({ sessionId }) {
      const s = useBusState();
      const t = bus.translate;
      const snap = s.snapshot;
      const active = !!(snap && (snap.rootId === sessionId || (snap.agents || []).some((a) => a.id === sessionId)));
      return h('button', {
        type: 'button', className: 'kairo-header-btn' + (active ? ' is-active' : ''),
        // In follow mode this button is just another way to open the current
        // conversation's office; it must not silently turn following into a pin.
        // In fixed mode an explicit click on another session's button does pin it.
        onClick: () => bus.openOffice(s.mode === 'follow' ? null : (sessionId || null)),
        title: t('openOffice'), 'aria-label': t('openOffice'),
      }, h(KairoIcon, { size: 17 }), h('span', null, t('appTitle')));
    }

    function projectLabel(project, t) {
      if (!project) return '';
      const title = clean(project.title || project.name || project.id, 40);
      const name = clean(project.name || '', 28);
      const label = name && name !== title ? title + ' · ' + name : title;
      return project.activeCount ? label + ' (' + project.activeCount + ')' : label;
    }

    function clockLabel(at) {
      if (!at) return '';
      const d = new Date(Number(at));
      if (isNaN(d.getTime())) return '';
      const pad = (n) => String(n).padStart(2, '0');
      return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    }

    function JournalModal({ history, agent, byId, t, onClose, onRetry, onRefresh }) {
      const [filter, setFilter] = useState('all');
      const agentId = (agent && agent.id) || history.agentId || '';
      const closeRef = useRef(onClose);
      closeRef.current = onClose;
      useEffect(() => { setFilter('all'); }, [agentId]);
      useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          closeRef.current();
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => document.removeEventListener('keydown', onKeyDown, true);
      }, []);
      if (!agent) return null;
      const data = history.data && history.data.agent && history.data.agent.id === agentId ? history.data : null;
      const hist = data && data.history && typeof data.history === 'object' ? data.history : null;
      const items = hist && Array.isArray(hist.items) ? hist.items : [];
      const toolCount = items.reduce((n, item) => n + (item.kind === 'tool' ? 1 : 0), 0);
      const noteCount = items.length - toolCount;
      const shown = items.filter((item) => filter === 'all' || (filter === 'tools' && item.kind === 'tool') || (filter === 'notes' && item.kind !== 'tool'));
      const delegation = (hist && hist.delegation) || {};
      const report = hist && hist.report ? hist.report : null;
      const parent = byId(delegation.parentId || agent.parentId);
      const parentName = parent ? displayName(parent, t) : t('rootName');
      const briefText = clean(delegation.description || delegation.prompt || (agent.isRoot ? agent.task : ''), 1200);
      const hasDelegation = !!(briefText || (delegation && delegation.state && delegation.state !== 'none'));
      const statusMap = {
        pending: ['journalToolPending', 'is-pending'],
        ok: ['journalToolOk', 'is-ok'],
        error: ['journalToolError', 'is-error'],
        incomplete: ['journalToolIncomplete', 'is-incomplete'],
      };
      const reportLine = report && report.state === 'delivered'
        ? t('journalReportDelivered', { name: parentName })
        : report && report.state === 'outgoing'
          ? t('journalReportOutgoing')
          : report && report.state === 'pending'
            ? t('journalReportPending')
            : report && report.state === 'unconfirmed' ? t('journalReportUnconfirmed') : '';
      const summaryLine = hist && hist.summary
        ? t('journalSummary', { tools: toolCount, ok: Number(hist.summary.succeeded) || 0, bad: Number(hist.summary.failed) || 0 })
        : '';

      let body = null;
      if (!hist) {
        body = h('div', { className: 'kairo-journal-state' },
          h('span', { className: 'kairo-journal-state-icon', 'aria-hidden': 'true' }, history.error ? '📕' : '📖'),
          h('b', null, history.error ? t('journalError') : t('journalLoading')),
          h('p', null, history.error ? clean(history.error, 140) : t('journalLoadingHint')),
          history.error ? h('button', { type: 'button', className: 'kairo-btn', onClick: onRetry }, '↻ ' + t('journalRetry')) : null
        );
      } else {
        body = h(React.Fragment, null,
          history.error ? h('div', { className: 'kairo-journal-warn' }, '⚠ ' + clean(history.error, 160)) : null,
          h('section', { className: 'kairo-journal-brief' },
            h('div', { className: 'kairo-journal-brief-top' },
              h('b', null, '🧾 ' + t(agent.isRoot ? 'journalRootBrief' : 'journalDelegated')),
              delegation.at ? h('span', null, clockLabel(delegation.at)) : null
            ),
            hasDelegation && !agent.isRoot
              ? h('div', { className: 'kairo-journal-from' }, t('journalDelegatedBy', { name: parentName }))
              : null,
            hasDelegation
              ? h('p', { className: 'kairo-journal-brief-title' }, agent.isRoot ? clean(agent.task || briefText, 220) : '“' + missionText(agent, t) + '”')
              : h('p', { className: 'kairo-journal-brief-empty' }, t('journalNoBrief')),
            briefText ? h('details', { className: 'kairo-journal-brief-full' },
              h('summary', null, t('journalBriefFull')),
              h('p', null, briefText)
            ) : null
          ),
          reportLine ? h('div', { className: 'kairo-journal-report is-' + (report.state || 'none') },
            h('span', { 'aria-hidden': 'true' }, report.state === 'delivered' ? '📮' : report.state === 'pending' ? '⏳' : '📨'),
            h('div', null, h('b', null, t('journalReport') + ' · '), reportLine)
          ) : null,
          h('div', { className: 'kairo-journal-filters', role: 'group', 'aria-label': t('journalOpen') },
            [['all', 'journalAll', items.length], ['tools', 'journalTools', toolCount], ['notes', 'journalNotes', noteCount]].map(([value, key, count]) =>
              h('button', {
                key: value, type: 'button', className: 'kairo-journal-filter' + (filter === value ? ' is-on' : ''),
                'aria-pressed': filter === value, onClick: () => setFilter(value),
              }, t(key) + ' · ' + count)
            ),
            summaryLine ? h('span', { className: 'kairo-journal-tally' }, summaryLine) : null
          ),
          Number(hist.omitted) > 0 ? h('div', { className: 'kairo-journal-omitted' }, '📦 ' + t('journalOmitted', { n: hist.omitted })) : null,
          !shown.length
            ? h('div', { className: 'kairo-journal-empty' }, h('span', { 'aria-hidden': 'true' }, '🍃'), h('p', null, t('journalEmpty')))
            : h('div', { className: 'kairo-journal-timeline' },
                shown.map((item) => {
                  if (item.kind !== 'tool') {
                    const who = item.role === 'assistant'
                      ? displayName(agent, t)
                      : item.origin === 'subagent-settled'
                        ? t('journalSubagentSettled')
                        : item.origin === 'agent-message'
                          ? t('journalFromAgent')
                          : t('journalYou');
                    const label = item.origin === 'subagent-settled' ? '📬 '
                      : item.origin === 'agent-message' ? '💬 '
                        : item.role === 'assistant' ? '✎ ' : '👤 ';
                    return h('article', {
                      key: item.id || item.seq, className: 'kairo-journal-note is-' + (item.role === 'assistant' ? 'assistant' : 'user'),
                      'data-kind': 'note',
                    },
                      h('div', { className: 'kairo-journal-note-top' },
                        h('b', null, label + who),
                        h('span', null, clockLabel(item.at))
                      ),
                      h('p', null, clean(item.text || t('journalMysteryMessage'), 1600))
                    );
                  }
                  const stateInfo = statusMap[item.status] || ['journalToolIncomplete', 'is-incomplete'];
                  const detail = clean(item.detail || '', 320);
                  const reply = item.errorText || item.resultText || '';
                  const when = clockLabel(item.at || item.startedAt || item.endedAt);
                  const duration = item.durationMs != null ? t('journalDuration', { d: formatElapsed(item.durationMs, t) }) : '';
                  return h('article', {
                    key: item.id || item.seq, className: 'kairo-journal-event is-' + (item.status || 'incomplete'),
                    'data-kind': 'tool', 'data-status': item.status || 'incomplete', 'data-tool': item.name || '',
                  },
                    h('div', { className: 'kairo-journal-event-top' },
                      h('span', { className: 'kairo-journal-event-icon', 'aria-hidden': 'true' }, GROUP_ICON[item.group] || '🛠️'),
                      h('div', { className: 'kairo-journal-event-head' },
                        h('b', null, item.meaning || t('journalMysteryMessage')),
                        h('small', null, when + (duration ? ' · ' + duration : ''))
                      ),
                      h('span', { className: 'kairo-journal-status ' + stateInfo[1] },
                        item.orphan ? t('journalToolOrphan') : t(stateInfo[0])
                      )
                    ),
                    h('div', { className: 'kairo-journal-command-row' },
                      h('span', { className: 'kairo-journal-command-tag' }, GROUP_ICON[item.group] || '⌨ ' + t('commandLabel')),
                      h('code', null, item.command || item.name || 'tool')
                    ),
                    detail ? h('p', { className: 'kairo-journal-event-detail' }, detail) : null,
                    reply ? h('details', { className: 'kairo-journal-receipt' },
                      h('summary', null, '📎 ' + t('journalResult')),
                      h('pre', null, reply)
                    ) : null
                  );
                })
              )
        );
      }

      return h('div', {
        className: 'kairo-journal-layer', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      },
        h('section', {
          className: 'kairo-journal', role: 'dialog', 'aria-modal': 'true',
          'aria-label': t('journalFor', { name: displayName(agent, t) }),
          'data-agent-id': agent.id, 'data-journal-filter': filter,
        },
          h('header', { className: 'kairo-journal-head' },
            h('span', { className: 'kairo-journal-avatar', 'aria-hidden': 'true' },
              h(PixelPerson, { variant: agent.colorIndex || 0, state: agent.status === 'running' ? 'working' : 'idle', isRoot: !!agent.isRoot })
            ),
            h('div', { className: 'kairo-journal-heading' },
              h('h2', null, '📒 ' + t('journalFor', { name: displayName(agent, t) })),
              h('p', { className: 'kairo-journal-role' },
                personaTitle(agent, t),
                h('span', null, t('journalSubtitle'))
              )
            ),
            h('div', { className: 'kairo-journal-head-actions' },
              h('button', {
                type: 'button', className: 'kairo-journal-icon-btn', 'data-kairo-action': 'journal-refresh',
                onClick: onRefresh, disabled: !!history.loading, title: t('journalRefresh'), 'aria-label': t('journalRefresh'),
              }, '↻'),
              h('button', {
                type: 'button', className: 'kairo-journal-icon-btn is-close', 'data-kairo-action': 'journal-close',
                onClick: onClose, title: t('journalClose'), 'aria-label': t('journalClose'),
              }, '×')
            )
          ),
          h('div', { className: 'kairo-journal-body', 'data-kairo-journal-body': 'scroll' }, body)
        )
      );
    }

    function KairoOverlay() {
      const s = useBusState();
      const t = bus.translate;
      const now = useNow(1000, s.open);
      const { w: vw, h: vh } = useViewport();
      const [tip, setTip] = useState(null);
      const [hoveredId, setHoveredId] = useState(null);
      const sceneRef = useRef(null);
      const panelRef = useRef(null);
      const refs = useRef({});

      useEffect(() => {
        const resolver = (id) => {
          const el = refs.current[id];
          const scene = sceneRef.current;
          if (!el || !scene) return null;
          const r = el.getBoundingClientRect();
          const sc = scene.getBoundingClientRect();
          if (!r.width && !r.height) return null;
          return { x: r.left - sc.left + r.width * 0.55, y: r.top - sc.top + r.height * 0.58 };
        };
        bus.pointResolver = resolver;
        return () => { if (bus.pointResolver === resolver) bus.pointResolver = null; };
      }, []);
      useEffect(() => { if (!s.open) { setTip(null); setHoveredId(null); } }, [s.open]);
      useEffect(() => { setTip(null); setHoveredId(null); }, [s.rootId]);

      const snap = s.snapshot;
      const agents = decorateAgents((snap && Array.isArray(snap.agents) && snap.agents) || [], t);
      const rootNode = agents.find((a) => a.isRoot) || agents.find((a) => a.id === (snap && snap.rootId)) || null;
      const agentMap = new Map(agents.map((a) => [a.id, a]));
      const byId = (id) => agentMap.get(id) || null;
      byId.get = byId;
      const nameOf = (id) => { const a = byId(id); return a ? displayName(a, t) : '?'; };
      const projects = (snap && Array.isArray(snap.projects) && snap.projects) || [];
      const projectOptions = projects.map((p) => ({ id: p.id, label: projectLabel(p, t) }));
      if (snap && snap.rootId && !projectOptions.some((p) => p.id === snap.rootId)) {
        projectOptions.unshift({ id: snap.rootId, label: clean((snap.project && (snap.project.title || snap.project.name)) || t('project'), 40) });
      }
      const waitingFollow = s.mode === 'follow' && !s.rootId && !s.error;
      const selectValue = snap ? (snap.rootId || '') : (s.mode === 'fixed' ? (s.rootId || '') : '');

      if (!s.open) {
        return h(React.Fragment, null, h(StyleTag), h(KairoPill, { s, t, onOpen: () => bus.openOffice(null) }));
      }

      const registerRef = (id, el) => { if (el) refs.current[id] = el; else delete refs.current[id]; };
      const chooseAgent = (id) => {
        if (!rootNode) return;
        if (id === rootNode.id) bus.selectAgent(null);
        else bus.selectAgent(s.selectedId === id ? null : id);
      };
      const showTip = (id, rect) => setTip({
        agentId: id,
        rect: { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, width: rect.width, height: rect.height },
      });
      const hideTip = (id) => setTip((cur) => (cur && (!id || cur.agentId === id) ? null : cur));
      const leaveAgent = (id) => {
        setHoveredId((cur) => (cur === id ? null : cur));
        setTip((cur) => (cur && cur.agentId === id ? null : cur));
      };
      const openJournal = (id) => {
        if (!id) return;
        setTip(null); setHoveredId(null);
        bus.openHistory(id);
      };

      const startDrag = (event) => {
        if (event.button !== 0 || s.maximized) return;
        const target = event.target;
        if (target && target.closest && target.closest('button, select, option, input, a')) return;
        const panel = panelRef.current;
        if (!panel) return;
        const rect = panel.getBoundingClientRect();
        const start = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, w: rect.width };
        let moved = false;
        const move = (ev) => {
          const left = clamp(start.left + (ev.clientX - start.x), -(start.w - 140), Math.max(-(start.w - 140), window.innerWidth - 140));
          const top = clamp(start.top + (ev.clientY - start.y), 0, Math.max(0, window.innerHeight - 56));
          moved = true;
          bus.setPos({ left: Math.round(left), top: Math.round(top) });
        };
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', up);
          if (moved) bus.savePrefs();
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
        event.preventDefault();
      };

      let panelStyle = {};
      if (!s.maximized && s.pos) {
        const pW = Math.min(900, vw - 24);
        const pH = Math.min(680, vh - 24);
        panelStyle = {
          left: clamp(s.pos.left, -(pW - 140), Math.max(-(pW - 140), vw - 140)),
          top: clamp(s.pos.top, 0, Math.max(0, vh - 56)),
          right: 'auto', bottom: 'auto',
        };
      }

      let sceneContent = null;
      let tipNode = null;
      let visibleChildrenCount = 0;
      let dense = false;
      let viewNode = rootNode;

      if (!snap) {
        sceneContent = h('div', { className: 'kairo-main' },
          h('div', { className: 'kairo-state' },
            h('span', { className: 'kairo-state-icon', 'aria-hidden': 'true' }, s.error ? '📭' : waitingFollow ? '🧭' : '🏗️'),
            h('div', { className: 'kairo-state-title' }, s.error ? t('errorPrefix') : waitingFollow ? t('followWaitingTitle') : t('loading')),
            h('div', { className: 'kairo-state-hint' }, s.error ? clean(s.error, 140) : waitingFollow ? t('followWaitingHint') : t('appSubtitle')),
            s.error ? h('button', { type: 'button', className: 'kairo-btn', onClick: () => bus.fetchNow() }, '↻ ' + t('retry')) : null
          )
        );
      } else if (!rootNode) {
        sceneContent = h('div', { className: 'kairo-main' },
          h('div', { className: 'kairo-state' },
            h('span', { className: 'kairo-state-icon', 'aria-hidden': 'true' }, '🏪'),
            h('div', { className: 'kairo-state-title' }, t('noProject')),
            h('div', { className: 'kairo-state-hint' }, t('noProjectHint')),
            projectOptions.length ? h('button', { type: 'button', className: 'kairo-btn', onClick: () => bus.fetchNow() }, '↻ ' + t('retry')) : null
          )
        );
      } else {
        const children = agents.filter((a) => a.id !== rootNode.id);
        const forest = buildVisibleForest(agents, rootNode.id, s.showIdle);
        const shownNodes = flattenForest(forest);
        visibleChildrenCount = shownNodes.length;
        dense = shownNodes.length > 3;
        const maxDepth = agents.reduce((m, a) => Math.max(m, a.isRoot ? 0 : (a.orgDepth || 0)), 0);
        const orgClass = 'kairo-org' + (forest.length <= 1 ? ' is-single' : '') + (dense ? ' is-dense' : '') + (forest.length >= 3 ? ' is-wide' : '') + (maxDepth > 3 ? ' is-deep' : '');
        const orgLegend = shownNodes.length
          ? t('orgLegend', { teams: forest.length, people: shownNodes.length, levels: maxDepth })
          : (children.length ? t('noneWorking') : t('recruitEmpty'));
        const hoveredNode = hoveredId ? byId(hoveredId) : null;
        const selectedNode = s.selectedId ? byId(s.selectedId) : null;
        viewNode = hoveredNode || selectedNode || rootNode;
        tipNode = tip ? byId(tip.agentId) : null;
        const rootTransient = s.transients[rootNode.id] || null;
        const rootFlash = s.flash && s.flash.id === rootNode.id ? s.flash : null;
        const move = s.activeMove;
        const showCourier = move && move.phase === 'travel';
        const emptyIsFiltered = children.length > 0;
        sceneContent = h(React.Fragment, null,
          h('div', { className: 'kairo-main' },
            h('div', { className: 'kairo-scene', ref: sceneRef },
              h(Backdrop),
              h(SceneFx, { scene: s.scene || 'morning' }),
              h('div', { className: 'kairo-root-zone' },
                h(Worker, {
                  key: rootNode.id, node: rootNode, isRoot: true,
                  selected: s.selectedId === rootNode.id, hovered: hoveredId === rootNode.id,
                  transient: rootTransient, flash: rootFlash,
                  registerRef, onSelect: chooseAgent, onHoverAgent: setHoveredId,
                  onLeaveAgent: leaveAgent, onShowTip: showTip, onHideTip: hideTip, onOpenHistory: openJournal, t,
                })
              ),
              h('div', { className: 'kairo-agents-zone' },
                forest.length
                  ? h('div', { className: orgClass },
                      h('div', { className: 'kairo-org-head' },
                        h('b', null, '🌿 ' + t('orgTitle')),
                        h('span', { className: 'kairo-org-legend' }, orgLegend)
                      ),
                      forest.map((entry) => h(TeamBranch, {
                        key: entry.node.id, entry, byId, t,
                        selectedId: s.selectedId, hoveredId, transients: s.transients, flash: s.flash,
                        registerRef, onSelect: chooseAgent, onHoverAgent: setHoveredId,
                        onLeaveAgent: leaveAgent, onShowTip: showTip, onHideTip: hideTip, onOpenHistory: openJournal,
                      }))
                    )
                  : h('div', { className: 'kairo-recruit-empty' },
                      h('span', { className: 'kairo-recruit-face', 'aria-hidden': 'true' }, emptyIsFiltered ? '☕' : '📮'),
                      h('b', null, emptyIsFiltered ? t('noneWorking') : t('recruitEmpty')),
                      h('small', null, emptyIsFiltered ? t('idleHiddenHint') : t('recruitHint'))
                    )
              ),
              showCourier ? h(Courier, { key: move.token, move, t, paused: s.paused }) : null
            )
          ),
          h(Dossier, {
            node: viewNode, snapshot: snap, agents, byId, nameOf, t, now,
            onBack: () => bus.selectAgent(null), pinned: !!(s.selectedId && s.selectedId === viewNode.id),
            onPin: (id) => bus.selectAgent(!id || id === rootNode.id ? null : id),
            onOpenHistory: openJournal,
          })
        );
      }

      const latestFeed = snap && snap.feed && snap.feed.length ? snap.feed[snap.feed.length - 1] : null;
      const modeKey = s.mode === 'follow' ? 'followMode' : 'fixedMode';
      const statusText = s.error ? t('offline')
        : waitingFollow ? t('followWaitingTitle')
          : (s.loading && !snap) ? t('loading')
            : (s.paused ? t('pausedShort') : t('live')) + ' · ' + t(modeKey);
      const dotClass = (s.error ? ' is-offline' : '') + ((s.loading && !snap) || waitingFollow ? ' is-loading' : '');
      const titlebar = h('div', {
        className: 'kairo-titlebar',
        onPointerDown: startDrag,
        onDoubleClick: (event) => { if (!event.target.closest || !event.target.closest('button, select')) bus.toggleMaximized(); },
      },
        h('div', { className: 'kairo-title-brand' },
          h('span', { className: 'kairo-title-icon' }, h(KairoIcon, { size: 32 })),
          h('div', { className: 'kairo-title-text' },
            h('b', null, t('appTitle')),
            h('small', { title: t('appSubtitle') }, h('i', { className: 'kairo-live-dot' + dotClass }), statusText)
          )
        ),
        h('div', { className: 'kairo-project-wrap' },
          h('span', { className: 'kairo-project-label' }, t('project')),
          h('select', {
            className: 'kairo-project-select', 'aria-label': t('project'), title: t('project'),
            value: selectValue, disabled: !projectOptions.length,
            onChange: (event) => bus.setFixedProject(event.target.value),
          },
            projectOptions.length
              ? projectOptions.map((p) => h('option', { key: p.id, value: p.id }, p.label))
              : h('option', { value: '' }, t('loading'))
          )
        ),
        h('div', { className: 'kairo-follow-switch', role: 'group', 'aria-label': t('followMode') + ' / ' + t('fixedMode') },
          h('button', {
            type: 'button', className: 'kairo-follow-btn' + (s.mode === 'follow' ? ' is-on' : ''),
            'aria-pressed': s.mode === 'follow', 'data-mode': 'follow',
            onClick: () => bus.setFollowMode(true), title: t('followSwitchTitle'), 'aria-label': t('followMode'),
          }, h('span', { 'aria-hidden': 'true' }, '🧭'), h('span', { className: 'kairo-follow-label' }, t('followMode'))),
          h('button', {
            type: 'button', className: 'kairo-follow-btn' + (s.mode === 'fixed' ? ' is-on' : ''),
            'aria-pressed': s.mode === 'fixed', 'data-mode': 'fixed',
            onClick: () => bus.setFollowMode(false), title: t('fixedSwitchTitle'), 'aria-label': t('fixedMode'),
          }, h('span', { 'aria-hidden': 'true' }, '📌'), h('span', { className: 'kairo-follow-label' }, t('fixedMode')))
        ),
        h('div', { className: 'kairo-window-btns' },
          h('button', {
            type: 'button', className: 'kairo-window-btn', 'aria-label': t(s.maximized ? 'restore' : 'expand'),
            title: t(s.maximized ? 'restore' : 'expand'), onClick: () => bus.toggleMaximized(),
          }, s.maximized ? '▣' : '▢'),
          h('button', {
            type: 'button', className: 'kairo-window-btn', 'aria-label': t('close'), title: t('close'),
            onClick: () => bus.closeOffice(),
          }, '–'),
          h('button', {
            type: 'button', className: 'kairo-window-btn is-close', 'aria-label': t('close'), title: t('close'),
            onClick: () => bus.closeOffice(),
          }, '×')
        )
      );

      const ticker = h('div', { className: 'kairo-ticker', 'aria-live': 'polite' },
        h('span', { className: 'kairo-ticker-label' }, '📣 ' + t('feedTitle')),
        h('span', { key: latestFeed ? latestFeed.id : 'empty', className: 'kairo-ticker-text', title: latestFeed ? feedSentence(latestFeed, nameOf, t) : t('feedEmpty') },
          latestFeed ? feedSentence(latestFeed, nameOf, t) : t('feedEmpty')
        )
      );

      const toolbar = h('div', { className: 'kairo-toolbar' },
        h('div', { className: 'kairo-tool-group' },
          h('button', {
            type: 'button', className: 'kairo-btn is-pause' + (s.paused ? ' is-paused' : ''),
            onClick: () => bus.setPaused(!s.paused), title: t('pauseTitle'), 'aria-pressed': s.paused,
          }, s.paused ? '▶ ' + t('resume') : '⏸ ' + t('pause')),
          h('span', { className: 'kairo-toolbar-sep', 'aria-hidden': 'true' }),
          h('span', { className: 'kairo-speed-label' }, t('speed')),
          h('div', { className: 'kairo-seg', role: 'group', 'aria-label': t('speed') },
            [['slow', 'speedSlow'], ['normal', 'speedNormal'], ['fast', 'speedFast']].map(([speed, key]) =>
              h('button', {
                key: speed, type: 'button', className: 'kairo-seg-btn' + (s.speed === speed ? ' is-on' : ''),
                'aria-pressed': s.speed === speed, onClick: () => bus.setSpeed(speed), title: t(key),
              }, t(key))
            )
          )
        ),
        h('div', { className: 'kairo-tool-group kairo-toolbar-right' },
          h('label', { className: 'kairo-scene-picker' },
            h('span', { className: 'kairo-scene-glyph', 'aria-hidden': 'true' }, '🎬'),
            h('select', {
              className: 'kairo-scene-select', 'aria-label': t('journalScene'), title: t('journalScene'),
              value: s.scene || 'morning', 'data-kairo-scene': s.scene || 'morning',
              onChange: (event) => bus.setScene(event.target.value),
            }, SCENES.map((key) => h('option', { key, value: key }, t('scene' + key.charAt(0).toUpperCase() + key.slice(1)))))
          ),
          h('button', {
            type: 'button', className: 'kairo-btn' + (!s.showIdle ? ' is-on' : ''),
            onClick: () => bus.toggleIdle(), 'aria-pressed': !s.showIdle, title: t(s.showIdle ? 'showOnlyWorking' : 'showEveryone'),
          }, (s.showIdle ? '👁 ' : '👥 ') + t(s.showIdle ? 'showOnlyWorking' : 'showEveryone')),
          h('button', {
            type: 'button', className: 'kairo-btn', onClick: () => bus.replay(), title: t('replay'),
            disabled: !(snap && snap.interactions && snap.interactions.length),
          }, '↻ ' + t('replay')),
          h('button', {
            type: 'button', className: 'kairo-btn kairo-icon-btn' + (s.sound ? ' is-on' : ''),
            onClick: () => bus.toggleSound(), title: t(s.sound ? 'soundOn' : 'soundOff'),
            'aria-label': t(s.sound ? 'soundOn' : 'soundOff'), 'aria-pressed': s.sound,
          }, s.sound ? '🔊' : '🔈'),
          h('span', { className: 'kairo-queue' + (s.queueCount ? ' is-waiting' : ''), title: t('queue', { n: s.queueCount }) },
            s.queueCount ? '🎬 ' + t('queue', { n: s.queueCount }) : '✓ ' + t('queueEmpty')
          )
        )
      );

      const journalOpen = !!(s.history && s.history.open);
      return h(React.Fragment, null,
        h(StyleTag),
        h('div', {
          ref: panelRef, className: 'kairo-root kairo-panel' + (s.maximized ? ' is-maximized' : ''),
          style: panelStyle, role: 'dialog', 'aria-label': t('appTitle'),
          'data-scene': s.scene || 'morning', 'data-mode': s.mode || 'follow',
        },
          titlebar,
          h('div', { className: 'kairo-body' },
            s.paused ? h('div', { className: 'kairo-paused-banner' }, '☕ ' + t('pausedBanner')) : null,
            sceneContent
          ),
          ticker,
          toolbar,
          journalOpen ? h(JournalModal, {
            history: s.history, agent: byId(s.history.agentId), byId, t,
            onClose: () => bus.closeHistory(), onRetry: () => bus.refreshHistory(), onRefresh: () => bus.refreshHistory(),
          }) : null
        ),
        tipNode && !journalOpen ? h(HoverCard, { tip, node: tipNode, snapshot: snap, byId, nameOf, t, vw, vh }) : null
      );
    }

    return {
      inject: ['slots', 'locale', 'sessions'],
      apply(ctx) {
        const locale = ctx.locale || (ctx.get ? ctx.get('locale') : null);
        bus.translate = (key, params) => {
          let active = 'zh';
          try {
            if (locale) {
              const view = typeof locale.getSnapshot === 'function' ? locale.getSnapshot() : (typeof locale.getLocale === 'function' ? locale.getLocale() : null);
              active = (view && view.active) || locale.active || 'zh';
            }
          } catch {}
          const lang = String(active || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en';
          bus.lang = lang;
          const dict = DICT[lang] || DICT.en;
          let template = dict[key] != null ? dict[key] : (DICT.zh[key] != null ? DICT.zh[key] : key);
          if (params) template = template.replace(/\{(\w+)\}/g, (m, k) => params[k] != null ? String(params[k]) : m);
          return template;
        };

        ctx.effect(() => {
          const disposers = [];
          if (locale && typeof locale.register === 'function') {
            disposers.push(locale.register(NS, { zh: DICT.zh, en: DICT.en }));
          }
          return () => { for (const dispose of disposers) { try { dispose(); } catch {} } };
        });

        ctx.effect(() => {
          bus.start(ctx);
          return () => bus.stop();
        });

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'kairo-ai.office', order: 70, label: 'Kairo AI', locale: NS,
        }, KairoOverlay));

        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions', id: 'kairo-ai.open', order: 30, label: 'Kairo AI', locale: NS,
        }, KairoHeaderButton));
      },
    };
  },
});
