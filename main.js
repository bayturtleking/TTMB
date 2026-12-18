const howlongtocache = 3600000;
let deprecmodscaught = 0;
let nonfuncmodscaught = 0;
let unitmodscaught = 0;
let nsfwmodscaught = 0;
let badrepmodscaught = 0;
let modpackmodscaught = 0;
let translmoscaugh = 0;
let aimodscaught = 0;
let threpartimodscaught = 0;
let whitelistofunitslop = new Set();
let blacklistofunitslop = new Set();
let blacklistofbadrep = new Set();
let setofapprovedmods = new Set();
let setoflocalmods = new Set();
let tellthemlags = new Set();
let creatorwanttheseonesgone = new Set();
let knownfullaimoddos = new Set();
let knowncreatrswhousai = new Set();
let filteredmodscurrent = [];
let modsshown = 0;
const howmanycookies = 24;
const whereitcomefromnames = { thunderstore: "Thunderstore", ttmbexclusive: "TTMB Exclusives", threparti: "Third party" };
const howmcuhainames = { fullai: "AI Generated", justassist: "Highly AI Assisted" };
let sentobserv = null;
let modcatsmaappp = new Map();
let modcatsexact = new Map();
let namesofcats = [];
let showguestthecats = true;
let lastcategoryshown = -1;
const handpicked = new URLSearchParams(window.location.search).get('hand');
const exclusivesonly = new URLSearchParams(window.location.search).get('excl');

if (handpicked && handpicked === "y") {
    document.body.classList.remove("hasdasidebarbar");
    document.getElementById("titleofpag").textContent = "Recommended & Approved Mods";
    document.getElementById("searchformod").placeholder = "Search TTMB approved mods";
    document.querySelectorAll('.hideinaprov').forEach(function (theob) {
        theob.style.display = 'none';
    });
    document.querySelectorAll('.showinaprov').forEach(function (theob) {
        theob.style.display = 'block';
    });
}

if (exclusivesonly && exclusivesonly === "y") {
    document.querySelectorAll('.dasidebarfilter').forEach(sidebabutto => {
        if (sidebabutto.id !== "ttmbexclusfilterbutto") {
            sidebabutto.style.display = "none";
        }
    });
    document.querySelectorAll('.filtersepar').forEach(sidebabutto => {
        sidebabutto.style.display = "none";
    });
}

async function getdalists(maiurl, jsdeurl) {
    try {
        const respon = await fetch(maiurl);
        if (!respon.ok) throw new Error('github list fail  ' + respon.statusText);
        const thelist = await respon.json();
        return new Set(Array.isArray(thelist) ? thelist : []);
    } catch (e) {
        console.warn('failed github trying jdel ', maiurl, e);
    }
    try {
        const backuprespon = await fetch(jsdeurl);
        if (!backuprespon.ok) throw new Error('fail jsdel ' + backuprespon.statusText);
        const backuplist = await backuprespon.json();
        return new Set(Array.isArray(backuplist) ? backuplist : []);
    } catch (e) {
        console.warn('fail jsdel', jsdeurl, e);
        return new Set();
    }
}

async function getunitacceptablelist() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/lowqualityunits-whitelist.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/lowqualityunits-whitelist.json'
    );
}

async function getthemodstohideunderallcircumstances() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/hidemods.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/hidemods.json'
    );
}

async function getexclusivesarr() {
    try {
        const respon = await fetch('https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/exclusives.json');
        if (!respon.ok) throw new Error('github exclusives faill ' + respon.statusText);
        const thelist = await respon.json();
        return Array.isArray(thelist) ? thelist : [];
    } catch (e) {
        console.warn('failed github exclusives tryin jsdelivr', e);
    }
    try {
        const backuprespon = await fetch('https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/exclusives.json');
        if (!backuprespon.ok) throw new Error('fail jsdel exclusives ' + backuprespon.statusText);
        const backuplist = await backuprespon.json();
        return Array.isArray(backuplist) ? backuplist : [];
    } catch (e) {
        console.warn('fail jsdel exclusives', e);
        return [];
    }
}

