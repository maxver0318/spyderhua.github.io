// Workshop "speak your own website", shared by site_design.html#workshop and the slides in dev_flow_talk.html.
// Edit the steps, prompts and speech demo here and both the web page and the slide deck change together.
// Needs prompt-ui.js (promptBlock) and the page's .walk / .mover / .fzone / .spark CSS.
// Step 3, one entry per tool: a card each on the slide, a bullet each on the web page.
const WORKSHOP_TOOLS = [
    { icon: '🤖', zh: ['安裝 Claude', '到 claude.com/download 下載桌面版，安裝後登入你的 Claude 帳號'],
        en: ['Install Claude', 'Get the desktop app at claude.com/download, install it and sign in to your Claude account'] },
    { icon: '🌿', zh: ['安裝 Git', 'Mac：打開「終端機」輸入 xcode-select --install；Windows：到 git-scm.com 下載安裝檔，一直按下一步'],
        en: ['Install Git', 'Mac: open Terminal and run xcode-select --install. Windows: get the installer at git-scm.com and keep clicking Next'] },
    { icon: '🐙', zh: ['安裝 GitHub CLI', '到 cli.github.com 下載安裝檔，裝好後重新打開終端機'],
        en: ['Install GitHub CLI', 'Get the installer at cli.github.com, then reopen your terminal'] },
    { icon: '🔑', zh: ['登入你的 GitHub 帳號', '在終端機輸入 gh auth login，選 GitHub.com → HTTPS → Yes → 用瀏覽器登入，貼上畫面給你的驗證碼'],
        en: ['Log in to your GitHub account', 'Run gh auth login in the terminal, choose GitHub.com → HTTPS → Yes → log in with a web browser, then paste the code it shows you'] }
];
const WORKSHOP = {
    prep: [
        { icon: '💻', zh: '一台電腦（Mac 或 Windows）', en: 'A computer (Mac or Windows)' },
        { icon: '✉️', zh: '一個 Email', en: 'An email address' },
        { icon: '🤖', zh: 'Claude 帳號（免費版可手動上傳；付費方案能讓 Claude 幫你開 PR）', en: 'A Claude account (free: upload by hand; paid: Claude can open PRs for you)' },
        { icon: '🎙️', zh: 'Typeless（或手機內建的語音輸入）', en: "Typeless (or your phone's built-in voice typing)" }
    ],
    steps: [
        { icon: '🪪', min: 5, zh: ['建立 GitHub 帳號', 'GitHub 是放網站檔案的地方，也會免費幫你把它變成網站。', ['到 github.com/signup，用 Email 註冊並完成驗證', '帳號名稱會變成網址的一部分：帳號 joe → joe.github.io', '建議用英文小寫、好記的名字']],
            en: ['Create a GitHub account', 'GitHub stores your site files and turns them into a website for free.', ['Sign up at github.com/signup with your email and verify it', 'Your username becomes part of the URL: joe → joe.github.io', 'Pick something short, lowercase and easy to remember']], short: { zh: '帳號', en: 'Account' } },
        { icon: '📁', min: 3, zh: ['建立網站的 repo', 'repo 就是一個專案資料夾，名稱要一字不差。', ['右上角「＋」→ New repository', 'Repository name 填：你的帳號.github.io', '選 Public，勾選 Add a README file → Create repository']],
            en: ['Create the site repo', 'A repo is a project folder, and the name must match exactly.', ['Top right "+" → New repository', 'Repository name: yourname.github.io', 'Choose Public, tick Add a README file → Create repository']], code: '你的帳號.github.io', codeEn: 'yourname.github.io', short: { zh: 'repo', en: 'Repo' } },
        { icon: '🧰', min: 10, zh: ['安裝工具並登入', '裝好這三個工具、登入 GitHub，Claude 就能幫你開 PR、更新網站。只做一次就好。', WORKSHOP_TOOLS.map(tool => tool.zh.join('：'))],
            en: ['Install the tools and log in', 'With these three tools and a GitHub login, Claude can open PRs and update your site for you. You only do this once.', WORKSHOP_TOOLS.map(tool => tool.en.join(': '))], short: { zh: '安裝', en: 'Install' } },
        { icon: '🎙️', min: 10, speak: true, zh: ['用說的描述你的網站', '這一步不要打字：打開 Claude，按下 Typeless，用自己的話把網站說出來。', ['打開剛裝好的 Claude 桌面版，切到 Code 分頁（免費版用一般對話）', '照下方「說出你的網站」的五個重點講，不用逐字照唸；最重要的是你的點子', 'Claude 會做出一個 index.html 並開 PR，不滿意就再說一次']],
            en: ['Describe your site out loud', "Don't type this one: open Claude, start Typeless and say what you want in your own words.", ['Open the Claude desktop app you just installed and switch to the Code tab (on the free plan, use a normal chat)', 'Cover the five points in "Speak your site" below, no need to read it word for word; your idea matters most', 'Claude builds an index.html and opens a PR; not happy? Just say it again']], short: { zh: '用說的', en: 'Speak' } },
        { icon: '🔍', min: 5, zh: ['審查 PR，放上 GitHub', 'Claude 會開一個 PR，你看過、核可之後才會上線。', ['打開 Claude 給你的 PR 連結，看異動說明和前後截圖', '沒問題就回覆 Claude「核可」，Claude 會 merge；有問題就直接說要改哪裡', '免費版不能開 PR：repo 頁面 Add file → Upload files，把 index.html 拖進去 → Commit changes']],
            en: ['Review the PR and publish', 'Claude opens a PR, and nothing goes live until you approve it.', ['Open the PR link from Claude and check the description and before/after screenshots', 'Looks good? Reply "approved" and Claude merges it. If not, just say what to change', 'No PRs on the free plan: in the repo, Add file → Upload files, drop in index.html → Commit changes']], short: { zh: '審查', en: 'Review' } },
        { icon: '🎉', min: 5, zh: ['打開網站，再說一次', '一兩分鐘後網站就上線了。想改什麼，繼續用說的。', ['打開 https://你的帳號.github.io', '想調整？用下方「修改網站」的說法再講一次', 'Claude 會再開一個 PR，一樣審查、核可後上線']],
            en: ['Open it, then say it again', 'Your site goes live within a minute or two. Want changes? Keep talking.', ['Open https://yourname.github.io', 'Want tweaks? Use "Change your site" below and say it again', 'Claude opens another PR; review and approve it the same way']], short: { zh: '上線', en: 'Live' } }
    ],
    // What I actually say vs. what Typeless writes down (STT that drops filler words).
    speech: {
        zh: { raw: [['嗯…', 1], '我想要做一個網站，', ['就是…那個…', 1], '介紹我自己，然後', ['呃…', 1], '要有我做過的專案，', ['對，', 1], '然後手機上也要好看。'],
            clean: '我想做一個介紹自己的網站，要有我做過的專案，手機上也要好看。', rawLabel: '🎙️ 我說的', cleanLabel: '✍️ Typeless 整理後' },
        en: { raw: [['Um…', 1], 'I want to make a website, ', ['like… you know…', 1], 'about me, and ', ['uh…', 1], "it should have the projects I've done, ", ['yeah, ', 1], 'and look good on phones too.'],
            clean: "I want a website about me with the projects I've done. It should look good on phones too.", rawLabel: '🎙️ What I said', cleanLabel: '✍️ What Typeless wrote' }
    },
    // The five points to cover when speaking your site.
    // The five points to cover; idea marks the one that makes the site yours.
    points: {
        zh: ['我是誰', '網站給誰看', '💡 一個只有你想得到的點子', '要有哪些區塊', '什麼風格'],
        en: ['Who I am', 'Who it is for', '💡 An idea only you would have', 'Which sections', 'What style'],
        idea: 2
    },
    // Key point: anyone can build a site now; the idea is what stands out. Examples are real pages on this site.
    idea: {
        zh: { title: ['會做網站不稀奇，', '想法', '才是亮點'], sub: '有了 AI，誰都能在 40 分鐘內做出一個網站。真正讓人記住的，是網站裡只有你想得到的點子。',
            takeaway: 'AI 負責把網站做出來；你負責想清楚：為什麼要做、給誰看、哪裡和別人不一樣。', examplesTitle: '我網站上的例子：同樣是網頁，亮點都是想法' },
        en: { title: ["Building a site isn't special anymore. ", 'The idea', ' is what stands out'], sub: 'With AI, anyone can build a website in 40 minutes. What people remember is the idea in it that only you would have.',
            takeaway: 'AI builds the site; your job is to know why you are making it, who it is for, and what makes it different.', examplesTitle: 'Examples from my site: all just web pages, but the idea is the highlight' },
        examples: [
            { icon: '🧩', href: 'joe_puzzle.html', zh: ['拼出 Joe：晶圓拼圖', '自我介紹不是讀履歷，而是讀線索，把我的經歷拼回晶圓上。'], en: ['Piece Together Joe', 'An intro you solve instead of read: put my story back onto a wafer from clues.'] },
            { icon: '🥢', href: 'dinner.html', zh: ['楠梓今晚吃什麼？', '「晚餐吃什麼」的選擇困難，變成搖一搖的抽籤筒。'], en: ["What's for Dinner in Nanzi?", '"What should we eat?" turned into a fortune-stick tube you shake.'] },
            { icon: '💒', href: 'wedding.html', zh: ['婚禮工作人員手冊', '給幫忙的朋友一份當天小抄：時間軸、場地圖和分工。'], en: ['Wedding Crew Guide', 'A day-of cheat sheet for friends helping out: timeline, venue map and who does what.'] },
            { icon: '📰', href: 'https://maxver0318.github.io/ai_news.html', zh: ['AI 早報', '讓 AI 助理每天早上自己找新聞、自己出刊。'], en: ['AI Morning Brief', 'My AI assistant finds the news and publishes an issue by itself every morning.'] }
        ]
    },
    prompts: [
        { id: 'speak', title: { zh: '說出你的網站', en: 'Speak your site' },
            desc: { zh: '第一次用：先填好 GitHub 帳號和 repo，再照著五個重點用說的講給 Claude。〔方括號〕換成你自己的內容。', en: 'First time: fill in your GitHub account and repo, then say the five points to Claude. Replace the 〔brackets〕 with your own details.' },
            prompt: {
                zh: '我的 GitHub 帳號：〔你的帳號〕，請用 GitHub CLI（gh）以這個帳號登入。\n我的 repo：https://github.com/〔你的帳號〕/〔你的帳號〕.github.io\n\n幫我做一個個人網站，只用一個 index.html，可以直接放到 GitHub Pages。\n我是〔你的名字〕，在〔公司或學校〕做〔你的工作或專長〕。\n網站給〔誰〕看，希望他們看完記得〔你最想讓人記住的一件事〕。\n我想讓它特別的點子是：〔只有你想得到的點子，例如：用遊戲的方式介紹我、把經歷畫成一張地圖〕。\n要有這幾個區塊：自我介紹、〔作品或專案〕、聯絡方式。\n風格：〔例如：簡潔、深藍色、有一點可愛〕。\n手機和電腦都要好看，也要有深色模式。\n\n做好後，請直接透過 GitHub CLI 開 PR，不要直接推送到 main。\n把異動的內容寫在 PR 裡，並用截圖或影片讓我看到異動前和異動後的差異（截圖放在另一個 pr-assets 分支，不要合併進網站）。\n把 PR 連結給我審查；我回覆「核可」之後，你再 merge 到我的 repo，並確認網站已經更新。\n\n之後我也會用對話的方式告訴你要修改網站的哪些地方，請用一樣的工作流程幫我修改並部署。請把這套流程做成一個 skill，以後每次都照著做。',
                en: 'My GitHub account: 〔yourname〕. Use GitHub CLI (gh) logged in as this account.\nMy repo: https://github.com/〔yourname〕/〔yourname〕.github.io\n\nMake me a personal website as a single index.html that I can put straight on GitHub Pages.\nI\'m 〔your name〕, and I do 〔your job or specialty〕 at 〔company or school〕.\nIt\'s for 〔who〕, and I want them to remember 〔the one thing you most want people to remember〕.\nThe idea that makes it special: 〔an idea only you would have, e.g. introduce me as a game, or draw my career as a map〕.\nInclude these sections: about me, 〔work or projects〕, and contact.\nStyle: 〔e.g. clean, navy blue, a little playful〕.\nIt should look good on phones and computers, with a dark mode.\n\nWhen it\'s done, open a PR with GitHub CLI; don\'t push straight to main.\nDescribe the changes in the PR, with screenshots or a video showing before and after (keep the screenshots on a separate pr-assets branch, not merged into the site).\nSend me the PR link to review. Once I reply "approved", merge it into my repo and check that the site has updated.\n\nLater I\'ll tell you in chat what to change on the site; use the same workflow to make each change and deploy it. Turn this workflow into a skill and follow it every time.'
            } },
        { id: 'change', title: { zh: '修改網站', en: 'Change your site' },
            desc: { zh: '上線之後：說出想改的地方，Claude 會再開一個 PR 給你審查。', en: "Once it's live: say what to change, and Claude opens another PR for you to review." },
            prompt: {
                zh: '我的網站上線了：https://〔你的帳號〕.github.io\n幫我改這幾個地方：〔例如：標題字再大一點、多一個作品區塊、主色換成綠色〕。\n一樣用之前的流程：開 PR、附上異動前後的截圖或影片給我審查，我回覆「核可」之後再 merge。',
                en: 'My site is live at https://〔yourname〕.github.io\nPlease change: 〔e.g. a bigger title, one more projects section, green as the main color〕.\nSame workflow as before: open a PR with before and after screenshots or a video for me to review, and merge once I reply "approved".'
            } }
    ]
};

function wsEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

// Text with terminal commands kept on one line, so "--install" never breaks in the middle.
function wsCommandText(tag, className, text) {
    const node = wsEl(tag, className);
    text.split(/(xcode-select --install|gh auth login)/).forEach((part, i) => node.append(i % 2 ? wsEl('code', 'whitespace-nowrap font-semibold text-indigo-600 dark:text-indigo-300', part) : part));
    return node;
}

// Timeline: a "you" chibi walks through the steps; the speaking step is highlighted in amber.
const workshopStationX = i => 60 + i * 500 / (WORKSHOP.steps.length - 1);
function workshopTimeline(lang) {
    const you = lang === 'zh' ? '你' : 'You';
    const stations = WORKSHOP.steps.map((step, i) => {
        const x = workshopStationX(i), color = step.speak ? '#f59e0b' : '#6366f1';
        return `<g class="fzone ws-st" data-z="${i}" transform="translate(${x} 82)">
            <circle r="21" class="fill-white dark:fill-slate-800" stroke="${color}" stroke-width="${step.speak ? 3.5 : 2.5}"/>
            <text y="6" text-anchor="middle" font-size="17">${step.icon}</text>
            <text y="42" text-anchor="middle" font-size="13" font-weight="700" class="${step.speak ? 'fill-amber-600 dark:fill-amber-300' : 'fill-slate-700 dark:fill-slate-200'}">${step.short[lang]}</text>
            <text y="58" text-anchor="middle" font-size="11" class="fill-slate-500 dark:fill-slate-400">${step.min} ${lang === 'zh' ? '分鐘' : 'min'}</text>
        </g>`;
    }).join('');
    const svg = `<svg class="w-full block" viewBox="0 0 620 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Workshop" font-family="Inter, 'Noto Sans TC', sans-serif">
        <path d="M60 82 H560" stroke="#c7d2fe" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/>
        ${stations}
        <g class="ws-done" transform="translate(560 82)"><text class="spark" x="14" y="-18" font-size="16">✨</text><text class="spark" x="-30" y="-20" font-size="14">✨</text></g>
        <g class="ws-you mover" style="transform: translate(60px, 36px)">
            <g transform="scale(.6)"><g class="walk"><g transform="translate(-30 -40)">
                <path d="M14 68 Q14 46 30 46 Q46 46 46 68 Z" fill="#10b981"/>
                <circle cx="30" cy="30" r="18" fill="#fde2cf"/>
                <path d="M12 26 Q14 10 30 10 Q46 10 48 26 Q44 18 36 18 Q30 22 22 18 Q16 20 12 26 Z" fill="#78350f"/>
                <circle cx="24" cy="32" r="2.2" fill="#292524"/><circle cx="36" cy="32" r="2.2" fill="#292524"/>
                <ellipse cx="19" cy="38" rx="3.5" ry="2" fill="#fda4af" opacity=".7"/><ellipse cx="41" cy="38" rx="3.5" ry="2" fill="#fda4af" opacity=".7"/>
                <path d="M26 39 Q30 43 34 39" stroke="#292524" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            </g></g></g>
            <text x="22" y="-14" font-size="12" font-weight="700" class="fill-emerald-600 dark:fill-emerald-300">${you}</text>
        </g>
    </svg>`;
    const wrap = wsEl('div');
    wrap.innerHTML = svg;
    return wrap.firstElementChild;
}
function workshopTimelineStep(svg, s, instant) {
    const you = svg.querySelector('.ws-you');
    you.classList.toggle('instant', !!instant);
    you.style.transform = `translate(${workshopStationX(s)}px, 36px)`;
    svg.querySelectorAll('.ws-st').forEach(g => g.classList.toggle('on', Number(g.dataset.z) === s));
    svg.querySelector('.ws-done').classList.toggle('done', s === WORKSHOP.steps.length - 1);
}

