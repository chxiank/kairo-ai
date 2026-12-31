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
        journalScene: '世界',
        sceneStudio: '暖木画室',
        sceneCyber: '霓虹雨巷',
        sceneOcean: '珊瑚海底',
        sceneSpace: '星环轨道',
        sceneCourt: '金銮朝堂',
        sceneVilla: '古罗马庄园',
        sceneCastle: '暗夜魔堡',
        formCyberCourier: '霓虹信使',
        formCyberScanner: '霓虹侦察员',
        formCyberSpirit: '霓虹鹿灵',
        formCyberMechanic: '霓虹机师',
        formOceanKoi: '锦鲤人鱼',
        formOceanGold: '流光金鱼',
        formOceanDolphin: '潮汐海豚',
        formOceanShark: '星鳍小鲨',
        formSpacePilot: '星环领航员',
        formSpaceComms: '星环通讯官',
        formSpaceWeaver: '星环跃迁师',
        formSpaceWatcher: '星环观测员',
        roleCourtEmperor: '皇帝',
        roleCourtChancellor: '宰相',
        roleCourtMinister: '大臣',
        roleCourtGrand: '尚书',
        roleCourtScholar: '翰林',
        roleVillaMaster: '奴隶主',
        roleVillaSteward: '大管家',
        roleVillaForeman: '监工',
        roleVillaWorker: '奴隶',
        roleCastleButler: '死神管家',
        roleCastleOverseer: '恶魔管事',
        roleCastleImp: '小怪',
        formCourtEmperor: '鎏金龙袍天子',
        formCourtChancellor: '紫袍宰相',
        formCourtMinister: '绯袍大臣',
        formCourtCensor: '青袍御史',
        formCourtGeneral: '玄甲将军',
        formCourtEnvoy: '白袍使臣',
        formCourtGrand: '青袍尚书',
        formCourtScholar: '玉笏翰林',
        formVillaMaster: '月桂冠庄园主',
        formVillaSteward: '账房管事',
        formVillaForeman: '葡萄园监工',
        formVillaGrape: '葡萄园奴工',
        formVillaOlive: '橄榄园奴工',
        formVillaForge: '陶坊奴工',
        formVillaKitchen: '灶房奴工',
        formCastleButler: '提灯死神管家',
        formCastleOverseer: '夜翼恶魔管事',
        formCastleGhost: '飘忽小幽灵',
        formCastleSkeleton: '嘎吱小骷髅',
        formCastleBat: '扑棱小蝙蝠',
        formCastleImp: '捣蛋小恶魔',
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
        usageTitle: '用量账单',
        usageOpen: '打开用量面板',
        usageNoData: '还没有模型用量记录',
        usageNoDataHint: '完成一次模型调用，这里就会记上一笔。',
        usageCalls: '{n} 次模型调用',
        usageUnpriced: '{n} tokens 未定价',
        usageModalTitle: '开罗 AI · 用量总览',
        usageModalSubtitle: '看看每份 token 花在了哪里。估算仅供参考，以官方账单为准。',
        usageClose: '关闭用量面板',
        usageTotal: '项目总用量',
        usageTotalOf: '店长与全部子 Agent',
        usageTotalTokens: '合计 Token',
        usageEstimate: '估算花费',
        usageCurrentPeak: '当前 · 峰时',
        usageCurrentOffPeak: '当前 · 谷时',
        usagePeak: '峰时',
        usageOffPeak: '谷时',
        usageByAgent: '伙伴用量榜',
        usageByAgentHint: '按估算花费从高到低',
        usageTokens: 'Token',
        usageEstimateShort: '估算花费',
        usageRequests: '模型调用',
        usageNoUsage: '还没开工',
        usageRates: '模型费率参考',
        usageRatesHint: '人民币元 / 百万 tokens · 费率为 {d}',
        usageInput: '未命中输入',
        usageCacheRead: '缓存命中',
        usageCacheWrite: '缓存写入',
        usageOutput: '模型输出',
        usageReasoning: '含推理 token',
        usageRateHit: '缓存命中',
        usageRateMiss: '未命中输入',
        usageRateOut: '模型输出',
        usagePeakRule: '峰时：周一至周五 09:00–12:00、14:00–18:00（北京时间，不含法定节假日）。周末与节假日全天按谷时。',
        usageFoot: '估算只计模型 token，不含工具调用、搜索、外部服务等费用，也不是官方账单。',
        usageNoPricing: '当前快照暂无费率信息',
        usageUnknownModel: '未定价模型',
        usageTime: '最近记账',
        usageSplitTitle: '峰谷切分',
        usageOffPeakUnit: '谷时',
        usagePeakUnit: '峰时',
        usageClickAgent: '查看 {name} 的档案',
        usageByModel: '模型调用',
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
        journalScene: 'World',
        sceneStudio: 'Amber Studio',
        sceneCyber: 'Neon Rain',
        sceneOcean: 'Coral Deep',
        sceneSpace: 'Orbital Deck',
        sceneCourt: 'Jade Court',
        sceneVilla: 'Laurel Villa',
        sceneCastle: 'Duskfall Keep',
        formCyberCourier: 'Neon Courier',
        formCyberScanner: 'Neon Scanner',
        formCyberSpirit: 'Neon Stag',
        formCyberMechanic: 'Neon Mechanic',
        formOceanKoi: 'Koi Merfolk',
        formOceanGold: 'Fantail Merfolk',
        formOceanDolphin: 'Tide Merfolk',
        formOceanShark: 'Starfin Merfolk',
        formSpacePilot: 'Orbit Navigator',
        formSpaceComms: 'Orbit Comms',
        formSpaceWeaver: 'Orbit Warper',
        formSpaceWatcher: 'Orbit Watcher',
        roleCourtEmperor: 'Emperor',
        roleCourtChancellor: 'Chancellor',
        roleCourtMinister: 'Minister',
        roleCourtGrand: 'Grand Secretary',
        roleCourtScholar: 'Hanlin Scholar',
        roleVillaMaster: 'Slaveholder',
        roleVillaSteward: 'Head Steward',
        roleVillaForeman: 'Overseer',
        roleVillaWorker: 'Enslaved Worker',
        roleCastleButler: 'Reaper Butler',
        roleCastleOverseer: 'Demon Steward',
        roleCastleImp: 'Little Monster',
        formCourtEmperor: 'Gilded Dragon Sovereign',
        formCourtChancellor: 'Purple-Robed Chancellor',
        formCourtMinister: 'Crimson-Robed Minister',
        formCourtCensor: 'Azure-Robed Censor',
        formCourtGeneral: 'Ironclad General',
        formCourtEnvoy: 'Ivory-Cloaked Envoy',
        formCourtGrand: 'Azure-Robed Grand Secretary',
        formCourtScholar: 'Jade-Tablet Scholar',
        formVillaMaster: 'Laurel-Crowned Patrician',
        formVillaSteward: 'Tally Steward',
        formVillaForeman: 'Vineyard Overseer',
        formVillaGrape: 'Vineyard Laborer',
        formVillaOlive: 'Olive-Grove Laborer',
        formVillaForge: 'Pottery-Workshop Laborer',
        formVillaKitchen: 'Kitchen Laborer',
        formCastleButler: 'Lantern Reaper Butler',
        formCastleOverseer: 'Nightwing Demon Steward',
        formCastleGhost: 'Wispy Ghost',
        formCastleSkeleton: 'Rattling Skeleton',
        formCastleBat: 'Flutterbat',
        formCastleImp: 'Mischief Imp',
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
        usageTitle: 'Usage ledger',
        usageOpen: 'Open the usage dashboard',
        usageNoData: 'No model usage recorded yet',
        usageNoDataHint: 'Once a model call finishes, its tokens and estimate will appear here.',
        usageCalls: '{n} model calls',
        usageUnpriced: '{n} tokens unpriced',
        usageModalTitle: 'Kairo AI · Usage overview',
        usageModalSubtitle: 'See where every token went. Estimates only — your official bill is the source of truth.',
        usageClose: 'Close usage dashboard',
        usageTotal: 'Project total',
        usageTotalOf: 'Lead and every subagent',
        usageTotalTokens: 'Total tokens',
        usageEstimate: 'Estimated cost',
        usageCurrentPeak: 'Now · Peak',
        usageCurrentOffPeak: 'Now · Off-peak',
        usagePeak: 'Peak',
        usageOffPeak: 'Off-peak',
        usageByAgent: 'Agent usage ranking',
        usageByAgentHint: 'Sorted by estimated cost',
        usageTokens: 'Tokens',
        usageEstimateShort: 'Est. cost',
        usageRequests: 'Model calls',
        usageNoUsage: 'No calls yet',
        usageRates: 'Model rate reference',
        usageRatesHint: 'CNY per million tokens · rate as of {d}',
        usageInput: 'Uncached input',
        usageCacheRead: 'Cache read',
        usageCacheWrite: 'Cache write',
        usageOutput: 'Model output',
        usageReasoning: 'incl. reasoning tokens',
        usageRateHit: 'Cache read',
        usageRateMiss: 'Uncached input',
        usageRateOut: 'Model output',
        usagePeakRule: 'Peak: Mon–Fri, 09:00–12:00 and 14:00–18:00 Beijing time, excluding Chinese statutory holidays. Weekends and holidays are off-peak all day.',
        usageFoot: 'Estimate covers model tokens only; tool calls, search, external services and exchange-rate differences are excluded. Not an official bill.',
        usageNoPricing: 'No rate table in this snapshot',
        usageUnknownModel: 'Unpriced model',
        usageTime: 'Last entry',
        usageSplitTitle: 'Peak / off-peak split',
        usageOffPeakUnit: 'off-peak',
        usagePeakUnit: 'peak',
        usageClickAgent: 'Open {name}’s profile',
        usageByModel: 'Model calls',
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
    function usageBucket(raw) {
      const pick = (value) => Math.max(0, Math.round(Number(value) || 0));
      const inputTokens = pick(raw && raw.inputTokens);
      const outputTokens = pick(raw && raw.outputTokens);
      const cacheReadTokens = pick(raw && raw.cacheReadTokens);
      const cacheWriteTokens = pick(raw && raw.cacheWriteTokens);
      const reasoningTokens = pick(raw && raw.reasoningTokens);
      const computed = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens;
      return {
        inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, reasoningTokens,
        totalTokens: Math.max(computed, pick(raw && raw.totalTokens)),
      };
    }
    function normalizeUsageView(raw) {
      const source = raw && typeof raw === 'object' ? raw : {};
      const pick = (value) => Math.max(0, Math.round(Number(value) || 0));
      const peak = source.peak || {};
      const offPeak = source.offPeak || {};
      return {
        requests: pick(source.requests),
        totals: usageBucket(source.totals),
        costCny: Math.max(0, Number(source.costCny) || 0),
        pricedTokens: pick(source.pricedTokens),
        unpricedTokens: pick(source.unpricedTokens),
        peak: { requests: pick(peak.requests), tokens: usageBucket(peak.tokens), costCny: Math.max(0, Number(peak.costCny) || 0) },
        offPeak: { requests: pick(offPeak.requests), tokens: usageBucket(offPeak.tokens), costCny: Math.max(0, Number(offPeak.costCny) || 0) },
        groups: Array.isArray(source.groups) ? source.groups.map((group) => ({
          id: clean(group && group.id, 120),
          label: clean(group && group.label, 160),
          priced: Boolean(group && group.priced),
          requests: pick(group && group.requests),
          totals: usageBucket(group && group.totals),
          costCny: Math.max(0, Number(group && group.costCny) || 0),
        })) : [],
        lastModel: clean(source.lastModel, 120),
        updatedAt: Number(source.updatedAt) || 0,
      };
    }
    function usageHasData(usage) {
      return Boolean(usage && (usage.requests > 0 || usage.totals.totalTokens > 0));
    }
    function compactTokens(value) {
      const n = Math.max(0, Number(value) || 0);
      if (n >= 1e9) return (n / 1e9).toFixed(2).replace(/\.?0+$/, '') + 'B';
      if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e8 ? 1 : 2).replace(/\.?0+$/, '') + 'M';
      if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e5 ? 1 : 2).replace(/\.?0+$/, '') + 'K';
      return String(Math.round(n));
    }
    function exactTokens(value) {
      return Math.max(0, Math.round(Number(value) || 0)).toLocaleString('en-US');
    }
    function formatCny(value, precise = false) {
      const n = Math.max(0, Number(value) || 0);
      if (n === 0) return '¥0.00';
      if (precise) return '¥' + n.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
      if (n < 0.01) return '¥' + n.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
      return '¥' + n.toFixed(2);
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
    const SCENES = ['studio', 'cyber', 'ocean', 'space', 'court', 'villa', 'castle'];
    const LEGACY_SCENES = { morning: 'studio', rain: 'cyber', sunset: 'ocean', night: 'space' };
    const SCENE_GLYPH = { studio: '🏡', cyber: '🌃', ocean: '🪸', space: '🪐', court: '🏯', villa: '🏛️', castle: '🏰' };
    const SCENE_ORG_ICON = { studio: '🌿', cyber: '🌃', ocean: '🫧', space: '🛰️', court: '📜', villa: '🍇', castle: '🦇' };
    function normalizeScene(scene) {
      if (LEGACY_SCENES[scene]) return LEGACY_SCENES[scene];
      return SCENES.includes(scene) ? scene : 'studio';
    }
    const CYBER_FORMS = ['formCyberCourier', 'formCyberScanner', 'formCyberSpirit', 'formCyberMechanic'];
    const OCEAN_FORMS = ['formOceanKoi', 'formOceanGold', 'formOceanDolphin', 'formOceanShark'];
    const SPACE_FORMS = ['formSpacePilot', 'formSpaceComms', 'formSpaceWeaver', 'formSpaceWatcher'];
    const COURT_MINISTER_FORMS = ['formCourtMinister', 'formCourtCensor', 'formCourtGeneral', 'formCourtEnvoy'];
    const VILLA_WORK_FORMS = ['formVillaGrape', 'formVillaOlive', 'formVillaForge', 'formVillaKitchen'];
    const CASTLE_IMP_FORMS = ['formCastleGhost', 'formCastleSkeleton', 'formCastleBat', 'formCastleImp'];
    // Every world redraws the same eight staff palettes. The palette index
    // travels with the agent in `colorIndex`, so hair/skin/cloth colours stay
    // recognisable while the silhouette changes with the world.
    function oceanKind(variant) { return Math.abs(Math.trunc(Number(variant) || 0)) % 4; }
    // The three storybook worlds put the reporting tree on stage: who someone
    // reports to changes their rank and responsibilities, not just their hat.
    function worldRole(node, scene, t) {
      const world = normalizeScene(scene || 'studio');
      if (!node) return '';
      const depth = Math.max(1, Number(node.orgDepth) || 1);
      const leads = Number(node.childCount || 0) > 0;
      if (world === 'court') {
        if (node.isRoot) return t('roleCourtEmperor');
        if (depth === 1) return t(leads ? 'roleCourtChancellor' : 'roleCourtMinister');
        return t(leads ? 'roleCourtGrand' : 'roleCourtScholar');
      }
      if (world === 'villa') {
        if (node.isRoot) return t('roleVillaMaster');
        if (!leads) return t('roleVillaWorker');
        return t(depth === 1 ? 'roleVillaSteward' : 'roleVillaForeman');
      }
      if (world === 'castle') {
        if (node.isRoot) return t('roleCastleButler');
        return t(leads ? 'roleCastleOverseer' : 'roleCastleImp');
      }
      return '';
    }
    function worldForm(variant, scene, t, node) {
      const world = normalizeScene(scene || 'studio');
      const kind = oceanKind(variant);
      if (world === 'ocean') return t(OCEAN_FORMS[kind]);
      if (world === 'cyber') return t(CYBER_FORMS[kind]);
      if (world === 'space') return t(SPACE_FORMS[kind]);
      const depth = Math.max(1, Number(node && node.orgDepth) || 1);
      const leads = !!(node && Number(node.childCount || 0) > 0);
      if (world === 'court') {
        if (!node || node.isRoot) return t('formCourtEmperor');
        if (depth === 1) return t(leads ? 'formCourtChancellor' : COURT_MINISTER_FORMS[kind]);
        return t(leads ? 'formCourtGrand' : 'formCourtScholar');
      }
      if (world === 'villa') {
        if (!node || node.isRoot) return t('formVillaMaster');
        if (leads) return t(depth === 1 ? 'formVillaSteward' : 'formVillaForeman');
        return t(VILLA_WORK_FORMS[kind]);
      }
      if (world === 'castle') {
        if (!node || node.isRoot) return t('formCastleButler');
        return t(leads ? 'formCastleOverseer' : CASTLE_IMP_FORMS[kind]);
      }
      return '';
    }
    function displayRole(node, scene, t) {
      return worldRole(node, scene, t) || personaTitle(node, t);
    }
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
        mode: 'follow', fixedRootId: null, scene: 'studio',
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
        const scene = normalizeScene(saved.scene);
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
        const next = normalizeScene(scene);
        if (next === this.state.scene) return;
        this.set({ scene: next }); this.savePrefs();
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

    function PixelPerson({ variant = 0, state = 'idle', isRoot = false, walking = false, scene = 'studio', depth = 1, reports = 0 }) {
      const world = normalizeScene(scene || 'studio');
      const v = Math.abs(Math.trunc(Number(variant) || 0));
      const p = COLORS[v % COLORS.length];
      const style = v % 3;
      const acc = v % 4;
      const kind = v % 4;
      let seq = 0;
      const R = (x, y, w, hh, fill, cls, extra) => h('rect', Object.assign({
        key: 'p' + (seq++), x, y, width: w, height: hh, fill, className: cls || undefined,
      }, extra || {}));
      const P = (points, fill, cls, extra) => h('polygon', Object.assign({
        key: 'p' + (seq++), points, fill, className: cls || undefined,
      }, extra || {}));
      const cls = 'kairo-person is-' + state + ' is-world-' + world + (isRoot ? ' is-root' : '') + (walking ? ' is-walking' : '');
      const svgProps = {
        className: cls, viewBox: '0 0 16 24', width: '100%', height: '100%',
        shapeRendering: 'crispEdges', 'aria-hidden': 'true', focusable: 'false', 'data-world': world,
      };
      const arms = [
        R(2, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-l'),
        R(2, 16, 2, 2, p.skin, 'kairo-hand'),
        R(12, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-r'),
        R(12, 16, 2, 2, p.skin, 'kairo-hand'),
        R(4, 12, 8, 7, p.shirt, 'kairo-torso'),
        R(5, 12, 6, 1, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.22 }),
        R(4, 18, 8, 1, '#403746', 'kairo-belt', { fillOpacity: 0.35 }),
        R(4, 14, 2, 2, p.acc, 'kairo-badge'),
      ];
      const hair = style === 0
        ? [R(4, 1, 2, 1, p.hair), R(9, 1, 3, 1, p.hair)]
        : style === 1
          ? [R(2, 1, 2, 2, p.hair), R(12, 1, 2, 2, p.hair), R(5, 4, 2, 1, p.hair), R(9, 4, 1, 1, p.hair)]
          : [R(3, 4, 1, 3, p.hair), R(12, 4, 1, 3, p.hair), R(4, 4, 2, 1, p.hair), R(9, 4, 3, 1, p.hair)];
      const cap = isRoot ? [
        R(4, 1, 8, 2, p.acc, 'kairo-cap'),
        R(5, 1, 3, 1, '#fff0bc'),
        R(3, 3, 10, 1, '#b96d29', 'kairo-cap-brim'),
        R(7, 2, 2, 1, '#fff0bc'),
      ] : null;
      const accessory = !isRoot && acc === 1
        ? [R(3, 5, 1, 3, p.acc, 'kairo-headset'), R(12, 5, 1, 3, p.acc, 'kairo-headset'), R(9, 9, 3, 1, p.acc, 'kairo-headset')]
        : !isRoot && acc === 2
          ? [R(5, 6, 3, 3, 'none', 'kairo-glasses', { stroke: '#46382f', strokeWidth: 0.55 }), R(8, 6, 3, 3, 'none', 'kairo-glasses', { stroke: '#46382f', strokeWidth: 0.55 }), R(8, 7, 1, 1, '#46382f')]
          : !isRoot && acc === 3
            ? [R(4, 4, 8, 1, p.acc, 'kairo-headband')]
            : null;
      const bareFace = [
        R(3, 6, 1, 2, p.skin), R(12, 6, 1, 2, p.skin),
        R(4, 4, 8, 7, p.skin, 'kairo-face'),
        R(3, 2, 10, 3, p.hair, 'kairo-hair'),
        R(3, 4, 1, 2, p.hair), R(12, 4, 1, 2, p.hair),
        ...hair,
      ];
      const faceBase = [...bareFace, ...(cap || []), ...(accessory || [])];
      const features = [
        R(6, 7, 1, 2, '#2f2622', 'kairo-eye kairo-eye-l'),
        R(9, 7, 1, 2, '#2f2622', 'kairo-eye kairo-eye-r'),
        R(5, 9, 1, 1, '#f3a58e', 'kairo-cheek'),
        R(10, 9, 1, 1, '#f3a58e', 'kairo-cheek'),
        R(7, 10, 2, 1, '#ad5e4b', 'kairo-mouth'),
      ];
      const legs = [
        R(4, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-l'),
        R(9, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-r'),
      ];

      if (world === 'cyber') {
        const neon = kind % 2 ? '#ff72db' : '#62f6ff';
        const altNeon = kind % 2 ? '#62f6ff' : '#ff72db';
        const antenna = isRoot
          ? [R(1, 0, 14, 1, neon, 'kairo-cyber-halo', { fillOpacity: 0.84 }), R(4, 1, 8, 1, altNeon, 'kairo-cyber-halo', { fillOpacity: 0.46 })]
          : kind === 0
            ? [R(12, 0, 1, 4, neon, 'kairo-cyber-antenna'), R(11, 0, 3, 1, altNeon), R(2, 1, 1, 3, neon, 'kairo-cyber-antenna')]
            : kind === 1
              ? [R(11, 0, 3, 1, neon, 'kairo-cyber-antenna'), R(13, 1, 1, 3, altNeon, 'kairo-cyber-antenna'), R(1, 2, 1, 2, neon)]
              : kind === 2
                ? [P('2,3 2,0 5,3', altNeon, 'kairo-cyber-antler'), P('14,3 14,0 11,3', neon, 'kairo-cyber-antler')]
                : [R(0, 1, 1, 4, neon, 'kairo-cyber-antenna'), R(15, 1, 1, 4, altNeon, 'kairo-cyber-antenna')];
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'cyber-' + kind }),
          R(4, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-l'),
          R(9, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-r'),
          R(3, 21, 4, 2, '#211735', 'kairo-cyber-boot kairo-cyber-boot-l'),
          R(9, 21, 4, 2, '#211735', 'kairo-cyber-boot kairo-cyber-boot-r'),
          R(3, 23, 4, 1, neon, 'kairo-cyber-sole'),
          R(9, 23, 4, 1, neon, 'kairo-cyber-sole'),
          h('g', { className: 'kairo-p-body' },
            R(2, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-l'),
            R(2, 15, 2, 1, neon, 'kairo-cyber-cuff'),
            R(2, 16, 2, 2, p.skin, 'kairo-hand'),
            R(12, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-r'),
            R(12, 15, 2, 2, '#2b2149', 'kairo-cyber-bracer'),
            R(12, 15, 2, 1, altNeon, 'kairo-cyber-cuff'),
            R(12, 16, 2, 2, p.skin, 'kairo-hand'),
            R(4, 12, 8, 7, p.shirt, 'kairo-torso'),
            R(4, 12, 8, 1, '#1e1538', 'kairo-cyber-collar', { fillOpacity: 0.68 }),
            R(5, 12, 6, 1, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.2 }),
            R(4, 14, 1, 4, neon, 'kairo-cyber-trim'),
            R(11, 14, 1, 4, altNeon, 'kairo-cyber-trim'),
            R(7, 13, 2, 1, altNeon, 'kairo-cyber-pin'),
            R(9, 14, 2, 1, neon, 'kairo-cyber-pin'),
            R(4, 18, 8, 1, '#17112c', 'kairo-cyber-belt', { fillOpacity: 0.62 }),
            R(4, 14, 2, 2, p.acc, 'kairo-badge'),
            ...faceBase, ...features,
            ...antenna,
            R(5, 2, 2, 1, neon, 'kairo-cyber-streak', { fillOpacity: 0.88 }),
            R(2, 7, 1, 1, neon, 'kairo-cyber-earpiece'),
            R(12, 7, 1, 1, altNeon, 'kairo-cyber-earpiece'),
            R(4, 6, 8, 2, neon, 'kairo-cyber-visor', { fillOpacity: 0.24 }),
            R(4, 6, 8, 1, neon, 'kairo-cyber-visor-frame', { fillOpacity: 0.9 }),
            R(4, 8, 8, 1, neon, 'kairo-cyber-visor-frame', { fillOpacity: 0.5 }),
            kind === 1 ? R(9, 7, 2, 2, neon, 'kairo-cyber-scanner', { fillOpacity: 0.62 }) : null
          )
        );
      }

      if (world === 'space') {
        const antenna = kind === 0
          ? [R(14, 0, 1, 4, p.acc, 'kairo-space-antenna'), R(13, 0, 3, 1, p.acc, 'kairo-space-antenna')]
          : kind === 1
            ? [R(0.3, 3, 1.7, 5, p.acc, 'kairo-space-antenna'), R(14, 3, 1.7, 5, p.acc, 'kairo-space-antenna'), R(5, 0, 6, 1, p.acc, 'kairo-space-antenna')]
            : kind === 2
              ? [R(0, 1, 1, 3, p.acc, 'kairo-space-antenna'), R(15, 1, 1, 3, p.acc, 'kairo-space-antenna')]
              : [P('1,4 3,1 4,4', p.acc, 'kairo-space-antenna'), P('15,4 13,1 12,4', p.acc, 'kairo-space-antenna')];
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'space-' + kind }),
          R(4, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-l'),
          R(9, 17, 3, 4, p.pants, 'kairo-leg kairo-leg-r'),
          R(3, 21, 4, 2, '#cbd9f2', 'kairo-space-boot kairo-space-boot-l'),
          R(9, 21, 4, 2, '#cbd9f2', 'kairo-space-boot kairo-space-boot-r'),
          R(3, 23, 4, 1, p.acc, 'kairo-space-sole'),
          R(9, 23, 4, 1, p.acc, 'kairo-space-sole'),
          h('g', { className: 'kairo-p-body' },
            P('13,18 11,20 15,20', '#ffd27b', 'kairo-space-thruster'),
            R(13, 12, 2, 6, '#c7d4ec', 'kairo-space-pack'),
            R(13, 13, 2, 1, p.acc, 'kairo-space-pack-light'),
            R(14, 15, 1, 2, '#6d81ad', 'kairo-space-pack-vent'),
            R(2, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-l'),
            R(2, 15, 2, 1, p.acc, 'kairo-space-cuff'),
            R(2, 16, 2, 2, p.skin, 'kairo-hand'),
            R(12, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-r'),
            R(12, 15, 2, 1, p.acc, 'kairo-space-cuff'),
            R(12, 16, 2, 2, p.skin, 'kairo-hand'),
            R(4, 12, 8, 7, p.shirt, 'kairo-torso'),
            R(5, 12, 6, 1, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.22 }),
            R(7, 13, 1, 5, '#dce9ff', 'kairo-space-zip', { fillOpacity: 0.7 }),
            R(9, 14, 2, 2, '#c5e7ff', 'kairo-space-panel'),
            R(10, 14, 1, 1, p.acc, 'kairo-space-button'),
            R(4, 18, 8, 1, '#d5e4f8', 'kairo-space-belt', { fillOpacity: 0.82 }),
            R(4, 14, 2, 2, p.acc, 'kairo-badge'),
            ...faceBase, ...features,
            h('rect', {
              key: 'p' + (seq++), x: 0.25, y: 0.1, width: 15.5, height: 14, rx: 4.9,
              fill: '#b5eaff', fillOpacity: 0.10, stroke: '#f1fdff', strokeOpacity: 1, strokeWidth: 0.9,
              className: 'kairo-space-helmet',
            }),
            R(2, 2, 1.15, 4.2, '#ffffff', 'kairo-space-shine', { fillOpacity: 0.9 }),
            R(3.2, 1.1, 4.2, 1.05, '#ffffff', 'kairo-space-shine', { fillOpacity: 0.78 }),
            R(12.25, 2.2, 0.9, 2.7, '#ffffff', 'kairo-space-shine', { fillOpacity: 0.56 }),
            R(2.6, 11.45, 10.8, 1.45, p.acc, 'kairo-space-collar'),
            R(6.6, 12.0, 2.8, 0.55, '#ffffff', 'kairo-space-collar-glint', { fillOpacity: 0.55 }),
            ...antenna
          )
        );
      }

      if (world === 'ocean') {
        const tailMain = p.acc;
        const tailFin = p.shirt;
        const tailMark = p.pants;
        let tail;
        if (kind === 0) {
          tail = [
            R(4, 17, 8, 2, tailMain, 'kairo-tail-core'),
            R(5, 19, 8, 2, tailMain, 'kairo-tail-core'),
            R(7, 21, 6, 2, tailMain, 'kairo-tail-core'),
            P('11,19 15.5,17 15.5,21 14,23 10,21', tailFin, 'kairo-tail-fin'),
            R(6, 19, 2, 1, tailMark, 'kairo-tail-scale'),
            R(9, 21, 2, 1, tailMark, 'kairo-tail-scale'),
            R(7, 17, 2, 1, '#ffffff', 'kairo-tail-glint', { fillOpacity: 0.3 }),
          ];
        } else if (kind === 1) {
          tail = [
            P('1,19 5,19 5,23 3,23 0,22 0,21', tailFin, 'kairo-tail-fin'),
            P('11,19 15,19 16,21 16,22 13,23 11,23 11,19', tailFin, 'kairo-tail-fin'),
            R(4, 17, 8, 2, tailMain, 'kairo-tail-core'),
            R(5, 19, 7, 2, tailMain, 'kairo-tail-core'),
            P('6,21 11,21 9,23 7,23', tailMark, 'kairo-tail-scales', { fillOpacity: 0.55 }),
            R(5, 19, 1, 1, '#ffffff', 'kairo-tail-glint', { fillOpacity: 0.32 }),
            R(2, 21, 1, 1, tailMain, 'kairo-tail-scale'),
            R(13, 21, 1, 1, tailMain, 'kairo-tail-scale'),
          ];
        } else if (kind === 2) {
          tail = [
            R(5, 17, 6, 2, tailMain, 'kairo-tail-core'),
            R(4, 19, 7, 2, tailMain, 'kairo-tail-core'),
            R(2, 21, 8, 2, tailMain, 'kairo-tail-core'),
            P('0,22 4,21 9,21 12,23 8,23 5,22 3,23 0,23', tailFin, 'kairo-tail-fin'),
            P('2,19 0,16 5,19', tailFin, 'kairo-tail-fin'),
            R(6, 20, 2, 1, tailMark, 'kairo-tail-scale'),
            R(4, 22, 2, 1, tailMark, 'kairo-tail-scale'),
            R(6, 17, 2, 1, '#ffffff', 'kairo-tail-glint', { fillOpacity: 0.3 }),
          ];
        } else {
          tail = [
            P('7,19 0,14 9,18', tailFin, 'kairo-tail-fin'),
            R(5, 17, 7, 2, tailMain, 'kairo-tail-core'),
            R(6, 19, 6, 2, tailMain, 'kairo-tail-core'),
            R(8, 21, 5, 2, tailMain, 'kairo-tail-core'),
            P('11,20 15.5,18 15.2,20 14,21 15.5,23 11,23 10,22', tailFin, 'kairo-tail-fin'),
            R(7, 19, 1, 2, tailMark, 'kairo-tail-scale'),
            R(10, 21, 1, 1, tailMark, 'kairo-tail-scale'),
            R(7, 17, 2, 1, '#ffffff', 'kairo-tail-glint', { fillOpacity: 0.3 }),
          ];
        }
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'ocean-' + kind }),
          h('g', { className: 'kairo-p-body' },
            R(2, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-l'),
            R(2, 16, 2, 2, p.skin, 'kairo-hand'),
            R(12, 12, 2, 5, p.shirt, 'kairo-arm kairo-arm-r'),
            R(12, 16, 2, 2, p.skin, 'kairo-hand'),
            R(4, 12, 8, 7, p.shirt, 'kairo-torso'),
            R(5, 12, 6, 1, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.22 }),
            R(4, 18, 8, 1, '#403746', 'kairo-belt', { fillOpacity: 0.25 }),
            R(4, 14, 2, 2, p.acc, 'kairo-badge'),
            R(6, 12, 4, 1, p.acc, 'kairo-sea-shell'),
            ...faceBase, ...features,
            P('3,5 0,5 1,8 3,8', p.acc, 'kairo-sea-fin', { fillOpacity: 0.9 }),
            P('13,5 16,5 15,8 13,8', p.acc, 'kairo-sea-fin', { fillOpacity: 0.9 }),
            R(12, 1, 1, 1, '#ffffff', 'kairo-sea-bubble', { fillOpacity: 0.7 }),
            R(14, 2, 1, 1, '#b5fbff', 'kairo-sea-bubble', { fillOpacity: 0.55 }),
            R(12, 0, 1, 1, '#b5fbff', 'kairo-sea-bubble', { fillOpacity: 0.5 })
          ),
          h('g', { key: 'tail', className: 'kairo-tail' }, ...tail)
        );
      }

      if (world === 'court') {
        const d = Math.max(1, Number(depth) || 1);
        const leads = !isRoot && Number(reports) > 0;
        const tier = isRoot ? 'emperor' : d === 1 ? (leads ? 'chancellor' : 'minister') : (leads ? 'grand' : 'scholar');
        const robe = tier === 'emperor' ? '#e3b447'
          : tier === 'chancellor' ? '#7046a5'
            : tier === 'grand' ? '#2d6886'
              : tier === 'scholar' ? '#eee2c5'
                : ['#b4484a', '#2b8a80', '#485572', '#e3d1ad'][kind];
        const robeEdge = tier === 'emperor' ? '#a35f29'
          : tier === 'chancellor' ? '#c69cf0'
            : tier === 'grand' ? '#79c6df'
              : tier === 'scholar' ? '#b6aa8c'
                : ['#f0977e', '#8ae1c5', '#a5b8de', '#bd9a70'][kind];
        const hat = tier === 'emperor' ? [
          R(4.3, 1.15, 7.4, 1.9, '#24191d', 'kairo-court-hat'),
          R(3.8, 2.85, 8.4, 0.9, p.acc, 'kairo-court-hat-band'),
          R(1.8, 0.35, 12.4, 1.1, '#2c1d20', 'kairo-court-crown'),
          R(2, 0.35, 12, 0.4, '#ffe09a', 'kairo-court-crown-edge'),
          ...[2.35, 4.65, 7.7, 10.85, 13.15].map((x, i) => R(x, 1.25 + (i % 2) * 0.2, 0.55, 2.45, i % 2 ? '#fff3cf' : p.acc, 'kairo-court-beads')),
          R(7.1, 0.9, 1.8, 1.3, '#8bd9c1', 'kairo-court-jade'),
        ] : tier === 'chancellor' ? [
          R(5.2, 0.8, 5.6, 2.05, '#241d2f', 'kairo-court-hat'),
          R(4.5, 2.6, 7, 0.95, '#3a2c48', 'kairo-court-hat-band'),
          R(0.4, 2.05, 4.3, 0.85, '#241d2f', 'kairo-court-hat-wing'),
          R(11.3, 2.05, 4.3, 0.85, '#241d2f', 'kairo-court-hat-wing'),
          R(7.15, 2.62, 1.7, 0.8, p.acc, 'kairo-court-hat-jewel'),
          R(6.9, 0.8, 2.2, 0.6, p.acc, 'kairo-court-hat-band'),
        ] : tier === 'grand' ? [
          R(5.15, 0.2, 5.7, 2.55, '#1d293d', 'kairo-court-hat'),
          R(4.3, 2.5, 7.4, 0.9, p.acc, 'kairo-court-hat-band'),
          R(6.85, 0.25, 2.3, 1.1, '#8bd9c1', 'kairo-court-jade'),
          R(7.5, 0.1, 1, 0.8, p.acc, 'kairo-court-hat-jewel'),
        ] : tier === 'scholar' ? [
          R(5, 0.85, 6, 2, '#2b3853', 'kairo-court-hat'),
          R(3.1, 2.3, 3.4, 0.8, '#2b3853', 'kairo-court-hat-wing'),
          R(9.5, 2.3, 3.4, 0.8, '#2b3853', 'kairo-court-hat-wing'),
          R(7.35, 1.1, 1.3, 0.9, p.acc, 'kairo-court-hat-jewel'),
        ] : [
          R(5.2, 0.8, 5.6, 2.05, '#25283b', 'kairo-court-hat'),
          R(4.3, 2.6, 7.4, 0.9, p.acc, 'kairo-court-hat-band'),
          R(7.2, 0.85, 1.6, 2, p.acc, 'kairo-court-hat-ridge'),
          R(5.85, 1.25, 0.65, 1.15, '#dbe3f3', 'kairo-court-hat-gem'),
          R(9.5, 1.25, 0.65, 1.15, '#dbe3f3', 'kairo-court-hat-gem'),
        ];
        const courtProps = tier === 'emperor' ? [
          R(11.9, 16.3, 2.6, 2.1, '#f7d77b', 'kairo-court-seal'),
          R(12.15, 16.65, 2.1, 0.5, '#fff4c2', 'kairo-court-seal'),
          R(12.85, 17.15, 1, 0.75, '#ad4b45', 'kairo-court-seal-face'),
        ] : [
          R(12.45, 13.7, 1.35, 6.5, '#f3e6c5', 'kairo-court-tablet'),
          R(12.88, 13.7, 0.52, 6.5, tier === 'scholar' ? '#67c9b0' : p.acc, 'kairo-court-tablet-trim'),
          R(12.7, 14.35, 0.86, 0.4, '#b19268', 'kairo-court-tablet-glyph'),
          R(12.7, 15.2, 0.86, 0.4, '#b19268', 'kairo-court-tablet-glyph'),
        ];
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'court-' + tier }),
          h('g', { className: 'kairo-p-body' },
            R(4, 22.35, 3, 1.55, '#2c2228', 'kairo-court-shoe'),
            R(9, 22.35, 3, 1.55, '#2c2228', 'kairo-court-shoe'),
            P('4.2,12.2 0.55,16.2 0.8,20.1 4.4,21.2 6,17 5.9,13.6', robe, 'kairo-court-sleeve kairo-court-sleeve-l'),
            P('11.8,12.2 15.45,16.2 15.2,20.1 11.6,21.2 10,17 10.1,13.6', robe, 'kairo-court-sleeve kairo-court-sleeve-r'),
            R(0.85, 17.65, 2.5, 0.8, robeEdge, 'kairo-court-cuff'),
            R(12.65, 17.65, 2.5, 0.8, robeEdge, 'kairo-court-cuff'),
            P('4,12 12,12 13.35,16.5 14.8,22.65 1.2,22.65 2.65,16.5', robe, 'kairo-court-robe'),
            R(1.45, 21.95, 13.1, 0.7, '#000000', 'kairo-court-hem', { fillOpacity: 0.22 }),
            P('4.3,12.15 8,15.5 6.65,16.5 3.1,13.55', '#faf0dd', 'kairo-court-collar'),
            P('11.7,12.15 8,15.5 9.35,16.5 12.9,13.55', robeEdge, 'kairo-court-collar-trim', { fillOpacity: 0.84 }),
            R(7.55, 13.15, 0.9, 7.2, robeEdge, 'kairo-court-placket', { fillOpacity: 0.85 }),
            R(4, 17.65, 8, 1.45, '#33232a', 'kairo-court-belt', { fillOpacity: 0.55 }),
            R(6.75, 17.58, 2.5, 1.55, p.acc, 'kairo-court-buckle'),
            R(7.55, 17.85, 0.9, 1, '#fff4c2', 'kairo-court-buckle-light'),
            R(4.6, 14.05, 1.6, 1.6, p.acc, 'kairo-court-rank-badge'),
            R(4.92, 14.37, 0.95, 0.95, '#fff5d6', 'kairo-court-rank-badge-core', { fillOpacity: 0.85 }),
            R(1.75, 19.4, 2.05, 1.8, p.skin, 'kairo-court-hand'),
            R(12.2, 19.25, 2.05, 1.8, p.skin, 'kairo-court-hand'),
            ...courtProps,
            ...bareFace, ...features,
            R(5.05, 9.45, 1, 1, p.hair, 'kairo-court-moustache'),
            R(9.95, 9.45, 1, 1, p.hair, 'kairo-court-moustache'),
            ...(tier === 'emperor' || tier === 'chancellor' || tier === 'grand' ? [
              R(6.9, 11, 2.2, 1.5, p.hair, 'kairo-court-beard'),
              R(7.45, 12, 1.1, 0.8, p.hair, 'kairo-court-beard'),
            ] : []),
            ...hat
          )
        );
      }

      if (world === 'villa') {
        const d = Math.max(1, Number(depth) || 1);
        const leads = !isRoot && Number(reports) > 0;
        const tier = isRoot ? 'master' : leads ? (d === 1 ? 'steward' : 'foreman') : 'worker';
        const robe = tier === 'master' ? '#f2e4c4' : p.shirt;
        const belt = tier === 'master' || tier === 'steward' ? p.acc : tier === 'foreman' ? '#7c542f' : '#c39a60';
        const headgear = tier === 'master' ? [
          R(4.2, 3.05, 2, 1.05, p.acc, 'kairo-villa-laurel'),
          R(3.25, 4.05, 1.8, 0.9, '#88a94f', 'kairo-villa-laurel'),
          R(5, 2.25, 1.6, 0.9, '#88a94f', 'kairo-villa-laurel'),
          R(9.8, 3.05, 2, 1.05, p.acc, 'kairo-villa-laurel'),
          R(10.95, 4.05, 1.8, 0.9, '#88a94f', 'kairo-villa-laurel'),
          R(9.4, 2.25, 1.6, 0.9, '#88a94f', 'kairo-villa-laurel'),
          R(7.1, 2.6, 1.8, 0.9, p.acc, 'kairo-villa-laurel'),
        ] : tier === 'steward' ? [
          R(4, 3.05, 8, 1, p.acc, 'kairo-villa-wreath'),
          R(3.1, 3.4, 1.4, 0.8, '#88a94f', 'kairo-villa-wreath'),
          R(11.5, 3.4, 1.4, 0.8, '#88a94f', 'kairo-villa-wreath'),
        ] : tier === 'foreman' ? [
          R(4, 3.05, 8, 1, '#7b512f', 'kairo-villa-headband'),
          R(7, 2.85, 2, 1.3, p.acc, 'kairo-villa-headband-jewel'),
        ] : [
          P('4,2.95 12,2.95 12.45,4.6 9.7,4.15 4.1,4.5', p.acc, 'kairo-villa-headwrap'),
          R(12.15, 3.35, 1.55, 1.25, p.acc, 'kairo-villa-headwrap-knot'),
        ];
        const headBand = tier === 'master' ? [
          P('4.25,11.9 9.1,11.9 12.6,16.05 12.6,18.1 6.7,15.4 4.25,14.3', '#fff6dd', 'kairo-villa-toga', { fillOpacity: 0.94 }),
          P('4.25,11.9 9.1,11.9 9.6,13.25 4.25,13.55', p.shirt, 'kairo-villa-toga-band', { fillOpacity: 0.92 }),
          P('5.3,13.7 9.8,16.3 11.65,17.7', 'none', 'kairo-villa-toga-trim', { stroke: p.acc, strokeWidth: 0.7 }),
        ] : tier === 'steward' ? [
          P('4.05,12.15 8.4,12.15 12,15.8 11,17.45 4.05,13.6', p.acc, 'kairo-villa-stola', { fillOpacity: 0.68 }),
          R(4.15, 13.8, 1.5, 1.5, '#fff0c0', 'kairo-villa-fibula'),
        ] : tier === 'foreman' ? [
          R(5, 12.45, 6, 5.7, '#765337', 'kairo-villa-apron', { fillOpacity: 0.88 }),
          R(5.2, 15.8, 5.6, 0.7, '#ad865d', 'kairo-villa-apron-stitch'),
          R(4.1, 14.1, 1.5, 1.5, p.acc, 'kairo-villa-brooch'),
        ] : [
          R(5.2, 14.2, 1.7, 1.7, p.acc, 'kairo-villa-rope-patch'),
          R(5.5, 14.5, 1.1, 1.1, p.shirt, 'kairo-villa-rope-patch-core'),
          R(7.6, 12.2, 0.7, 4.5, '#000000', 'kairo-villa-fold', { fillOpacity: 0.16 }),
        ];
        const prop = tier === 'master' ? [
          R(12.55, 14.6, 2.15, 2.1, p.acc, 'kairo-villa-tool kairo-villa-goblet'),
          R(13.35, 16.45, 0.65, 1.7, p.acc, 'kairo-villa-tool kairo-villa-goblet'),
          R(12.85, 18.05, 1.65, 0.55, p.acc, 'kairo-villa-tool kairo-villa-goblet'),
          R(12.75, 14.85, 1.75, 0.55, '#fff4c2', 'kairo-villa-goblet-shine'),
        ] : tier === 'worker' && kind === 0 ? [
          R(12.35, 15.8, 2.8, 2.75, '#b48c55', 'kairo-villa-tool kairo-villa-basket'),
          R(12.6, 15.2, 0.8, 0.8, '#8f4b86', 'kairo-villa-grape'),
          R(13.5, 15.35, 0.8, 0.8, '#7b428b', 'kairo-villa-grape'),
          R(14.25, 15.85, 0.75, 0.75, '#a55b8e', 'kairo-villa-grape'),
          R(13.1, 14.95, 0.75, 0.7, '#8f4b86', 'kairo-villa-grape'),
        ] : tier === 'worker' && kind === 1 ? [
          R(13.2, 13.35, 0.7, 5.5, '#6c8d4b', 'kairo-villa-tool kairo-villa-branch'),
          P('12.1,14.1 12.8,13.4 13.3,14.2', '#8eb058', 'kairo-villa-olive'),
          P('13.6,15.4 14.25,14.7 14.7,15.6', '#8eb058', 'kairo-villa-olive'),
          P('12.0,16.7 12.65,16.1 13.1,16.9', '#7aa04d', 'kairo-villa-olive'),
          R(14.0, 13.9, 0.9, 0.9, '#3e412e', 'kairo-villa-olive-fruit'),
          R(12.65, 15.2, 0.85, 0.85, '#4d5138', 'kairo-villa-olive-fruit'),
        ] : tier === 'worker' && kind === 2 ? [
          R(12.75, 14.4, 2.1, 3.1, '#bd6c4b', 'kairo-villa-tool kairo-villa-pot'),
          R(13.05, 14.0, 1.5, 0.6, '#e09b6e', 'kairo-villa-pot-rim'),
          R(14.75, 15.2, 0.95, 1.2, '#bd6c4b', 'kairo-villa-pot-handle'),
          R(13.15, 16.0, 1.35, 0.45, '#f3bf8d', 'kairo-villa-pot-paint'),
        ] : tier === 'worker' ? [
          R(12.45, 16.45, 2.9, 1.4, '#d8a85c', 'kairo-villa-tool kairo-villa-bowl'),
          R(12.9, 17.55, 2.05, 1.2, '#a56c3f', 'kairo-villa-tool kairo-villa-bowl'),
          R(13.1, 15.7, 0.55, 2, '#9c7547', 'kairo-villa-tool kairo-villa-ladle'),
          R(12.9, 15.25, 1.0, 0.8, '#b98a50', 'kairo-villa-tool kairo-villa-ladle'),
        ] : [
          R(12.45, 14.1, 1.55, 4.4, '#ead7a8', 'kairo-villa-tool kairo-villa-tablet'),
          R(12.7, 15.25, 1.05, 0.42, '#9d835c', 'kairo-villa-tablet-line'),
          R(12.7, 16.2, 1.05, 0.42, '#9d835c', 'kairo-villa-tablet-line'),
        ];
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'villa-' + tier + '-' + kind }),
          R(4.45, 19.7, 3, 3.2, p.skin, 'kairo-villa-leg kairo-leg kairo-leg-l'),
          R(8.55, 19.7, 3, 3.2, p.skin, 'kairo-villa-leg kairo-leg kairo-leg-r'),
          R(3.9, 22.35, 3.8, 1.25, '#70472a', 'kairo-villa-sandal kairo-shoe-l'),
          R(8.5, 22.35, 3.8, 1.25, '#70472a', 'kairo-villa-sandal kairo-shoe-r'),
          R(4.6, 21.35, 2.8, 0.55, '#b37b48', 'kairo-villa-sandal-strap'),
          R(9, 21.35, 2.8, 0.55, '#b37b48', 'kairo-villa-sandal-strap'),
          h('g', { className: 'kairo-p-body' },
            R(1.55, 12.25, 2.4, 2.2, robe, 'kairo-villa-arm kairo-villa-arm-l'),
            R(1.55, 14.25, 2.15, 2.7, p.skin, 'kairo-villa-forearm kairo-villa-arm-l'),
            R(12.05, 12.25, 2.4, 2.2, robe, 'kairo-villa-arm kairo-villa-arm-r'),
            R(12.3, 14.25, 2.15, 2.7, p.skin, 'kairo-villa-forearm kairo-villa-arm-r'),
            R(4, 12, 8, 5.3, robe, 'kairo-torso kairo-villa-tunic'),
            P('3.65,17.1 12.35,17.1 12.65,20.75 10,20.75 8,18.8 6,20.75 3.35,20.75', robe, 'kairo-villa-hem'),
            R(4, 16.75, 8, 1.35, belt, 'kairo-villa-sash'),
            tier === 'master' || tier === 'steward'
              ? R(6.7, 16.55, 2.6, 1.6, p.acc, 'kairo-villa-buckle')
              : R(6.85, 16.7, 2.2, 1.2, '#d7b77a', 'kairo-villa-rope-knot'),
            R(5.3, 13.9, 1.2, 1.2, p.acc, 'kairo-villa-badge'),
            ...headBand,
            ...prop,
            ...bareFace, ...features,
            ...headgear
          )
        );
      }

      if (world === 'castle') {
        const leads = !isRoot && Number(reports) > 0;
        if (isRoot) {
          return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-butler' }),
            R(4.2, 17.2, 3, 4.1, p.pants, 'kairo-leg kairo-leg-l'),
            R(8.8, 17.2, 3, 4.1, p.pants, 'kairo-leg kairo-leg-r'),
            R(3, 21.5, 4.4, 1.9, '#171322', 'kairo-castle-boot kairo-castle-boot-l'),
            R(8.6, 21.5, 4.4, 1.9, '#171322', 'kairo-castle-boot kairo-castle-boot-r'),
            h('g', { className: 'kairo-p-body' },
              P('2.8,12 5,11.8 11,11.8 13.2,12 15.3,19 15.7,23 10.5,23 8,20.8 5.5,23 0.3,23 0.7,19', '#241c38', 'kairo-castle-cape'),
              P('0.65,21.3 4.9,21.3 4.35,22.1 0.4,22.1', p.acc, 'kairo-castle-cape-trim'),
              P('15.35,21.3 11.1,21.3 11.65,22.1 15.6,22.1', p.acc, 'kairo-castle-cape-trim'),
              R(1.7, 12.25, 2.1, 4.8, '#2f264a', 'kairo-castle-arm kairo-castle-arm-l'),
              R(2, 16.8, 1.65, 1.7, '#d5e9dd', 'kairo-castle-hand'),
              R(12.2, 12.25, 2.1, 3.9, '#2f264a', 'kairo-castle-arm kairo-castle-arm-r'),
              R(4, 12, 8, 6.4, p.shirt, 'kairo-torso kairo-castle-vest'),
              R(5, 12, 6, 0.8, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.19 }),
              P('4,12.05 7.55,15.2 6.05,16.25 3.65,13.55', '#f8eedc', 'kairo-castle-collar'),
              P('12,12.05 8.45,15.2 9.95,16.25 12.35,13.55', p.acc, 'kairo-castle-collar-trim', { fillOpacity: 0.9 }),
              R(7.45, 13.3, 1.1, 5.75, p.acc, 'kairo-castle-braids'),
              R(6.55, 14.45, 2.9, 1.25, '#211a34', 'kairo-castle-brooch'),
              R(7.3, 14.7, 1.4, 0.75, p.acc, 'kairo-castle-brooch-jewel'),
              R(4, 17.35, 8, 1.2, '#161322', 'kairo-castle-belt'),
              R(7.2, 17.15, 1.6, 1.6, p.acc, 'kairo-castle-buckle'),
              h('g', { className: 'kairo-castle-lantern' },
                R(13.3, 17.2, 0.8, 1.55, p.acc, 'kairo-castle-lantern-chain'),
                R(12.35, 18.65, 2.8, 0.62, '#d59a47', 'kairo-castle-lantern-cap'),
                R(12.6, 19.27, 2.3, 2.95, '#ffe486', 'kairo-castle-lantern-body'),
                R(13.3, 19.65, 0.9, 2.2, '#fff8c3', 'kairo-castle-lantern-core'),
                R(12.1, 22.22, 3.3, 0.7, '#b67a43', 'kairo-castle-lantern-foot'),
                R(12.2, 18.65, 0.6, 2.3, '#c4944e', 'kairo-castle-lantern-bar'),
                R(14.1, 18.65, 0.6, 2.3, '#c4944e', 'kairo-castle-lantern-bar')
              ),
              P('1.55,12.6 1.8,6.1 4.25,2.35 8,0.9 11.75,2.35 14.2,6.1 14.45,12.6 11.4,13.25 4.6,13.25', '#2a2241', 'kairo-castle-hood'),
              ...bareFace, ...features,
              R(5.1, 9.55, 1.05, 1.05, p.hair, 'kairo-castle-moustache'),
              R(9.85, 9.55, 1.05, 1.05, p.hair, 'kairo-castle-moustache'),
              R(6.8, 11, 2.4, 1.55, p.hair, 'kairo-castle-beard'),
              R(7.45, 12.05, 1.1, 0.9, p.hair, 'kairo-castle-beard'),
              R(4.7, 0.25, 6.6, 1.55, '#181424', 'kairo-castle-hat'),
              R(3.55, 1.7, 8.9, 0.8, '#181424', 'kairo-castle-hat-brim'),
              R(4.7, 1.08, 6.6, 0.65, p.acc, 'kairo-castle-hat-band'),
              R(9.25, 6.35, 2.45, 2.75, 'none', 'kairo-castle-monocle', { rx: 0.55, stroke: p.acc, strokeWidth: 0.48 }),
              R(11.55, 8.6, 0.55, 0.55, p.acc, 'kairo-castle-monocle-chain'),
              R(12.05, 9.15, 0.55, 0.55, p.acc, 'kairo-castle-monocle-chain'),
              R(12.55, 9.7, 0.55, 0.55, p.acc, 'kairo-castle-monocle-chain')
            )
          );
        }
        if (leads) {
          return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-overseer' }),
            R(4.2, 17.2, 3, 4.3, p.pants, 'kairo-leg kairo-leg-l'),
            R(8.8, 17.2, 3, 4.3, p.pants, 'kairo-leg kairo-leg-r'),
            R(3, 21.4, 4.4, 1.95, '#181524', 'kairo-castle-boot kairo-castle-boot-l'),
            R(8.6, 21.4, 4.4, 1.95, '#181524', 'kairo-castle-boot kairo-castle-boot-r'),
            h('g', { className: 'kairo-p-body' },
              P('4.4,13 0.35,10.25 0.9,14.45 0.15,17 2.65,15.65 3.25,17.75 5,15.15', '#583a7b', 'kairo-castle-wing kairo-castle-wing-l'),
              P('11.6,13 15.65,10.25 15.1,14.45 15.85,17 13.35,15.65 12.75,17.75 11,15.15', '#583a7b', 'kairo-castle-wing kairo-castle-wing-r'),
              P('0.9,20 4.6,20 4.1,21.1 0.7,21.1', p.acc, 'kairo-castle-wing-edge'),
              P('15.1,20 11.4,20 11.9,21.1 15.3,21.1', p.acc, 'kairo-castle-wing-edge'),
              P('12.36,18.8 15.25,16.8 15.9,18.8 14.55,20.75 12.9,20.9', p.shirt, 'kairo-castle-tail'),
              P('15.0,17.2 16.1,16.7 15.75,18.5', p.acc, 'kairo-castle-tail-tip'),
              R(1.65, 12.25, 2.15, 4.85, p.shirt, 'kairo-castle-arm kairo-castle-arm-l'),
              R(1.9, 16.8, 1.65, 1.7, p.skin, 'kairo-castle-hand'),
              R(12.2, 12.25, 2.15, 4.85, p.shirt, 'kairo-castle-arm kairo-castle-arm-r'),
              R(12.45, 16.8, 1.65, 1.7, p.skin, 'kairo-castle-hand'),
              R(4, 12, 8, 6.2, p.shirt, 'kairo-torso kairo-castle-jacket'),
              R(5, 12, 6, 0.8, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.19 }),
              P('4,12.05 7.5,15 6,16 3.65,13.45', '#1b172c', 'kairo-castle-collar'),
              P('12,12.05 8.5,15 10,16 12.35,13.45', '#1b172c', 'kairo-castle-collar'),
              R(7.35, 14.25, 1.3, 4.35, p.acc, 'kairo-castle-tie'),
              R(7.55, 13.95, 0.9, 0.9, p.acc, 'kairo-castle-tie-knot'),
              R(4, 17.3, 8, 1.05, '#1a162b', 'kairo-castle-belt'),
              R(7.05, 17.1, 1.9, 1.5, p.acc, 'kairo-castle-buckle'),
              P('3,6.4 0.75,4.15 3,4.55', p.skin, 'kairo-castle-ear'),
              P('13,6.4 15.25,4.15 13,4.55', p.skin, 'kairo-castle-ear'),
              ...bareFace, ...features,
              P('4.15,4.1 2.15,0.45 5.75,2.8', p.acc, 'kairo-castle-horn kairo-castle-horn-l'),
              P('11.85,4.1 13.85,0.45 10.25,2.8', p.acc, 'kairo-castle-horn kairo-castle-horn-r'),
              R(6.05, 9.35, 0.9, 0.95, '#fff3df', 'kairo-castle-fang'),
              R(9.05, 9.35, 0.9, 0.95, '#fff3df', 'kairo-castle-fang')
            )
          );
        }
        if (kind === 0) {
          return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-ghost' }),
            h('g', { className: 'kairo-p-body' },
              P('3.2,11 3.4,6.4 4.5,3.4 6.4,1.7 8,1.4 9.6,1.7 11.5,3.4 12.6,6.4 12.8,11 15.1,18.8 13.7,22.7 11.2,20.4 8.7,22.75 6.4,20.4 4,22.7 2.3,20.1 1.8,17 2.4,14.1', '#def0f5', 'kairo-castle-ghost-body'),
              P('7.2,1.55 6.4,-0.25 8.25,1.05 9.25,-0.35 9.1,1.7', '#def0f5', 'kairo-castle-wisp'),
              P('3.55,12.1 8,13.3 3.55,14.8', p.acc, 'kairo-castle-bow'),
              P('12.45,12.1 8,13.3 12.45,14.8', p.acc, 'kairo-castle-bow'),
              R(7.25, 12.8, 1.5, 1.2, p.acc, 'kairo-castle-bow-knot'),
              R(5.4, 6.45, 1.7, 2.35, '#263247', 'kairo-castle-ghost-eye'),
              R(8.9, 6.45, 1.7, 2.35, '#263247', 'kairo-castle-ghost-eye'),
              R(5.8, 6.85, 0.6, 0.75, '#ffffff', 'kairo-castle-ghost-glint'),
              R(9.3, 6.85, 0.6, 0.75, '#ffffff', 'kairo-castle-ghost-glint'),
              R(4.55, 9.5, 1.45, 1, '#f3a8b0', 'kairo-castle-ghost-blush'),
              R(10, 9.5, 1.45, 1, '#f3a8b0', 'kairo-castle-ghost-blush'),
              R(7.3, 9.75, 1.4, 1.55, '#465c71', 'kairo-castle-ghost-mouth'),
              R(2.4, 16.1, 1.4, 0.8, p.acc, 'kairo-castle-ghost-band'),
              R(12.2, 16.1, 1.4, 0.8, p.acc, 'kairo-castle-ghost-band'),
              R(1.2, 4.1, 0.8, 0.8, '#fff4a5', 'kairo-castle-spark'),
              R(14, 3.0, 1, 1, '#fff4a5', 'kairo-castle-spark')
            )
          );
        }
        if (kind === 1) {
          return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-skeleton' }),
            R(4.35, 19.15, 1.65, 4.2, '#e9e4d3', 'kairo-castle-bone kairo-castle-bone-l kairo-leg kairo-leg-l'),
            R(9.95, 19.15, 1.65, 4.2, '#e9e4d3', 'kairo-castle-bone kairo-castle-bone-r kairo-leg kairo-leg-r'),
            R(3.4, 22.5, 3.5, 1.25, '#241d32', 'kairo-castle-boot'),
            R(9.1, 22.5, 3.5, 1.25, '#241d32', 'kairo-castle-boot'),
            h('g', { className: 'kairo-p-body' },
              R(1.65, 13, 1.55, 4.9, '#e9e4d3', 'kairo-castle-bone kairo-castle-bone-arm kairo-castle-arm kairo-castle-arm-l'),
              R(12.8, 13, 1.55, 4.9, '#e9e4d3', 'kairo-castle-bone kairo-castle-bone-arm kairo-castle-arm kairo-castle-arm-r'),
              R(1.3, 17.25, 1.45, 1.45, '#e9e4d3', 'kairo-castle-bone kairo-castle-hand-l'),
              R(13.15, 17.25, 1.45, 1.45, '#e9e4d3', 'kairo-castle-bone kairo-castle-hand-r'),
              R(4.4, 12.05, 7.2, 7.15, p.shirt, 'kairo-torso kairo-castle-rib-vest'),
              R(7.3, 12.15, 1.4, 7.1, '#efeadb', 'kairo-castle-spine'),
              R(5.2, 13.05, 5.9, 0.7, '#efeadb', 'kairo-castle-rib'),
              R(4.9, 14.4, 6.45, 0.7, '#efeadb', 'kairo-castle-rib'),
              R(5.25, 15.75, 5.8, 0.7, '#efeadb', 'kairo-castle-rib'),
              R(4.2, 17.1, 7.6, 1.05, '#28203a', 'kairo-castle-belt'),
              R(7.15, 16.9, 1.75, 1.45, p.acc, 'kairo-castle-buckle'),
              R(4.05, 2.8, 7.9, 8.15, '#ede8d8', 'kairo-castle-skull'),
              R(5.1, 3.35, 5.8, 0.75, p.acc, 'kairo-castle-headband'),
              R(5.15, 5.55, 2.3, 2.65, '#252033', 'kairo-castle-socket'),
              R(8.55, 5.55, 2.3, 2.65, '#252033', 'kairo-castle-socket'),
              R(6.05, 6.35, 0.65, 0.75, p.acc, 'kairo-castle-eye-glint'),
              R(9.45, 6.35, 0.65, 0.75, p.acc, 'kairo-castle-eye-glint'),
              R(7.45, 8.45, 1.15, 1.15, '#252033', 'kairo-castle-nose'),
              R(5.85, 10.25, 0.65, 1.45, '#878375', 'kairo-castle-tooth'),
              R(7.45, 10.25, 0.65, 1.45, '#878375', 'kairo-castle-tooth'),
              R(9.05, 10.25, 0.65, 1.45, '#878375', 'kairo-castle-tooth'),
              R(9.9, 3.75, 1, 0.85, '#b9b5a5', 'kairo-castle-skull-crack'),
              R(10.55, 4.55, 0.55, 0.9, '#b9b5a5', 'kairo-castle-skull-crack')
            )
          );
        }
        if (kind === 2) {
          return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-bat' }),
            h('g', { className: 'kairo-p-body' },
              P('4.4,12.9 0.15,10.65 0.75,14.9 0.2,17.25 2.6,15.8 3.25,18.1 5,15.2', '#6e4c97', 'kairo-castle-wing kairo-castle-wing-l'),
              P('11.6,12.9 15.85,10.65 15.25,14.9 15.8,17.25 13.4,15.8 12.75,18.1 11,15.2', '#6e4c97', 'kairo-castle-wing kairo-castle-wing-r'),
              P('1.15,11.4 3.6,12.2 3.1,13.4', p.acc, 'kairo-castle-wing-bone'),
              P('14.85,11.4 12.4,12.2 12.9,13.4', p.acc, 'kairo-castle-wing-bone'),
              P('4.75,6.1 3.2,1.35 6.8,4.45', '#503a6b', 'kairo-castle-bat-ear'),
              P('11.25,6.1 12.8,1.35 9.2,4.45', '#503a6b', 'kairo-castle-bat-ear'),
              P('4.9,5.3 4.15,3.15 5.8,4.75', '#d594b5', 'kairo-castle-bat-ear-inner'),
              P('11.1,5.3 11.85,3.15 10.2,4.75', '#d594b5', 'kairo-castle-bat-ear-inner'),
              R(4.3, 4.65, 7.4, 6.65, '#503a6b', 'kairo-castle-bat-head'),
              R(4.8, 10.75, 6.4, 6.7, '#503a6b', 'kairo-castle-bat-body'),
              P('5.3,11.4 10.7,11.4 11.45,17.4 8,19.5 4.55,17.4', p.shirt, 'kairo-castle-bat-belly'),
              R(5, 12.1, 6, 0.75, p.acc, 'kairo-castle-bat-collar'),
              R(7.1, 12.7, 1.8, 1.6, p.acc, 'kairo-castle-bat-tag'),
              R(5.55, 6.95, 1.5, 1.55, '#ffe586', 'kairo-castle-eye'),
              R(8.95, 6.95, 1.5, 1.55, '#ffe586', 'kairo-castle-eye'),
              R(6.2, 7.45, 0.45, 0.9, '#35243c', 'kairo-castle-pupil'),
              R(9.6, 7.45, 0.45, 0.9, '#35243c', 'kairo-castle-pupil'),
              R(7.35, 9.05, 1.3, 0.65, '#f1a7b6', 'kairo-castle-nose'),
              R(6.15, 9.8, 0.8, 1.05, '#fff5e6', 'kairo-castle-fang'),
              R(9.05, 9.8, 0.8, 1.05, '#fff5e6', 'kairo-castle-fang'),
              R(5, 17.85, 2.1, 1.65, '#38284f', 'kairo-castle-claw'),
              R(8.9, 17.85, 2.1, 1.65, '#38284f', 'kairo-castle-claw'),
              R(5.55, 19.15, 0.55, 0.7, '#fff3b4', 'kairo-castle-claw-tip'),
              R(9.45, 19.15, 0.55, 0.7, '#fff3b4', 'kairo-castle-claw-tip')
            )
          );
        }
        return h('svg', Object.assign({}, svgProps, { 'data-kind': 'castle-imp' }),
          R(4, 17.1, 3, 4.3, p.pants, 'kairo-leg kairo-leg-l'),
          R(9, 17.1, 3, 4.3, p.pants, 'kairo-leg kairo-leg-r'),
          R(3.20, 21.4, 4.1, 1.6, '#211a30', 'kairo-castle-boot kairo-castle-boot-l'),
          R(8.7, 21.4, 4.1, 1.6, '#211a30', 'kairo-castle-boot kairo-castle-boot-r'),
          h('g', { className: 'kairo-p-body' },
            P('4.4,13 0.65,10.35 0.8,15.2 2.95,14.2 4.7,16', '#80558f', 'kairo-castle-wing kairo-castle-wing-l'),
            P('11.6,13 15.35,10.35 15.2,15.2 13.05,14.2 11.3,16', '#80558f', 'kairo-castle-wing kairo-castle-wing-r'),
            P('12.15,17.65 15.45,15.8 14.95,18.45 13.25,18.9 12.75,20.9 11.55,20.35 11.85,17.65', p.shirt, 'kairo-castle-tail'),
            P('14.25,15.3 15.55,14.8 15.3,16.5', p.acc, 'kairo-castle-tail-tip'),
            R(2, 12.2, 1.95, 4.8, p.shirt, 'kairo-castle-arm kairo-castle-arm-l'),
            R(2.1, 16.2, 1.65, 1.6, p.skin, 'kairo-castle-hand'),
            R(12.1, 12.2, 1.95, 4.8, p.shirt, 'kairo-castle-arm kairo-castle-arm-r'),
            R(12.25, 16.2, 1.65, 1.6, p.skin, 'kairo-castle-hand'),
            R(4, 12.05, 8, 6.25, p.shirt, 'kairo-torso'),
            R(5, 12.1, 6, 0.8, '#ffffff', 'kairo-shirt-light', { fillOpacity: 0.19 }),
            P('4.35,12.2 7.5,14.9 6.2,15.7 3.75,13.4', p.acc, 'kairo-castle-collar-l'),
            P('11.65,12.2 8.5,14.9 9.8,15.7 12.25,13.4', p.acc, 'kairo-castle-collar-r'),
            R(4.1, 17.15, 7.8, 1.1, '#231b32', 'kairo-castle-belt'),
            R(7.05, 16.95, 1.9, 1.5, p.acc, 'kairo-castle-buckle'),
            P('3,6.2 0.65,4.15 3,4.5', p.skin, 'kairo-castle-ear'),
            P('13,6.2 15.35,4.15 13,4.5', p.skin, 'kairo-castle-ear'),
            ...bareFace, ...features,
            P('4.4,3.95 2.35,0.65 5.7,2.8', p.acc, 'kairo-castle-horn kairo-castle-horn-l'),
            P('11.6,3.95 13.65,0.65 10.3,2.8', p.acc, 'kairo-castle-horn kairo-castle-horn-r'),
            R(6.1, 9.3, 0.85, 1.05, '#fff4df', 'kairo-castle-fang'),
            R(9.05, 9.3, 0.85, 1.05, '#fff4df', 'kairo-castle-fang'),
            R(13.45, 10.85, 0.85, 9.1, '#a77f4d', 'kairo-castle-pitchfork'),
            R(12.3, 10.85, 0.65, 2.2, '#c3a26c', 'kairo-castle-pitchfork'),
            R(13.55, 10.25, 0.65, 2.25, '#c3a26c', 'kairo-castle-pitchfork'),
            R(14.8, 10.85, 0.65, 2.2, '#c3a26c', 'kairo-castle-pitchfork')
          )
        );
      }

      return h('svg', svgProps,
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
          ...faceBase, ...features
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
      registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, t, scene = 'studio',
    }) {
      const world = normalizeScene(scene || 'studio');
      const info = agentBubbleInfo(node, t);
      const active = transient && transient.text ? transient : null;
      const text = active ? active.text : info.text;
      const tone = active ? active.tone : info.tone;
      const icon = active
        ? (active.tone === 'assign' ? '📨' : active.tone === 'report' ? '📄' : '💬')
        : info.icon;
      const personState = node.status === 'running' ? 'working' : node.status === 'error' ? 'error' : node.status === 'done' ? 'done' : 'idle';
      const name = displayName(node, t);
      const role = displayRole(node, world, t);
      const className = 'kairo-worker' + (isRoot ? ' kairo-root-worker' : '') + (selected ? ' is-selected' : '') + (hovered ? ' is-hovered' : '');
      const choose = () => onSelect(node.id);
      return h('div', {
        className, role: 'button', tabIndex: 0, 'aria-label': name + ' · ' + role + ' · ' + text,
        'aria-pressed': selected, 'aria-haspopup': onOpenHistory ? 'dialog' : undefined,
        'data-agent-id': node.id, 'data-depth': node.orgDepth || 0, 'data-role': node.personaRole || roleKey(node),
        'data-world': world, 'data-form': worldForm(node.colorIndex || 0, world, t, node) || 'shopkeeper',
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
          h(PixelPerson, { variant: node.colorIndex || 0, state: info.working ? 'working' : personState, isRoot, scene: world, depth: node.orgDepth || 1, reports: node.childCount || 0 })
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

    function Courier({ move, t, paused, scene = 'studio' }) {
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
        h('span', { className: 'kairo-courier-buddy' }, h(PixelPerson, { variant, state: 'working', walking: true, scene })),
        h('span', { className: 'kairo-courier-item' }, icons[move.kind] || '📨')
      );
    }

    function StudioBackdrop() {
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

    function CyberBackdrop() {
      const R = (key, x, y, width, height, fill, extra) => h('rect', Object.assign({ key, x, y, width, height, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('sky', 0, 0, 600, 500, 'url(#kairo-cyb-sky)'));
      [[16, 24, 1.5], [44, 43, 1.1], [79, 19, 1], [126, 38, 1.5], [161, 15, 1], [203, 24, 1.3], [266, 15, 1], [332, 27, 1.6], [378, 17, 1], [430, 35, 1.1], [552, 28, 1.3], [580, 14, 1]].forEach(([x, y, r], i) => parts.push(C('star' + i, x, y, r, i % 3 ? '#c4f4ff' : '#ffd1f3', { opacity: 0.7, className: 'kairo-cyb-star', style: { animationDelay: (-i * 0.62).toFixed(2) + 's' } })));

      // A striped synthwave sun sinking behind the rooftops.
      parts.push(C('sun', 474, 86, 43, 'url(#kairo-cyb-sun)', { className: 'kairo-cyb-sun' }));
      [[60, 4], [68, 5], [77, 5], [87, 6], [98, 6], [111, 7], [124, 8]].forEach(([y, hh], i) => parts.push(R('sunCut' + i, 426, y, 96, hh, '#0d0a29', { opacity: 0.86 })));

      // Far skyline: dark silhouettes dotted with lit windows.
      const far = [[-10, 44, 76], [32, 38, 58], [68, 44, 93], [110, 34, 67], [142, 42, 88], [182, 36, 60], [216, 38, 86], [252, 46, 104], [296, 32, 70], [326, 40, 112], [364, 36, 78], [398, 44, 94], [440, 36, 68], [474, 42, 100], [514, 36, 74], [548, 44, 116], [590, 24, 66]];
      far.forEach(([x, w, hh], i) => {
        parts.push(R('far' + i, x, 214 - hh, w, hh, i % 2 ? '#151941' : '#1c2050', { stroke: '#282e64', strokeWidth: 0.8 }));
        parts.push(R('farWin' + i, x + 2, 216 - hh, w - 4, hh - 4, 'url(#kairo-cyb-win-' + (i % 2 ? 'a' : 'b') + ')', { opacity: i % 3 === 0 ? 0.9 : 0.62 }));
        if (i % 4 === 0) {
          parts.push(R('farAnt' + i, x + w / 2 - 1, 204 - hh, 2, 10, '#46528c'));
          parts.push(C('farLed' + i, x + w / 2, 202 - hh, 2, '#ff5edb'));
        }
        if (i % 5 === 2) parts.push(R('farStrip' + i, x + 4, 211 - hh, 2, hh - 7, i % 2 ? '#5df4ed' : '#ff62d5', { opacity: 0.62 }));
      });
      parts.push(R('skylineBack', 0, 208, 600, 12, '#080b22'));

      // Near rooftops frame the lane.
      [[-12, 62, 44, '#0a0f2c'], [30, 93, 43, '#121238'], [66, 47, 51, '#0a0d28'], [522, 48, 53, '#0b0e2b'], [570, 83, 44, '#111435']].forEach(([x, y, w, fill], i) => {
        const hh = 214 - y;
        parts.push(R('near' + i, x, y, w, hh, fill, { stroke: '#3a3570', strokeWidth: 1 }));
        parts.push(R('nearSide' + i, x + w - 6, y + 3, 6, hh - 3, '#050819', { opacity: 0.5 }));
        parts.push(R('nearWin' + i, x + 4, y + 7, w - 10, hh - 12, 'url(#kairo-cyb-win-' + (i % 2 ? 'a' : 'b') + ')', { opacity: 0.82 }));
      });

      // Neon pipes, signs and hanging lamps.
      parts.push(P('neonL', 'M -2 69 L 78 54 L 120 82', 'none', { stroke: '#ff5dd4', strokeWidth: 2.4, opacity: 0.95, className: 'kairo-cyb-neon' }));
      parts.push(P('neonR', 'M 602 88 L 540 58 L 520 76', 'none', { stroke: '#4df4ef', strokeWidth: 2.4, opacity: 0.95, className: 'kairo-cyb-neon kairo-cyb-neon-b' }));
      parts.push(R('board', 200, 27, 140, 43, '#0b0825', { rx: 7, stroke: '#ff5dd4', strokeWidth: 2, className: 'kairo-cyb-board' }));
      parts.push(h('text', { key: 'boardT1', x: 270, y: 47, textAnchor: 'middle', fontFamily: 'Consolas, monospace', fontSize: 16, fontWeight: 900, letterSpacing: 1.4, fill: '#69fff1', className: 'kairo-cyb-title' }, 'NEO · KAIRO'));
      parts.push(h('text', { key: 'boardT2', x: 270, y: 61, textAnchor: 'middle', fontFamily: 'Consolas, monospace', fontSize: 7.5, letterSpacing: 1.7, fill: '#ff98e7' }, 'AI NIGHT MARKET'));
      parts.push(R('boardLine', 218, 66, 104, 0.8, '#69fff1', { opacity: 0.55 }));
      parts.push(R('postA', 20, 120, 3, 94, '#10152f'));
      parts.push(C('lampA', 21.5, 116, 5, '#ff7ce2', { filter: 'url(#kairo-cyb-glow)' }));
      parts.push(R('postB', 579, 111, 3, 103, '#10182e'));
      parts.push(C('lampB', 580.5, 107, 5, '#65fff4', { filter: 'url(#kairo-cyb-glow)' }));
      parts.push(R('vsign', 86, 103, 29, 67, '#210b37', { rx: 4, stroke: '#ff62d6', strokeWidth: 2 }));
      ['夜', '营', '中'].forEach((ch, i) => parts.push(h('text', { key: 'vch' + i, x: 100.5, y: 123 + i * 18, textAnchor: 'middle', fontFamily: '"Microsoft YaHei UI", "PingFang SC", sans-serif', fontSize: 14, fontWeight: 900, fill: '#ffd3f5' }, ch)));
      parts.push(R('rsign', 547, 123, 36, 18, '#06243a', { rx: 3, stroke: '#48f3eb', strokeWidth: 1.5 }));
      parts.push(h('text', { key: 'rtext', x: 565, y: 136, textAnchor: 'middle', fontFamily: 'Consolas, monospace', fontSize: 10, fontWeight: 700, fill: '#8bfff4' }, '24H'));

      // Server rack peeking out beside the command pad.
      parts.push(R('rack', 15, 108, 42, 86, '#090e26', { rx: 4, stroke: '#34326e', strokeWidth: 2 }));
      for (let i = 0; i < 4; i += 1) {
        parts.push(R('rackRow' + i, 20, 114 + i * 19, 32, 13, '#111b3f', { rx: 2, stroke: '#384382', strokeWidth: 1 }));
        parts.push(C('ledA' + i, 25, 120.5 + i * 19, 1.7, i % 2 ? '#ff60d8' : '#56f4e9'));
        parts.push(C('ledB' + i, 30, 120.5 + i * 19, 1.7, i % 2 ? '#ffe275' : '#56f4e9', { opacity: 0.8 }));
        parts.push(R('rackLine' + i, 36, 118.5 + i * 19, 12, 1, '#41558e', { opacity: 0.6 }));
      }

      // Flying cars cross the gap between rooftops.
      const craft = (key, x, y) => h('g', { key, transform: 'translate(' + x + ' ' + y + ')' },
        h('g', { className: 'kairo-cyb-craft' },
          R(key + 'Trail', -15, 2, 15, 2, '#ff5ed3', { opacity: 0.55, rx: 1 }),
          R(key + 'Body', 0, 0, 26, 6, '#88fbf0', { rx: 3 }),
          R(key + 'Canopy', 4, -2, 11, 4, '#5bb9ff', { rx: 2 }),
          C(key + 'Light', 24, 3, 1.5, '#fff6b8'),
          C(key + 'Tail', -1, 3, 1.2, '#ff72dc')
        )
      );
      parts.push(craft('craftA', 116, 50));
      parts.push(craft('craftB', 363, 60));

      // Perspective light grid and neon reflections on the wet lane.
      parts.push(R('roadBack', 0, 208, 600, 5, '#080a1f'));
      parts.push(R('rail', 0, 210, 600, 2.5, '#45e9ee', { opacity: 0.78, className: 'kairo-cyb-rail', strokeDasharray: '18 8' }));
      parts.push(R('ground', 0, 214, 600, 286, 'url(#kairo-cyb-ground)'));
      for (let i = -5; i <= 6; i += 1) {
        parts.push(P('gPersp' + i, 'M300 212 L' + (300 + i * 67) + ' 500', 'none', { stroke: i % 3 === 0 ? '#ff6edf' : '#5debe7', strokeWidth: 1, opacity: 0.22 }));
      }
      [[228, 0.28], [242, 0.24], [259, 0.28], [280, 0.3], [305, 0.32], [335, 0.34], [371, 0.36], [413, 0.4], [461, 0.42], [492, 0.45]].forEach(([y, op], i) => parts.push(R('gH' + i, 0, y, 600, 1.2, i % 2 ? '#6bf1ef' : '#ff6edf', { opacity: op })));
      parts.push(R('refA', 24, 228, 48, 222, 'url(#kairo-cyb-reflectA)', { opacity: 0.38 }));
      parts.push(R('refB', 514, 226, 64, 235, 'url(#kairo-cyb-reflectB)', { opacity: 0.32 }));
      parts.push(P('pad', 'M18 282 L204 282 L225 467 Q226 478 215 478 L23 478 Q12 477 14 466 Z', 'url(#kairo-cyb-pad)', { stroke: '#ff5ed6', strokeWidth: 2.5, className: 'kairo-cyb-pad' }));
      parts.push(P('padIn', 'M29 292 L194 292 L212 456 L26 456 Z', 'none', { stroke: '#53f5eb', strokeWidth: 1.5, strokeDasharray: '7 6', opacity: 0.75 }));
      parts.push(h('ellipse', { key: 'padOrbit', cx: 112, cy: 366, rx: 84, ry: 49, fill: 'none', stroke: '#59f6ec', strokeWidth: 1.2, strokeDasharray: '4 9', opacity: 0.42, className: 'kairo-cyb-ring' }));

      return h('svg', { className: 'kairo-backdrop', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-cyb-sky', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#05051a' }),
            h('stop', { offset: '48%', stopColor: '#18113d' }),
            h('stop', { offset: '100%', stopColor: '#4a1f5c' })
          ),
          h('radialGradient', { id: 'kairo-cyb-sun', cx: '42%', cy: '35%', r: '72%' },
            h('stop', { offset: '0%', stopColor: '#fff2a1' }),
            h('stop', { offset: '45%', stopColor: '#ffa66b' }),
            h('stop', { offset: '100%', stopColor: '#ff4da0' })
          ),
          h('linearGradient', { id: 'kairo-cyb-ground', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#19193e' }),
            h('stop', { offset: '45%', stopColor: '#0c1231' }),
            h('stop', { offset: '100%', stopColor: '#040616' })
          ),
          h('linearGradient', { id: 'kairo-cyb-pad', x1: 0, y1: 0, x2: 1, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#251748' }),
            h('stop', { offset: '100%', stopColor: '#090f2b' })
          ),
          h('linearGradient', { id: 'kairo-cyb-reflectA', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#ff5dda', stopOpacity: 0.65 }),
            h('stop', { offset: '55%', stopColor: '#ff5dda', stopOpacity: 0.18 }),
            h('stop', { offset: '100%', stopColor: '#ff5dda', stopOpacity: 0 })
          ),
          h('linearGradient', { id: 'kairo-cyb-reflectB', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#51f4ec', stopOpacity: 0.55 }),
            h('stop', { offset: '60%', stopColor: '#51f4ec', stopOpacity: 0.13 }),
            h('stop', { offset: '100%', stopColor: '#51f4ec', stopOpacity: 0 })
          ),
          h('pattern', { id: 'kairo-cyb-win-a', width: 16, height: 16, patternUnits: 'userSpaceOnUse' },
            h('rect', { x: 3, y: 3, width: 5, height: 3.5, fill: '#4ef4f0', opacity: 0.88 }),
            h('rect', { x: 11, y: 10, width: 3, height: 4, fill: '#ff6bdc', opacity: 0.7 })
          ),
          h('pattern', { id: 'kairo-cyb-win-b', width: 16, height: 16, patternUnits: 'userSpaceOnUse' },
            h('rect', { x: 2, y: 4, width: 4, height: 4, fill: '#ffd56e', opacity: 0.8 }),
            h('rect', { x: 10, y: 2, width: 2, height: 3, fill: '#5cf4ef', opacity: 0.7 }),
            h('rect', { x: 11, y: 11, width: 3, height: 3, fill: '#5cf4ef', opacity: 0.8 })
          ),
          h('filter', { id: 'kairo-cyb-glow', x: '-80%', y: '-80%', width: '260%', height: '260%' },
            h('feGaussianBlur', { stdDeviation: 3.2, result: 'blur' }),
            h('feMerge', null, h('feMergeNode', { in: 'blur' }), h('feMergeNode', { in: 'SourceGraphic' }))
          )
        ),
        parts
      );
    }

    function OceanBackdrop() {
      const R = (key, x, y, width, height, fill, extra) => h('rect', Object.assign({ key, x, y, width, height, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('sea', 0, 0, 600, 500, 'url(#kairo-sea-water)'));
      parts.push(R('sunLight', 0, 0, 600, 250, 'url(#kairo-sea-light)'));
      parts.push(P('rayA', 'M45 0 L132 0 L304 335 L170 335 Z', 'url(#kairo-sea-ray)', { opacity: 0.62 }));
      parts.push(P('rayB', 'M222 0 L280 0 L534 322 L428 322 Z', 'url(#kairo-sea-ray)', { opacity: 0.5 }));
      parts.push(P('rayC', 'M362 0 L421 0 L640 280 L568 280 Z', 'url(#kairo-sea-ray)', { opacity: 0.36 }));

      // The curved glass dome that keeps the office dry and cozy.
      parts.push(P('domeShadow', 'M -22 252 C 6 72 134 4 300 4 C 466 4 594 72 622 252', 'none', { stroke: '#073450', strokeWidth: 12, opacity: 0.5 }));
      parts.push(P('domeGlow', 'M -22 252 C 6 72 134 4 300 4 C 466 4 594 72 622 252', 'none', { stroke: '#7ce6e3', strokeWidth: 2.5, opacity: 0.72 }));
      parts.push(P('domeInner', 'M 0 252 C 26 100 142 28 300 28 C 458 28 574 100 600 252', 'none', { stroke: '#a8fff0', strokeWidth: 1, opacity: 0.32 }));
      parts.push(P('domeRibA', 'M300 5 C 190 70 148 156 142 239', 'none', { stroke: '#7cdbe5', strokeWidth: 1.2, opacity: 0.2 }));
      parts.push(P('domeRibB', 'M300 5 C 410 70 452 156 458 239', 'none', { stroke: '#7cdbe5', strokeWidth: 1.2, opacity: 0.2 }));
      [[36, 16, 0.5], [13, 27, 0.36], [31, 39, 0.24]].forEach(([y, sw, op], k) => {
        let d = 'M -20 ' + y;
        for (let x = -20; x < 640; x += 40) d += ' q 10 -7 20 0 q 10 7 20 0';
        parts.push(P('wave' + k, d, 'none', { stroke: '#dcfff7', strokeWidth: sw, opacity: op, className: k === 0 ? 'kairo-sea-wave' : undefined }));
      });

      // Sand bank with soft caustic light pooled on top.
      parts.push(P('floor', 'M0 248 C 54 226 96 256 148 240 C 205 222 257 249 318 238 C 388 226 433 250 494 234 C 545 220 573 237 600 246 L600 500 L0 500 Z', 'url(#kairo-sea-floor)'));
      parts.push(P('floorEdge', 'M0 248 C 54 226 96 256 148 240 C 205 222 257 249 318 238 C 388 226 433 250 494 234 C 545 220 573 237 600 246', 'none', { stroke: '#d7fff3', strokeWidth: 2.2, opacity: 0.42 }));
      ['M16 278 Q 68 267 124 279 T 238 275 T 354 280 T 470 273 T 594 278', 'M26 305 Q 86 292 146 303 T 268 299 T 390 306 T 520 296 T 600 301', 'M2 336 Q 70 326 140 337 T 284 332 T 424 340 T 598 329', 'M44 371 Q 92 360 144 372 T 254 368 T 382 375 T 514 364 T 600 370'].forEach((d, i) => parts.push(P('caustic' + i, d, 'none', { stroke: '#effff8', strokeWidth: i % 2 ? 1.8 : 2.5, opacity: 0.22, className: 'kairo-sea-caustic', style: { animationDelay: (-i * 1.7).toFixed(1) + 's' } })));

      // Little pebbles and starfish.
      [[225, 452, 4, '#79b9af'], [246, 472, 3, '#f4d9a3'], [256, 453, 2.4, '#98d8c8'], [452, 479, 4, '#e8d6b2'], [469, 487, 2.5, '#75b8b0'], [365, 487, 3, '#efe0ae'], [308, 479, 2.2, '#8bd2bf']].forEach(([x, y, r, fill], i) => parts.push(C('pebble' + i, x, y, r, fill, { opacity: 0.7 })));
      parts.push(P('starfish', 'M 204 466 L 207 473 L 215 473 L 209 478 L 211 486 L 204 481 L 197 486 L 199 478 L 193 473 L 201 473 Z', '#ffc58e', { opacity: 0.9 }));

      // Mother-of-pearl command pad.
      parts.push(R('pad', 16, 281, 196, 199, 'url(#kairo-sea-pad)', { rx: 30, stroke: '#9af2e8', strokeWidth: 2.5, className: 'kairo-sea-pad' }));
      parts.push(R('padInner', 27, 292, 174, 176, 'none', { rx: 23, stroke: '#ffffff', strokeWidth: 1.3, opacity: 0.5, strokeDasharray: '3 8' }));
      parts.push(h('ellipse', { key: 'padRipple', cx: 114, cy: 372, rx: 79, ry: 48, fill: 'none', stroke: '#e8fff5', strokeWidth: 1.2, opacity: 0.42, transform: 'rotate(-8 114 372)' }));
      parts.push(h('ellipse', { key: 'padRipple2', cx: 114, cy: 372, rx: 68, ry: 39, fill: 'none', stroke: '#e8fff5', strokeWidth: 1.2, opacity: 0.27, transform: 'rotate(6 114 372)' }));

      // Swaying kelp ribbons.
      const kelp = (key, x, hh, tilt, delay, color) => h('g', { key, transform: 'translate(' + x + ' 492)' },
        h('path', { d: 'M0 0 C ' + tilt + ' ' + (-hh * 0.33) + ' ' + (-tilt) + ' ' + (-hh * 0.66) + ' ' + tilt + ' ' + (-hh), fill: 'none', stroke: color, strokeWidth: 6, strokeLinecap: 'round', className: 'kairo-sea-kelp', style: { animationDelay: delay } })
      );
      parts.push(kelp('kelpA', 14, 164, 17, '-1.2s', '#198b83'));
      parts.push(kelp('kelpB', 30, 118, 9, '-3.1s', '#29b49a'));
      parts.push(kelp('kelpC', 568, 155, 17, '-2.3s', '#1c958d'));
      parts.push(kelp('kelpD', 586, 112, 8, '-0.4s', '#31b8a0'));
      parts.push(kelp('kelpE', 474, 95, -10, '-1.8s', '#249e8b'));

      // A friendly coral garden gathers around the glass floor.
      const coralA = ['M24 488 C28 452 23 429 28 397', 'M28 444 C18 431 15 412 18 395', 'M27 461 C42 448 53 428 55 402', 'M49 435 C58 426 67 422 75 411', 'M34 474 C14 469 6 452 4 438', 'M34 415 C41 406 43 397 43 386'];
      coralA.forEach((d, i) => parts.push(P('coralA' + i, d, 'none', { stroke: '#ff8ca8', strokeWidth: i === 0 ? 10 : 7, strokeLinecap: 'round', className: 'kairo-sea-coral', style: { animationDelay: (-i * 0.45).toFixed(2) + 's' } })));
      const coralB = ['M532 492 C534 475 529 465 532 451', 'M532 476 C522 467 519 457 522 446', 'M533 480 C545 471 551 460 552 449'];
      coralB.forEach((d, i) => parts.push(P('coralB' + i, d, 'none', { stroke: '#ffb86f', strokeWidth: 5.5, strokeLinecap: 'round' })));
      parts.push(P('coralC1', 'M578 492 C575 478 581 465 576 450 C567 452 562 445 559 439', 'none', { stroke: '#c89cff', strokeWidth: 3.5, strokeLinecap: 'round', className: 'kairo-sea-coral', style: { animationDelay: '-1.4s' } }));
      parts.push(P('coralC2', 'M578 471 C588 459 595 451 596 438', 'none', { stroke: '#d9b6ff', strokeWidth: 3.5, strokeLinecap: 'round', className: 'kairo-sea-coral', style: { animationDelay: '-2.1s' } }));
      parts.push(P('coralC3', 'M577 461 C581 449 577 438 580 430', 'none', { stroke: '#b68cf2', strokeWidth: 3.5, strokeLinecap: 'round' }));
      parts.push(C('coralDotA', 553, 446, 3, '#ffe18f', { opacity: 0.85 }));
      parts.push(C('coralDotB', 597, 436, 2.5, '#ffc7e3', { opacity: 0.8 }));

      // Slow bubbling streams around the corals.
      [[24, 388, 3], [34, 373, 1.8], [79, 406, 2.2], [546, 443, 2.6], [562, 420, 1.6], [588, 427, 2]].forEach(([x, y, r], i) => parts.push(C('bubble' + i, x, y, r, 'none', { stroke: '#d7fff9', strokeWidth: 1.1, opacity: 0.55, className: 'kairo-sea-fixed-bubble', style: { animationDelay: (-i * 1.2).toFixed(1) + 's' } })));

      // The passing whale is just a calm silhouette outside the dome.
      parts.push(h('g', { key: 'whale', transform: 'translate(0 50)' },
        h('g', { className: 'kairo-sea-whale' },
          P('whaleBody', 'M0 28 C24 4 75 5 108 23 C122 15 136 18 132 27 C146 29 156 35 146 41 C133 35 121 32 108 33 C75 55 24 54 0 28 Z', '#7fd5e8', { opacity: 0.34 }),
          P('whaleBelly', 'M13 29 C38 36 74 37 101 29', 'none', { stroke: '#d6fbf6', strokeWidth: 2.2, opacity: 0.42 }),
          C('whaleEye', 26, 25, 2.2, '#073f5b', { opacity: 0.65 }),
          P('whaleSpout', 'M52 11 Q45 1 55 3 M56 12 Q65 3 68 11', 'none', { stroke: '#bafbf1', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.5 }),
          P('whaleSmile', 'M77 24 Q87 19 93 26', 'none', { stroke: '#d6fbf6', strokeWidth: 1.7, strokeLinecap: 'round', opacity: 0.42 })
        )
      ));

      // Tiny tropical fish keep each other company.
      const fish = (key, x, y, s, color, flip, delay) => h('g', { key, transform: 'translate(' + x + ' ' + y + ')' },
        h('g', { className: 'kairo-sea-fish', style: { animationDelay: delay } },
          h('g', { transform: 'scale(' + (flip ? -s : s) + ' ' + s + ')' },
            P(key + 'Tail', 'M-11 0 L-20 -7 L-18 0 L-20 7 Z', color, { opacity: 0.85 }),
            P(key + 'Body', 'M-14 0 C-6 -8 6 -8 13 -2 C8 0 8 0 13 2 C6 8 -6 8 -14 0 Z', color),
            P(key + 'Fin', 'M-4 -6 Q0 -12 5 -6 Z', color, { opacity: 0.7 }),
            C(key + 'Eye', 5, -2, 1.8, '#ffffff'),
            C(key + 'Pupil', 5.5, -2, 0.85, '#153d4d'),
            P(key + 'Smile', 'M2 2 Q5 4 8 2', 'none', { stroke: '#8a4d36', strokeWidth: 1, opacity: 0.6 })
          )
        )
      );
      parts.push(fish('fishA', 431, 74, 1.05, '#ffd27b', 1, '-0.4s'));
      parts.push(fish('fishB', 458, 94, 0.82, '#ff9fb9', -1, '-2.2s'));
      parts.push(fish('fishC', 480, 72, 0.92, '#b8f2ff', 1, '-3.6s'));
      parts.push(fish('fishD', 448, 121, 0.74, '#ffcf70', -1, '-1.7s'));

      // Jellyfish umbrellas drift and glow.
      const jelly = (key, x, y, s, color, delay) => h('g', { key, transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')' },
        h('g', { className: 'kairo-sea-jelly', style: { animationDelay: delay } },
          P(key + 'Bell', 'M-17 0 Q-16 -20 0 -20 Q16 -20 17 0 Q9 4 0 2 Q-9 4 -17 0 Z', color, { opacity: 0.78 }),
          P(key + 'Tentacles', 'M-10 1 C-15 14 -6 18 -11 29 M-3 3 C-8 16 1 20 -4 34 M4 3 C0 17 8 19 2 31 M10 1 C15 14 7 19 11 28', 'none', { stroke: color, strokeWidth: 1.6, strokeLinecap: 'round', opacity: 0.64 }),
          C(key + 'EyeL', -5, -7, 1.4, '#1a4c63'),
          C(key + 'EyeR', 5, -7, 1.4, '#1a4c63'),
          P(key + 'Smile', 'M-3 -2 Q0 1 3 -2', 'none', { stroke: '#1a4c63', strokeWidth: 1.1, strokeLinecap: 'round' })
        )
      );
      parts.push(jelly('jellyA', 545, 138, 0.9, '#d2c5ff', '-3.4s'));
      parts.push(jelly('jellyB', 422, 43, 0.68, '#bcf7ff', '-6.1s'));
      parts.push(jelly('jellyC', 112, 39, 0.6, '#ffc7de', '-1.7s'));

      // A round, huggable pufferfish floats near the right-hand bay.
      parts.push(h('g', { key: 'puffer', transform: 'translate(522 146)' },
        h('g', { className: 'kairo-sea-puffer' },
          h('g', { transform: 'scale(0.82)' },
            P('pufferSpikes', 'M-20 0 L-26 -4 L-21 -7 L-25 -13 L-17 -11 L-17 -18 L-10 -13 L-7 -20 L-1 -14 L5 -19 L9 -12 L17 -15 L16 -8 L24 -7 L19 -2 L25 3 L18 6 L21 13 L13 11 L11 18 L5 14 L0 20 L-5 14 L-12 17 L-13 10 L-21 11 L-17 5 L-24 1 Z', '#ffd06d', { stroke: '#a5622e', strokeWidth: 1.4, strokeLinejoin: 'round' }),
            h('ellipse', { key: 'pufferBody', cx: 0, cy: 0, rx: 17, ry: 15, fill: '#ffe896' }),
            C('pufferCheekL', -10, 4, 2.4, '#ffa2a6', { opacity: 0.75 }),
            C('pufferCheekR', 10, 4, 2.4, '#ffa2a6', { opacity: 0.75 }),
            C('pufferEyeL', -6, -3, 2.3, '#4a2c25'),
            C('pufferEyeR', 6, -3, 2.3, '#4a2c25'),
            C('pufferGlintL', -6.8, -3.8, 0.8, '#ffffff'),
            C('pufferGlintR', 5.2, -3.8, 0.8, '#ffffff'),
            h('ellipse', { key: 'pufferMouth', cx: 0, cy: 4, rx: 2.4, ry: 1.7, fill: '#8a4b3c' })
          )
        )
      ));

      return h('svg', { className: 'kairo-backdrop', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-sea-water', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#6ce5df' }),
            h('stop', { offset: '30%', stopColor: '#1da0c4' }),
            h('stop', { offset: '60%', stopColor: '#0a5d8d' }),
            h('stop', { offset: '100%', stopColor: '#03274e' })
          ),
          h('radialGradient', { id: 'kairo-sea-light', cx: '38%', cy: '-4%', r: '92%' },
            h('stop', { offset: '0%', stopColor: '#e1fff5', stopOpacity: 0.72 }),
            h('stop', { offset: '55%', stopColor: '#9ff5ea', stopOpacity: 0.18 }),
            h('stop', { offset: '100%', stopColor: '#9ff5ea', stopOpacity: 0 })
          ),
          h('linearGradient', { id: 'kairo-sea-ray', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#d7fff6', stopOpacity: 0.55 }),
            h('stop', { offset: '55%', stopColor: '#a5f8ea', stopOpacity: 0.17 }),
            h('stop', { offset: '100%', stopColor: '#a5f8ea', stopOpacity: 0 })
          ),
          h('linearGradient', { id: 'kairo-sea-floor', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#dfe4b8' }),
            h('stop', { offset: '22%', stopColor: '#8fcab8' }),
            h('stop', { offset: '55%', stopColor: '#2c8ca6' }),
            h('stop', { offset: '100%', stopColor: '#073654' })
          ),
          h('linearGradient', { id: 'kairo-sea-pad', x1: 0, y1: 0, x2: 1, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#ffeadc' }),
            h('stop', { offset: '34%', stopColor: '#d5f0e9' }),
            h('stop', { offset: '68%', stopColor: '#b8dff2' }),
            h('stop', { offset: '100%', stopColor: '#e5d3f4' })
          ),
          h('filter', { id: 'kairo-sea-glow', x: '-70%', y: '-70%', width: '240%', height: '240%' },
            h('feGaussianBlur', { stdDeviation: 2.3, result: 'blur' }),
            h('feMerge', null, h('feMergeNode', { in: 'blur' }), h('feMergeNode', { in: 'SourceGraphic' }))
          )
        ),
        parts
      );
    }

    function SpaceBackdrop() {
      const R = (key, x, y, width, height, fill, extra) => h('rect', Object.assign({ key, x, y, width, height, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('space', 0, 0, 600, 500, 'url(#kairo-spc-sky)'));
      parts.push(h('ellipse', { key: 'nebA', cx: 94, cy: 68, rx: 190, ry: 78, fill: 'url(#kairo-spc-nebA)', transform: 'rotate(-14 94 68)' }));
      parts.push(h('ellipse', { key: 'nebB', cx: 472, cy: 135, rx: 185, ry: 98, fill: 'url(#kairo-spc-nebB)', transform: 'rotate(18 472 135)' }));
      let seed = 27011;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (let i = 0; i < 68; i += 1) {
        parts.push(C('star' + i, +(rnd() * 600).toFixed(1), +(rnd() * 210).toFixed(1), i % 9 === 0 ? 1.8 : +(0.7 + rnd() * 0.8).toFixed(2), i % 5 === 0 ? '#ffe3a1' : '#d0e8ff', { opacity: +(0.38 + rnd() * 0.5).toFixed(2), className: 'kairo-spc-star', style: { animationDelay: (-i * 0.31).toFixed(2) + 's' } }));
      }

      // Ringed gas giant with a tiny slow moon.
      parts.push(h('ellipse', { key: 'planetOrbit', cx: 477, cy: 77, rx: 97, ry: 24, fill: 'none', stroke: '#74cfff', strokeWidth: 0.9, strokeDasharray: '3 8', opacity: 0.5, transform: 'rotate(-18 477 77)', className: 'kairo-spc-orbit' }));
      parts.push(C('planet', 477, 77, 45, 'url(#kairo-spc-planet)'));
      parts.push(h('g', { key: 'planetBands', clipPath: 'url(#kairo-spc-planet-clip)' },
        h('path', { d: 'M430 57 Q478 43 528 61 L528 68 Q480 51 430 66 Z', fill: '#a5f2ff', opacity: 0.3 }),
        h('path', { d: 'M427 77 Q480 65 532 83 L532 92 Q480 76 427 90 Z', fill: '#6a6be0', opacity: 0.4 }),
        h('path', { d: 'M430 100 Q480 88 528 104 L528 112 Q480 98 430 112 Z', fill: '#51d7ff', opacity: 0.25 }),
        h('ellipse', { cx: 458, cy: 55, rx: 22, ry: 15, fill: '#ffffff', opacity: 0.14 }),
        h('circle', { cx: 502, cy: 93, r: 5, fill: '#2d398c', opacity: 0.35 })
      ));
      parts.push(h('ellipse', { key: 'ring', cx: 477, cy: 77, rx: 89, ry: 18, fill: 'none', stroke: 'url(#kairo-spc-ring)', strokeWidth: 7, opacity: 0.86, transform: 'rotate(-18 477 77)' }));
      parts.push(h('ellipse', { key: 'ringThin', cx: 477, cy: 77, rx: 99, ry: 22, fill: 'none', stroke: '#8bf4ff', strokeWidth: 1.4, opacity: 0.58, transform: 'rotate(-18 477 77)' }));
      parts.push(C('littleMoon', 60, 57, 18, 'url(#kairo-spc-moon)'));
      parts.push(C('moonCraterA', 54, 53, 3.5, '#ba8f73', { opacity: 0.45 }));
      parts.push(C('moonCraterB', 66, 62, 2.3, '#ba8f73', { opacity: 0.4 }));
      parts.push(C('moonGlow', 68, 49, 2.5, '#c7fff2', { filter: 'url(#kairo-spc-glow)' }));

      // A tiny constellation shaped like a playful paper plane.
      const stars = [[184, 48], [204, 42], [224, 57], [211, 76], [194, 86], [234, 91], [265, 70]];
      const links = [[0, 1], [1, 2], [2, 4], [2, 3], [3, 0], [2, 6], [6, 5]];
      links.forEach(([a, b], i) => parts.push(P('conLink' + i, 'M' + stars[a][0] + ' ' + stars[a][1] + ' L' + stars[b][0] + ' ' + stars[b][1], 'none', { stroke: '#8bd7ff', strokeWidth: 1, opacity: 0.38, strokeDasharray: '2 3' })));
      stars.forEach(([x, y], i) => parts.push(C('conStar' + i, x, y, i === 2 || i === 3 ? 2.3 : 1.7, i % 2 ? '#ffe3a2' : '#b9f4ff', { filter: 'url(#kairo-spc-glow)' })));
      parts.push(P('conDust', 'M240 82 L250 76 L258 79 L251 87 Z', '#ffe0a1', { opacity: 0.56 }));

      // A small companion probe watches the station's lights.
      parts.push(h('g', { key: 'probe', transform: 'translate(355 49)' },
        h('g', { className: 'kairo-spc-probe' },
          P('probeSpark', 'M-26 -2 L-11 -2 M-26 3 L-11 3', 'none', { stroke: '#ffe3a1', strokeWidth: 1.2, opacity: 0.6 }),
          R('probeBody', -11, -14, 22, 22, '#e7f4ff', { rx: 5, stroke: '#6ca7db', strokeWidth: 1.3 }),
          R('probePanel', -6, -10, 12, 8, '#72d6ff', { rx: 2 }),
          C('probeLens', 0, 2, 3.3, '#ffd277'),
          C('probeGlint', -1, 1, 1, '#fffdf1'),
          P('probeWingL', 'M-11 -8 L-27 -15 L-27 -8 L-11 0 Z', '#7a9bd7'),
          P('probeWingR', 'M11 -8 L27 -15 L27 -8 L11 0 Z', '#7a9bd7'),
          P('probeDish', 'M-3 -19 Q2 -24 7 -19', 'none', { stroke: '#b7eaff', strokeWidth: 2, strokeLinecap: 'round' }),
          C('probeLight', -7, -5, 1.4, '#ffab7d')
        )
      ));

      // Observation-deck frame & rivets along the top edge.
      parts.push(P('beamFrameL', 'M0 9 L48 9 L19 202 L0 202 Z', '#18264b', { stroke: '#3e5f95', strokeWidth: 1.4 }));
      parts.push(P('beamFrameR', 'M600 9 L552 9 L581 202 L600 202 Z', '#18264b', { stroke: '#3e5f95', strokeWidth: 1.4 }));
      parts.push(R('beamTop', 0, 8, 600, 12, '#121c3b', { stroke: '#3b5a8e', strokeWidth: 1 }));
      parts.push(R('beamLine', 0, 20, 600, 1.5, '#68b9ed', { opacity: 0.76 }));
      for (let x = 26; x < 600; x += 44) parts.push(C('rivet' + x, x, 14, 1.6, '#648bc2', { opacity: 0.8 }));
      for (let i = 0; i < 5; i += 1) parts.push(C('sideRivetL' + i, 24 - i * 4, 38 + i * 34, 1.6, '#648bc2', { opacity: 0.65 }));
      for (let i = 0; i < 5; i += 1) parts.push(C('sideRivetR' + i, 576 + i * 4, 38 + i * 34, 1.6, '#648bc2', { opacity: 0.65 }));
      parts.push(R('horizon', 0, 202, 600, 8, '#0a1229'));
      parts.push(R('horizonGlow', 0, 204, 600, 2, '#6bcfff', { opacity: 0.7 }));

      // Metallic deck with glowing guide tracks.
      parts.push(R('deck', 0, 210, 600, 290, 'url(#kairo-spc-deck)'));
      parts.push(P('walkway', 'M286 210 L314 210 L370 500 L230 500 Z', 'url(#kairo-spc-walkway)', { opacity: 0.6 }));
      for (let i = -5; i <= 6; i += 1) parts.push(P('deckPersp' + i, 'M300 210 L' + (300 + i * 68) + ' 500', 'none', { stroke: '#8eb7ee', strokeWidth: 1, opacity: 0.19 }));
      [[226, 0.28], [240, 0.22], [258, 0.24], [281, 0.25], [308, 0.26], [342, 0.27], [385, 0.28], [438, 0.3], [491, 0.3]].forEach(([y, op], i) => parts.push(R('deckLine' + i, 0, y, 600, 1.2, '#7ea9e4', { opacity: op })));
      parts.push(R('amberRail', 0, 239, 600, 1.4, '#ffd279', { opacity: 0.46 }));
      parts.push(R('amberGlow', 24, 250, 176, 210, 'url(#kairo-spc-amberFade)', { opacity: 0.25 }));
      parts.push(R('blueGlow', 412, 240, 120, 215, 'url(#kairo-spc-blueFade)', { opacity: 0.3 }));

      // Brass-and-glass command pad in the left bay.
      parts.push(P('pad', 'M 17 286 L 204 286 L 228 462 Q 230 477 215 478 L 23 478 Q 8 476 12 461 Z', 'url(#kairo-spc-pad)', { stroke: '#ffd98a', strokeWidth: 2.5, className: 'kairo-spc-pad' }));
      parts.push(P('padIn', 'M 29 297 L 192 297 L 213 456 L 27 456 Z', 'none', { stroke: '#7fd9ff', strokeWidth: 1.4, strokeDasharray: '8 5', opacity: 0.78 }));
      parts.push(h('ellipse', { key: 'padRing', cx: 114, cy: 370, rx: 82, ry: 47, fill: 'none', stroke: '#ffd583', strokeWidth: 1.3, opacity: 0.5, transform: 'rotate(-7 114 370)' }));
      parts.push(h('ellipse', { key: 'padRing2', cx: 114, cy: 370, rx: 68, ry: 37, fill: 'none', stroke: '#85e5ff', strokeWidth: 1.2, opacity: 0.35, transform: 'rotate(8 114 370)' }));
      // Compass star inlaid in the deck.
      parts.push(P('compass', 'M112 345 L117 363 L137 370 L117 375 L112 395 L107 375 L87 370 L107 363 Z', '#ffd995', { opacity: 0.2 }));

      // Reserve fuel cells, neatly clipped to the right rail.
      [[553, 297, 0], [573, 319, 1], [532, 334, 2]].forEach(([x, y, i]) => {
        parts.push(R('cell' + i, x, y, 21, 44, '#16264a', { rx: 6, stroke: '#5a80b8', strokeWidth: 1.3 }));
        parts.push(R('cellGlass' + i, x + 4, y + 6, 13, 25, '#2a4f82', { rx: 4 }));
        parts.push(R('cellFill' + i, x + 6, y + 18 + i * 2, 9, 11 - i * 2, i === 3 ? '#ffc779' : '#77edff', { rx: 2, opacity: 0.8 }));
        parts.push(R('cellCap' + i, x + 6, y - 4, 9, 5, '#7fa7d6', { rx: 2 }));
      });

      // Cute plant in an astronaut helmet — a little piece of home.
      parts.push(h('g', { key: 'helmetPlant', transform: 'translate(500 436)' },
        h('ellipse', { cx: 0, cy: 42, rx: 27, ry: 6, fill: '#030714', opacity: 0.45 }),
        C('helmetGlass', 0, 3, 25, '#c7efff', { opacity: 0.2 }),
        P('helmetShine', 'M-16 -7 Q-11 -18 0 -22', 'none', { stroke: '#d2f4ff', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.7 }),
        P('plantStem', 'M0 24 Q-2 5 3 -9', 'none', { stroke: '#73c08c', strokeWidth: 2.5, strokeLinecap: 'round' }),
        P('plantLeafA', 'M1 15 Q-18 10 -14 -2 Q1 2 1 15 Z', '#75cd98'),
        P('plantLeafB', 'M2 9 Q16 0 12 -13 Q-1 -7 2 9 Z', '#90e0a7'),
        P('plantLeafC', 'M2 -1 Q12 -11 3 -21 Q-7 -12 2 -1 Z', '#6cc891'),
        R('helmetBase', -27, 24, 54, 15, '#1c3159', { rx: 6, stroke: '#6b98cf', strokeWidth: 2 }),
        C('helmetBolt', -17, 31, 1.8, '#ffd481'),
        C('helmetBolt2', 17, 31, 1.8, '#ffd481')
      ));
      // White-orange stripe decal and a tiny comet tail.
      parts.push(P('deckChevron', 'M 440 478 L 465 457 L 490 478 L 490 492 L 465 471 L 440 492 Z', '#ffd383', { opacity: 0.23 }));
      parts.push(P('comet', 'M448 34 L494 19 L465 40 Z', '#a5e9ff', { opacity: 0.4 }));
      parts.push(C('cometHead', 496, 18, 2.2, '#e8fcff', { opacity: 0.95 }));

      return h('svg', { className: 'kairo-backdrop', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-spc-sky', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#030619' }),
            h('stop', { offset: '52%', stopColor: '#0b1335' }),
            h('stop', { offset: '100%', stopColor: '#17214e' })
          ),
          h('radialGradient', { id: 'kairo-spc-nebA', cx: '50%', cy: '50%', r: '50%' },
            h('stop', { offset: '0%', stopColor: '#9d4ed0', stopOpacity: 0.45 }),
            h('stop', { offset: '60%', stopColor: '#514b9d', stopOpacity: 0.18 }),
            h('stop', { offset: '100%', stopColor: '#514b9d', stopOpacity: 0 })
          ),
          h('radialGradient', { id: 'kairo-spc-nebB', cx: '50%', cy: '50%', r: '50%' },
            h('stop', { offset: '0%', stopColor: '#2786cc', stopOpacity: 0.4 }),
            h('stop', { offset: '60%', stopColor: '#1d5a94', stopOpacity: 0.16 }),
            h('stop', { offset: '100%', stopColor: '#1d5a94', stopOpacity: 0 })
          ),
          h('radialGradient', { id: 'kairo-spc-planet', cx: '36%', cy: '30%', r: '75%' },
            h('stop', { offset: '0%', stopColor: '#9eeeff' }),
            h('stop', { offset: '42%', stopColor: '#4e8ee5' }),
            h('stop', { offset: '100%', stopColor: '#28266f' })
          ),
          h('linearGradient', { id: 'kairo-spc-ring', x1: 0, y1: 0, x2: 1, y2: 0 },
            h('stop', { offset: '0%', stopColor: '#ffd88e' }),
            h('stop', { offset: '40%', stopColor: '#a8f3ff' }),
            h('stop', { offset: '100%', stopColor: '#8787ef' })
          ),
          h('radialGradient', { id: 'kairo-spc-moon', cx: '35%', cy: '30%', r: '80%' },
            h('stop', { offset: '0%', stopColor: '#fff2c9' }),
            h('stop', { offset: '70%', stopColor: '#dcb38c' }),
            h('stop', { offset: '100%', stopColor: '#a88074' })
          ),
          h('linearGradient', { id: 'kairo-spc-deck', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#172442' }),
            h('stop', { offset: '50%', stopColor: '#0b1229' }),
            h('stop', { offset: '100%', stopColor: '#050812' })
          ),
          h('linearGradient', { id: 'kairo-spc-walkway', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#72cfff', stopOpacity: 0.36 }),
            h('stop', { offset: '100%', stopColor: '#72cfff', stopOpacity: 0.02 })
          ),
          h('linearGradient', { id: 'kairo-spc-pad', x1: 0, y1: 0, x2: 1, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#28375e' }),
            h('stop', { offset: '100%', stopColor: '#111a33' })
          ),
          h('linearGradient', { id: 'kairo-spc-amberFade', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#ffc66d', stopOpacity: 0.8 }),
            h('stop', { offset: '100%', stopColor: '#ffc66d', stopOpacity: 0 })
          ),
          h('linearGradient', { id: 'kairo-spc-blueFade', x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', stopColor: '#65cfff', stopOpacity: 0.8 }),
            h('stop', { offset: '100%', stopColor: '#65cfff', stopOpacity: 0 })
          ),
          h('clipPath', { id: 'kairo-spc-planet-clip' }, h('circle', { cx: 477, cy: 77, r: 45 })),
          h('filter', { id: 'kairo-spc-glow', x: '-90%', y: '-90%', width: '280%', height: '280%' },
            h('feGaussianBlur', { stdDeviation: 2.4, result: 'blur' }),
            h('feMerge', null, h('feMergeNode', { in: 'blur' }), h('feMergeNode', { in: 'SourceGraphic' }))
          )
        ),
        parts
      );
    }

    function CourtBackdrop() {
      const R = (key, x, y, w, hh, fill, extra) => h('rect', Object.assign({ key, x, y, width: w, height: hh, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('wall', 0, 0, 600, 184, 'url(#kairo-ct-wall)'));
      for (let i = 0; i < 12; i += 1) parts.push(R('panel' + i, 8 + i * 50, 46, 42, 132, '#521d24', { opacity: 0.32, stroke: '#d59652', strokeWidth: 0.7 }));
      parts.push(R('beam', 0, 0, 600, 26, '#1c252a'));
      parts.push(R('beamGold', 0, 24, 600, 3.5, '#d9a552'));
      for (let i = 0; i < 16; i += 1) {
        const x = 5 + i * 38;
        parts.push(R('bracket' + i, x, 13, 25, 13, '#1b4f4a'));
        parts.push(R('bracketTrim' + i, x + 3, 23, 19, 2.5, '#e8b55d'));
        parts.push(C('bracketJewel' + i, x + 12.5, 19, 2.2, i % 2 ? '#e8b55d' : '#87d0ad'));
      }
      parts.push(R('dado', 0, 148, 600, 36, '#462026'));
      parts.push(R('dadoGold', 0, 148, 600, 3, '#d9a552'));
      for (let i = 0; i < 15; i += 1) parts.push(R('dadoMotif' + i, 11 + i * 40, 158, 23, 17, '#b37a45', { rx: 2, opacity: 0.36 }));
      parts.push(R('dadoBase', 0, 180, 600, 5, '#a36535'));
      // Lacquered pillars framing the hall.
      [16, 247, 574].forEach((x, i) => {
        parts.push(R('pillar' + i, x, 22, 24, 165, 'url(#kairo-ct-pillar)'));
        parts.push(R('pillarCap' + i, x - 4, 115, 32, 7, '#d9a552', { rx: 2 }));
        parts.push(R('pillarBase' + i, x - 5, 176, 34, 10, '#c79851', { rx: 2 }));
        parts.push(h('path', { key: 'pillarCoil' + i, d: 'M' + (x + 3) + ' 37 Q' + (x + 22) + ' 46 ' + (x + 4) + ' 56 Q' + (x + 20) + ' 66 ' + (x + 4) + ' 78', fill: 'none', stroke: '#f2ca73', strokeWidth: 2, opacity: 0.6 }));
      });
      // The moon gate on the east wall.
      parts.push(C('moonRim', 506, 91, 53, '#d9a552'));
      parts.push(C('moonRim2', 506, 91, 48, '#142c32'));
      parts.push(C('moonGlow', 506, 91, 45, 'url(#kairo-ct-moon)'));
      parts.push(C('moonDisc', 523, 76, 17, '#ffe8a7', { opacity: 0.95 }));
      parts.push(P('cloud1', 'M480 110 Q489 99 500 104 Q503 92 516 96 Q526 88 537 99 Q547 99 546 110 Z', '#5aa59b', { opacity: 0.63 }));
      parts.push(P('cloud2', 'M482 123 Q490 116 498 120 Q506 112 516 121 Q525 114 534 124 Z', '#367c7c', { opacity: 0.74 }));
      parts.push(R('latticeV', 503, 43, 4, 96, '#b58445'));
      parts.push(R('latticeH', 458, 89, 96, 4, '#b58445'));
      parts.push(R('latticeV2', 476, 52, 2.5, 78, '#8a6035', { opacity: 0.8 }));
      parts.push(R('latticeV3', 533, 52, 2.5, 78, '#8a6035', { opacity: 0.8 }));
      // Golden name tablet with dragon-cloud ears.
      parts.push(P('plaqueL', 'M48 57 L57 47 L67 50 L67 104 L56 105 L48 96 Z', '#d9a552'));
      parts.push(P('plaqueR', 'M182 57 L173 47 L163 50 L163 104 L174 105 L182 96 Z', '#d9a552'));
      parts.push(R('plaque', 60, 46, 110, 59, 'url(#kairo-ct-gold)', { rx: 5, stroke: '#fff0b0', strokeWidth: 2.5 }));
      parts.push(R('plaqueInner', 66, 52, 98, 47, 'none', { rx: 2, stroke: '#7d3b24', strokeWidth: 1.5 }));
      parts.push(h('text', { key: 'plaqueText', x: 115, y: 83, textAnchor: 'middle', fontFamily: '"STKaiti","KaiTi","Songti SC",serif', fontWeight: 800, fontSize: 26, fill: '#56251b', letterSpacing: 3 }, '金銮殿'));
      parts.push(C('plaqueSealL', 75, 75, 4, '#b14532', { opacity: 0.8 }));
      parts.push(C('plaqueSealR', 155, 75, 4, '#b14532', { opacity: 0.8 }));
      // Jade dragon medallion behind the dais.
      parts.push(C('jadeBase', 340, 117, 51, '#19473f'));
      parts.push(C('jadeRing', 340, 117, 47, 'none', { stroke: '#d8b361', strokeWidth: 2.5 }));
      parts.push(P('dragonBody', 'M306 129 Q318 99 345 107 Q368 113 366 91 Q363 78 349 82 Q340 86 345 95 M322 119 Q332 107 345 113 M335 140 Q352 145 367 128 Q379 111 372 95', 'none', { stroke: '#8ad5b6', strokeWidth: 4.5, strokeLinecap: 'round' }));
      parts.push(C('dragonPearl', 374, 86, 5, '#ffe7a1'));
      parts.push(R('jadeStand', 319, 166, 42, 7, '#d9a552', { rx: 3 }));
      // Swagged palace lanterns.
      [[208, 76], [582, 76]].forEach(([x, y], i) => {
        parts.push(R('lanternCord' + i, x - 1, 25, 2, 31, '#d9a552'));
        parts.push(h('g', { key: 'lantern' + i, className: 'kairo-ct-lantern', style: { animationDelay: (-i * 1.3) + 's' } },
          R('lanternGlow' + i, x - 24, y - 13, 48, 53, 'url(#kairo-ct-lanternGlow)', { rx: 16 }),
          R('lanternBody' + i, x - 16, y - 10, 32, 38, 'url(#kairo-ct-lantern)', { rx: 13, stroke: '#f6c866', strokeWidth: 1.8 }),
          R('lanternCapTop' + i, x - 10, y - 15, 20, 6, '#d9a552', { rx: 2 }),
          R('lanternCapBot' + i, x - 10, y + 27, 20, 6, '#d9a552', { rx: 2 }),
          R('lanternRib' + i, x - 1, y - 7, 2, 34, '#ffdd8b', { opacity: 0.55 }),
          R('lanternTassel' + i, x - 1.5, y + 33, 3, 23, '#d59b48'),
          C('lanternTasselBead' + i, x, y + 55, 3.2, '#f3c866')
        ));
      });
      // Floor and the imperial carpet.
      parts.push(R('floor', 0, 184, 600, 316, 'url(#kairo-ct-floor)'));
      for (let i = 0; i < 7; i += 1) parts.push(R('floorLine' + i, 0, 202 + i * 36 + i * i * 1.6, 600, 2, '#b47b3e', { opacity: 0.3 }));
      [70, 170, 280, 420, 530].forEach((x, i) => parts.push(P('floorPersp' + i, 'M' + (x - 70 + i * 8) + ' 184 L' + (x + (i - 2) * 35) + ' 500', 'none', { stroke: '#a96f37', strokeWidth: 1.2, opacity: 0.23 })));
      parts.push(P('carpetEdge', 'M268 184 L324 184 L396 500 L196 500 Z', '#c79a49'));
      parts.push(P('carpet', 'M275 184 L318 184 L381 500 L215 500 Z', 'url(#kairo-ct-carpet)'));
      parts.push(P('carpetGoldL', 'M280 184 L211 500', 'none', { stroke: '#f1ce7d', strokeWidth: 2, strokeDasharray: '10 7', opacity: 0.75 }));
      parts.push(P('carpetGoldR', 'M313 184 L384 500', 'none', { stroke: '#f1ce7d', strokeWidth: 2, strokeDasharray: '10 7', opacity: 0.75 }));
      [246, 317, 402, 462].forEach((y, i) => {
        const half = 28 + (y - 184) * 0.218;
        parts.push(C('carpetDiamond' + i, 296, y, 10, '#e4b55c', { opacity: 0.42 }));
        parts.push(P('carpetThreadL' + i, 'M' + (296 - half) + ' ' + y + ' L296 ' + (y + 12) + ' L296 ' + (y - 12) + ' Z', '#e9bd69', { opacity: 0.18 }));
      });
      // Bronze incense burners catch the lantern light.
      [[78, 405], [562, 406]].forEach(([x, y], i) => {
        parts.push(h('g', { key: 'censer' + i },
          h('ellipse', { cx: x, cy: y + 27, rx: 34, ry: 8, fill: '#4c2b1e', opacity: 0.32 }),
          R('censerStem' + i, x - 4, y + 3, 8, 23, '#9b6a34', { rx: 2 }),
          R('censerFoot' + i, x - 20, y + 23, 40, 6, '#b98039', { rx: 3 }),
          P('censerBowl' + i, 'M' + (x - 29) + ' ' + (y - 9) + ' H' + (x + 29) + ' Q' + (x + 25) + ' ' + (y + 9) + ' ' + x + ' ' + (y + 10) + ' Q' + (x - 25) + ' ' + (y + 9) + ' ' + (x - 29) + ' ' + (y - 9) + ' Z', 'url(#kairo-ct-gold)', { stroke: '#8a532e', strokeWidth: 1.5 }),
          R('censerRim' + i, x - 33, y - 13, 66, 6, '#e0ae5b', { rx: 2 }),
          C('censerJewel' + i, x, y - 1, 4, '#5ab4a3'),
          P('censerEarA' + i, 'M' + (x - 26) + ' ' + (y - 10) + ' Q' + (x - 34) + ' ' + (y - 24) + ' ' + (x - 19) + ' ' + (y - 18), 'none', { stroke: '#c59147', strokeWidth: 3 }),
          P('censerEarB' + i, 'M' + (x + 26) + ' ' + (y - 10) + ' Q' + (x + 34) + ' ' + (y - 24) + ' ' + (x + 19) + ' ' + (y - 18), 'none', { stroke: '#c59147', strokeWidth: 3 }),
          P('censerSmoke' + i, 'M' + (x - 8) + ' ' + (y - 31) + ' Q' + (x - 19) + ' ' + (y - 44) + ' ' + (x - 6) + ' ' + (y - 53) + ' Q' + (x + 5) + ' ' + (y - 63) + ' ' + (x - 7) + ' ' + (y - 75), 'none', { stroke: '#e8e4c7', strokeWidth: 2.2, opacity: 0.32, strokeLinecap: 'round', className: 'kairo-ct-smoke' }),
          P('censerSmoke2' + i, 'M' + (x + 5) + ' ' + (y - 30) + ' Q' + (x + 18) + ' ' + (y - 44) + ' ' + (x + 4) + ' ' + (y - 55) + ' Q' + (x - 6) + ' ' + (y - 65) + ' ' + (x + 5) + ' ' + (y - 79), 'none', { stroke: '#f5e9bf', strokeWidth: 1.5, opacity: 0.24, strokeLinecap: 'round', className: 'kairo-ct-smoke' })
        ));
      });
      return h('svg', { className: 'kairo-backdrop kairo-backdrop-court', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-ct-wall', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#39181e' }), h('stop', { offset: '55%', stopColor: '#712f2a' }), h('stop', { offset: '100%', stopColor: '#8d3e30' })),
          h('linearGradient', { id: 'kairo-ct-pillar', x1: 0, y1: 0, x2: 1, y2: 0 }, h('stop', { offset: '0%', stopColor: '#562a22' }), h('stop', { offset: '35%', stopColor: '#a84e3a' }), h('stop', { offset: '63%', stopColor: '#84382f' }), h('stop', { offset: '100%', stopColor: '#411e1b' })),
          h('radialGradient', { id: 'kairo-ct-moon', cx: '42%', cy: '36%', r: '72%' }, h('stop', { offset: '0%', stopColor: '#4d8c89' }), h('stop', { offset: '100%', stopColor: '#17383d' })),
          h('linearGradient', { id: 'kairo-ct-gold', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#ffe293' }), h('stop', { offset: '50%', stopColor: '#d8a044' }), h('stop', { offset: '100%', stopColor: '#9d6128' })),
          h('linearGradient', { id: 'kairo-ct-lantern', x1: 0, y1: 0, x2: 1, y2: 0 }, h('stop', { offset: '0%', stopColor: '#9e2c23' }), h('stop', { offset: '45%', stopColor: '#f0643c' }), h('stop', { offset: '100%', stopColor: '#a62e25' })),
          h('radialGradient', { id: 'kairo-ct-lanternGlow', cx: '50%', cy: '50%', r: '50%' }, h('stop', { offset: '0%', stopColor: '#ffb054', stopOpacity: 0.55 }), h('stop', { offset: '100%', stopColor: '#ff9e44', stopOpacity: 0 })),
          h('linearGradient', { id: 'kairo-ct-floor', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#dfac62' }), h('stop', { offset: '56%', stopColor: '#c98e4c' }), h('stop', { offset: '100%', stopColor: '#aa6d3b' })),
          h('linearGradient', { id: 'kairo-ct-carpet', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#913632' }), h('stop', { offset: '100%', stopColor: '#5b2029' }))
        ),
        parts
      );
    }

    function VillaBackdrop() {
      const R = (key, x, y, w, hh, fill, extra) => h('rect', Object.assign({ key, x, y, width: w, height: hh, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('sky', 0, 0, 600, 190, 'url(#kairo-vl-sky)'));
      parts.push(C('sunGlow', 514, 62, 53, '#fff6c8', { opacity: 0.33 }));
      parts.push(C('sun', 514, 62, 30, 'url(#kairo-vl-sun)'));
      [[86, 58, 0.9], [160, 79, 0.6], [374, 43, 0.75]].forEach(([x, y, s], i) => {
        parts.push(P('cloud' + i, 'M' + x + ' ' + y + ' q10 -12 22 -3 q9 -12 22 -1 q15 -5 22 4 q-14 5 -32 1 q-20 6 -34 -1 Z', '#fff8df', { opacity: 0.64 }));
      });
      [[114, 42], [132, 33], [286, 45]].forEach(([x, y], i) => parts.push(P('bird' + i, 'M' + x + ' ' + y + ' q6 -5 10 0 q4 -5 10 0', 'none', { stroke: '#527e85', strokeWidth: 1.5, opacity: 0.6, strokeLinecap: 'round' })));
      // A sleepy Vesuvius and rolling Campanian hills.
      parts.push(P('volcano', 'M154 166 L267 66 Q287 53 305 68 L417 166 Z', 'url(#kairo-vl-volcano)'));
      parts.push(P('volcanoRim', 'M250 82 Q270 90 287 76 Q300 80 318 89 L296 98 Q273 88 250 82 Z', '#6f7454', { opacity: 0.65 }));
      [[274, 47, 10], [291, 34, 13], [311, 26, 9], [326, 30, 8], [343, 23, 6]].forEach(([x, y, r], i) => parts.push(C('smoke' + i, x, y, r, '#ffffff', { opacity: 0.27, className: 'kairo-vl-smoke' })));
      parts.push(P('hillFar', 'M0 141 Q92 112 195 139 Q290 116 384 143 Q494 111 600 143 L600 190 L0 190 Z', '#779d83'));
      parts.push(P('hillNear', 'M0 156 Q95 133 204 158 Q335 134 455 159 Q531 143 600 158 L600 192 L0 192 Z', '#4d805c'));
      parts.push(P('hillHighlight', 'M0 155 Q95 132 204 157 Q335 133 455 158 Q531 142 600 157', 'none', { stroke: '#b5d18f', strokeWidth: 1.4, opacity: 0.55 }));
      // Umbrella pines and tall cypresses.
      [[18, 151, 1.02], [68, 148, 1.18], [585, 148, 1.05]].forEach(([x, y, s], i) => {
        parts.push(h('g', { key: 'cypress' + i, transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')' },
          R('cypTrunk' + i, -2.2, -43, 4.4, 45, '#6e4b32'),
          C('cypCrownA' + i, 0, -54, 16, '#275d45'),
          C('cypCrownB' + i, 0, -67, 11, '#327257'),
          C('cypCrownC' + i, 0, -76, 6, '#44876a')
        ));
      });
      [[131, 138, 1.05], [456, 141, 1.25], [545, 136, 0.84]].forEach(([x, y, s], i) => {
        parts.push(h('g', { key: 'pine' + i, transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')' },
          R('pineTrunk' + i, -2.6, -44, 5.2, 47, '#775238'),
          P('pineCrown' + i, 'M-21 -55 Q-22 -70 0 -74 Q25 -72 24 -54 Q10 -63 0 -54 Q-13 -61 -21 -55 Z', '#356e4e'),
          P('pineLight' + i, 'M-15 -64 Q-5 -73 11 -70', 'none', { stroke: '#7cb47e', strokeWidth: 2, opacity: 0.65, strokeLinecap: 'round' })
        ));
      });
      // The leafy vineyard pergola on the left.
      const vineLeaves = [[15, 43, 9, '#68a54f'], [34, 55, 11, '#3e7e4a'], [53, 38, 8, '#88bc5e'], [73, 48, 10, '#4b8e51'], [96, 39, 8, '#73aa55'], [116, 51, 10, '#3f8153'], [136, 42, 7, '#8bc063']];
      parts.push(P('pergolaWoodA', 'M0 61 L172 25', 'none', { stroke: '#8f5a38', strokeWidth: 5, strokeLinecap: 'round' }));
      parts.push(P('pergolaWoodB', 'M0 88 L160 58', 'none', { stroke: '#a56c42', strokeWidth: 3.5, strokeLinecap: 'round' }));
      [[18, 93, -3], [63, 84, -5], [107, 75, -8], [151, 68, -10]].forEach(([x, y, rot], i) => parts.push(R('pergolaPost' + i, x, y - 12, 4, 65, '#99603e', { transform: 'rotate(' + rot + ' ' + x + ' ' + y + ')' })));
      vineLeaves.forEach(([x, y, r, col], i) => {
        parts.push(C('vineLeaf' + i, x, y, r, col, { opacity: 0.92 }));
        parts.push(C('vineLeafHi' + i, x - r * 0.25, y - r * 0.25, r * 0.42, '#d7ef9d', { opacity: 0.32 }));
      });
      [[19, 67], [27, 73], [31, 63], [42, 74], [47, 65], [51, 77], [89, 66], [94, 57], [102, 67], [107, 55]].forEach(([x, y], i) => parts.push(C('grape' + i, x, y, 3.2, i % 3 ? '#8250a1' : '#a169b7', { stroke: '#4e2e6e', strokeWidth: 0.6 })));
      parts.push(P('vineTendril', 'M145 54 Q153 72 143 81 Q136 86 141 96', 'none', { stroke: '#6ea250', strokeWidth: 1.7 }));
      // Terracotta villa with a shaded colonnade.
      parts.push(P('villaRoof', 'M313 136 L355 92 L497 92 L538 136 Z', '#b4513c', { stroke: '#7e382e', strokeWidth: 2 }));
      parts.push(P('villaRoofShade', 'M333 127 L367 99 L487 99 L519 127 Z', '#cc6a4f', { opacity: 0.38 }));
      parts.push(R('villaWall', 332, 136, 189, 56, 'url(#kairo-vl-wall)'));
      parts.push(R('villaCap', 326, 132, 201, 7, '#e8c48e', { stroke: '#a97e51', strokeWidth: 1.5 }));
      parts.push(R('villaBase', 328, 183, 197, 7, '#b99165'));
      parts.push(R('villaDoor', 410, 158, 23, 34, '#5c3a2e', { rx: 11 }));
      parts.push(R('villaDoorIn', 414, 162, 15, 30, '#3c2827', { rx: 8 }));
      [353, 382, 463, 492].forEach((x, i) => {
        parts.push(R('villaCol' + i, x, 145, 11, 41, '#f3dfbd', { stroke: '#b9976d', strokeWidth: 1 }));
        parts.push(R('villaColCap' + i, x - 3, 143, 17, 4, '#fff0d1'));
        parts.push(R('villaColBase' + i, x - 3, 181, 17, 5, '#d8ba8d'));
      });
      [369, 404, 445, 480].forEach((x, i) => {
        parts.push(P('villaArch' + i, 'M' + x + ' 181 L' + x + ' 159 Q' + (x + 8) + ' 148 ' + (x + 16) + ' 159 L' + (x + 16) + ' 181 Z', '#36444e', { opacity: 0.82 }));
        parts.push(P('villaArchFrame' + i, 'M' + (x - 1) + ' 181 L' + (x - 1) + ' 158 Q' + (x + 8) + ' 146 ' + (x + 17) + ' 158 L' + (x + 17) + ' 181', 'none', { stroke: '#f4dfba', strokeWidth: 3 }));
      });
      [459, 478, 497].forEach((x, i) => parts.push(R('villaWin' + i, x, 115, 10, 17, '#5c6471', { rx: 5, stroke: '#f1d9ae', strokeWidth: 1.3 })));
      parts.push(R('villaStepA', 311, 190, 230, 5, '#e5ca9a'));
      parts.push(R('villaStepB', 316, 195, 220, 5, '#cba777'));
      // Small garden urns.
      [[275, 157], [306, 157]].forEach(([x, y], i) => {
        parts.push(P('urn' + i, 'M' + (x - 8) + ' ' + y + ' q8 8 16 0 l-2 22 h-12 Z', '#bf7a52', { stroke: '#8c533b', strokeWidth: 1 }));
        parts.push(R('urnRim' + i, x - 10, y - 2, 20, 4, '#e2a578', { rx: 2 }));
        parts.push(C('urnBloom' + i, x - 4, y - 9, 5, '#e58c79'));
        parts.push(C('urnBloom2' + i, x + 3, y - 10, 4.5, '#ffcd78'));
        parts.push(C('urnBloom3' + i, x, y - 4, 4, '#8bbd6d'));
      });
      // Terracotta mosaic floor with a garden border.
      parts.push(R('floor', 0, 185, 600, 315, 'url(#kairo-vl-floor)'));
      for (let i = 0; i < 7; i += 1) parts.push(R('floorLine' + i, 0, 203 + i * 35 + i * i * 1.4, 600, 2, '#a25e3f', { opacity: 0.33 }));
      [35, 130, 240, 370, 480, 565].forEach((x, i) => parts.push(P('floorPersp' + i, 'M' + (x - 45 + i * 7) + ' 185 L' + (x + (i - 2.5) * 42) + ' 500', 'none', { stroke: '#a45e3d', strokeWidth: 1.1, opacity: 0.25 })));
      // A mosaic border peeks out around the edges.
      parts.push(P('mosaicEdge', 'M0 219 L600 219 L600 235 L0 235 Z', '#f3d28c', { opacity: 0.58 }));
      for (let i = 0; i < 24; i += 1) {
        parts.push(R('mosaicA' + i, 12 + i * 25, 223, 14, 8, i % 3 === 0 ? '#a84e3c' : i % 3 === 1 ? '#2f7d7a' : '#34527f', { rx: 1, opacity: 0.77 }));
        parts.push(P('mosaicLozenge' + i, 'M' + (18 + i * 25) + ' 237 l6 5 l-6 5 l-6 -5 Z', '#f1d68f', { opacity: 0.39 }));
      }
      // A sun mosaic medallion underfoot in the foreground.
      parts.push(C('floorMedallion', 302, 371, 63, 'none', { stroke: '#f4d48a', strokeWidth: 3, opacity: 0.43 }));
      parts.push(C('floorMedallion2', 302, 371, 53, 'none', { stroke: '#396f72', strokeWidth: 2.5, opacity: 0.4, strokeDasharray: '10 6' }));
      for (let i = 0; i < 16; i += 1) {
        const a = i * Math.PI / 8;
        parts.push(P('floorRay' + i, 'M' + (302 + Math.cos(a) * 22).toFixed(1) + ' ' + (371 + Math.sin(a) * 22 * 0.64).toFixed(1) + ' L' + (302 + Math.cos(a) * 47).toFixed(1) + ' ' + (371 + Math.sin(a) * 47 * 0.64).toFixed(1), 'none', { stroke: i % 2 ? '#f2cb7d' : '#3c8280', strokeWidth: 4, opacity: 0.36, strokeLinecap: 'round' }));
      }
      parts.push(C('floorSun', 302, 371, 17, '#f1c76c', { opacity: 0.3 }));
      // Painted amphorae flank the courtyard.
      [[49, 405, 1.12], [554, 403, 1.0]].forEach(([x, y, s], i) => {
        parts.push(h('g', { key: 'amphora' + i, transform: 'translate(' + x + ' ' + y + ') scale(' + s + ')' + (i ? ' scale(-1 1)' : '') },
          h('ellipse', { cx: 0, cy: 55, rx: 27, ry: 7, fill: '#6d3a28', opacity: 0.25 }),
          P('ampBody' + i, 'M-14 10 Q-29 26 -20 46 Q-8 55 5 53 Q20 50 23 31 Q24 16 11 9 Z', 'url(#kairo-vl-ampora)', { stroke: '#7f442d', strokeWidth: 1.4 }),
          R('ampNeck' + i, -10, 1, 20, 13, '#c4774c', { rx: 3 }),
          R('ampLip' + i, -16, -1, 32, 6, '#df9a68', { rx: 3 }),
          P('ampHandleA' + i, 'M-10 6 Q-25 3 -24 19', 'none', { stroke: '#a25a3a', strokeWidth: 3.5 }),
          P('ampHandleB' + i, 'M9 5 Q26 3 23 19', 'none', { stroke: '#a25a3a', strokeWidth: 3.5 }),
          P('ampBandA' + i, 'M-23 30 Q0 36 23 29', 'none', { stroke: '#f1cf96', strokeWidth: 2.5, opacity: 0.85 }),
          P('ampBandB' + i, 'M-19 39 Q0 44 20 37', 'none', { stroke: '#326e76', strokeWidth: 2.1, opacity: 0.7 }),
          P('ampLeaf' + i, 'M-4 24 Q4 15 10 24 Q3 28 -4 24 Z', '#4e8666', { opacity: 0.8 })
        ));
      });
      return h('svg', { className: 'kairo-backdrop kairo-backdrop-villa', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-vl-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#5fb8d1' }), h('stop', { offset: '58%', stopColor: '#bee9df' }), h('stop', { offset: '100%', stopColor: '#ffe6ad' })),
          h('radialGradient', { id: 'kairo-vl-sun', cx: '38%', cy: '34%', r: '70%' }, h('stop', { offset: '0%', stopColor: '#fffde5' }), h('stop', { offset: '60%', stopColor: '#ffe289' }), h('stop', { offset: '100%', stopColor: '#f9bb59' })),
          h('linearGradient', { id: 'kairo-vl-volcano', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#777c63' }), h('stop', { offset: '55%', stopColor: '#5e826c' }), h('stop', { offset: '100%', stopColor: '#477257' })),
          h('linearGradient', { id: 'kairo-vl-wall', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#f8e5c3' }), h('stop', { offset: '100%', stopColor: '#e5b682' })),
          h('linearGradient', { id: 'kairo-vl-floor', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#e6b57d' }), h('stop', { offset: '52%', stopColor: '#ce8e5e' }), h('stop', { offset: '100%', stopColor: '#b36d49' })),
          h('linearGradient', { id: 'kairo-vl-ampora', x1: 0, y1: 0, x2: 1, y2: 0 }, h('stop', { offset: '0%', stopColor: '#b4653d' }), h('stop', { offset: '49%', stopColor: '#dc9262' }), h('stop', { offset: '100%', stopColor: '#984d34' }))
        ),
        parts
      );
    }

    function CastleBackdrop() {
      const R = (key, x, y, w, hh, fill, extra) => h('rect', Object.assign({ key, x, y, width: w, height: hh, fill }, extra || {}));
      const C = (key, cx, cy, r, fill, extra) => h('circle', Object.assign({ key, cx, cy, r, fill }, extra || {}));
      const P = (key, d, fill, extra) => h('path', Object.assign({ key, d, fill: fill || 'none' }, extra || {}));
      const parts = [];
      parts.push(R('sky', 0, 0, 600, 226, 'url(#kairo-cs-sky)'));
      let seed = 93117;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (let i = 0; i < 56; i += 1) {
        const x = +(rnd() * 600).toFixed(1), y = +(rnd() * 196).toFixed(1);
        parts.push(C('star' + i, x, y, i % 9 === 0 ? 1.8 : +(0.65 + rnd() * 0.9).toFixed(2), i % 4 === 0 ? '#f3d794' : '#d8d2fb', { opacity: +(0.34 + rnd() * 0.58).toFixed(2), className: 'kairo-cs-star', style: { animationDelay: (-i * 0.37).toFixed(2) + 's' } }));
      }
      parts.push(C('moonHalo', 463, 79, 77, 'url(#kairo-cs-halo)'));
      parts.push(C('moon', 463, 79, 51, 'url(#kairo-cs-moon)'));
      parts.push(C('moonCraterA', 447, 63, 9, '#c1b399', { opacity: 0.48 }));
      parts.push(C('moonCraterB', 476, 91, 12, '#bcae92', { opacity: 0.43 }));
      parts.push(C('moonCraterC', 473, 53, 5, '#b4a58a', { opacity: 0.4 }));
      parts.push(C('moonCraterD', 438, 99, 5, '#b4a58a', { opacity: 0.34 }));
      parts.push(P('moonCloud', 'M399 103 Q420 89 442 98 Q458 83 481 96 Q507 81 532 99 Q514 109 489 104 Q459 117 432 108 Q416 111 399 103 Z', '#42316b', { opacity: 0.68 }));
      // The distant keep on the crag.
      const tower = (key, x, top, w, bottom, roofH, color) => {
        const mid = x + w / 2;
        parts.push(P(key + 'Body', 'M' + x + ' ' + bottom + ' L' + x + ' ' + top + ' H' + (x + w) + ' V' + bottom + ' Z', color || '#1e1737', { stroke: '#3f315c', strokeWidth: 1 }));
        parts.push(P(key + 'Roof', 'M' + (x - 5) + ' ' + top + ' L' + mid + ' ' + (top - roofH) + ' L' + (x + w + 5) + ' ' + top + ' Z', '#32264e', { stroke: '#5b487e', strokeWidth: 1 }));
        parts.push(R(key + 'Window', mid - 3.3, top + 15, 6.6, 13, '#f8c865', { rx: 3.3, opacity: 0.87, className: 'kairo-cs-window' }));
        parts.push(P(key + 'WindowCap', 'M' + (mid - 5.2) + ' ' + (top + 17) + ' Q' + mid + ' ' + (top + 8) + ' ' + (mid + 5.2) + ' ' + (top + 17) + ' Z', '#f8c865', { opacity: 0.83 }));
      };
      parts.push(P('crag', 'M0 222 Q43 194 97 215 Q162 180 231 212 Q309 180 372 211 Q451 184 518 208 Q560 195 600 216 L600 242 L0 242 Z', '#1b1530'));
      tower('keepA', 28, 137, 50, 228, 38);
      tower('keepB', 84, 109, 58, 232, 46);
      tower('keepC', 143, 155, 37, 229, 28);
      tower('keepD', 503, 126, 47, 230, 40);
      tower('keepE', 552, 156, 37, 230, 28);
      parts.push(P('keepWall', 'M101 165 H526 V237 H101 Z', '#1a1630', { stroke: '#3c2e56', strokeWidth: 1 }));
      for (let i = 0; i < 13; i += 1) parts.push(R('crenel' + i, 104 + i * 33, 156, 21, 13, '#1a1630'));
      [140, 186, 234, 290, 344, 399, 451, 489].forEach((x, i) => {
        parts.push(P('keepWin' + i, 'M' + x + ' 206 L' + x + ' 193 Q' + (x + 5) + ' 184 ' + (x + 10) + ' 193 L' + (x + 10) + ' 206 Z', i % 3 === 0 ? '#f3b85d' : '#835aad', { opacity: 0.7 }));
      });
      parts.push(R('gate', 279, 186, 42, 50, '#120e24', { rx: 21 }));
      parts.push(P('gateBars', 'M290 187 V235 M300 181 V236 M310 187 V235 M281 211 H319', 'none', { stroke: '#59436f', strokeWidth: 2, opacity: 0.75 }));
      // A huge ogive window on the west wall, patterned like stained glass.
      parts.push(P('windowFrame', 'M55 186 V100 Q56 58 106 34 Q157 58 158 100 V186 Z', '#35254b', { stroke: '#b18b57', strokeWidth: 3 }));
      parts.push(P('windowGlass', 'M64 181 V101 Q66 66 106 46 Q147 66 149 101 V181 Z', 'url(#kairo-cs-glass)'));
      parts.push(P('windowMullionA', 'M106 44 V181 M64 104 H149 M80 79 Q107 105 134 79 M81 146 Q106 125 133 146', 'none', { stroke: '#251b39', strokeWidth: 3 }));
      parts.push(P('windowRose', 'M106 67 Q120 82 106 96 Q92 82 106 67 Z', '#e7a356', { opacity: 0.74 }));
      parts.push(C('windowRosette', 106, 128, 12, '#6c48a4', { opacity: 0.8, stroke: '#e5bd67', strokeWidth: 2 }));
      parts.push(P('windowCurtainL', 'M55 104 Q67 127 58 174 Q42 158 49 114 Z', '#4f244f', { opacity: 0.84 }));
      parts.push(P('windowCurtainR', 'M157 104 Q145 127 154 174 Q170 158 163 114 Z', '#4f244f', { opacity: 0.84 }));
      // Stone columns, candelabras and wall sconces.
      [0, 578].forEach((x, i) => {
        parts.push(R('stone' + i, x, 77, 22, 176, 'url(#kairo-cs-stone)'));
        parts.push(R('stoneCap' + i, x - 4, 72, 30, 9, '#514068', { rx: 2 }));
        parts.push(R('stoneBase' + i, x - 4, 248, 30, 12, '#473659', { rx: 2 }));
        parts.push(P('crack' + i, 'M' + (x + 6) + ' 96 l6 11 l-4 9 l8 12 l-3 10', 'none', { stroke: '#221932', strokeWidth: 1.4, opacity: 0.8 }));
      });
      [[219, 115], [560, 119]].forEach(([x, y], i) => {
        parts.push(h('g', { key: 'sconce' + i },
          C('torchGlow' + i, x, y - 8, 32, 'url(#kairo-cs-torch)'),
          R('sconceArm' + i, x - 3, y, 6, 20, '#765939', { rx: 2 }),
          P('sconceCup' + i, 'M' + (x - 12) + ' ' + y + ' h24 l-6 8 h-12 Z', '#a57b4c'),
          P('flameA' + i, 'M' + x + ' ' + (y - 19) + ' Q' + (x + 9) + ' ' + (y - 8) + ' ' + x + ' ' + (y + 1) + ' Q' + (x - 9) + ' ' + (y - 8) + ' ' + x + ' ' + (y - 19) + ' Z', '#ffba4e', { className: 'kairo-cs-flame' }),
          P('flameB' + i, 'M' + x + ' ' + (y - 11) + ' Q' + (x + 4) + ' ' + (y - 5) + ' ' + x + ' ' + (y + 1) + ' Q' + (x - 4) + ' ' + (y - 5) + ' ' + x + ' ' + (y - 11) + ' Z', '#fff0a8', { className: 'kairo-cs-flame' })
        ));
      });
      // Gloomy flagstone floor and crimson runner.
      parts.push(R('floor', 0, 225, 600, 275, 'url(#kairo-cs-floor)'));
      for (let i = 0; i < 7; i += 1) parts.push(R('floorLine' + i, 0, 245 + i * 37 + i * i * 1.35, 600, 2, '#5e4b88', { opacity: 0.31 }));
      [40, 145, 260, 395, 510, 574].forEach((x, i) => parts.push(P('floorPersp' + i, 'M' + (x - 42 + i * 6) + ' 225 L' + (x + (i - 2.5) * 44) + ' 500', 'none', { stroke: '#59487d', strokeWidth: 1.1, opacity: 0.25 })));
      parts.push(P('runnerEdge', 'M254 225 L346 225 L414 500 L186 500 Z', '#ad7e4d', { opacity: 0.86 }));
      parts.push(P('runner', 'M261 225 L339 225 L400 500 L201 500 Z', 'url(#kairo-cs-runner)'));
      parts.push(P('runnerPatternL', 'M264 225 L205 500', 'none', { stroke: '#f1cc7a', strokeWidth: 2.5, strokeDasharray: '11 7', opacity: 0.76 }));
      parts.push(P('runnerPatternR', 'M336 225 L396 500', 'none', { stroke: '#f1cc7a', strokeWidth: 2.5, strokeDasharray: '11 7', opacity: 0.76 }));
      [270, 331, 410, 472].forEach((y, i) => {
        parts.push(P('runnerDiamond' + i, 'M300 ' + (y - 15) + ' L314 ' + y + ' L300 ' + (y + 15) + ' L286 ' + y + ' Z', 'none', { stroke: '#c39b62', strokeWidth: 1.7, opacity: 0.4 }));
        parts.push(C('runnerGem' + i, 300, y, 4, '#b29055', { opacity: 0.3 }));
      });
      // Iron chandelier with glowing candles.
      parts.push(R('chandChain', 300, 0, 3, 43, '#7d6c91'));
      parts.push(P('chandFrame', 'M237 69 Q300 96 363 69 M250 65 Q300 82 350 65', 'none', { stroke: '#6c5a83', strokeWidth: 3.2, strokeLinecap: 'round' }));
      for (let i = 0; i < 5; i += 1) {
        const x = 245 + i * 27.5, y = 69 - Math.sin((i / 4) * Math.PI) * 0 + (i === 1 || i === 3 ? 6 : i === 2 ? 11 : 0);
        parts.push(C('chandGlow' + i, x, y - 4, 15, '#ffb74d', { opacity: 0.13, className: 'kairo-cs-candle-glow' }));
        parts.push(R('chandCandle' + i, x - 2, y - 9, 4, 13, '#e5d1a1', { rx: 1.5 }));
        parts.push(P('chandFlame' + i, 'M' + x + ' ' + (y - 19) + ' Q' + (x + 4) + ' ' + (y - 12) + ' ' + x + ' ' + (y - 8) + ' Q' + (x - 4) + ' ' + (y - 12) + ' ' + x + ' ' + (y - 19) + ' Z', '#ffd36b', { className: 'kairo-cs-flame' }));
      }
      // Cobwebs frame the corners.
      parts.push(P('webL', 'M0 226 L91 225 M0 206 L75 225 M0 184 L51 225 M0 166 L25 225 M45 225 Q22 201 0 204 M63 225 Q36 183 0 178', 'none', { stroke: '#a59bc8', strokeWidth: 0.9, opacity: 0.32 }));
      parts.push(P('webR', 'M600 228 L520 227 M600 207 L540 227 M600 186 L558 227 M600 168 L576 227 M555 227 Q575 200 600 200 M538 227 Q565 181 600 181', 'none', { stroke: '#a59bc8', strokeWidth: 0.9, opacity: 0.29 }));
      // A little sleeping gargoyle on the ledge.
      parts.push(h('g', { key: 'gargoyle', transform: 'translate(173 203)' },
        P('gargBody', 'M-18 0 Q-16 -17 -1 -17 Q13 -17 18 0 Z', '#534566', { stroke: '#7c6a96', strokeWidth: 1 }),
        P('gargEarA', 'M-10 -15 L-14 -27 L-3 -19 Z', '#624f7e'),
        P('gargEarB', 'M6 -16 L11 -27 L14 -13 Z', '#624f7e'),
        C('gargEyeA', -5, -8, 1.7, '#ffd87d'),
        C('gargEyeB', 5, -8, 1.7, '#ffd87d'),
        P('gargWing', 'M5 -8 Q26 -20 28 -1 Q17 -5 15 1 Z', '#3d315c', { opacity: 0.9 })
      ));
      return h('svg', { className: 'kairo-backdrop kairo-backdrop-castle', viewBox: '0 0 600 500', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true', focusable: 'false' },
        h('defs', null,
          h('linearGradient', { id: 'kairo-cs-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#09071e' }), h('stop', { offset: '58%', stopColor: '#1b163f' }), h('stop', { offset: '100%', stopColor: '#433064' })),
          h('radialGradient', { id: 'kairo-cs-halo', cx: '50%', cy: '50%', r: '50%' }, h('stop', { offset: '0%', stopColor: '#b898f0', stopOpacity: 0.35 }), h('stop', { offset: '100%', stopColor: '#b898f0', stopOpacity: 0 })),
          h('radialGradient', { id: 'kairo-cs-moon', cx: '37%', cy: '31%', r: '74%' }, h('stop', { offset: '0%', stopColor: '#fff9d8' }), h('stop', { offset: '65%', stopColor: '#e7d7a1' }), h('stop', { offset: '100%', stopColor: '#bdab83' })),
          h('linearGradient', { id: 'kairo-cs-glass', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#7c4ca8' }), h('stop', { offset: '50%', stopColor: '#39548d' }), h('stop', { offset: '100%', stopColor: '#6a355f' })),
          h('linearGradient', { id: 'kairo-cs-stone', x1: 0, y1: 0, x2: 1, y2: 0 }, h('stop', { offset: '0%', stopColor: '#2d2444' }), h('stop', { offset: '50%', stopColor: '#5a476f' }), h('stop', { offset: '100%', stopColor: '#2b2240' })),
          h('radialGradient', { id: 'kairo-cs-torch', cx: '50%', cy: '50%', r: '50%' }, h('stop', { offset: '0%', stopColor: '#ffb659', stopOpacity: 0.5 }), h('stop', { offset: '100%', stopColor: '#f58848', stopOpacity: 0 })),
          h('linearGradient', { id: 'kairo-cs-floor', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#40325d' }), h('stop', { offset: '58%', stopColor: '#2f264b' }), h('stop', { offset: '100%', stopColor: '#251d40' })),
          h('linearGradient', { id: 'kairo-cs-runner', x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', stopColor: '#7c354c' }), h('stop', { offset: '100%', stopColor: '#3f203d' }))
        ),
        parts
      );
    }

    function Backdrop({ scene }) {
      if (scene === 'cyber') return h(CyberBackdrop);
      if (scene === 'ocean') return h(OceanBackdrop);
      if (scene === 'space') return h(SpaceBackdrop);
      if (scene === 'court') return h(CourtBackdrop);
      if (scene === 'villa') return h(VillaBackdrop);
      if (scene === 'castle') return h(CastleBackdrop);
      return h(StudioBackdrop);
    }

    function SceneFx({ scene }) {
      if (scene === 'cyber') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-cyber', 'aria-hidden': 'true' },
          Array.from({ length: 34 }, (_, i) => h('i', {
            key: 'drop' + i, className: 'kairo-cyb-drop',
            style: {
              left: ((i * 37 + 7) % 99) + '%',
              height: (13 + (i % 5) * 3) + '%',
              opacity: (0.17 + (i % 4) * 0.08).toFixed(2),
              animationDelay: (-i * 0.19).toFixed(2) + 's',
              animationDuration: (0.9 + (i % 5) * 0.17).toFixed(2) + 's',
            },
          })),
          h('span', { key: 'scan', className: 'kairo-cyb-scan' }),
          [0, 1, 2, 3].map((i) => h('span', { key: 'glow' + i, className: 'kairo-cyb-orb kairo-cyb-orb-' + i }))
        );
      }
      if (scene === 'ocean') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-ocean', 'aria-hidden': 'true' },
          h('span', { key: 'bandA', className: 'kairo-sea-band kairo-sea-band-a' }),
          h('span', { key: 'bandB', className: 'kairo-sea-band kairo-sea-band-b' }),
          Array.from({ length: 18 }, (_, i) => h('i', {
            key: 'bubble' + i, className: 'kairo-sea-bubble',
            style: {
              left: ((i * 43 + 9) % 97) + '%',
              bottom: (-8 + (i * 11) % 44) + '%',
              width: (3.5 + (i % 4) * 2.1) + 'px',
              height: (3.5 + (i % 4) * 2.1) + 'px',
              animationDelay: (-i * 1.17).toFixed(2) + 's',
              animationDuration: (9 + (i % 5) * 2.1).toFixed(1) + 's',
              '--kairo-drift': (i % 2 ? 18 : -14) + 'px',
            },
          })),
          Array.from({ length: 8 }, (_, i) => h('i', {
            key: 'plankton' + i, className: 'kairo-sea-plankton',
            style: { left: ((i * 53 + 21) % 91) + '%', top: (24 + (i * 29) % 58) + '%', animationDelay: (-i * 0.9).toFixed(1) + 's' },
          }))
        );
      }
      if (scene === 'space') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-space', 'aria-hidden': 'true' },
          [[12, 11, 0, 8.5], [42, 7, -3.1, 11], [71, 15, -6.4, 9.3]].map(([x, y, delay, dur], i) => h('i', {
            key: 'shoot' + i, className: 'kairo-spc-shoot',
            style: { left: x + '%', top: y + '%', animationDelay: delay + 's', animationDuration: dur + 's' },
          })),
          Array.from({ length: 12 }, (_, i) => h('i', {
            key: 'mote' + i, className: 'kairo-spc-mote',
            style: { left: ((i * 41 + 11) % 96) + '%', top: ((i * 23 + 12) % 85) + '%', animationDelay: (-i * 0.8).toFixed(1) + 's' },
          }))
        );
      }
      if (scene === 'court') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-court', 'aria-hidden': 'true' },
          Array.from({ length: 14 }, (_, i) => h('i', {
            key: 'glint' + i, className: 'kairo-ct-glint',
            style: { left: ((i * 37 + 9) % 95) + '%', top: ((i * 29 + 11) % 82) + '%', animationDelay: (-i * 0.71).toFixed(2) + 's', animationDuration: (4.2 + (i % 5) * 0.75).toFixed(2) + 's' },
          })),
          Array.from({ length: 6 }, (_, i) => h('i', {
            key: 'petal' + i, className: 'kairo-ct-petal',
            style: { left: (6 + i * 16) + '%', animationDelay: (-i * 2.3).toFixed(1) + 's', animationDuration: (11 + (i % 3) * 2.4) + 's' },
          })),
          h('span', { key: 'sweep', className: 'kairo-ct-sweep' })
        );
      }
      if (scene === 'villa') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-villa', 'aria-hidden': 'true' },
          h('span', { key: 'beamA', className: 'kairo-vl-beam kairo-vl-beam-a' }),
          h('span', { key: 'beamB', className: 'kairo-vl-beam kairo-vl-beam-b' }),
          Array.from({ length: 8 }, (_, i) => h('i', {
            key: 'leaf' + i, className: 'kairo-vl-leaf',
            style: { left: ((i * 37 + 5) % 88) + '%', animationDelay: (-i * 1.85).toFixed(2) + 's', animationDuration: (10.5 + (i % 4) * 1.8).toFixed(1) + 's' },
          })),
          Array.from({ length: 10 }, (_, i) => h('i', {
            key: 'pollen' + i, className: 'kairo-vl-pollen',
            style: { left: ((i * 43 + 15) % 95) + '%', top: ((i * 27 + 14) % 80) + '%', animationDelay: (-i * 0.92).toFixed(2) + 's' },
          }))
        );
      }
      if (scene === 'castle') {
        return h('div', { className: 'kairo-scene-fx kairo-fx-castle', 'aria-hidden': 'true' },
          h('span', { key: 'mistA', className: 'kairo-cs-mist kairo-cs-mist-a' }),
          h('span', { key: 'mistB', className: 'kairo-cs-mist kairo-cs-mist-b' }),
          Array.from({ length: 12 }, (_, i) => h('i', {
            key: 'wisp' + i, className: 'kairo-cs-wisp',
            style: { left: ((i * 41 + 11) % 94) + '%', bottom: ((i * 13 + 3) % 46) + '%', animationDelay: (-i * 1.1).toFixed(2) + 's', animationDuration: (7.5 + (i % 4) * 1.4).toFixed(1) + 's' },
          })),
          [[6, 17, 'a'], [65, 22, 'b'], [32, 35, 'c']].map(([left, top, suffix], i) => h('span', {
            key: 'bat' + i, className: 'kairo-cs-batfx kairo-cs-batfx-' + suffix,
            style: { left: left + '%', top: top + '%', animationDelay: (-i * 1.9).toFixed(1) + 's' },
          }, '🦇'))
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

    function TeamBranch({ entry, byId, t, selectedId, hoveredId, transients, flash, registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, scene = 'studio' }) {
      const node = entry.node;
      const parent = node.orgParentId ? byId.get(node.orgParentId) : null;
      const direct = !parent || parent.isRoot;
      const parentName = parent ? displayName(parent, t) : t('rootName');
      const route = direct ? '· ' + t('teamDirect') : '↳ ' + parentName;
      const fullRoute = direct ? t('teamDirect') : t('teamReportsTo', { name: parentName });
      const depth = node.orgDepth || 1;
      const world = normalizeScene(scene || 'studio');
      const title = displayRole(node, world, t);
      const shared = { byId, t, selectedId, hoveredId, transients, flash, registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, scene };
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
          registerRef, onSelect, onHoverAgent, onLeaveAgent, onShowTip, onHideTip, onOpenHistory, t, scene,
        }),
        entry.children.length
          ? h('div', { className: 'kairo-team-kids' },
              entry.children.map((child) => h(TeamBranch, Object.assign({ key: child.node.id, entry: child }, shared)))
            )
          : null
      );
    }

    function Dossier({ node, snapshot, agents, byId, nameOf, t, now, onBack, pinned = false, onPin, onOpenHistory, onOpenUsage, scene = 'studio' }) {
      if (!node) return null;
      const world = normalizeScene(scene || 'studio');
      const form = worldForm(node.colorIndex || 0, world, t, node);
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
          onClick: () => onPin(a.id), title: displayName(a, t) + ' · ' + displayRole(a, world, t),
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
      const usage = normalizeUsageView(node.usage);
      const hasUsage = usageHasData(usage);
      return h('aside', { className: 'kairo-dossier', 'aria-label': t('dossierTitle') },
        h('div', { className: 'kairo-dossier-scroll' },
          h('div', { className: 'kairo-dossier-top' },
            h('span', { className: 'kairo-eyebrow' }, t('dossierTitle')),
            h('span', { className: 'kairo-view-chip' }, node.isRoot ? t('dossierRoot') : (pinned ? t('dossierPinned') : t('dossierHover')))
          ),
          h('div', { className: 'kairo-dossier-person' },
            h('div', { className: 'kairo-dossier-avatar' },
              h(PixelPerson, { variant: node.colorIndex || 0, state: info.working ? 'working' : 'idle', isRoot: node.isRoot, scene: world, depth: node.orgDepth || 1, reports: node.childCount || 0 })
            ),
            h('div', { className: 'kairo-dossier-name' },
              h('strong', { title: displayRole(node, world, t) + ' · DSH: ' + (node.name || nameOf(node.id)) }, displayName(node, t)),
              h('small', { title: clean(node.path || node.name || '', 80) },
                displayRole(node, world, t),
                form ? h('span', { className: 'kairo-world-form' }, ' · ' + form) : null
              )
            ),
            h('span', { className: 'kairo-status ' + statusClass }, t(statusKey(node)))
          ),
          h('button', {
            type: 'button', className: 'kairo-dossier-card kairo-usage-mini' + (hasUsage ? '' : ' is-empty'),
            onClick: () => { if (onOpenUsage) onOpenUsage(node.id); },
            title: t('usageOpen'), 'aria-label': t('usageOpen') + ' · ' + displayName(node, t),
          },
            h('div', { className: 'kairo-usage-mini-head' },
              h('span', { className: 'kairo-card-label' }, '⚡ ' + t('usageTitle')),
              h('span', { className: 'kairo-usage-mini-more' }, t('usageOpen') + ' ↗')
            ),
            hasUsage
              ? h(React.Fragment, null,
                  h('div', { className: 'kairo-usage-mini-main' },
                    h('div', { className: 'kairo-usage-mini-total', title: exactTokens(usage.totals.totalTokens) + ' tokens' },
                      h('strong', null, compactTokens(usage.totals.totalTokens)),
                      h('span', null, ' ' + t('usageTokens'))
                    ),
                    h('div', { className: 'kairo-usage-mini-cost', title: exactTokens(usage.totals.totalTokens) + ' tokens · ' + t('usageEstimate') + ' ' + formatCny(usage.costCny, true) },
                      h('span', null, '≈ '), h('strong', null, formatCny(usage.costCny))
                    )
                  ),
                  h('div', { className: 'kairo-usage-mini-sub' },
                    h('span', null, t('usageCalls', { n: exactTokens(usage.requests) })),
                    h('span', { className: 'kairo-usage-mini-now' + (snapshot && snapshot.peakNow ? ' is-peak' : '') }, '● ' + t(snapshot && snapshot.peakNow ? 'usageCurrentPeak' : 'usageCurrentOffPeak'))
                  ),
                  usage.unpricedTokens > 0
                    ? h('div', { className: 'kairo-usage-mini-warn' }, '⚠ ' + t('usageUnpriced', { n: compactTokens(usage.unpricedTokens) }))
                    : null
                )
              : h('div', { className: 'kairo-usage-mini-empty' }, t('usageNoData')),
            hasUsage ? null : h('div', { className: 'kairo-usage-mini-sub' }, t('usageNoDataHint'))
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

    function HoverCard({ tip, node, snapshot, byId, nameOf, t, vw, vh, scene }) {
      if (!tip || !node) return null;
      const world = normalizeScene(scene || 'studio');
      const cur = node.current || {};
      const info = agentBubbleInfo(node, t);
      const meaning = currentMeaning(node, t);
      const form = worldForm(node.colorIndex || 0, world, t, node);
      const usage = normalizeUsageView(node.usage);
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
      return h('div', { className: 'kairo-hovercard', role: 'tooltip', style: { left, top, width }, 'data-scene': world },
        h('div', { className: 'kairo-hovercard-top' },
          h('span', { className: 'kairo-hovercard-kicker' }, '🔎 ' + t('detailLabel')),
          h('span', { className: 'kairo-view-chip' }, t(statusKey(node)))
        ),
        h('div', { className: 'kairo-hovercard-name' },
          h('span', null, displayName(node, t)),
          h('small', null, displayRole(node, world, t), form ? ' · ' + form : '')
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
          usageHasData(usage) ? h('span', { className: 'kairo-hovercard-usage', title: exactTokens(usage.totals.totalTokens) + ' tokens' }, '⚡ ' + compactTokens(usage.totals.totalTokens) + ' ' + t('usageTokens') + ' · ≈ ' + formatCny(usage.costCny)) : null,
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
.kairo-world-form { font-weight: 750; color: var(--k-accent); white-space: nowrap; }
.kairo-journal-role .kairo-journal-form { display: inline-block; padding: 0 6px 1px; border: 1px solid #d6ac5a; border-radius: 999px; background: #fff2c4; color: #8c5218; font-size: 9.5px; font-weight: 800; line-height: 1.55; white-space: nowrap; }
.kairo-person[data-world="cyber"] .kairo-cyber-visor { animation: kairo-cyber-scanline 2.6s steps(4, end) infinite alternate; }
.kairo-person[data-world="cyber"] .kairo-cyber-antenna, .kairo-person[data-world="cyber"] .kairo-cyber-antler, .kairo-person[data-world="cyber"] .kairo-cyber-halo { animation: kairo-cyber-signal 2.1s steps(2, end) infinite; }
.kairo-person[data-world="cyber"] .kairo-cyber-trim, .kairo-person[data-world="cyber"] .kairo-cyber-sole, .kairo-person[data-world="cyber"] .kairo-cyber-cuff, .kairo-person[data-world="cyber"] .kairo-cyber-pin { filter: drop-shadow(0 0 1.5px rgba(125, 241, 255, .85)); }
.kairo-person[data-world="ocean"] .kairo-tail { transform-box: fill-box; transform-origin: 50% 8%; animation: kairo-ocean-tail 2.4s steps(4, end) infinite alternate; }
.kairo-person[data-world="ocean"] .kairo-sea-fin, .kairo-person[data-world="ocean"] .kairo-tail-fin { transform-box: fill-box; transform-origin: 50% 50%; animation: kairo-ocean-fin 1.9s steps(2, end) infinite alternate; }
.kairo-person[data-world="ocean"] .kairo-sea-bubble { animation: kairo-ocean-bubble 2.7s steps(2, end) infinite; }
.kairo-person[data-world="space"] .kairo-space-thruster { transform-box: fill-box; transform-origin: 50% 0; animation: kairo-space-flame .42s steps(2, end) infinite alternate; }
.kairo-person[data-world="space"] .kairo-space-helmet { filter: drop-shadow(0 0 1.6px rgba(174, 238, 255, .8)); animation: kairo-space-hum 2.8s ease-in-out infinite; }
.kairo-person[data-world="space"] .kairo-space-pack-light, .kairo-person[data-world="space"] .kairo-space-button { animation: kairo-space-signal 1.8s steps(2, end) infinite; }
.kairo-person[data-world="space"] .kairo-space-antenna { filter: drop-shadow(0 0 1.2px rgba(255, 220, 140, .85)); }
.kairo-panel[data-scene="ocean"] .kairo-worker[data-world="ocean"] .kairo-person-wrap { z-index: 6; }
.kairo-panel[data-scene="ocean"] .kairo-worker[data-world="ocean"] .kairo-tail { filter: drop-shadow(0 0 1.2px rgba(160, 255, 239, .55)); }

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

/* Usage ledger: the compact card lives in the dossier; the full ledger is a styled dashboard modal. */
.kairo-usage-mini { display: block; width: 100%; min-width: 0; padding: 7px 9px 8px; border: 2px solid #c6954a; border-radius: 10px; background: linear-gradient(145deg, #fff8de, #ffeab9); color: #3c2a16; font: inherit; line-height: 1.35; text-align: left; cursor: pointer; box-shadow: 0 2px 0 rgba(108, 67, 22, .18); transition: transform .13s ease, background .13s ease, box-shadow .13s ease; }
.kairo-usage-mini:hover { background: linear-gradient(145deg, #fffdf0, #ffe6a2); transform: translateY(-1px); box-shadow: 0 3px 0 rgba(108, 67, 22, .16); }
.kairo-usage-mini:active { transform: translateY(1px); box-shadow: 0 1px 0 rgba(108, 67, 22, .16); }
.kairo-usage-mini:focus-visible { outline: 2px solid #a65f20; outline-offset: 2px; }
.kairo-usage-mini.is-empty { background: #fff6e3; }
.kairo-usage-mini-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 3px; }
.kairo-usage-mini-head .kairo-card-label { margin: 0; font-size: 10px; font-weight: 800; letter-spacing: .5px; color: #7e5427; }
.kairo-usage-mini-more { flex: 0 0 auto; font-size: 9.5px; font-weight: 700; color: #8a5a28; }
.kairo-usage-mini-main { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 1px 7px; }
.kairo-usage-mini-total { white-space: nowrap; color: #3e2a13; line-height: 1.15; }
.kairo-usage-mini-total strong { font-size: 21px; font-weight: 900; letter-spacing: -.3px; }
.kairo-usage-mini-total span { margin-left: 2px; font-size: 10px; font-weight: 700; color: #745431; }
.kairo-usage-mini-cost { white-space: nowrap; color: #b34822; line-height: 1.2; }
.kairo-usage-mini-cost strong { font-size: 15px; font-weight: 900; }
.kairo-usage-mini-cost span { font-size: 10px; font-weight: 700; }
.kairo-usage-mini-sub { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1px 6px; margin-top: 3px; font-size: 9.5px; font-weight: 600; color: #79603e; line-height: 1.35; }
.kairo-usage-mini-now { color: #2e7962; font-weight: 800; white-space: nowrap; }
.kairo-usage-mini-now.is-peak { color: #ad541c; }
.kairo-usage-mini-warn { margin-top: 3px; color: #9a5d1a; font-size: 9px; font-weight: 600; line-height: 1.35; }
.kairo-usage-mini-empty { display: block; padding: 2px 0 1px; color: #73562f; font-size: 11px; font-weight: 800; line-height: 1.35; }
.kairo-usage-mini-hint { display: block; margin-top: 2px; font-size: 9.5px; line-height: 1.4; color: #8d704a; }
.kairo-hovercard-usage { color: #a1481f; font-weight: 800; white-space: nowrap; }

.kairo-usage-modal { width: min(720px, 100%); height: min(626px, 100%); }
.kairo-usage-head-badge { width: 41px; height: 41px; flex: 0 0 auto; display: grid; place-items: center; border: 2px solid #a67136; border-radius: 10px; background: linear-gradient(160deg, #fff6d8, #ffd985); box-shadow: 0 2px 0 rgba(88, 56, 22, .24); font-size: 23px; line-height: 1; }
.kairo-usage-body { padding: 12px 14px 16px; display: flex; flex-direction: column; gap: 9px; }
.kairo-usage-top { display: grid; grid-template-columns: minmax(0, .94fr) minmax(0, 1.06fr); gap: 10px; align-items: stretch; }
.kairo-usage-summary { position: relative; overflow: hidden; min-width: 0; padding: 11px 13px 10px; border: 2px solid #c48d43; border-radius: 12px; background: linear-gradient(145deg, #fff8df 0%, #ffecbd 100%); box-shadow: 0 2px 0 rgba(130, 80, 20, .18); }
.kairo-usage-summary::after { content: "🪙"; position: absolute; right: -5px; bottom: 18px; font-size: 58px; line-height: 1; opacity: .09; transform: rotate(-12deg); pointer-events: none; }
.kairo-usage-summary-head { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 7px; margin-bottom: 2px; }
.kairo-usage-kicker { font-size: 11px; font-weight: 800; letter-spacing: .45px; color: #775026; }
.kairo-usage-window-pill { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; border: 1px solid #ce914b; border-radius: 999px; font-size: 9.5px; font-weight: 800; line-height: 1.35; white-space: nowrap; }
.kairo-usage-window-pill.is-peak { border-color: #db9550; background: #ffe0a3; color: #8f4716; }
.kairo-usage-window-pill.is-off { border-color: #76aaa0; background: #d9f0e9; color: #225e60; }
.kairo-usage-big-tokens { position: relative; z-index: 1; display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px; margin-top: 3px; color: #3c290f; line-height: 1.14; }
.kairo-usage-big-tokens strong { font-size: 31px; font-weight: 900; letter-spacing: -.8px; }
.kairo-usage-big-tokens span { font-size: 10.5px; font-weight: 700; color: #785630; }
.kairo-usage-big-cost { position: relative; z-index: 1; display: flex; align-items: center; flex-wrap: wrap; gap: 5px; margin-top: 4px; color: #b14620; line-height: 1.2; }
.kairo-usage-big-cost strong { font-size: 24px; font-weight: 900; letter-spacing: -.2px; }
.kairo-usage-est-label { padding: 1px 5px; border: 1px solid #d6a667; border-radius: 4px; background: rgba(255, 250, 235, .68); color: #87602e; font-size: 9px; font-weight: 800; }
.kairo-usage-total-sub { position: relative; z-index: 1; margin-top: 2px; color: #83653f; font-size: 9.5px; font-weight: 600; line-height: 1.4; }
.kairo-usage-breakdown { position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; margin-top: 8px; padding-top: 7px; border-top: 1px dashed #cbab78; }
.kairo-usage-stat { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 0 5px; min-width: 0; font-size: 10px; line-height: 1.35; color: #6e5435; }
.kairo-usage-stat b { font-size: 11px; font-weight: 800; color: #432f18; white-space: nowrap; font-variant-numeric: tabular-nums; }
.kairo-usage-stat small { grid-column: 1 / -1; text-align: right; font-size: 8.5px; line-height: 1.3; color: #8e7050; }
.kairo-usage-unpriced-note { position: relative; z-index: 1; margin-top: 6px; padding: 4px 6px; border: 1px solid #e0b074; border-radius: 6px; background: rgba(255, 239, 204, .72); color: #8b541b; font-size: 9.5px; line-height: 1.4; }
.kairo-usage-updated { position: relative; z-index: 1; margin-top: 5px; color: #8c7250; font-size: 9px; line-height: 1.4; }
.kairo-usage-empty-note { position: relative; z-index: 1; margin: 8px 0 3px; font-size: 11px; font-weight: 600; line-height: 1.55; color: #7f623e; }
.kairo-usage-ranking-card { display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 8px 9px 7px; border: 2px solid #d3b37f; border-radius: 12px; background: #fffdf6; box-shadow: 0 2px 0 rgba(110, 70, 20, .12); }
.kairo-usage-section-head { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 2px 8px; margin-bottom: 5px; }
.kairo-usage-section-head h3 { margin: 0; color: #4c321a; font-size: 12px; font-weight: 800; line-height: 1.4; }
.kairo-usage-section-head span { color: #886b4a; font-size: 9.5px; line-height: 1.4; text-align: right; }
.kairo-usage-rows { display: flex; flex-direction: column; gap: 2px; }
.kairo-usage-row { position: relative; display: grid; grid-template-columns: 18px 28px minmax(0, 1fr) auto auto; align-items: center; gap: 6px; width: 100%; min-width: 0; padding: 3px 5px 5px; overflow: hidden; border: 1px solid transparent; border-radius: 8px; background: transparent; color: #3b2916; font: inherit; text-align: left; cursor: pointer; transition: background .12s ease, border-color .12s ease; }
.kairo-usage-row:hover { border-color: #dbbc7d; background: #fff2cf; }
.kairo-usage-row:focus-visible { outline: 2px solid #b56c1c; outline-offset: -1px; }
.kairo-usage-rank { width: 18px; height: 18px; display: grid; place-items: center; border-radius: 50%; background: #f0e1c1; color: #7e5d33; font-size: 9px; font-weight: 800; line-height: 1; }
.kairo-usage-row.is-top-1 .kairo-usage-rank { background: #ffd05d; color: #6d3d08; box-shadow: 0 1px 0 #c58b30; }
.kairo-usage-row.is-top-2 .kairo-usage-rank { background: #e5dccb; color: #5f5547; }
.kairo-usage-row.is-top-3 .kairo-usage-rank { background: #edc3a0; color: #78472c; }
.kairo-usage-avatar { width: 28px; height: 34px; flex: 0 0 auto; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; }
.kairo-usage-avatar .kairo-person-wrap { width: 26px; height: 34px; flex: 0 0 auto; }
.kairo-usage-avatar .kairo-person { width: 100%; height: 100%; }
.kairo-usage-row-name { display: flex; flex-direction: column; min-width: 0; line-height: 1.22; }
.kairo-usage-row-name strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; font-weight: 800; }
.kairo-usage-row-name small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #876b4d; font-size: 8.5px; font-weight: 600; }
.kairo-usage-row-tokens { display: flex; flex-direction: column; align-items: flex-end; white-space: nowrap; line-height: 1.2; }
.kairo-usage-row-tokens b { color: #41301d; font-size: 11px; font-weight: 800; font-variant-numeric: tabular-nums; }
.kairo-usage-row-tokens small { color: #8b7050; font-size: 8px; font-weight: 600; }
.kairo-usage-row-cost { display: flex; flex-direction: column; align-items: flex-end; min-width: 58px; white-space: nowrap; line-height: 1.2; }
.kairo-usage-row-cost b { color: #ad4d1f; font-size: 11px; font-weight: 800; font-variant-numeric: tabular-nums; }
.kairo-usage-row-cost small { color: #a76a25; font-size: 8px; font-weight: 600; }
.kairo-usage-row-bar { position: absolute; right: 7px; bottom: 1px; left: 32px; height: 2px; overflow: hidden; border-radius: 2px; background: rgba(173, 136, 76, .12); pointer-events: none; }
.kairo-usage-row-bar i { display: block; height: 100%; border-radius: 2px; background: linear-gradient(90deg, #e6aa43, #e27942); opacity: .72; }
.kairo-usage-empty-inline { display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; gap: 4px; padding: 16px 8px; color: #8a6b47; font-size: 11px; text-align: center; }
.kairo-usage-empty-inline span { font-size: 24px; line-height: 1.1; }
.kairo-usage-panel { padding: 8px 11px 9px; border: 2px solid #d3b37f; border-radius: 12px; background: #fffdf6; box-shadow: 0 2px 0 rgba(110, 70, 20, .12); }
.kairo-usage-split-bar { display: flex; height: 10px; overflow: hidden; border: 1px solid #cfb17e; border-radius: 999px; background: #efe2c9; }
.kairo-usage-split-bar i { display: block; height: 100%; flex: 0 0 auto; }
.kairo-usage-split-bar i.is-peak { background: linear-gradient(90deg, #f6b743, #f08c3b); }
.kairo-usage-split-bar i.is-off { background: linear-gradient(90deg, #80c5c0, #4f9ca7); }
.kairo-usage-window-legends { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 7px; }
.kairo-usage-window-legend { display: flex; align-items: center; gap: 6px; min-width: 0; }
.kairo-usage-window-dot { width: 8px; height: 8px; flex: 0 0 auto; border-radius: 50%; background: #f5a53d; }
.kairo-usage-window-legend.is-off .kairo-usage-window-dot { background: #59aeb0; }
.kairo-usage-window-copy { display: flex; flex-direction: column; flex: 1; min-width: 0; line-height: 1.3; }
.kairo-usage-window-copy b { color: #49331b; font-size: 11px; font-weight: 800; }
.kairo-usage-window-copy small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #806a4d; font-size: 9px; }
.kairo-usage-window-cost { flex: 0 0 auto; color: #a44b23; font-size: 12px; font-weight: 800; white-space: nowrap; font-variant-numeric: tabular-nums; }
.kairo-usage-rate-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
.kairo-usage-rate-card { min-width: 0; padding: 6px 8px 5px; border: 1px solid #dcc39a; border-radius: 9px; background: #fffaf0; }
.kairo-usage-rate-title { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; margin-bottom: 3px; }
.kairo-usage-rate-title b { color: #4b331b; font-size: 11.5px; font-weight: 800; white-space: nowrap; }
.kairo-usage-rate-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #8f6b41; font-size: 9px; }
.kairo-usage-rate-table { display: flex; flex-direction: column; gap: 2px; }
.kairo-usage-rate-row { display: grid; grid-template-columns: 1.2fr 1fr 1fr 1fr; align-items: center; gap: 4px; padding: 2px 4px; border-radius: 4px; color: #4d3823; font-size: 10px; line-height: 1.35; }
.kairo-usage-rate-row b { font-weight: 800; }
.kairo-usage-rate-row span:not(:first-child) { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.kairo-usage-rate-head { padding-bottom: 1px; background: transparent !important; color: #8e7354; font-size: 8.5px; }
.kairo-usage-rate-head span:first-child { text-align: left; }
.kairo-usage-rate-row.is-peak-row { background: #fff0cf; }
.kairo-usage-rate-row.is-off-row { background: #e8f4f0; }
.kairo-usage-rule { margin: 7px 0 0; padding-top: 6px; border-top: 1px dashed #d2b382; color: #755a3a; font-size: 10px; line-height: 1.5; }
.kairo-usage-foot { margin: 3px 0 0; color: #8e775a; font-size: 9.5px; line-height: 1.5; }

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

/* ---- Three full worlds: Neon Rain, Coral Deep and Orbital Deck ---- */
.kairo-panel[data-scene="cyber"], .kairo-hovercard[data-scene="cyber"], .kairo-pill[data-scene="cyber"] { --k-bg: #09061b; --k-bg2: #1a0d35; --k-panel-border: #38215e; --k-title-a: #391862; --k-title-b: #1c0e3c; --k-title-border: #7839c3; --k-title-text: #fff1ff; --k-title-sub: #cbb8ff; --k-text: #f3edff; --k-muted: #b8a8d8; --k-accent: #59f4ee; --k-accent-ink: #06272d; --k-accent2: #ff64d7; --k-card: rgba(21, 14, 48, .88); --k-card-edge: #54448a; --k-field: #0f0a27; --k-field-text: #f0fbff; --k-border-soft: #3b2d60; --k-glow: rgba(176, 73, 255, .28); --k-root-name: #ffd36d; --k-root-name-border: #ffb84d; --k-root-name-text: #2b1a24; --k-dossier-bg: #100b25; --k-dossier-border: #713fc0; --k-toolbar-bg: #110c27; --k-toolbar-border: #5d3a97; --k-ticker-bg: #0c0820; --k-avatar-bg: #261b4d; --k-name-bg: #171034; --k-name-border: #8768c7; --k-name-text: #f6f0ff; --k-name-muted: #c1b2e6; --k-worker-glow: rgba(86, 235, 255, .18); --k-foot-line: rgba(131, 101, 193, .33); --k-org-edge: #5c4b90; --k-state-a: #2b1647; --k-state-b: #0f0a24; }
.kairo-panel[data-scene="ocean"], .kairo-hovercard[data-scene="ocean"], .kairo-pill[data-scene="ocean"] { --k-bg: #052239; --k-bg2: #0a3a55; --k-panel-border: #0e455f; --k-title-a: #1689a3; --k-title-b: #0a4564; --k-title-border: #44bed1; --k-title-text: #ffffff; --k-title-sub: #c8f7fb; --k-text: #efffff; --k-muted: #a8d7df; --k-accent: #8bf2e2; --k-accent-ink: #063643; --k-accent2: #ffd59a; --k-card: rgba(8, 45, 68, .88); --k-card-edge: #2f7f99; --k-field: #062c43; --k-field-text: #f2ffff; --k-border-soft: #23647c; --k-glow: rgba(63, 201, 214, .26); --k-root-name: #fff3db; --k-root-name-border: #8de6df; --k-root-name-text: #0b5060; --k-dossier-bg: #082b43; --k-dossier-border: #31859e; --k-toolbar-bg: #072a41; --k-toolbar-border: #2e748c; --k-ticker-bg: #07263c; --k-avatar-bg: #c9edf0; --k-name-bg: #f1fff9; --k-name-border: #60bdbf; --k-name-text: #104b5e; --k-name-muted: #3c7e88; --k-worker-glow: rgba(163, 255, 242, .22); --k-foot-line: rgba(80, 165, 183, .3); --k-org-edge: #347e94; --k-state-a: #0f5271; --k-state-b: #042136; }
.kairo-panel[data-scene="space"], .kairo-hovercard[data-scene="space"], .kairo-pill[data-scene="space"] { --k-bg: #070d1e; --k-bg2: #111c3c; --k-panel-border: #26365c; --k-title-a: #2a3d72; --k-title-b: #101830; --k-title-border: #3d5a94; --k-title-text: #fff2cc; --k-title-sub: #c8d7ff; --k-text: #eef3ff; --k-muted: #a7b8da; --k-accent: #ffd27b; --k-accent-ink: #3a260c; --k-accent2: #82dcff; --k-card: rgba(16, 28, 55, .88); --k-card-edge: #3e5a8f; --k-field: #0a142e; --k-field-text: #eef8ff; --k-border-soft: #2b3f6b; --k-glow: rgba(86, 124, 222, .3); --k-root-name: #ffe2a0; --k-root-name-border: #e5b66d; --k-root-name-text: #3a2713; --k-dossier-bg: #0b1330; --k-dossier-border: #3d5a92; --k-toolbar-bg: #0c162d; --k-toolbar-border: #344d81; --k-ticker-bg: #091126; --k-avatar-bg: #cdd8f4; --k-name-bg: #172340; --k-name-border: #8ba6d6; --k-name-text: #fff2d2; --k-name-muted: #cbd8ef; --k-worker-glow: rgba(255, 211, 126, .17); --k-foot-line: rgba(83, 111, 166, .34); --k-org-edge: #3c578e; --k-state-a: #213563; --k-state-b: #070d1e; }
.kairo-panel:not([data-scene="studio"]) { --k-control: rgba(255, 255, 255, .075); --k-control-border: rgba(255, 255, 255, .23); --k-hover: rgba(255, 255, 255, .14); --k-chip-bg: rgba(255, 255, 255, .09); --k-chip-border: color-mix(in srgb, var(--k-accent2) 58%, transparent); --k-chip-text: var(--k-text); --k-org-bg: rgba(7, 11, 26, .78); --k-status-bg: rgba(255, 255, 255, .08); --k-status-text: var(--k-muted); --k-run-bg: rgba(91, 229, 192, .16); --k-run-text: #bdf8ea; --k-run-edge: #63d8c9; --k-done-bg: rgba(104, 170, 255, .17); --k-done-text: #cbe6ff; --k-done-edge: #80b6ed; --k-err-bg: rgba(255, 105, 158, .18); --k-err-text: #ffd5e2; --k-err-edge: #ef87ab; --k-team-border: var(--k-border-soft); }

.kairo-root.kairo-panel:not([data-scene="studio"]) { border-color: var(--k-panel-border); background: linear-gradient(180deg, var(--k-bg2), var(--k-bg)); color: var(--k-text); box-shadow: 0 5px 0 var(--k-panel-border), 0 0 34px var(--k-glow), 0 24px 56px rgba(0, 0, 0, .5); }
.kairo-panel:not([data-scene="studio"]) .kairo-titlebar, .kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-top { border-color: var(--k-title-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-titlebar { background: linear-gradient(180deg, var(--k-title-a), var(--k-title-b)); color: var(--k-title-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-title-text b { color: var(--k-title-text); text-shadow: 0 1px 0 rgba(0, 0, 0, .3); }
.kairo-panel:not([data-scene="studio"]) .kairo-title-text small { color: var(--k-title-sub); }
.kairo-panel:not([data-scene="studio"]) .kairo-title-icon { filter: drop-shadow(0 2px 2px rgba(0, 0, 0, .38)); }
.kairo-panel:not([data-scene="studio"]) .kairo-project-label { color: var(--k-title-sub); background: rgba(255, 255, 255, .1); border-color: rgba(255, 255, 255, .18); }
.kairo-panel:not([data-scene="studio"]) .kairo-project-select { background: var(--k-field); color: var(--k-field-text); border-color: var(--k-accent2); box-shadow: 0 2px 0 rgba(0, 0, 0, .35); color-scheme: dark; }
.kairo-panel:not([data-scene="studio"]) .kairo-follow-switch { background: rgba(0, 0, 0, .22); border-color: var(--k-title-border); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12); }
.kairo-panel:not([data-scene="studio"]) .kairo-follow-btn { color: var(--k-title-sub); }
.kairo-panel:not([data-scene="studio"]) .kairo-follow-btn:hover { background: rgba(255, 255, 255, .1); }
.kairo-panel:not([data-scene="studio"]) .kairo-follow-btn.is-on { background: var(--k-accent); color: var(--k-accent-ink); box-shadow: 0 1px 0 rgba(0, 0, 0, .35); }
.kairo-panel:not([data-scene="studio"]) .kairo-window-btn { background: var(--k-control); border-color: var(--k-control-border); color: var(--k-text); box-shadow: 0 2px 0 rgba(0, 0, 0, .32); }
.kairo-panel:not([data-scene="studio"]) .kairo-window-btn:hover { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-window-btn.is-close:hover { background: #9f335f; }
.kairo-panel:not([data-scene="studio"]) .kairo-live-dot { box-shadow: 0 0 7px currentColor; }
.kairo-panel:not([data-scene="studio"]) .kairo-body { background: var(--k-bg); }
.kairo-panel:not([data-scene="studio"]) .kairo-state { background: radial-gradient(circle at 50% 30%, var(--k-state-a) 0%, var(--k-bg) 68%, var(--k-state-b) 100%); color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-state-title { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-paused-banner { background: var(--k-field); color: var(--k-text); border-color: var(--k-accent); box-shadow: 0 3px 0 rgba(0, 0, 0, .32); }

.kairo-panel:not([data-scene="studio"]) .kairo-org-head { background: var(--k-org-bg); border-color: var(--k-org-edge); box-shadow: 0 2px 0 rgba(0, 0, 0, .26); color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-org-head b { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-org-legend { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-agents-zone { scrollbar-color: var(--k-accent2) transparent; }
.kairo-panel:not([data-scene="studio"]) .kairo-team { border-color: var(--k-team-border); border-top-color: var(--team-edge); background: linear-gradient(180deg, color-mix(in srgb, var(--team-edge) 23%, var(--k-bg)) 0%, var(--k-card) 88%); box-shadow: 0 2px 0 rgba(0, 0, 0, .25), inset 0 0 14px rgba(255, 255, 255, .025); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-kids { border-left-color: color-mix(in srgb, var(--team-edge) 70%, transparent); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-kids > .kairo-team { background: var(--k-org-bg); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-kids > .kairo-team::before { border-top-color: color-mix(in srgb, var(--team-edge) 70%, transparent); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-head { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-name { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-route { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-team-level { background: var(--k-chip-bg); border-color: var(--k-chip-border); color: var(--k-chip-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-worker:hover, .kairo-panel:not([data-scene="studio"]) .kairo-worker.is-hovered { background: radial-gradient(ellipse at 50% 74%, var(--k-worker-glow), transparent 70%); }
.kairo-panel:not([data-scene="studio"]) .kairo-worker:focus-visible { outline-color: var(--k-accent); background: var(--k-worker-glow); }
.kairo-panel:not([data-scene="studio"]) .kairo-nameplate { background: var(--k-name-bg); border-color: var(--k-name-border); color: var(--k-name-text); box-shadow: 0 1px 0 rgba(0, 0, 0, .35), 0 2px 5px rgba(0, 0, 0, .22); }
.kairo-panel:not([data-scene="studio"]) .kairo-nameplate-name { color: var(--k-name-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-nameplate-title { color: var(--k-name-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-root-worker .kairo-nameplate { background: var(--k-root-name); border-color: var(--k-root-name-border); box-shadow: 0 1px 0 rgba(0, 0, 0, .32); }
.kairo-panel:not([data-scene="studio"]) .kairo-root-worker .kairo-nameplate-name { color: var(--k-root-name-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-root-worker .kairo-nameplate-title { color: color-mix(in srgb, var(--k-root-name-text) 76%, transparent); }
.kairo-panel:not([data-scene="studio"]) .kairo-worker.is-selected .kairo-nameplate { background: var(--k-accent); border-color: var(--k-accent); box-shadow: 0 0 0 2px var(--k-accent2), 0 2px 0 rgba(0, 0, 0, .35); }
.kairo-panel:not([data-scene="studio"]) .kairo-worker.is-selected .kairo-nameplate-name { color: var(--k-accent-ink); }
.kairo-panel:not([data-scene="studio"]) .kairo-worker.is-selected .kairo-nameplate-title { color: color-mix(in srgb, var(--k-accent-ink) 78%, transparent); }
.kairo-panel:not([data-scene="studio"]) .kairo-recruit-empty { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-recruit-empty b { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-recruit-empty small { color: var(--k-muted); }

.kairo-panel:not([data-scene="studio"]) .kairo-dossier { background: var(--k-dossier-bg); border-left-color: var(--k-dossier-border); color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-eyebrow { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-view-chip, .kairo-hovercard:not([data-scene="studio"]) .kairo-view-chip { background: var(--k-chip-bg); color: var(--k-chip-text); border-color: var(--k-chip-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-person { background: var(--k-card); border-color: var(--k-card-edge); box-shadow: 0 2px 0 rgba(0, 0, 0, .22); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-avatar { background: var(--k-avatar-bg); border-color: var(--k-card-edge); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-name small { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-status { background: var(--k-status-bg); color: var(--k-status-text); border-color: var(--k-chip-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-status.is-running { background: var(--k-run-bg); color: var(--k-run-text); border-color: var(--k-run-edge); }
.kairo-panel:not([data-scene="studio"]) .kairo-status.is-done { background: var(--k-done-bg); color: var(--k-done-text); border-color: var(--k-done-edge); }
.kairo-panel:not([data-scene="studio"]) .kairo-status.is-error { background: var(--k-err-bg); color: var(--k-err-text); border-color: var(--k-err-edge); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-card { background: var(--k-card); border-color: var(--k-card-edge); box-shadow: 0 2px 0 rgba(0, 0, 0, .22); }
.kairo-panel:not([data-scene="studio"]) .kairo-chain-level { background: var(--k-chip-bg); border-color: var(--k-chip-border); color: var(--k-chip-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-chain-chip { background: var(--k-field); border-color: var(--k-card-edge); color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-chain-chip:hover { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-chain-chip.is-current { background: var(--k-accent); border-color: var(--k-accent2); color: var(--k-accent-ink); box-shadow: 0 1px 0 rgba(0, 0, 0, .28); }
.kairo-panel:not([data-scene="studio"]) .kairo-chain-arrow, .kairo-panel:not([data-scene="studio"]) .kairo-chain-meta { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-card-label { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini { background: linear-gradient(145deg, var(--k-card), color-mix(in srgb, var(--k-accent) 16%, var(--k-card))); border-color: var(--k-accent); color: var(--k-text); box-shadow: 0 2px 0 rgba(0, 0, 0, .24); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini:hover { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-head .kairo-card-label { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-more, .kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-total span, .kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-sub, .kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-hint { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-total, .kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-total strong { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-cost { color: var(--k-accent2); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-now { color: var(--k-accent); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-now.is-peak { color: var(--k-accent2); }
.kairo-panel:not([data-scene="studio"]) .kairo-usage-mini-warn { color: var(--k-accent2); }
.kairo-panel:not([data-scene="studio"]) .kairo-now-line { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-detail-code { background: var(--k-field); border-color: var(--k-card-edge); color: var(--k-field-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-detail { border-top-color: var(--k-card-edge); color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-task-text { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-elapsed { color: var(--k-chip-text); background: var(--k-chip-bg); border-color: var(--k-chip-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-metric { background: var(--k-card); border-color: var(--k-card-edge); }
.kairo-panel:not([data-scene="studio"]) .kairo-metric b { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-metric span, .kairo-panel:not([data-scene="studio"]) .kairo-dossier-recent li, .kairo-panel:not([data-scene="studio"]) .kairo-empty-small { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-foot { border-top-color: var(--k-foot-line); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-btn { background: var(--k-control); border-color: var(--k-control-border); color: var(--k-control-text); box-shadow: 0 2px 0 rgba(0, 0, 0, .3); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-btn:hover { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-btn.kairo-journal-btn { background: var(--k-journal-bg, var(--k-field)); border-color: var(--k-accent); color: var(--k-accent); }
.kairo-panel:not([data-scene="studio"]) .kairo-dossier-btn.kairo-journal-btn:hover { background: var(--k-hover); color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-meaning { background: var(--k-field); border-color: var(--k-chip-border); box-shadow: 0 1px 0 rgba(0, 0, 0, .25); }
.kairo-panel:not([data-scene="studio"]) .kairo-meaning-kicker { color: var(--k-accent); }
.kairo-panel:not([data-scene="studio"]) .kairo-meaning-text { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-command-label { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-hovercard-usage { color: var(--k-accent2); }

.kairo-panel:not([data-scene="studio"]) .kairo-ticker { background: var(--k-ticker-bg); border-top-color: var(--k-toolbar-border); color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-ticker-label { background: var(--k-accent2); color: var(--k-accent-ink); }
.kairo-panel:not([data-scene="studio"]) .kairo-ticker-text { color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-toolbar { background: var(--k-toolbar-bg); border-top-color: var(--k-toolbar-border); color: var(--k-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn { background: var(--k-control); border-color: var(--k-control-border); color: var(--k-control-text, var(--k-text)); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn:hover:not(:disabled) { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn.is-on { background: var(--k-accent); border-color: var(--k-accent2); color: var(--k-accent-ink); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn.is-pause { background: var(--k-field); color: var(--k-text); border-color: var(--k-accent); box-shadow: 0 2px 0 rgba(0, 0, 0, .4); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn.is-pause:hover:not(:disabled) { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-btn.is-pause.is-paused { background: var(--k-pause-on, #2f8b66); border-color: var(--k-chip-border); color: #f2fff8; }
.kairo-panel:not([data-scene="studio"]) .kairo-toolbar-sep { background: var(--k-toolbar-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-speed-label { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-seg { background: var(--k-field); border-color: var(--k-control-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-seg-btn { color: var(--k-muted); }
.kairo-panel:not([data-scene="studio"]) .kairo-seg-btn + .kairo-seg-btn { border-left-color: var(--k-control-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-seg-btn:hover { background: var(--k-hover); }
.kairo-panel:not([data-scene="studio"]) .kairo-seg-btn.is-on { background: var(--k-accent); color: var(--k-accent-ink); }
.kairo-panel:not([data-scene="studio"]) .kairo-queue { background: var(--k-field); color: var(--k-muted); border-color: var(--k-control-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-queue.is-waiting { color: var(--k-accent-ink); background: var(--k-accent); border-style: solid; border-color: var(--k-accent2); }
.kairo-panel:not([data-scene="studio"]) .kairo-scene-picker { background: var(--k-field); border-color: var(--k-control-border); }
.kairo-panel:not([data-scene="studio"]) .kairo-scene-select { color: var(--k-field-text); color-scheme: dark; }
.kairo-panel:not([data-scene="studio"]) select option { background: var(--k-field); color: var(--k-field-text); }
.kairo-panel:not([data-scene="studio"]) .kairo-journal-layer { background: rgba(3, 6, 18, .62); }

.kairo-panel[data-scene="cyber"] .kairo-bubble { background: #171034; border-color: #5decf2; color: #edfaff; box-shadow: 0 2px 0 rgba(0, 0, 0, .34), 0 0 12px rgba(83, 240, 246, .13); }
.kairo-panel[data-scene="cyber"] .kairo-bubble::after { background: #171034; border-color: #5decf2; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-idle { background: #10142a; border-color: #6277a1; color: #bdc9e4; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-idle::after { background: #10142a; border-color: #6277a1; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-done { background: #0d303c; border-color: #53ebd3; color: #b8fff2; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-done::after { background: #0d303c; border-color: #53ebd3; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-error { background: #36132e; border-color: #ff70bb; color: #ffd3e8; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-error::after { background: #36132e; border-color: #ff70bb; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-assign { background: #3b270b; border-color: #ffc24f; color: #ffeabb; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-assign::after { background: #3b270b; border-color: #ffc24f; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-report { background: #082f3d; border-color: #55eceb; color: #c8fffa; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-report::after { background: #082f3d; border-color: #55eceb; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-chat { background: #291345; border-color: #c08cff; color: #f1e3ff; }
.kairo-panel[data-scene="cyber"] .kairo-bubble.tone-chat::after { background: #291345; border-color: #c08cff; }
.kairo-panel[data-scene="ocean"] .kairo-bubble { background: rgba(244, 255, 249, .94); border-color: #1e7185; color: #124a5b; box-shadow: 0 2px 0 rgba(0, 36, 51, .25), 0 0 13px rgba(148, 248, 235, .18); }
.kairo-panel[data-scene="ocean"] .kairo-bubble::after { background: #f1fff8; border-color: #1e7185; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-idle { background: #d9ede8; border-color: #62929d; color: #376570; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-idle::after { background: #d9ede8; border-color: #62929d; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-done { background: #d9f8e7; border-color: #3b9585; color: #115d52; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-done::after { background: #d9f8e7; border-color: #3b9585; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-error { background: #ffe5da; border-color: #c47868; color: #843d31; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-error::after { background: #ffe5da; border-color: #c47868; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-assign { background: #fff2c8; border-color: #b38a45; color: #684917; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-assign::after { background: #fff2c8; border-color: #b38a45; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-report { background: #d7f8fb; border-color: #2a8da1; color: #115469; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-report::after { background: #d7f8fb; border-color: #2a8da1; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-chat { background: #f3e1fb; border-color: #a379b6; color: #613c77; }
.kairo-panel[data-scene="ocean"] .kairo-bubble.tone-chat::after { background: #f3e1fb; border-color: #a379b6; }
.kairo-panel[data-scene="space"] .kairo-bubble { background: #162344; border-color: #f3c170; color: #fff3d7; box-shadow: 0 2px 0 rgba(0, 0, 0, .37), 0 0 14px rgba(255, 211, 126, .12); }
.kairo-panel[data-scene="space"] .kairo-bubble::after { background: #162344; border-color: #f3c170; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-idle { background: #111a31; border-color: #667ba5; color: #c1d0eb; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-idle::after { background: #111a31; border-color: #667ba5; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-done { background: #153854; border-color: #78c6ed; color: #c9f0ff; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-done::after { background: #153854; border-color: #78c6ed; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-error { background: #3a1b31; border-color: #f293b4; color: #ffd5e3; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-error::after { background: #3a1b31; border-color: #f293b4; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-assign { background: #3c2d15; border-color: #ffd176; color: #ffebc1; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-assign::after { background: #3c2d15; border-color: #ffd176; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-report { background: #103649; border-color: #7bd7ef; color: #d1f8ff; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-report::after { background: #103649; border-color: #7bd7ef; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-chat { background: #252549; border-color: #afa6ff; color: #ece9ff; }
.kairo-panel[data-scene="space"] .kairo-bubble.tone-chat::after { background: #252549; border-color: #afa6ff; }

.kairo-hovercard:not([data-scene="studio"]) { background: var(--k-bg); color: var(--k-text); border-color: var(--k-panel-border); box-shadow: 0 4px 0 rgba(0, 0, 0, .42), 0 14px 28px rgba(0, 0, 0, .35), 0 0 22px var(--k-glow); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-kicker { color: var(--k-accent); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-name { color: var(--k-title-text); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-name small { color: var(--k-muted); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-rank { background: var(--k-field); color: var(--k-text); border-color: var(--k-card-edge); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-main { color: var(--k-text); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-code { background: var(--k-field); border-color: var(--k-card-edge); color: var(--k-field-text); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-detail { color: var(--k-muted); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hover-meaning { background: var(--k-field); border-color: var(--k-chip-border); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hover-meaning .kairo-meaning-kicker { color: var(--k-accent); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hover-meaning .kairo-meaning-text { color: var(--k-text); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-rule { border-top-color: var(--k-card-edge); }
.kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-task, .kairo-hovercard:not([data-scene="studio"]) .kairo-hovercard-hint { color: var(--k-muted); }

.kairo-pill:not([data-scene="studio"]) { background: linear-gradient(135deg, var(--k-bg2), var(--k-bg)); border-color: var(--k-panel-border); color: var(--k-text); box-shadow: 0 3px 0 rgba(0, 0, 0, .45), 0 0 22px var(--k-glow), 0 10px 24px rgba(0, 0, 0, .28); }
.kairo-pill:not([data-scene="studio"]) .kairo-pill-text b { color: var(--k-title-text); }
.kairo-pill:not([data-scene="studio"]) .kairo-pill-text small { color: var(--k-title-sub); }
.kairo-pill:not([data-scene="studio"]):hover { border-color: var(--k-accent2); box-shadow: 0 5px 0 rgba(0, 0, 0, .45), 0 0 28px var(--k-glow), 0 14px 28px rgba(0, 0, 0, .32); }

/* ---- Three ceremonial worlds: Jade Court, Laurel Villa and Duskfall Keep ---- */
.kairo-panel[data-scene="court"], .kairo-hovercard[data-scene="court"], .kairo-pill[data-scene="court"] { --k-bg: #1d0d0d; --k-bg2: #341414; --k-panel-border: #803b1e; --k-title-a: #aa2b23; --k-title-b: #6f1c1b; --k-title-border: #dca83f; --k-title-text: #fff1bd; --k-title-sub: #ffd993; --k-text: #fff4dc; --k-muted: #cbb79b; --k-accent: #f7c95c; --k-accent-ink: #352008; --k-accent2: #61c9b3; --k-card: rgba(42, 19, 18, .91); --k-card-edge: #855749; --k-field: #180a0a; --k-field-text: #fff0d4; --k-border-soft: #6f4034; --k-glow: rgba(247, 192, 83, .19); --k-root-name: #ffe3a3; --k-root-name-border: #f0b94e; --k-root-name-text: #42200d; --k-dossier-bg: #24110f; --k-dossier-border: #9b5631; --k-toolbar-bg: #2a1311; --k-toolbar-border: #7c4831; --k-ticker-bg: #1b0c0c; --k-avatar-bg: #f8dca9; --k-name-bg: #fff0d0; --k-name-border: #ca8a53; --k-name-text: #422114; --k-name-muted: #80543a; --k-worker-glow: rgba(251, 203, 92, .2); --k-foot-line: rgba(176, 117, 68, .34); --k-org-edge: #8a513f; --k-state-a: #62261d; --k-state-b: #1a0c0b; --k-control: rgba(255, 237, 204, .08); --k-control-border: rgba(247, 201, 92, .34); --k-hover: rgba(247, 201, 92, .15); --k-chip-bg: rgba(247, 201, 92, .11); --k-chip-border: rgba(247, 201, 92, .45); --k-org-bg: rgba(35, 15, 15, .87); --k-run-bg: rgba(247, 201, 92, .17); --k-run-text: #ffe7a6; --k-run-edge: #e9b950; --k-done-bg: rgba(97, 201, 179, .17); --k-done-text: #c4f7e7; --k-done-edge: #63bfae; --k-pause-on: #94701b; }
.kairo-panel[data-scene="villa"], .kairo-hovercard[data-scene="villa"], .kairo-pill[data-scene="villa"] { --k-bg: #2b130d; --k-bg2: #512719; --k-panel-border: #86462b; --k-title-a: #cc6031; --k-title-b: #8a361f; --k-title-border: #efbc6e; --k-title-text: #fff6dc; --k-title-sub: #ffe4b8; --k-text: #fff3df; --k-muted: #d9bca0; --k-accent: #c9e27c; --k-accent-ink: #293108; --k-accent2: #77d8e2; --k-card: rgba(64, 29, 19, .88); --k-card-edge: #995a3c; --k-field: #26110b; --k-field-text: #fff2dc; --k-border-soft: #7c4430; --k-glow: rgba(255, 156, 76, .22); --k-root-name: #fff1c7; --k-root-name-border: #e9b669; --k-root-name-text: #592d15; --k-dossier-bg: #32160e; --k-dossier-border: #a26039; --k-toolbar-bg: #2c130c; --k-toolbar-border: #86432a; --k-ticker-bg: #25100b; --k-avatar-bg: #f6dba6; --k-name-bg: #fff2d4; --k-name-border: #ce8d62; --k-name-text: #492414; --k-name-muted: #84583e; --k-worker-glow: rgba(255, 174, 88, .21); --k-foot-line: rgba(170, 102, 68, .34); --k-org-edge: #91543d; --k-state-a: #74331b; --k-state-b: #28110b; --k-control: rgba(255, 239, 209, .08); --k-control-border: rgba(233, 182, 105, .32); --k-hover: rgba(255, 212, 141, .15); --k-chip-bg: rgba(201, 226, 124, .11); --k-chip-border: rgba(201, 226, 124, .43); --k-org-bg: rgba(48, 20, 13, .86); --k-run-bg: rgba(201, 226, 124, .16); --k-run-text: #f1f6ca; --k-run-edge: #c9e27c; --k-done-bg: rgba(119, 216, 226, .17); --k-done-text: #cbf7fb; --k-done-edge: #75cbd5; --k-pause-on: #718934; }
.kairo-panel[data-scene="castle"], .kairo-hovercard[data-scene="castle"], .kairo-pill[data-scene="castle"] { --k-bg: #0d0812; --k-bg2: #21101e; --k-panel-border: #55243a; --k-title-a: #55172f; --k-title-b: #260d1c; --k-title-border: #9b4057; --k-title-text: #ffe6d7; --k-title-sub: #e6b9c0; --k-text: #f9e9e6; --k-muted: #cbaeba; --k-accent: #ff7a69; --k-accent-ink: #2a0a12; --k-accent2: #a8e0c0; --k-card: rgba(26, 12, 27, .91); --k-card-edge: #70405b; --k-field: #140a19; --k-field-text: #fff2ed; --k-border-soft: #54314a; --k-glow: rgba(203, 61, 91, .26); --k-root-name: #ffd8ce; --k-root-name-border: #b96572; --k-root-name-text: #3d1424; --k-dossier-bg: #160b1a; --k-dossier-border: #703952; --k-toolbar-bg: #170b1c; --k-toolbar-border: #592b44; --k-ticker-bg: #110915; --k-avatar-bg: #d8c1ce; --k-name-bg: #2c1630; --k-name-border: #8f5878; --k-name-text: #ffe3df; --k-name-muted: #d5acb6; --k-worker-glow: rgba(255, 108, 105, .17); --k-foot-line: rgba(134, 76, 102, .33); --k-org-edge: #75455e; --k-state-a: #441428; --k-state-b: #0b0711; --k-control: rgba(255, 226, 222, .075); --k-control-border: rgba(255, 168, 157, .27); --k-hover: rgba(255, 168, 157, .13); --k-chip-bg: rgba(168, 224, 192, .09); --k-chip-border: rgba(168, 224, 192, .39); --k-org-bg: rgba(18, 8, 23, .88); --k-run-bg: rgba(255, 122, 105, .17); --k-run-text: #ffdfd3; --k-run-edge: #eb8c83; --k-done-bg: rgba(168, 224, 192, .15); --k-done-text: #c6f7df; --k-done-edge: #88c3ac; --k-pause-on: #8a3045; }

.kairo-panel[data-scene="court"] .kairo-bubble { background: #fff2d1; border-color: #a96325; color: #43230d; box-shadow: 0 2px 0 rgba(63, 29, 10, .24), 0 0 13px rgba(255, 209, 105, .16); }
.kairo-panel[data-scene="court"] .kairo-bubble::after { background: #fff2d1; border-color: #a96325; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-idle { background: #e8dcc6; border-color: #9b8169; color: #62503d; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-idle::after { background: #e8dcc6; border-color: #9b8169; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-done { background: #dff3e4; border-color: #488d75; color: #154f3c; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-done::after { background: #dff3e4; border-color: #488d75; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-error { background: #ffe0d3; border-color: #bd5b40; color: #7b2618; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-error::after { background: #ffe0d3; border-color: #bd5b40; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-assign { background: #ffe3a0; border-color: #ba7b20; color: #583308; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-assign::after { background: #ffe3a0; border-color: #ba7b20; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-report { background: #d6f3e8; border-color: #368e7d; color: #114c44; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-report::after { background: #d6f3e8; border-color: #368e7d; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-chat { background: #f3ddf0; border-color: #a76c9b; color: #60355a; }
.kairo-panel[data-scene="court"] .kairo-bubble.tone-chat::after { background: #f3ddf0; border-color: #a76c9b; }

.kairo-panel[data-scene="villa"] .kairo-bubble { background: #fff3dc; border-color: #995025; color: #4b2411; box-shadow: 0 2px 0 rgba(63, 26, 10, .25), 0 0 13px rgba(255, 178, 95, .15); }
.kairo-panel[data-scene="villa"] .kairo-bubble::after { background: #fff3dc; border-color: #995025; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-idle { background: #ecdcc8; border-color: #a98a70; color: #6e5340; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-idle::after { background: #ecdcc8; border-color: #a98a70; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-done { background: #e5f1d0; border-color: #7b9748; color: #3f5420; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-done::after { background: #e5f1d0; border-color: #7b9748; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-error { background: #ffe0cf; border-color: #c26243; color: #782a17; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-error::after { background: #ffe0cf; border-color: #c26243; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-assign { background: #ffe2a1; border-color: #b67723; color: #563108; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-assign::after { background: #ffe2a1; border-color: #b67723; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-report { background: #dff4e5; border-color: #458f78; color: #145043; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-report::after { background: #dff4e5; border-color: #458f78; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-chat { background: #f1e4f8; border-color: #a67fba; color: #5f3b73; }
.kairo-panel[data-scene="villa"] .kairo-bubble.tone-chat::after { background: #f1e4f8; border-color: #a67fba; }

.kairo-panel[data-scene="castle"] .kairo-bubble { background: #24101b; border-color: #e6a65a; color: #ffe8c1; box-shadow: 0 2px 0 rgba(0, 0, 0, .38), 0 0 14px rgba(255, 153, 92, .14); }
.kairo-panel[data-scene="castle"] .kairo-bubble::after { background: #24101b; border-color: #e6a65a; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-idle { background: #17101c; border-color: #756679; color: #cdc0d2; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-idle::after { background: #17101c; border-color: #756679; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-done { background: #122f29; border-color: #74d5ad; color: #c9ffe8; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-done::after { background: #122f29; border-color: #74d5ad; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-error { background: #3e111b; border-color: #ff766c; color: #ffd9d2; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-error::after { background: #3e111b; border-color: #ff766c; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-assign { background: #342110; border-color: #ffc265; color: #ffebc4; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-assign::after { background: #342110; border-color: #ffc265; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-report { background: #1b243a; border-color: #9ab8ed; color: #dceaff; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-report::after { background: #1b243a; border-color: #9ab8ed; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-chat { background: #2f1733; border-color: #d58dca; color: #fad9f3; }
.kairo-panel[data-scene="castle"] .kairo-bubble.tone-chat::after { background: #2f1733; border-color: #d58dca; }

/* Different desks, different seating charts: the emperor holds court from the dais, the dominus lounges on the right terrace, and the butler receives reports from below the gallery. */
.kairo-panel[data-scene="court"] .kairo-root-zone { left: 28%; right: 28%; top: 0.5%; bottom: auto; width: auto; align-items: flex-start; justify-content: center; }
.kairo-panel[data-scene="court"] .kairo-root-zone .kairo-root-worker { padding-top: 4px; padding-bottom: 16px; }
.kairo-panel[data-scene="court"] .kairo-agents-zone { left: 1.8%; right: 1.8%; top: 29%; bottom: 1.2%; padding: 2px 4px 5px; }
.kairo-panel[data-scene="court"] .kairo-org.is-dense .kairo-worker { padding-top: 2px; padding-bottom: 16px; }
.kairo-panel[data-scene="court"] .kairo-org.is-wide:not(.is-deep) { column-count: 3; column-gap: 9px; }
.kairo-panel[data-scene="court"] .kairo-desk { border-color: #d1a04c; background: linear-gradient(#9a2f2a 0, #9a2f2a 6px, #651e25 6px, #4c1924 100%); box-shadow: inset 0 2px 0 rgba(255, 220, 142, .52), 0 3px 0 rgba(26, 10, 12, .4); }
.kairo-panel[data-scene="court"] .kairo-monitor { background: #1b4a42; border-color: #d9b15d; box-shadow: 0 0 0 1px #75411f, 0 1px 0 rgba(0, 0, 0, .3); }
.kairo-panel[data-scene="court"] .kairo-monitor > i { background: linear-gradient(135deg, #fff0b5, #d7a64e 46%, #ffe4a1); box-shadow: 0 0 0 1px #845122; }
.kairo-panel[data-scene="court"] .kairo-monitor > b { background: #8d592b; }
.kairo-panel[data-scene="court"] .kairo-mug { background: #e9bd64; border-color: #82501e; }
.kairo-panel[data-scene="court"] .kairo-mug::after { border-color: #82501e; }

.kairo-panel[data-scene="villa"] .kairo-root-zone { left: auto; right: 1.8%; top: 10%; bottom: auto; width: 29%; align-items: flex-start; justify-content: center; }
.kairo-panel[data-scene="villa"] .kairo-agents-zone { left: 1.8%; right: 32%; top: 11%; bottom: 2.2%; }
.kairo-panel[data-scene="villa"] .kairo-org.is-wide:not(.is-deep):not(.is-single) { column-count: 2; column-gap: 8px; }
.kairo-panel[data-scene="villa"] .kairo-desk { border-color: #713e25; background: linear-gradient(#e4b47a 0, #e4b47a 6px, #b86d45 6px, #9b5432 100%); box-shadow: inset 0 2px 0 rgba(255, 236, 198, .52), 0 3px 0 rgba(49, 20, 10, .3); }
.kairo-panel[data-scene="villa"] .kairo-monitor { background: #913f2e; border-color: #54281c; box-shadow: 0 0 0 1px #d7974b, 0 1px 0 rgba(0, 0, 0, .24); }
.kairo-panel[data-scene="villa"] .kairo-monitor > i { background: linear-gradient(135deg, #fff2c3, #f0c36a 42%, #8dd4c3); box-shadow: 0 0 0 1px #5c2d1e; }
.kairo-panel[data-scene="villa"] .kairo-monitor > b { background: #693321; }
.kairo-panel[data-scene="villa"] .kairo-mug { background: #d68a54; border-color: #64311f; }
.kairo-panel[data-scene="villa"] .kairo-mug::after { border-color: #64311f; }
.kairo-panel[data-scene="villa"] .kairo-keyboard { background: repeating-linear-gradient(90deg, #f3dcae 0 3px, #b18c67 3px 4px); border-color: #704329; }

.kairo-panel[data-scene="castle"] .kairo-root-zone { left: 35%; right: 35%; top: auto; bottom: 1.2%; width: auto; align-items: flex-end; justify-content: center; }
.kairo-panel[data-scene="castle"] .kairo-root-zone .kairo-root-worker { padding-top: 2px; padding-bottom: 14px; }
.kairo-panel[data-scene="castle"] .kairo-agents-zone { left: 1.8%; right: 1.8%; top: 0.8%; bottom: 28.5%; padding: 2px 4px 5px; }
.kairo-panel[data-scene="castle"] .kairo-org.is-dense .kairo-worker { padding-top: 2px; padding-bottom: 16px; }
.kairo-panel[data-scene="castle"] .kairo-org.is-wide:not(.is-deep) { column-count: 3; column-gap: 9px; }
.kairo-panel[data-scene="castle"] .kairo-desk { border-color: #1d0e25; background: linear-gradient(#754262 0, #754262 6px, #492a42 6px, #321f35 100%); box-shadow: inset 0 2px 0 rgba(255, 173, 166, .3), 0 3px 0 rgba(0, 0, 0, .38), 0 0 12px rgba(185, 82, 133, .2); }
.kairo-panel[data-scene="castle"] .kairo-monitor { background: #27152c; border-color: #8e5975; box-shadow: 0 0 0 1px #3a1d3b, 0 0 8px rgba(130, 241, 197, .27); }
.kairo-panel[data-scene="castle"] .kairo-monitor > i { background: radial-gradient(circle at 35% 35%, #d3ffe6 0, #77d9ad 52%, #225f58 100%); box-shadow: 0 0 0 1px #2d1730, 0 0 7px rgba(112, 238, 187, .58); }
.kairo-panel[data-scene="castle"] .kairo-monitor > b { background: #6f506a; }
.kairo-panel[data-scene="castle"] .kairo-mug { background: #b79e9a; border-color: #64394b; }
.kairo-panel[data-scene="castle"] .kairo-mug::after { border-color: #64394b; }

/* Palace light, Mediterranean noon and candlelit fog. */
.kairo-ct-lantern { transform-box: fill-box; transform-origin: 50% 0%; animation: kairo-ct-swing 5.4s ease-in-out infinite alternate; }
.kairo-ct-smoke { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-ct-smoke 5.2s ease-in-out infinite alternate; }
.kairo-ct-glint { position: absolute; width: 5px; height: 5px; opacity: 0; pointer-events: none; background: #ffe8a9; clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%); filter: drop-shadow(0 0 4px #ffd073); animation-name: kairo-ct-glint; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }
.kairo-ct-petal { position: absolute; top: -6%; width: 6px; height: 4px; border-radius: 70% 15% 70% 15%; background: #ffd2bf; box-shadow: 0 0 4px rgba(255, 190, 184, .32); opacity: 0; pointer-events: none; animation-name: kairo-ct-petal; animation-timing-function: linear; animation-iteration-count: infinite; }
.kairo-ct-petal:nth-child(3n) { background: #ffe6c1; }
.kairo-ct-sweep { position: absolute; inset: -30% -20%; pointer-events: none; background: linear-gradient(112deg, transparent 35%, rgba(255, 223, 157, .1) 46%, rgba(255, 244, 207, .19) 50%, transparent 62%); mix-blend-mode: screen; animation: kairo-ct-sweep 11s ease-in-out infinite; }
.kairo-fx-court { background: radial-gradient(ellipse at 50% 16%, rgba(255, 196, 95, .17), transparent 51%), linear-gradient(180deg, transparent 56%, rgba(73, 22, 19, .18)); }

.kairo-vl-smoke { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-vl-smoke 5.8s ease-in-out infinite alternate; }
.kairo-vl-beam { position: absolute; top: -20%; left: 2%; width: 26%; height: 132%; pointer-events: none; transform: rotate(13deg); transform-origin: 50% 0; background: linear-gradient(102deg, transparent 0%, rgba(255, 238, 170, .16) 42%, rgba(255, 247, 204, .31) 55%, transparent 100%); clip-path: polygon(21% 0, 79% 0, 100% 100%, 0 100%); filter: blur(10px); opacity: .45; mix-blend-mode: screen; animation: kairo-vl-beam 7.8s ease-in-out infinite alternate; }
.kairo-vl-beam-b { left: 48%; transform: rotate(7deg) scaleX(1.35); animation-duration: 9.6s; animation-delay: -3.1s; }
.kairo-vl-leaf { position: absolute; top: -8%; width: 6px; height: 4px; border-radius: 75% 10% 75% 10%; background: #b5cf75; opacity: .78; pointer-events: none; animation-name: kairo-vl-leaf; animation-timing-function: linear; animation-iteration-count: infinite; }
.kairo-vl-leaf:nth-child(3n) { background: #dbb860; }
.kairo-vl-leaf:nth-child(4n) { background: #8fb36c; width: 5px; height: 5px; }
.kairo-vl-pollen { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff0a6; box-shadow: 0 0 7px 2px rgba(255, 224, 126, .54); opacity: .55; pointer-events: none; animation: kairo-vl-pollen 6.5s ease-in-out infinite alternate; }
.kairo-fx-villa { background: radial-gradient(ellipse at 18% 4%, rgba(255, 231, 157, .16), transparent 46%), linear-gradient(180deg, transparent 52%, rgba(67, 24, 12, .18)); }

.kairo-cs-star { animation: kairo-twinkle 3.2s ease-in-out infinite alternate; }
.kairo-cs-moon { animation: kairo-glow 7s ease-in-out infinite; }
.kairo-cs-candle-glow { animation: kairo-cs-glow 2.8s ease-in-out infinite alternate; }
.kairo-cs-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-cs-flame 1.15s steps(3, end) infinite alternate; }
.kairo-cs-window { animation: kairo-cs-window 5.4s ease-in-out infinite alternate; }
.kairo-cs-mist { position: absolute; width: 70%; height: 34%; border-radius: 50%; pointer-events: none; filter: blur(22px); background: radial-gradient(ellipse, rgba(139, 183, 200, .19), rgba(108, 83, 143, .08) 52%, transparent 73%); mix-blend-mode: screen; animation: kairo-cs-mist 14s ease-in-out infinite alternate; }
.kairo-cs-mist-a { left: -24%; bottom: 4%; }
.kairo-cs-mist-b { right: -24%; bottom: 13%; animation-duration: 18s; animation-delay: -6s; }
.kairo-cs-wisp { position: absolute; width: 4px; height: 6px; border-radius: 50%; background: #b6f7e1; box-shadow: 0 0 8px 3px rgba(135, 245, 209, .47), 0 0 19px 6px rgba(135, 245, 209, .13); pointer-events: none; animation-name: kairo-cs-wisp; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }
.kairo-cs-batfx { position: absolute; z-index: 2; color: #6c4567; font-size: 13px; line-height: 1; opacity: .73; pointer-events: none; filter: drop-shadow(0 0 5px rgba(255, 115, 158, .38)); animation: kairo-cs-batfx 12s ease-in-out infinite alternate; }
.kairo-cs-batfx-b { font-size: 10px; color: #845775; animation-name: kairo-cs-batfx-back; animation-duration: 15s; }
.kairo-cs-batfx-c { font-size: 15px; color: #583c60; animation-duration: 9.5s; }
.kairo-fx-castle { background: radial-gradient(ellipse at 50% 64%, transparent 0, transparent 48%, rgba(5, 2, 11, .37) 100%); }

/* Working animations for the three new worlds: each courtier, villager and monster actually does something different. */
.kairo-person[data-world="court"] .kairo-court-beads { transform-box: fill-box; transform-origin: 50% 0%; animation: kairo-court-beads 2.8s steps(4, end) infinite alternate; }
.kairo-person[data-world="court"].is-working .kairo-court-beads { animation-duration: .82s; }
.kairo-person[data-world="court"] .kairo-court-hat-wing { transform-box: fill-box; transform-origin: 50% 50%; animation: kairo-court-wings 3.1s steps(2, end) infinite alternate; }
.kairo-person[data-world="court"] .kairo-court-sleeve { transform-box: fill-box; transform-origin: 50% 8%; }
.kairo-person[data-world="court"].is-working .kairo-court-sleeve-r { animation: kairo-court-sleeve-r .48s steps(2, end) infinite alternate; }
.kairo-person[data-world="court"].is-working .kairo-court-sleeve-l { animation: kairo-court-sleeve-l 1.56s steps(2, end) infinite alternate; }
.kairo-person[data-world="court"].is-working .kairo-court-tablet { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-court-tablet .56s steps(2, end) infinite alternate; }
.kairo-person[data-world="court"].is-working[data-kind="court-emperor"] .kairo-court-seal { transform-box: fill-box; transform-origin: 50% 50%; animation: kairo-court-seal .46s steps(2, end) infinite alternate; }
.kairo-person[data-world="court"].is-working[data-kind="court-emperor"] .kairo-court-beads { animation-name: kairo-court-beads-fast; animation-duration: .46s; }
.kairo-person[data-world="court"].is-walking .kairo-court-robe { transform-box: fill-box; transform-origin: 50% 0%; animation: kairo-court-shuffle .3s steps(2, end) infinite alternate; }

.kairo-person[data-world="villa"] .kairo-villa-goblet { transform-box: fill-box; transform-origin: 50% 100%; }
.kairo-person[data-world="villa"].is-working .kairo-villa-goblet { animation: kairo-villa-toast .86s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working .kairo-villa-tablet { transform-box: fill-box; transform-origin: 20% 80%; animation: kairo-villa-write .44s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working .kairo-villa-forearm { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-villa-write .32s steps(2, end) infinite alternate-reverse; }
.kairo-person[data-world="villa"] .kairo-villa-wreath, .kairo-person[data-world="villa"] .kairo-villa-laurel { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-villa-rustle 3.4s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-0"] .kairo-villa-basket,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-0"] .kairo-villa-grape { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-villa-basket .5s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-1"] .kairo-villa-branch,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-1"] .kairo-villa-olive,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-1"] .kairo-villa-olive-fruit { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-villa-branch .72s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-2"] .kairo-villa-pot,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-2"] .kairo-villa-pot-rim,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-2"] .kairo-villa-pot-handle,
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-2"] .kairo-villa-pot-paint { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-villa-pot .42s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-3"] .kairo-villa-bowl { transform-box: fill-box; transform-origin: 50% 50%; animation: kairo-villa-stir .52s steps(2, end) infinite alternate; }
.kairo-person[data-world="villa"].is-working[data-kind="villa-worker-3"] .kairo-villa-ladle { transform-box: fill-box; transform-origin: 30% 75%; animation: kairo-villa-ladle .52s steps(2, end) infinite alternate; }

.kairo-person[data-world="castle"] .kairo-castle-lantern { transform-box: fill-box; transform-origin: 50% 0%; animation: kairo-castle-swing 3.4s steps(4, end) infinite alternate; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-butler"] .kairo-castle-lantern { animation-duration: .86s; }
.kairo-person[data-world="castle"] .kairo-castle-cape { transform-box: fill-box; transform-origin: 50% 0%; animation: kairo-castle-cape 4.1s steps(4, end) infinite alternate; }
.kairo-person[data-world="castle"] .kairo-castle-wing { transform-box: fill-box; animation: kairo-castle-flap 1.9s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"] .kairo-castle-wing-l { transform-origin: 100% 55%; animation-name: kairo-castle-flap-l; }
.kairo-person[data-world="castle"] .kairo-castle-wing-r { transform-origin: 0% 55%; animation-name: kairo-castle-flap-r; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-overseer"] .kairo-castle-wing { animation-duration: .52s; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-overseer"] .kairo-castle-tail { transform-box: fill-box; transform-origin: 100% 20%; animation: kairo-castle-tail .62s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"][data-kind="castle-bat"] .kairo-castle-wing { animation-duration: 1.25s; }
.kairo-person[data-world="castle"][data-kind="castle-bat"].is-working .kairo-castle-wing { animation-duration: .52s; }
.kairo-person[data-world="castle"][data-kind="castle-bat"] .kairo-castle-wing-bone { animation: kairo-castle-flutter 1.25s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"][data-kind="castle-bat"].is-working .kairo-castle-wing-bone { animation-duration: .52s; }
.kairo-person[data-world="castle"] .kairo-castle-ghost-wisp, .kairo-person[data-world="castle"] .kairo-castle-wisp { transform-box: fill-box; transform-origin: center; animation: kairo-castle-wisp 1.9s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-ghost"] .kairo-castle-ghost-body { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-castle-ghost .9s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-ghost"] .kairo-castle-wisp { animation-duration: .68s; }
.kairo-person[data-world="castle"] .kairo-castle-skull { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-castle-skull 3.3s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-skeleton"] .kairo-castle-skull { animation-duration: .46s; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-skeleton"] .kairo-castle-bone-arm { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-castle-rattle .38s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"].is-working[data-kind="castle-imp"] .kairo-castle-pitchfork { transform-box: fill-box; transform-origin: 50% 90%; animation: kairo-castle-jab .48s steps(2, end) infinite alternate; }
.kairo-person[data-world="castle"][data-kind="castle-imp"] .kairo-castle-tail { transform-box: fill-box; transform-origin: 100% 20%; animation: kairo-castle-tail 2.2s steps(2, end) infinite alternate; }

@keyframes kairo-ct-swing { from { transform: rotate(-1.8deg); } to { transform: rotate(1.8deg); } }
@keyframes kairo-ct-smoke { from { opacity: .16; transform: translateY(1px) scaleX(.9); } to { opacity: .56; transform: translateY(-4px) scaleX(1.08); } }
@keyframes kairo-ct-glint { 0%, 70%, 100% { opacity: 0; transform: scale(.3) rotate(0); } 78% { opacity: .95; transform: scale(1) rotate(30deg); } 87% { opacity: .25; transform: scale(.65) rotate(60deg); } }
@keyframes kairo-ct-petal { 0% { opacity: 0; transform: translate3d(0, -18px, 0) rotate(0); } 10% { opacity: .8; } 80% { opacity: .62; } 100% { opacity: 0; transform: translate3d(42px, 650px, 0) rotate(310deg); } }
@keyframes kairo-ct-sweep { 0%, 100% { opacity: 0; transform: translateX(-22%); } 42% { opacity: .9; } 68% { opacity: .5; transform: translateX(22%); } }
@keyframes kairo-vl-smoke { from { opacity: .25; transform: translate(-2px, 2px) scale(.97); } to { opacity: .78; transform: translate(5px, -7px) scale(1.08); } }
@keyframes kairo-vl-beam { from { opacity: .22; } to { opacity: .63; } }
@keyframes kairo-vl-leaf { 0% { opacity: 0; transform: translate3d(0, -20px, 0) rotate(15deg); } 12% { opacity: .8; } 50% { transform: translate3d(37px, 300px, 0) rotate(170deg); } 100% { opacity: 0; transform: translate3d(-22px, 650px, 0) rotate(410deg); } }
@keyframes kairo-vl-pollen { from { opacity: .2; transform: translate(0, 0); } to { opacity: .8; transform: translate(10px, -13px); } }
@keyframes kairo-cs-glow { from { opacity: .42; } to { opacity: .95; } }
@keyframes kairo-cs-flame { from { opacity: .7; transform: scaleY(.84) rotate(-3deg); } to { opacity: 1; transform: scaleY(1.15) rotate(3deg); } }
@keyframes kairo-cs-window { from { opacity: .82; } to { opacity: 1; } }
@keyframes kairo-cs-mist { from { transform: translateX(-7%) scale(1); opacity: .38; } to { transform: translateX(8%) scale(1.1); opacity: .8; } }
@keyframes kairo-cs-wisp { 0%, 100% { transform: translate(0, 0); opacity: .24; } 28% { transform: translate(8px, -12px); opacity: .9; } 55% { transform: translate(-3px, -27px); opacity: .42; } 80% { transform: translate(6px, -39px); opacity: .75; } }
@keyframes kairo-cs-batfx { 0% { transform: translate(-8px, 0) rotate(-5deg); opacity: .38; } 35% { transform: translate(44px, -16px) rotate(5deg); opacity: .85; } 70% { transform: translate(98px, -34px) rotate(-4deg); opacity: .62; } 100% { transform: translate(142px, -10px) rotate(5deg); opacity: .3; } }
@keyframes kairo-cs-batfx-back { 0% { transform: translate(0, 0) rotate(5deg); opacity: .32; } 40% { transform: translate(-48px, -19px) rotate(-5deg); opacity: .8; } 78% { transform: translate(-104px, -42px) rotate(4deg); opacity: .58; } 100% { transform: translate(-152px, -14px) rotate(-4deg); opacity: .25; } }
@keyframes kairo-court-beads { from { transform: rotate(-4deg); } to { transform: rotate(5deg); } }
@keyframes kairo-court-beads-fast { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }
@keyframes kairo-court-wings { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
@keyframes kairo-court-sleeve-r { from { transform: rotate(-4deg) translateY(0); } to { transform: rotate(5deg) translateY(-1.1px); } }
@keyframes kairo-court-sleeve-l { from { transform: rotate(3deg); } to { transform: rotate(-2.5deg); } }
@keyframes kairo-court-tablet { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-1.35px) rotate(3deg); } }
@keyframes kairo-court-seal { from { transform: translateY(0) rotate(0); } to { transform: translateY(1.25px) rotate(-3deg); } }
@keyframes kairo-court-shuffle { from { transform: skewX(2deg); } to { transform: skewX(-2.5deg) translateY(-.6px); } }
@keyframes kairo-villa-toast { from { transform: rotate(-3deg) translateY(0); } to { transform: rotate(12deg) translateY(-1.2px); } }
@keyframes kairo-villa-write { from { transform: rotate(-1.5deg) translate(0, 0); } to { transform: rotate(2.5deg) translate(1px, -.9px); } }
@keyframes kairo-villa-rustle { from { transform: rotate(-1deg); } to { transform: rotate(1.4deg); } }
@keyframes kairo-villa-basket { from { transform: translateY(0) rotate(-3deg); } to { transform: translateY(-1.3px) rotate(4deg); } }
@keyframes kairo-villa-branch { from { transform: rotate(-5deg); } to { transform: rotate(7deg) translateY(-.7px); } }
@keyframes kairo-villa-pot { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-1.3px) rotate(3deg); } }
@keyframes kairo-villa-stir { from { transform: translate(-.5px, 0) rotate(-2deg); } to { transform: translate(.8px, -.5px) rotate(2deg); } }
@keyframes kairo-villa-ladle { from { transform: rotate(-8deg) translateY(0); } to { transform: rotate(10deg) translateY(-1px); } }
@keyframes kairo-castle-swing { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
@keyframes kairo-castle-cape { from { transform: skewX(-2deg); } to { transform: skewX(3deg); } }
@keyframes kairo-castle-flap-l { from { transform: rotate(3deg); } to { transform: rotate(-13deg); } }
@keyframes kairo-castle-flap-r { from { transform: rotate(-3deg); } to { transform: rotate(13deg); } }
@keyframes kairo-castle-tail { from { transform: rotate(-5deg); } to { transform: rotate(8deg); } }
@keyframes kairo-castle-flutter { from { transform: translateY(0); } to { transform: translateY(-1.2px); } }
@keyframes kairo-castle-wisp { from { transform: translateY(0) scale(.8); opacity: .45; } to { transform: translateY(-4px) scale(1.15); opacity: 1; } }
@keyframes kairo-castle-ghost { from { transform: translateY(0) skewX(-2deg); } to { transform: translateY(-1.9px) skewX(3deg); } }
@keyframes kairo-castle-skull { from { transform: rotate(-3deg); } to { transform: rotate(3.5deg); } }
@keyframes kairo-castle-rattle { from { transform: rotate(-5deg) translateY(0); } to { transform: rotate(8deg) translateY(-1.3px); } }
@keyframes kairo-castle-jab { from { transform: translateY(0) rotate(0); } to { transform: translateY(-1.4px) rotate(5deg); } }

@media (max-width: 560px) {
  .kairo-panel[data-scene="court"] .kairo-org:not(.is-single), .kairo-panel[data-scene="castle"] .kairo-org:not(.is-single), .kairo-panel[data-scene="villa"] .kairo-org:not(.is-single) { column-count: 1; }
  .kairo-panel[data-scene="court"] .kairo-root-zone { left: 22%; right: 22%; }
  .kairo-panel[data-scene="villa"] .kairo-root-zone { width: 36%; right: 1%; }
  .kairo-panel[data-scene="villa"] .kairo-agents-zone { right: 38%; left: 1%; }
  .kairo-panel[data-scene="castle"] .kairo-root-zone { left: 27%; right: 27%; }
}

/* Flying particles and far-off lights belong to the three new worlds. */
.kairo-cyb-star { animation: kairo-twinkle 2.8s ease-in-out infinite alternate; }
.kairo-cyb-sun { animation: kairo-glow 6s ease-in-out infinite; }
.kairo-cyb-neon { filter: drop-shadow(0 0 3px rgba(255, 93, 212, .9)); animation: kairo-cyb-breathe 4.6s ease-in-out infinite alternate; }
.kairo-cyb-neon-b { filter: drop-shadow(0 0 3px rgba(77, 244, 239, .9)); animation-delay: -2.1s; }
.kairo-cyb-board { filter: drop-shadow(0 0 5px rgba(255, 93, 212, .5)); }
.kairo-cyb-title { animation: kairo-cyb-title 5.2s steps(1, end) infinite; }
.kairo-cyb-craft { animation: kairo-cyb-fly 8s ease-in-out infinite alternate; }
.kairo-cyb-rail { stroke-dashoffset: 0; animation: kairo-cyb-dash 2.2s linear infinite; }
.kairo-cyb-ring { transform-box: fill-box; transform-origin: center; animation: kairo-clock 28s linear infinite reverse; }
.kairo-cyb-pad { filter: drop-shadow(0 0 8px rgba(255, 92, 212, .4)); }
.kairo-cyb-drop { position: absolute; top: -22%; width: 1.5px; background: linear-gradient(180deg, transparent, #9bfaff 38%, #d5fdff 88%, transparent); border-radius: 2px; animation-name: kairo-cyb-rain; animation-timing-function: linear; animation-iteration-count: infinite; transform: rotate(5deg); will-change: transform; }
.kairo-cyb-scan { position: absolute; left: 0; right: 0; top: -26%; height: 24%; background: linear-gradient(180deg, transparent, rgba(84, 242, 238, .075) 48%, rgba(255, 110, 218, .08) 55%, transparent); mix-blend-mode: screen; animation: kairo-cyb-scan 10s linear infinite; }
.kairo-cyb-orb { position: absolute; width: 180px; height: 180px; border-radius: 50%; filter: blur(26px); pointer-events: none; opacity: .2; mix-blend-mode: screen; animation: kairo-cyb-orb 8s ease-in-out infinite alternate; }
.kairo-cyb-orb-0 { left: -40px; top: 12%; background: #ff4dce; }
.kairo-cyb-orb-1 { right: -30px; top: 44%; background: #4bf4ef; animation-delay: -3s; }
.kairo-cyb-orb-2 { left: 32%; bottom: -6%; background: #9d48ff; animation-delay: -5.5s; width: 220px; height: 130px; }
.kairo-cyb-orb-3 { right: 22%; top: -6%; background: #ff8f4f; opacity: .12; animation-delay: -1.8s; }

.kairo-sea-wave { animation: kairo-sea-wave 5.5s ease-in-out infinite alternate; }
.kairo-sea-coral { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-sea-coral 5.2s ease-in-out infinite alternate; }
.kairo-sea-kelp { transform-box: fill-box; transform-origin: 50% 100%; animation: kairo-sea-kelp 5.8s ease-in-out infinite alternate; }
.kairo-sea-caustic { animation: kairo-sea-caustic 5.8s ease-in-out infinite alternate; }
.kairo-sea-fixed-bubble { animation: kairo-sea-fixed-bubble 4.4s ease-in-out infinite alternate; }
.kairo-sea-whale { animation: kairo-sea-whale 52s linear infinite; will-change: transform; }
.kairo-sea-fish { animation: kairo-sea-fish 3.7s ease-in-out infinite alternate; }
.kairo-sea-jelly { animation: kairo-sea-jelly 5.4s ease-in-out infinite alternate; }
.kairo-sea-puffer { animation: kairo-sea-puffer 3.6s ease-in-out infinite alternate; }
.kairo-sea-band { position: absolute; top: -12%; width: 46%; height: 94%; pointer-events: none; filter: blur(11px); opacity: .44; mix-blend-mode: screen; background: linear-gradient(169deg, transparent 10%, rgba(195, 255, 244, .44) 43%, rgba(175, 252, 241, .12) 73%, transparent); clip-path: polygon(34% 0, 72% 0, 100% 100%, 0 100%); transform-origin: 50% 0; animation: kairo-sea-band 8s ease-in-out infinite alternate; }
.kairo-sea-band-a { left: 4%; }
.kairo-sea-band-b { left: 43%; opacity: .27; animation-delay: -3.8s; animation-duration: 10s; transform: rotate(5deg); }
.kairo-sea-bubble { position: absolute; border: 1.5px solid rgba(223, 255, 251, .7); border-radius: 50%; background: radial-gradient(circle at 30% 28%, rgba(255, 255, 255, .75) 0 14%, rgba(190, 252, 246, .15) 28%, transparent 62%); box-shadow: inset 0 0 5px rgba(215, 255, 249, .24); animation: kairo-sea-rise linear infinite; will-change: transform; }
.kairo-sea-plankton { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #dcfff8; box-shadow: 0 0 8px 2px rgba(173, 255, 240, .52); opacity: .5; animation: kairo-sea-plankton 7s ease-in-out infinite alternate; }
.kairo-fx-ocean { background: linear-gradient(180deg, rgba(157, 250, 239, .06), transparent 24%, rgba(2, 31, 61, .14) 100%); }

.kairo-spc-star { animation: kairo-twinkle 3.2s ease-in-out infinite alternate; }
.kairo-spc-orbit { transform-box: fill-box; transform-origin: center; animation: kairo-spc-orbit 44s linear infinite; }
.kairo-spc-probe { animation: kairo-spc-probe 6.8s ease-in-out infinite alternate; }
.kairo-spc-pad { filter: drop-shadow(0 0 7px rgba(255, 207, 124, .27)); }
.kairo-spc-shoot { position: absolute; width: 74px; height: 1.5px; border-radius: 2px; background: linear-gradient(90deg, transparent, rgba(194, 239, 255, .9) 70%, #ffffff); opacity: 0; filter: drop-shadow(0 0 3px rgba(162, 231, 255, .9)); transform: rotate(-32deg); transform-origin: right center; animation-name: kairo-spc-shoot; animation-timing-function: ease-in; animation-iteration-count: infinite; }
.kairo-spc-mote { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #ffe4aa; box-shadow: 0 0 7px 2px rgba(255, 212, 131, .5); opacity: .5; animation: kairo-spc-mote 7s ease-in-out infinite alternate; }
.kairo-fx-space { background: radial-gradient(ellipse at 47% 30%, rgba(82, 135, 228, .08), transparent 50%, rgba(3, 5, 18, .24) 100%); }

@keyframes kairo-cyb-breathe { from { opacity: .68; } to { opacity: 1; } }
@keyframes kairo-cyb-title { 0%, 91%, 100% { opacity: 1; } 92% { opacity: .45; } 94% { opacity: .9; } 96% { opacity: .52; } 98% { opacity: 1; } }
@keyframes kairo-cyb-fly { from { transform: translate(-17px, 0); } to { transform: translate(24px, -6px); } }
@keyframes kairo-cyb-dash { to { stroke-dashoffset: -52; } }
@keyframes kairo-cyb-rain { from { transform: translate3d(0, 18vh, 0) rotate(5deg); } to { transform: translate3d(-38px, 121vh, 0) rotate(5deg); } }
@keyframes kairo-cyb-scan { from { transform: translateY(0); } to { transform: translateY(540%); } }
@keyframes kairo-cyb-orb { from { transform: scale(.93) translateY(0); opacity: .14; } to { transform: scale(1.06) translateY(-9px); opacity: .27; } }
@keyframes kairo-sea-wave { from { transform: translateX(-7px); opacity: .42; } to { transform: translateX(8px); opacity: .72; } }
@keyframes kairo-sea-coral { from { transform: rotate(-1.2deg); } to { transform: rotate(1.6deg); } }
@keyframes kairo-sea-kelp { from { transform: skewX(-3deg) rotate(-1.4deg); } to { transform: skewX(4deg) rotate(2.2deg); } }
@keyframes kairo-sea-caustic { from { opacity: .14; transform: translateX(-3px); } to { opacity: .35; transform: translateX(4px); } }
@keyframes kairo-sea-fixed-bubble { from { transform: translateY(0); opacity: .3; } to { transform: translateY(-7px); opacity: .8; } }
@keyframes kairo-sea-whale { from { transform: translateX(-180px); } to { transform: translateX(780px); } }
@keyframes kairo-sea-fish { from { transform: translate(0, 0) rotate(-2deg); } to { transform: translate(8px, -6px) rotate(2deg); } }
@keyframes kairo-sea-jelly { from { transform: translateY(-5px) rotate(-2deg); } to { transform: translateY(7px) rotate(2deg); } }
@keyframes kairo-sea-puffer { from { transform: translateY(-4px); } to { transform: translateY(5px); } }
@keyframes kairo-sea-band { from { transform: rotate(-3deg) translateX(-10px); opacity: .28; } to { transform: rotate(4deg) translateX(13px); opacity: .56; } }
@keyframes kairo-sea-rise { 0% { transform: translate3d(0, 0, 0) scale(.8); opacity: 0; } 15% { opacity: .7; } 80% { opacity: .55; } 100% { transform: translate3d(var(--kairo-drift, 12px), -560px, 0) scale(1.1); opacity: 0; } }
@keyframes kairo-sea-plankton { from { transform: translate(0, 0); opacity: .22; } to { transform: translate(5px, -8px); opacity: .7; } }
@keyframes kairo-spc-orbit { to { transform: rotate(360deg); } }
@keyframes kairo-spc-probe { from { transform: translate(0, 0) rotate(-2deg); } to { transform: translate(7px, -6px) rotate(3deg); } }
@keyframes kairo-spc-shoot { 0%, 72% { opacity: 0; transform: translate(0, 0) rotate(-32deg) scaleX(.3); } 74% { opacity: .95; transform: translate(0, 0) rotate(-32deg) scaleX(1); } 82% { opacity: 0; transform: translate(-150px, 94px) rotate(-32deg) scaleX(.8); } 100% { opacity: 0; transform: translate(-150px, 94px) rotate(-32deg) scaleX(.8); } }
@keyframes kairo-spc-mote { from { transform: translate(0, 0); opacity: .24; } to { transform: translate(7px, -10px); opacity: .62; } }
@keyframes kairo-cyber-scanline { from { fill-opacity: .16; } to { fill-opacity: .36; } }
@keyframes kairo-cyber-signal { 0%, 100% { opacity: 1; } 50% { opacity: .46; } }
@keyframes kairo-ocean-tail { from { transform: rotate(-6deg) translateX(-.4px); } to { transform: rotate(6deg) translateX(.4px); } }
@keyframes kairo-ocean-fin { from { transform: rotate(-5deg) translateY(.2px); } to { transform: rotate(5deg) translateY(-.6px); } }
@keyframes kairo-ocean-bubble { 0%, 100% { transform: translateY(0); opacity: .5; } 50% { transform: translateY(-1.3px); opacity: .95; } }
@keyframes kairo-space-flame { from { opacity: .48; transform: scaleY(.7); } to { opacity: 1; transform: scaleY(1.18); } }
@keyframes kairo-space-hum { 0%, 100% { stroke-opacity: .92; fill-opacity: .07; } 50% { stroke-opacity: 1; fill-opacity: .18; } }
@keyframes kairo-space-signal { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }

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
  .kairo-usage-top { grid-template-columns: 1fr; }
  .kairo-usage-modal { height: 100%; }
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
  .kairo-usage-body { padding: 8px 8px 12px; gap: 7px; }
  .kairo-usage-head-badge { width: 34px; height: 34px; font-size: 19px; }
  .kairo-usage-summary { padding: 8px 9px; }
  .kairo-usage-big-tokens strong { font-size: 26px; }
  .kairo-usage-big-cost strong { font-size: 21px; }
  .kairo-usage-window-legends { grid-template-columns: 1fr; gap: 5px; }
  .kairo-usage-rate-grid { grid-template-columns: 1fr; gap: 6px; }
  .kairo-usage-avatar { width: 24px; }
  .kairo-usage-avatar .kairo-person-wrap { flex: 0 0 auto; transform: scale(.86); transform-origin: bottom center; }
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
      return h('button', { type: 'button', className: 'kairo-pill', onClick: onOpen, title: t('openOffice'), 'aria-label': t('openOffice'), 'data-scene': normalizeScene(s.scene || 'studio') },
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

    function UsageModal({ usage: rawUsage, agents, pricing, peakNow, t, onClose, onPick, scene = 'studio' }) {
      const closeRef = useRef(onClose);
      closeRef.current = onClose;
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
      const usage = normalizeUsageView(rawUsage);
      const world = normalizeScene(scene || 'studio');
      const totals = usage.totals;
      const ranked = (Array.isArray(agents) ? agents : []).map((agent, index) => ({
        agent, index, usage: normalizeUsageView(agent.usage),
      })).sort((a, b) => (b.usage.costCny - a.usage.costCny)
        || (b.usage.totals.totalTokens - a.usage.totals.totalTokens)
        || ((a.agent.isRoot ? 0 : 1) - (b.agent.isRoot ? 0 : 1))
        || (a.index - b.index));
      const maxTokens = ranked.reduce((m, entry) => Math.max(m, entry.usage.totals.totalTokens), 0);
      const totalTokens = totals.totalTokens;
      const peakTokens = usage.peak.tokens.totalTokens;
      const offPeakTokens = usage.offPeak.tokens.totalTokens;
      const splitTotal = peakTokens + offPeakTokens;
      const peakWidth = splitTotal > 0 ? Math.max(0, Math.min(100, peakTokens / splitTotal * 100)) : 0;
      const breakdown = [
        ['usageInput', totals.inputTokens, ''],
        ['usageCacheRead', totals.cacheReadTokens, ''],
        ['usageCacheWrite', totals.cacheWriteTokens, ''],
        ['usageOutput', totals.outputTokens, totals.reasoningTokens > 0 ? t('usageReasoning') + ' ' + compactTokens(totals.reasoningTokens) : ''],
      ];
      const models = pricing && Array.isArray(pricing.models) ? pricing.models : [];
      const asOf = pricing && pricing.asOf ? String(pricing.asOf) : '';
      const peakRate = (rates, key) => {
        const value = rates && Number(rates[key]);
        return Number.isFinite(value) ? value.toFixed(2) : '—';
      };
      const windowLegend = (key, window) => h('div', { className: 'kairo-usage-window-legend is-' + key },
        h('span', { className: 'kairo-usage-window-dot', 'aria-hidden': 'true' }),
        h('div', { className: 'kairo-usage-window-copy' },
          h('b', null, t(key === 'peak' ? 'usagePeak' : 'usageOffPeak')),
          h('small', null, t('usageCalls', { n: exactTokens(window.requests) }) + ' · ' + exactTokens(window.tokens.totalTokens) + ' ' + t('usageTokens'))
        ),
        h('strong', { className: 'kairo-usage-window-cost', title: formatCny(window.costCny, true) }, '≈ ' + formatCny(window.costCny))
      );
      const unpricedGroups = usage.groups.filter((group) => !group.priced && (group.requests > 0 || group.totals.totalTokens > 0));

      return h('div', {
        className: 'kairo-journal-layer kairo-usage-layer',
        onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      },
        h('section', {
          className: 'kairo-journal kairo-usage-modal', role: 'dialog', 'aria-modal': 'true',
          'aria-label': t('usageModalTitle'), 'data-kairo-usage': 'dashboard',
        },
          h('header', { className: 'kairo-journal-head kairo-usage-head' },
            h('span', { className: 'kairo-usage-head-badge', 'aria-hidden': 'true' }, '📊'),
            h('div', { className: 'kairo-journal-heading' },
              h('h2', null, t('usageModalTitle')),
              h('p', { className: 'kairo-journal-role' }, t('usageModalSubtitle'))
            ),
            h('div', { className: 'kairo-journal-head-actions' },
              h('button', {
                type: 'button', autoFocus: true, className: 'kairo-journal-icon-btn is-close', 'data-kairo-action': 'usage-close',
                onClick: onClose, title: t('usageClose'), 'aria-label': t('usageClose'),
              }, '×')
            )
          ),
          h('div', { className: 'kairo-journal-body kairo-usage-body', 'data-kairo-usage-body': 'scroll' },
            h('div', { className: 'kairo-usage-top' },
              h('section', { className: 'kairo-usage-summary' + (usageHasData(usage) ? '' : ' is-empty') },
                h('div', { className: 'kairo-usage-summary-head' },
                  h('span', { className: 'kairo-usage-kicker' }, '🪙 ' + t('usageTotal')),
                  h('span', { className: 'kairo-usage-window-pill ' + (peakNow ? 'is-peak' : 'is-off') },
                    (peakNow ? '☀️ ' : '🌙 ') + t(peakNow ? 'usageCurrentPeak' : 'usageCurrentOffPeak')
                  )
                ),
                h('div', { className: 'kairo-usage-big-tokens', title: exactTokens(totalTokens) + ' ' + t('usageTokens') },
                  h('strong', null, compactTokens(totalTokens)), h('span', null, t('usageTokens'))
                ),
                h('div', { className: 'kairo-usage-big-cost', title: t('usageEstimate') + ' · ' + formatCny(usage.costCny, true) },
                  h('span', { className: 'kairo-usage-est-label' }, t('usageEstimate')),
                  h('strong', null, '≈ ' + formatCny(usage.costCny))
                ),
                h('div', { className: 'kairo-usage-total-sub' },
                  t('usageTotalOf') + ' · ' + t('usageCalls', { n: exactTokens(usage.requests) })
                ),
                usageHasData(usage)
                  ? h('div', { className: 'kairo-usage-breakdown' },
                      breakdown.map(([key, value, extra]) => h('div', { key, className: 'kairo-usage-stat' },
                        h('span', null, t(key)),
                        h('strong', { title: exactTokens(value) }, compactTokens(value)),
                        extra ? h('small', null, extra) : null
                      ))
                    )
                  : h('p', { className: 'kairo-usage-empty-note' }, t('usageNoDataHint')),
                usage.unpricedTokens > 0
                  ? h('div', { className: 'kairo-usage-unpriced-note' }, '⚠ ' + t('usageUnpriced', { n: exactTokens(usage.unpricedTokens) }))
                  : null,
                usage.updatedAt ? h('div', { className: 'kairo-usage-updated' }, '🕒 ' + t('usageTime') + ' ' + clockLabel(usage.updatedAt)) : null
              ),
              h('section', { className: 'kairo-usage-ranking-card' },
                h('div', { className: 'kairo-usage-section-head' },
                  h('h3', null, '🏆 ' + t('usageByAgent')),
                  h('span', null, t('usageByAgentHint'))
                ),
                ranked.length
                  ? h('div', { className: 'kairo-usage-rows' },
                      ranked.map((entry, index) => {
                        const agent = entry.agent;
                        const own = entry.usage;
                        const ownTokens = own.totals.totalTokens;
                        const share = maxTokens > 0 ? Math.max(2, Math.round(ownTokens / maxTokens * 100)) : 0;
                        const name = displayName(agent, t);
                        return h('button', {
                          key: agent.id, type: 'button', className: 'kairo-usage-row' + (agent.isRoot ? ' is-root' : ''),
                          'data-agent-id': agent.id, onClick: () => onPick && onPick(agent.id),
                          title: t('usageClickAgent', { name }),
                        },
                          h('span', { className: 'kairo-usage-rank ' + (index < 3 ? 'is-top is-top-' + (index + 1) : '') }, String(index + 1)),
                          h('span', { className: 'kairo-usage-avatar', 'aria-hidden': 'true' },
                            h(PixelPerson, {
                              variant: agent.colorIndex || 0, state: agent.status === 'running' ? 'working' : 'idle',
                              isRoot: !!agent.isRoot, scene: world, depth: agent.orgDepth || 1, reports: agent.childCount || 0,
                            })
                          ),
                          h('span', { className: 'kairo-usage-row-name' },
                            h('strong', null, name),
                            h('small', null, displayRole(agent, world, t))
                          ),
                          h('span', { className: 'kairo-usage-row-tokens', title: exactTokens(ownTokens) + ' ' + t('usageTokens') },
                            h('b', null, compactTokens(ownTokens)),
                            h('small', null, t('usageCalls', { n: exactTokens(own.requests) }))
                          ),
                          h('span', { className: 'kairo-usage-row-cost', title: t('usageEstimate') + ' ' + formatCny(own.costCny, true) },
                            h('b', null, '≈ ' + formatCny(own.costCny)),
                            own.unpricedTokens > 0 ? h('small', null, '⚠ ' + compactTokens(own.unpricedTokens)) : null
                          ),
                          h('span', { className: 'kairo-usage-row-bar', 'aria-hidden': 'true' },
                            h('i', { style: { width: share + '%' } })
                          )
                        );
                      })
                    )
                  : h('p', { className: 'kairo-usage-empty-note' }, t('usageNoData'))
              )
            ),
            h('section', { className: 'kairo-usage-panel kairo-usage-windows' },
              h('div', { className: 'kairo-usage-section-head' },
                h('h3', null, '🏔 ' + t('usageSplitTitle')),
                h('span', null, '☀️ ' + t('usagePeak') + ' / 🌙 ' + t('usageOffPeak'))
              ),
              h('div', { className: 'kairo-usage-split-bar', role: 'img', 'aria-label': t('usageSplitTitle') + ': ' + Math.round(peakWidth) + '% / ' + Math.round(100 - peakWidth) + '%' },
                h('i', { className: 'is-peak', style: { width: peakWidth + '%' } }),
                h('i', { className: 'is-off', style: { width: (splitTotal > 0 ? 100 - peakWidth : 0) + '%' } })
              ),
              h('div', { className: 'kairo-usage-window-legends' },
                windowLegend('peak', usage.peak),
                windowLegend('off', usage.offPeak)
              )
            ),
            h('section', { className: 'kairo-usage-panel kairo-usage-rates' },
              h('div', { className: 'kairo-usage-section-head' },
                h('h3', null, '🧾 ' + t('usageRates')),
                h('span', null, models.length && asOf ? t('usageRatesHint', { d: asOf }) : t('usageNoPricing'))
              ),
              models.length
                ? h('div', { className: 'kairo-usage-rate-grid' },
                    models.map((model) => {
                      const group = usage.groups.find((item) => item.id === model.id);
                      return h('div', { key: model.id, className: 'kairo-usage-rate-card' },
                        h('div', { className: 'kairo-usage-rate-title' },
                          h('b', null, model.label || model.id),
                          group && group.requests > 0
                            ? h('span', null, compactTokens(group.totals.totalTokens) + ' ' + t('usageTokens') + ' · ≈ ' + formatCny(group.costCny, true))
                            : null
                        ),
                        h('div', { className: 'kairo-usage-rate-table' },
                          h('div', { className: 'kairo-usage-rate-row kairo-usage-rate-head' },
                            h('span', null, t('usagePeak') + ' / ' + t('usageOffPeak')),
                            h('span', null, t('usageRateHit')),
                            h('span', null, t('usageRateMiss')),
                            h('span', null, t('usageRateOut'))
                          ),
                          ['peak', 'offPeak'].map((window) => h('div', { key: window, className: 'kairo-usage-rate-row' },
                            h('b', null, t(window === 'peak' ? 'usagePeak' : 'usageOffPeak')),
                            h('span', null, peakRate(model.rates && model.rates[window], 'cacheHit')),
                            h('span', null, peakRate(model.rates && model.rates[window], 'cacheMiss')),
                            h('span', null, peakRate(model.rates && model.rates[window], 'output'))
                          ))
                        )
                      );
                    })
                  )
                : null,
              unpricedGroups.length
                ? h('div', { className: 'kairo-usage-unpriced-note' },
                    '⚠ ' + unpricedGroups.map((group) => (group.label || group.id || t('usageUnknownModel')) + ' · ' + exactTokens(group.totals.totalTokens) + ' ' + t('usageTokens')).join('；')
                  )
                : null,
              h('p', { className: 'kairo-usage-rule' }, '☀️🌙 ' + t('usagePeakRule')),
              h('p', { className: 'kairo-usage-foot' }, t('usageFoot'))
            )
          )
        )
      );
    }

    function JournalModal({ history, agent, byId, t, onClose, onRetry, onRefresh, scene = 'studio' }) {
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
      const world = normalizeScene(scene || 'studio');
      const form = worldForm(agent.colorIndex || 0, world, t, agent);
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
              h(PixelPerson, { variant: agent.colorIndex || 0, state: agent.status === 'running' ? 'working' : 'idle', isRoot: !!agent.isRoot, scene: world, depth: agent.orgDepth || 1, reports: agent.childCount || 0 })
            ),
            h('div', { className: 'kairo-journal-heading' },
              h('h2', null, '📒 ' + t('journalFor', { name: displayName(agent, t) })),
              h('p', { className: 'kairo-journal-role' },
                displayRole(agent, world, t),
                form ? h('span', { className: 'kairo-journal-form' }, form) : null,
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
      const [usageOpen, setUsageOpen] = useState(false);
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
      useEffect(() => { if (!s.open) { setTip(null); setHoveredId(null); setUsageOpen(false); } }, [s.open]);
      useEffect(() => { setTip(null); setHoveredId(null); setUsageOpen(false); }, [s.rootId]);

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
      const openUsage = () => {
        setTip(null); setHoveredId(null);
        setUsageOpen(true);
      };
      const pickFromUsage = (id) => {
        if (!rootNode) return;
        bus.selectAgent(!id || id === rootNode.id ? null : id);
        setUsageOpen(false);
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
      const sceneKey = normalizeScene(s.scene || 'studio');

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
              h(Backdrop, { scene: sceneKey }),
              h(SceneFx, { scene: sceneKey }),
              h('div', { className: 'kairo-root-zone' },
                h(Worker, {
                  key: rootNode.id, node: rootNode, isRoot: true,
                  selected: s.selectedId === rootNode.id, hovered: hoveredId === rootNode.id,
                  transient: rootTransient, flash: rootFlash,
                  registerRef, onSelect: chooseAgent, onHoverAgent: setHoveredId,
                  onLeaveAgent: leaveAgent, onShowTip: showTip, onHideTip: hideTip, onOpenHistory: openJournal, t, scene: sceneKey,
                })
              ),
              h('div', { className: 'kairo-agents-zone' },
                forest.length
                  ? h('div', { className: orgClass },
                      h('div', { className: 'kairo-org-head' },
                        h('b', null, SCENE_ORG_ICON[sceneKey] + ' ' + t('orgTitle')),
                        h('span', { className: 'kairo-org-legend' }, orgLegend)
                      ),
                      forest.map((entry) => h(TeamBranch, {
                        key: entry.node.id, entry, byId, t,
                        selectedId: s.selectedId, hoveredId, transients: s.transients, flash: s.flash,
                        registerRef, onSelect: chooseAgent, onHoverAgent: setHoveredId,
                        onLeaveAgent: leaveAgent, onShowTip: showTip, onHideTip: hideTip, onOpenHistory: openJournal,
                        scene: sceneKey,
                      }))
                    )
                  : h('div', { className: 'kairo-recruit-empty' },
                      h('span', { className: 'kairo-recruit-face', 'aria-hidden': 'true' }, emptyIsFiltered ? '☕' : '📮'),
                      h('b', null, emptyIsFiltered ? t('noneWorking') : t('recruitEmpty')),
                      h('small', null, emptyIsFiltered ? t('idleHiddenHint') : t('recruitHint'))
                    )
              ),
              showCourier ? h(Courier, { key: move.token, move, t, paused: s.paused, scene: sceneKey }) : null
            )
          ),
          h(Dossier, {
            node: viewNode, snapshot: snap, agents, byId, nameOf, t, now,
            onBack: () => bus.selectAgent(null), pinned: !!(s.selectedId && s.selectedId === viewNode.id),
            onPin: (id) => bus.selectAgent(!id || id === rootNode.id ? null : id),
            onOpenHistory: openJournal, onOpenUsage: openUsage, scene: sceneKey,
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
            h('span', { className: 'kairo-scene-glyph', 'aria-hidden': 'true' }, SCENE_GLYPH[sceneKey]),
            h('select', {
              className: 'kairo-scene-select', 'aria-label': t('journalScene'), title: t('journalScene'),
              value: sceneKey, 'data-kairo-scene': sceneKey,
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
          'data-scene': sceneKey, 'data-mode': s.mode || 'follow',
        },
          titlebar,
          h('div', { className: 'kairo-body' },
            s.paused ? h('div', { className: 'kairo-paused-banner' }, '☕ ' + t('pausedBanner')) : null,
            sceneContent
          ),
          ticker,
          toolbar,
          journalOpen && !usageOpen ? h(JournalModal, {
            history: s.history, agent: byId(s.history.agentId), byId, t, scene: sceneKey,
            onClose: () => bus.closeHistory(), onRetry: () => bus.refreshHistory(), onRefresh: () => bus.refreshHistory(),
          }) : null
          ,usageOpen && snap && rootNode ? h(UsageModal, {
            usage: snap.usage, agents, pricing: snap.pricing, peakNow: !!snap.peakNow, t, scene: sceneKey,
            onClose: () => setUsageOpen(false), onPick: pickFromUsage,
          }) : null
        ),
        tipNode && !journalOpen && !usageOpen ? h(HoverCard, { tip, node: tipNode, snapshot: snap, byId, nameOf, t, vw, vh, scene: sceneKey }) : null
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