function howexclusivelook(ex) {
    return {
        nameofmod: ex.t || 'idk',
        whomade: ex.a || 'BayTurtleKing',
        othername: ex.t || 'idk',
        thedesc: ex.de || '',
        version: ex.v || "",
        theicon: ex.i || '',
        whatlinkshouldbe: ex.d || "",
        readmelink: ex.r || '',
        whenmade: Date.parse(ex.dt) || 0,
        isdepre: false,
        isnsfw: false,
        hasbepinex: true,
        ismodpack: false,
        isexclusive: true,
        source: "ttmbexclusive",
        exid: ex.exid
    };
}

async function getthrepartiarr() {
    const theurlss = [
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/thirdpartymods.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/thirdpartymods.json'
    ];
    for (const daurlforthirdd of theurlss) {
        try {
            const respon = await fetch(daurlforthirdd);
            if (!respon.ok) throw new Error('3 party mods fail ' + respon.statusText);
            const thelist = await respon.json();
            return Array.isArray(thelist) ? thelist : [];
        } catch (e) {
            console.warn('fail get 3 partyy mdoss ', daurlforthirdd, e);
        }
    }
    return [];
}

function howthrepartilook(tp, thundermods) {
    let whenmade = Date.parse(tp.dt) || 0;
    if (!whenmade && tp.use_dt_from_tsmod) {
        const thematchinthunder = thundermods.find(m => m.nameofmod === tp.use_dt_from_tsmod && (!tp.use_dt_from_tsmod_c || m.whomade === tp.use_dt_from_tsmod_c));
        if (thematchinthunder) whenmade = thematchinthunder.whenmade || 0;
    }
    return {
        nameofmod: tp.t || 'idk',
        whomade: tp.a || 'unknown',
        othername: tp.t || 'idk',
        thedesc: tp.de || '',
        version: '',
        theicon: tp.i || '',
        whatlinkshouldbe: tp.dpage || tp.d || '',
        readmelink: tp.r || '',
        whenmade,
        isdepre: false,
        isnsfw: false,
        hasbepinex: true,
        ismodpack: false,
        isexclusive: false,
        isthreparti: true,
        threpartifrom: tp.from || '',
        source: "thirdparty",
        tpid: tp.tpid
    };
}

async function getunitblacklist() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/lowqualityunits-blacklist.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/lowqualityunits-blacklist.json'
    );
}

async function getbadrepblacklist() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/badrep-blacklist.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/badrep-blacklist.json'
    );
}

async function getapprovedlis() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/ttmb-approved.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/ttmb-approved.json'
    );
}

async function translatmodsslis() {
    return getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/localization-mods.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/localization-mods.json'
    );
}

async function getthalags() {
    tellthemlags = await getdalists(
        'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/laggy-mods.json',
        'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/laggy-mods.json'
    );
}

async function getentireaira() {
    async function fetchentireaira(url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error('failed get the full ai mods we know :( :' + response.statusText);
        const dalist = await response.json();
        if (!dalist || !Array.isArray(dalist.modsknown) || !Array.isArray(dalist.creatorknown) || !dalist.modsknown.every(name => typeof name === 'string') || !dalist.creatorknown.every(name => typeof name === 'string')) {
            throw new Error('oops. format wrong');
        }
        return {
            mods: dalist.modsknown.map(name => name.toLowerCase()),
            creators: dalist.creatorknown.map(name => name.toLowerCase())
        };
    }

    async function getdaaisssss(filename) {
        const theurlsforai = [
            'https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/' + filename,
            'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/' + filename
        ];
        for (const daaiurl of theurlsforai) {
            try {
                return await fetchentireaira(daaiurl);
            } catch (e) {
                console.warn('fail get the list of ai mods :( ', daaiurl, e);
            }
        }
        return { mods: [], creators: [] };
    }

    const [entireaira, someailist] = await Promise.all([
        getdaaisssss('known-to-be-ai-gen.json'),
        getdaaisssss('some-ai.json')
    ]);
    const modsmap = new Map();
    const thecreamap = new Map();
    someailist.mods.forEach(name => modsmap.set(name, "justassist"));
    someailist.creators.forEach(name => thecreamap.set(name, "justassist"));
    entireaira.mods.forEach(name => modsmap.set(name, "fullai"));
    entireaira.creators.forEach(name => thecreamap.set(name, "fullai"));
    return { mods: modsmap, creators: thecreamap };
}