// The install step as one card per tool (used on slides).
function workshopToolCards(lang) {
    return WORKSHOP_TOOLS.map(tool => {
        const card = wsEl('div', 'p-5 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700');
        card.append(wsEl('h3', 'font-bold text-lg md:text-xl', `${tool.icon} ${tool[lang][0]}`), wsCommandText('p', 'mt-2 text-sm md:text-base text-slate-700 dark:text-slate-300', tool[lang][1]));
        return card;
    });
}

// One step as a card. options.compact drops the intro sentence (used on slides).
function workshopStepCard(i, lang, options = {}) {
    const step = WORKSHOP.steps[i], [title, desc, items] = step[lang];
    const card = wsEl('div', 'p-5 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border ' + (step.speak ? 'border-2 border-amber-300 dark:border-amber-700' : 'border-slate-100 dark:border-slate-700'));
    const head = wsEl('div', 'flex items-center justify-between gap-2 mb-2');
    const num = wsEl('p', 'text-xs font-bold ' + (step.speak ? 'text-amber-600 dark:text-amber-300' : 'text-indigo-500'), `STEP ${i + 1} · ${step.min} ${lang === 'zh' ? '分鐘' : 'min'}`);
    head.appendChild(num);
    if (step.speak) head.appendChild(wsEl('span', 'text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300', lang === 'zh' ? '🎙️ 用說的' : '🎙️ Say it'));
    card.append(head, wsEl('h3', 'font-bold text-lg md:text-xl', `${step.icon} ${title}`));
    if (!options.compact) card.appendChild(wsEl('p', 'text-sm text-slate-600 dark:text-slate-400 mt-1', desc));
    const list = wsEl('ul', 'mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300');
    items.forEach(text => {
        const li = wsEl('li', 'flex');
        li.append(wsEl('span', 'mr-2 text-slate-400', '•'), wsCommandText('span', '', text));
        list.appendChild(li);
    });
    card.appendChild(list);
    if (step.code) card.appendChild(wsEl('code', 'mt-3 block w-fit max-w-full overflow-x-auto whitespace-nowrap text-xs px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-indigo-600 dark:text-indigo-300', lang === 'zh' ? step.code : step.codeEn));
    return card;
}

// A prompt card, using the site-wide promptBlock so it looks and copies like every other prompt.
function workshopPromptCard(id, lang) {
    const p = WORKSHOP.prompts.find(item => item.id === id);
    const card = wsEl('article', 'bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 flex flex-col');
    card.append(wsEl('h3', 'font-bold text-lg', p.title[lang]), wsEl('p', 'text-sm text-slate-600 dark:text-slate-400 mt-1 mb-5', p.desc[lang]));
    const actions = wsEl('div', 'mt-auto');
    actions.appendChild(promptBlock(p.prompt[lang], { lang, label: p.title[lang] }));
    card.appendChild(actions);
    return card;
}

// Speech demo: raw speech → filler words struck out → clean text. Call workshopSpeechStep(node, 0..2).
function workshopSpeech(lang) {
    const s = WORKSHOP.speech[lang];
    const wrap = wsEl('div', 'ws-speech grid md:grid-cols-[1fr,auto,1fr] gap-3 items-stretch');
    const raw = wsEl('div', 'p-4 md:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-900/60');
    raw.appendChild(wsEl('p', 'text-xs font-bold text-amber-600 dark:text-amber-300 mb-2', s.rawLabel));
    const rawText = wsEl('p', 'md:text-lg leading-relaxed');
    s.raw.forEach(part => {
        if (Array.isArray(part)) rawText.appendChild(wsEl('span', 'ws-filler rounded px-0.5 bg-amber-100 dark:bg-amber-900/40 transition-all duration-500', part[0]));
        else rawText.appendChild(document.createTextNode(part));
    });
    raw.appendChild(rawText);
    const arrow = wsEl('div', 'ws-arrow flex md:flex-col items-center justify-center gap-1 text-sm font-bold text-slate-400 transition-colors duration-500');
    arrow.append(wsEl('span', 'text-2xl md:rotate-0 rotate-90', '→'), wsEl('span', '', 'Typeless'));
    const clean = wsEl('div', 'ws-clean p-4 md:p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-900/60 transition-opacity duration-500');
    clean.append(wsEl('p', 'text-xs font-bold text-indigo-600 dark:text-indigo-300 mb-2', s.cleanLabel), wsEl('p', 'md:text-lg leading-relaxed font-semibold', s.clean));
    wrap.append(raw, arrow, clean);
    return wrap;
}
function workshopSpeechStep(node, s) {
    node.querySelectorAll('.ws-filler').forEach(f => {
        ['line-through', 'opacity-40'].forEach(c => f.classList.toggle(c, s >= 1));
    });
    const arrow = node.querySelector('.ws-arrow');
    arrow.classList.toggle('text-indigo-500', s >= 1);
    arrow.classList.toggle('text-slate-400', s < 1);
    node.querySelector('.ws-clean').classList.toggle('opacity-0', s < 2);
}