function whataitagisdis(mod) {
    if (mod.isexclusive) return null;
    const isthemdoai = knownfullaimoddos.get((mod.nameofmod || '').toLowerCase());
    const whatcreatoristag = knowncreatrswhousai.get((mod.whomade || '').toLowerCase());
    const tagkeaa = (isthemdoai === "fullai" || whatcreatoristag === "fullai") ? "fullai" : (isthemdoai || whatcreatoristag);
    return howmcuhainames[tagkeaa] || null;
}

async function getdacats() {
    const caturlsaea = ['https://raw.githubusercontent.com/bayturtleking/TTMB-Whitelist/refs/heads/main/cate-for-each.json', 'https://cdn.jsdelivr.net/gh/bayturtleking/TTMB-Whitelist@main/cate-for-each.json'];
    for (const categoryurl of caturlsaea) {
        try {
            const respon = await fetch(categoryurl);
            if (!respon.ok) throw new Error('category get failll ' + respon.statusText);
            const thekitties = await respon.json();
            if (thekitties && typeof thekitties === 'object' && !Array.isArray(thekitties)) return thekitties;
        } catch (e) {
            console.warn('failed get category ', categoryurl, e);
        }
    }
    return {};
}
function thecatindexedsda(mod) {
    return mod.catedex;
}
const modcachescheme = 6;  // change whenever mod obj shape changes so it has to get new cache
async function getmods() {
    const cachedcurrent = localStorage.getItem('modcachee');
    if (cachedcurrent) {
        try {
            const curdata = JSON.parse(cachedcurrent);
            if (curdata.modcachescheme === modcachescheme && Date.now() - curdata.timestamp < howlongtocache) {
                return curdata.mods;
            }
        } catch (e) {
            console.warn('no cached mods, has to get fresh', e);
        }
    }
    const respononsee = await fetch('/.netlify/functions/getmods');
    if (!respononsee.ok) {
        throw new Error('getting mods epic fail: ' + respononsee.statusText);
    }
    const thereturnedjson = await respononsee.json();
    const listderaw = Array.isArray(thereturnedjson) ? thereturnedjson : (thereturnedjson.results || thereturnedjson.packages || []);
    if (listderaw.length) {
        console.log('wait i forgot what i was gonna say:', JSON.stringify(listderaw[0], null, 2));
    }
    const mods = listderaw.map(thismod => {
        const nameofmod = thismod.name || thismod.package_name || '';
        const whomade = thismod.owner || thismod.namespace || thismod.team_name || '';
        const othername = thismod.display_name || nameofmod;
        const curversion = (thismod.versions && thismod.versions.length) ? thismod.versions[0] : (thismod.latest || thismod.version || null);
        const thedesc = thismod.description || thismod.short_description || curversion?.description || '';
        let version = (curversion && (curversion.version_number || curversion.version)) || thismod.version_number || '';
        let theicon = thismod.icon || (curversion && curversion.icon) || '';
        if (!theicon && whomade && nameofmod) {
            theicon = `https://gcdn.thunderstore.io/live/repository/icons/${whomade}-${nameofmod}-${version || 'latest'}.png`;
        }
        const isnsfw = !!(thismod.has_nsfw_content);
        const isdepre = !!(thismod.is_deprecated);
        const whatlinkshouldbe = "https://thunderstore.io" + (thismod.community_listings?.[0]?.url_path || `/c/totally-accurate-battle-simulator/p/${whomade}/${nameofmod}/`);
        const depslist = (curversion && Array.isArray(curversion.dependencies)) ? curversion.dependencies : (Array.isArray(thismod.dependencies) ? thismod.dependencies : []);
        const hasbepinex = depslist.some(depp => /bepinex/i.test(depp));
        const categoriesrawww = thismod.categories || thismod.community_listings?.[0]?.categories || [];
        const catnamelis = (Array.isArray(categoriesrawww) ? categoriesrawww : []).map(catt => {
            if (typeof catt === 'string') return catt;
            return (catt && (catt.name || catt.slug || catt.label)) || '';
        });
        const hasmodpackcategory = catnamelis.some(catname => /modpack/i.test(catname));
        const namesaysmodpack = /modpack/i.test(nameofmod) || /modpack/i.test(othername);
        const ismodpack = hasmodpackcategory || namesaysmodpack;
        const rawdate = thismod.date_updated || thismod.date_created || curversion?.date_created || '';
        const whenmade = Date.parse(rawdate) || 0;
        const likes = thismod.rating_score ?? null;
        const downloads = Array.isArray(thismod.versions) ? thismod.versions.reduce((total, ver) => total + (ver.downloads || 0), 0) : null;
        return { nameofmod, whomade, othername, thedesc, version, theicon, whatlinkshouldbe, isdepre, isnsfw, hasbepinex, ismodpack, whenmade, isexclusive: false, source: "thunderstore", likes, downloads };
    });
    try {
        localStorage.setItem('modcachee', JSON.stringify({ timestamp: Date.now(), modcachescheme, mods }));
    } catch (e) {
        console.warn('failed to add mods to cachee', e);
    }
    return mods;
}
let cacheformods = [];
function whereexclusivesgo(exclusivemods, thundermods) {
    const withoutdatessa = exclusivemods.filter(x => !x.whenmade);
    const theyhavedate = exclusivemods.filter(x => x.whenmade);
    const placed = theyhavedate.map(ex => {
        let score = 0;
        thundermods.forEach(m => {
            if (m.whenmade && m.whenmade <= ex.whenmade) score += 1;
        });
        let bestscore = score;
        let bestspot = 0;
        thundermods.forEach((m, i) => {
            if (!m.whenmade) return;
            score += m.whenmade > ex.whenmade ? 1 : -1;
            if (score > bestscore) {
                bestscore = score;
                bestspot = i + 1;
            }
        });
        return { ex, spot: bestspot };
    }).sort((a, b) => a.spot - b.spot || b.ex.whenmade - a.ex.whenmade);
    const mergeup = [...withoutdatessa];
    let danexteeae = 0;
    for (let i = 0; i <= thundermods.length; i++) {
        while (danexteeae < placed.length && placed[danexteeae].spot === i) {
            mergeup.push(placed[danexteeae].ex);
            danexteeae += 1;
        }
        if (i < thundermods.length) mergeup.push(thundermods[i]);
    }
    return mergeup;
}
function modhider(mod, dounitfilters, showdepre, shownsfw, shownonf, domodpack, hidefullain, showtranslat, hidtpparamm) {
    if (mod.isexclusive) {
        return null;
    }
    if (handpicked && handpicked === "y") {
        if (!setofapprovedmods.has(mod.nameofmod) || mod.isdepre) {
            return "notapproved-ordepre";
        }
        return null;
    }
    if (mod.isthreparti) {
        const hidthrepartiy = hidtpparamm === "y"
            || (hidtpparamm !== "n" && localStorage.getItem("hidethrepartidef") === "y");
        if (hidthrepartiy) {
            return "threparti";
        }
    }
    const hidfullaier = hidefullain === "y"
        || (hidefullain !== "n" && localStorage.getItem("hideaimoddef") === "y");
    if (hidfullaier && (
        knownfullaimoddos.has(mod.nameofmod.toLowerCase()) || knowncreatrswhousai.has(mod.whomade.toLowerCase())
    )) {
        return "ai";
    }
    if (blacklistofbadrep.has(mod.nameofmod)) {
        return "badrep";
    }
    if (showtranslat !== "y" && setoflocalmods.has(mod.nameofmod)) {
        return "local";
    }
    if (domodpack !== "y" && mod.ismodpack) {
        return "modpack";
    }
    if (dounitfilters !== "y") {
        const unitcheckregex = /^(?!.*\b(?:compaign|campaign)\b)(?!.*\bsummon\w*\b).*?(?:\b(?:new|secret|hidden|random|add|adds|added|weird)\b(?:\s+\w+){0,3}\s+\b(?:units?(?!\s*(?:bases?|creator|maker))|factions?)\b|\b\d+\s+units?\b|\bweird\s+powerful\s+units?\b|\badded\s+units?\b|\badded\s+factions?\b)/i;
        if (!mod.isthreparti && !whitelistofunitslop.has(mod.nameofmod) && unitcheckregex.test(mod.thedesc)) {
            console.log("low quality unit mod likely?: " + mod.nameofmod);
            return "unit";
        }
        if (blacklistofunitslop.has(mod.nameofmod)) {
            console.log("low quality unit mod likely?: " + mod.nameofmod);
            return "unit";
        }
    }
    if (shownonf !== "y") {
        if (!mod.hasbepinex) {
            return "nonfunc";
        }
    }
    if (showdepre !== "y") {
        if (mod.isdepre) {
            return "depre";
        }
    }
    if (shownsfw !== "y") {
        if (mod.isnsfw) {
            return "nsfw";
        }
    }
    return null;
}
function makexcluslink(mod) {
    if (mod.source === "thunderstore") {
        const tsparamss = new URLSearchParams({ s: 'ts', a: mod.whomade || '', n: mod.nameofmod || '' });
        return '/modv?' + tsparamss.toString();
    }
    if (mod.exid !== undefined && mod.exid !== null) {
        return '/modv?ex=' + encodeURIComponent(mod.exid);
    }
    const ppppp = new URLSearchParams({
        t: mod.othername || mod.nameofmod || '',
        a: mod.whomade || '',
        de: mod.thedesc || '',
        v: mod.version || '',
        i: mod.theicon || '',
        d: mod.whatlinkshouldbe || '',
        r: mod.readmelink || ''
    });
    return '/modv?' + ppppp.toString();
}