// Example cards for the "the idea is what stands out" key point.
function workshopIdeaExamples(lang) {
    const grid = wsEl('div', 'grid sm:grid-cols-2 lg:grid-cols-4 gap-3');
    WORKSHOP.idea.examples.forEach(item => {
        const a = wsEl('a', 'block p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all');
        a.href = item.href;
        if (/^https?:/.test(item.href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
        a.append(wsEl('p', 'font-bold', `${item.icon} ${item[lang][0]}`), wsEl('p', 'text-sm text-slate-600 dark:text-slate-400 mt-1 leading-snug', item[lang][1]));
        grid.appendChild(a);
    });
    return grid;
}
// The key-point callout as a block (used on the web page).
function workshopIdeaBlock(lang) {
    const t = WORKSHOP.idea[lang];
    const box = wsEl('div', 'p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-900/10 dark:to-emerald-900/20 border-2 border-amber-200 dark:border-amber-800');
    const h = wsEl('h3', 'text-xl md:text-2xl font-bold');
    h.append(document.createTextNode('💡 ' + t.title[0]), wsEl('span', 'text-amber-500', t.title[1]), document.createTextNode(t.title[2]));
    box.append(h, wsEl('p', 'text-slate-600 dark:text-slate-400 mt-2', t.sub),
        wsEl('p', 'mt-3 font-semibold text-emerald-700 dark:text-emerald-300', t.takeaway),
        wsEl('p', 'mt-5 mb-3 text-sm font-bold text-slate-500 dark:text-slate-400', t.examplesTitle), workshopIdeaExamples(lang));
    return box;
}