function nextbatchofcookies(theplaceholdermodthing, gridsofmodss, eldiv) {
    const thenextpartt = filteredmodscurrent.slice(modsshown, modsshown + howmanycookies);
    if (!thenextpartt.length) return;
    const fraggrenade = document.createDocumentFragment();
    thenextpartt.forEach(mod => {
        if (showguestthecats) {
            const catedex = thecatindexedsda(mod);
            if (catedex !== lastcategoryshown) {
                const catshead = document.createElement('h2');
                catshead.className = 'catshead';
                catshead.style.gridColumn = '1 / -1';
                catshead.dataset.catedex = catedex;
                catshead.textContent = catedex < namesofcats.length ? namesofcats[catedex] : 'uncategorized';
                const nextcatmodd = filteredmodscurrent.find(anothermod => thecatindexedsda(anothermod) > catedex);
                if (nextcatmodd) {
                    const nextcatedex = thecatindexedsda(nextcatmodd);
                    const skipbuttonn = document.createElement('button');
                    skipbuttonn.type = 'button';
                    skipbuttonn.style = "display:block; margin-left:auto; margin-top:30px; margin-right:auto;";
                    skipbuttonn.textContent = 'Skip to ' + (nextcatedex < namesofcats.length ? namesofcats[nextcatedex] : 'uncategorized');
                    skipbuttonn.addEventListener('click', () => {
                        const theselectoraa = '[data-catedex="' + nextcatedex + '"]';
                        let nextheaderr = gridsofmodss.querySelector(theselectoraa);
                        while (!nextheaderr && modsshown < filteredmodscurrent.length) {
                            nextbatchofcookies(theplaceholdermodthing, gridsofmodss, eldiv);
                            nextheaderr = gridsofmodss.querySelector(theselectoraa);
                        }
                        if (nextheaderr) nextheaderr.scrollIntoView({ behavior: 'smooth' });
                    });
                    catshead.appendChild(skipbuttonn);
                }
                fraggrenade.appendChild(catshead);
                lastcategoryshown = catedex;
            }
        }
        const themodtouse = theplaceholdermodthing.cloneNode(true);
        themodtouse.id = '';
        themodtouse.style.display = '';
        themodtouse.classList.toggle('exclusivemod', !!mod.isexclusive);
        const titletext = themodtouse.querySelector('h1');
        if (titletext) titletext.textContent = mod.othername.replaceAll("_", " ") || mod.nameofmod.replaceAll("_", " ") || 'idk what its called';
        const theimagething = themodtouse.querySelector('img');
        if (theimagething) {
            theimagething.src = mod.theicon || '';
            theimagething.loading = 'lazy';
            theimagething.decoding = 'async';
        }
        const thedescthing = themodtouse.querySelector('.moddescrip');
        const whomademod = themodtouse.querySelector('.modauth');
        const modsourcetagthing = themodtouse.querySelector('.modsourcetag');
        if (modsourcetagthing) modsourcetagthing.textContent = (mod.isthreparti && mod.threpartifrom) ? mod.threpartifrom : (whereitcomefromnames[mod.source] || 'Unknown');
        const aitagthing = themodtouse.querySelector('.showitsai');
        if (aitagthing) {
            const theaitag = whataitagisdis(mod);
            if (theaitag) aitagthing.textContent = theaitag;
            else aitagthing.remove();
        }
        if (tellthemlags.has(mod.nameofmod)) (themodtouse.querySelector('.showitsai') || themodtouse).insertAdjacentHTML('beforeend', '<span style="background-color:rgba(255,0,0,0.5)" class="showitsai showitslaggy">Unoptimized</span>');
        if (thedescthing) thedescthing.textContent = mod.thedesc || 'no description!';
        if (whomademod) whomademod.textContent = "By: " + mod.whomade || 'By: unknown';
        themodtouse.addEventListener("click", () => {
            const tsmodsonttmb = localStorage.getItem("tsmodsonttmb") !== "n";
            if (mod.isthreparti) {
                window.location.href = mod.whatlinkshouldbe;
            } else if (mod.isexclusive || tsmodsonttmb) {
                window.location.href = makexcluslink(mod);
            } else {
                window.location.href = mod.whatlinkshouldbe;
            }
        });
        fraggrenade.appendChild(themodtouse);
    });
    gridsofmodss.insertBefore(fraggrenade, eldiv);
    modsshown += thenextpartt.length;
    if (modsshown >= filteredmodscurrent.length && sentobserv) {
        sentobserv.disconnect();
    }
}
function showthemods(mods) {
    deprecmodscaught = 0;
    unitmodscaught = 0;
    nsfwmodscaught = 0;
    nonfuncmodscaught = 0;
    badrepmodscaught = 0;
    modpackmodscaught = 0;
    translmoscaugh = 0;
    aimodscaught = 0;
    threpartimodscaught = 0;
    let hidetheseonefind= 0;
    const theplaceholdermodthing = document.getElementById('modtemplatee');
    if (!theplaceholdermodthing) {
        console.warn('erm wheres the template');
        return;
    }
    const gridsofmodss = document.getElementById("themods");
    if (!gridsofmodss) return;
    theplaceholdermodthing.style.display = 'none';
    Array.from(gridsofmodss.children).forEach(childd => {
        if (childd !== theplaceholdermodthing && (childd.classList.contains('mod') || childd.classList.contains('catshead'))) childd.remove();
    });
    const oldsent = document.getElementById('thesentofmods');
    if (oldsent) oldsent.remove();
    const currentparams = new URLSearchParams(window.location.search);
    const dounitfilters = currentparams.get('all');
    const showdepre = currentparams.get('d');
    const shownonf = currentparams.get('nf');
    const shownsfw = currentparams.get('n');
    const domodpack = currentparams.get('mp');
    const hidefullain = currentparams.get('ai');
    const showtranslat = currentparams.get('loc');
    const hidtpparamm = currentparams.get('tp');
    const dorev = currentparams.get('re');
    filteredmodscurrent = [];
    mods.forEach(mod => {
        if (creatorwanttheseonesgone.has(String(mod.nameofmod || '').toLowerCase())) {
            hidetheseonefind+= 1;
            return;
        }
        if (exclusivesonly === "y" && !mod.isexclusive) {
            return;
        }
        const hidereason = modhider(mod, dounitfilters, showdepre, shownsfw, shownonf, domodpack, hidefullain, showtranslat, hidtpparamm);
        if (hidereason === "unit") unitmodscaught += 1;
        else if (hidereason === "depre") deprecmodscaught += 1;
        else if (hidereason === "nsfw") nsfwmodscaught += 1;
        else if (hidereason === "nonfunc") nonfuncmodscaught += 1;
        else if (hidereason === "badrep") badrepmodscaught += 1;
        else if (hidereason === "modpack") modpackmodscaught += 1;
        else if (hidereason === "local") translmoscaugh += 1;
        else if (hidereason === "ai") aimodscaught += 1;
        else if (hidereason === "threparti") threpartimodscaught += 1;
        const wouldnormallybehidden = hidereason !== null;
        const shouldhidenow = dorev === "y" ? !wouldnormallybehidden : wouldnormallybehidden;
        if (!shouldhidenow) {
            filteredmodscurrent.push(mod);
        }
    });
    document.getElementById("unitmodshid").textContent = unitmodscaught;
    document.getElementById("nsfwmodshid").textContent = nsfwmodscaught;
    document.getElementById("deprecmodshid").textContent = deprecmodscaught;
    document.getElementById("nonfunctmods").textContent = nonfuncmodscaught;
    const countpacksssse = document.getElementById("modpackmodshid");
    if (countpacksssse) countpacksssse.textContent = modpackmodscaught;
    const countotherssss = document.getElementById("othercount");
    if (countotherssss) countotherssss.textContent = translmoscaugh + aimodscaught + badrepmodscaught + threpartimodscaught + hidetheseonefind;
    const nocatsparam = currentparams.get('nocats');
    showguestthecats = !(nocatsparam === "y" || (nocatsparam !== "n" && localStorage.getItem("hidecatemodfilt") === "y"));
    lastcategoryshown = -1;
    if (showguestthecats) {
        filteredmodscurrent = filteredmodscurrent.flatMap(mod => {
            const lissssofcatedexess = modcatsexact.get(mod.nameofmod) || modcatsmaappp.get(mod.nameofmod.toLowerCase()) || [namesofcats.length];
            return lissssofcatedexess.map(eachcatedex => ({ ...mod, catedex: eachcatedex }));
        });
        filteredmodscurrent.sort((a, b) => thecatindexedsda(a) - thecatindexedsda(b));
    }
    modsshown = 0;
    if (sentobserv) {
        sentobserv.disconnect();
        sentobserv = null;
    }
    const eldiv = document.createElement('div');
    eldiv.id = 'thesentofmods';
    eldiv.style.gridColumn = '1 / -1';
    eldiv.style.height = '1px';
    gridsofmodss.appendChild(eldiv);
    sentobserv = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                nextbatchofcookies(theplaceholdermodthing, gridsofmodss, eldiv);
            }
        });
    }, { rootMargin: '600px' });
    sentobserv.observe(eldiv);
    nextbatchofcookies(theplaceholdermodthing, gridsofmodss, eldiv);
}
function redowithnewfilters() {
    const searchbarr = document.getElementById('searchformod');
    const qqqq = (searchbarr?.value || '').trim().toLowerCase();
    if (!qqqq) { showthemods(cacheformods); return; }
    const qqwithspac = qqqq.replaceAll("_", " ");
    const doitmatch = (datex) => datex.includes(qqqq) || datex.replaceAll("_", " ").includes(qqwithspac);
    const filterrrreddd = cacheformods.filter(m => doitmatch((m.othername || m.nameofmod || '').toLowerCase()) || doitmatch((m.whomade || '').toLowerCase()) || doitmatch((m.thedesc || '').toLowerCase()));
    showthemods(filterrrreddd);
}
function updatefilter() {
    const theparamss = new URLSearchParams(window.location.search);
    document.querySelectorAll('.dasidebarfilter').forEach(buttonnn => {
        const nameofp = buttonnn.dataset.param;
        const defaultison = nameofp === "ai" ? localStorage.getItem("hideaimoddef") === "y" : nameofp === "tp" ? localStorage.getItem("hidethrepartidef") === "y" : nameofp === "nocats" ? localStorage.getItem("hidecatemodfilt") === "y" : false;
        const isitact = defaultison ? theparamss.get(nameofp) === "n" : theparamss.get(nameofp) === "y";
        buttonnn.classList.toggle('active', isitact);
        buttonnn.setAttribute('aria-pressed', isitact ? 'true' : 'false');
    });
}
function togglefilterrr(paramname) {
    const theurl = new URL(window.location.href);
    const currentval = theurl.searchParams.get(paramname);
    const hidfullaierByDefault = localStorage.getItem("hideaimoddef") === "y";
    const hidecatsbydefault = localStorage.getItem("hidecatemodfilt") === "y";
    const hidtpbydefaultt = localStorage.getItem("hidethrepartidef") === "y";
    if ((paramname === "ai" && hidfullaierByDefault) || (paramname === "tp" && hidtpbydefaultt) || (paramname === "nocats" && hidecatsbydefault)) {
        if (currentval === "n") {
            theurl.searchParams.delete(paramname);
        } else {
            theurl.searchParams.set(paramname, "n");
        }
    } else if (currentval === "y") {
        theurl.searchParams.delete(paramname);
    } else {
        theurl.searchParams.set(paramname, "y");
    }
    history.replaceState(null, '', theurl.toString());
    updatefilter();
    redowithnewfilters();
}
function dofilters() {
    document.querySelectorAll('.dasidebarfilter').forEach(dabutto => {
        dabutto.addEventListener('click', () => {
            togglefilterrr(dabutto.dataset.param);
        });
    });
    updatefilter();
}
(async function blablabla() {
    try {
        dofilters();
        const [mods, dawhitelist, unitblacklist, badrepblacklist, approvedlistofmo, exclusiraws, entireaira, locallist, categoriesraw, threpartiraws, , hidemods] = await Promise.all([
            getmods(),
            getunitacceptablelist(),
            getunitblacklist(),
            getbadrepblacklist(),
            getapprovedlis(),
            getexclusivesarr(),
            getentireaira(),
            translatmodsslis(),
            getdacats(),
            getthrepartiarr(),
            getthalags(),
            getthemodstohideunderallcircumstances()
        ]);
        creatorwanttheseonesgone = new Set(Array.from(hidemods, modname => String(modname).toLowerCase()));
        whitelistofunitslop = dawhitelist;
        blacklistofunitslop = unitblacklist;
        blacklistofbadrep = badrepblacklist;
        setofapprovedmods = approvedlistofmo;
        setoflocalmods = locallist;
        knownfullaimoddos = entireaira.mods;
        knowncreatrswhousai = entireaira.creators;
        namesofcats = Object.keys(categoriesraw);
        namesofcats.forEach((categoryname, catedex) => {
            if (!Array.isArray(categoriesraw[categoryname])) return;
            categoriesraw[categoryname].forEach(modname => {
                const lowemodnamer = String(modname).toLowerCase();
                if (!modcatsmaappp.has(lowemodnamer)) modcatsmaappp.set(lowemodnamer, []);
                const lowerarr = modcatsmaappp.get(lowemodnamer);
                if (!lowerarr.includes(catedex)) lowerarr.push(catedex);
                const exactname = String(modname);
                if (!modcatsexact.has(exactname)) modcatsexact.set(exactname, []);
                const exactarr = modcatsexact.get(exactname);
                if (!exactarr.includes(catedex)) exactarr.push(catedex);
            });
        });
        const exclusivemods = exclusiraws.map(howexclusivelook);
        const threpartimodss = threpartiraws.map(tp => howthrepartilook(tp, mods));
        cacheformods = whereexclusivesgo([...exclusivemods, ...threpartimodss], mods);
        const showdadat = m => (m.whenmade ? new Date(m.whenmade).toISOString() : 'no date :(');
        showthemods(cacheformods);
        const searchbarr = document.getElementById('searchformod');
        if (searchbarr) {
            const params = new URLSearchParams(window.location.search);
            const thesearchquery = params.get('qqqq') || '';
            if (thesearchquery) searchbarr.value = thesearchquery;
            searchbarr.addEventListener('input', redowithnewfilters);
            if (thesearchquery) {
                redowithnewfilters();
            }
        }
    } catch (e) {
        console.error('failed to show or load mods :(', e);
    }
})();