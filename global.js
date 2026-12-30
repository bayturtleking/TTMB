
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

function showdarkm() {
    if (localStorage.getItem("isdarkm") === null) {
        localStorage.setItem("isdarkm", 'y');
    }
    if (localStorage.getItem("isdarkm") === 'y') {
        document.body.classList.add('godark');
        if (document.getElementById("deprecmodshid")) {
            document.getElementById("deprecmodwhole").style.color = "Pink";
        }
    }
}

function toggledarkmode() {
    const isnowdark = document.body.classList.toggle('godark');
    if (localStorage.getItem("isdarkm") === "n" || localStorage.getItem("isdarkm") === null) {
        localStorage.setItem("isdarkm", "y");
    } else {
        localStorage.setItem("isdarkm", "n");
    }
    location.href = "";
}

function settingshow() {
    const simplerhomepage = localStorage.getItem("simplerhomepage") === "y";
    document.body.classList.toggle("simplerhomepage", simplerhomepage);
    const simplerhomepagechec = document.getElementById("simplerhomepage");
    if (simplerhomepagechec) simplerhomepagechec.checked = simplerhomepage;
    let showmoddescrip;
    if (localStorage.getItem("showmoddescrip") === "n") showmoddescrip = false; else showmoddescrip = true;
    let ttmbbuttonbig;
    if (localStorage.getItem("ttmbbuttonbig") === "n") ttmbbuttonbig = false; else ttmbbuttonbig = true;
    const ttmbexclusfilterbutto = document.getElementById("ttmbexclusfilterbutto");
    if (ttmbexclusfilterbutto) {
        if (!ttmbbuttonbig) {
            ttmbexclusfilterbutto.classList.remove("exclusivefilte");
            ttmbexclusfilterbutto.classList.add("dasidebarfilter");
        }
    }
    const ttmbbuttonbigchec = document.getElementById("ttmbbuttonbig");
    if (ttmbbuttonbigchec) ttmbbuttonbigchec.checked = ttmbbuttonbig;
    const moddesccheckb = document.getElementById("showmoddescrip");
    if (moddesccheckb) moddesccheckb.checked = showmoddescrip;
    const tsmodsonttmb = localStorage.getItem("tsmodsonttmb") !== "n";
    const tsmodsonttmbchec = document.getElementById("tsmodsonttmb");
    if (tsmodsonttmbchec) tsmodsonttmbchec.checked = tsmodsonttmb;
    const showmodauth = localStorage.getItem("showmodauth") !== "n";
    const modmakbox = document.getElementById("showmodauth");
    if (modmakbox) modmakbox.checked = showmodauth;
    const modsize = localStorage.getItem("modsize");
    const modgriddaae = document.querySelector(".modgridd");
    if (modgriddaae) {
        modgriddaae.classList.add(modsize || "msiz-card");
        modgriddaae.classList.toggle("hidemoddescrip", !showmoddescrip);
        modgriddaae.classList.toggle("hidemodcreato", !showmodauth);
    }
    const modsizeboxaae = document.getElementById("modsize");
    if (modsizeboxaae) modsizeboxaae.value = modsize || "msiz-card";
    const hideaimoddef = localStorage.getItem("hideaimoddef") === "y";
    const hideaimoddefchec = document.getElementById("hideaimoddef");
    if (hideaimoddefchec) hideaimoddefchec.checked = hideaimoddef;
    const hidecatemoddef = localStorage.getItem("hidecatemodfilt") === "y";
    const hidecatemoddefchec = document.getElementById("hidecatemodfilt");
    if (hidecatemoddefchec) hidecatemoddefchec.checked = hidecatemoddef;
    const catefilt = document.getElementById("filtrforcates");
    if (catefilt) catefilt.textContent = hidecatemoddef ? "Enable categories" : "Disable categories";
    const aifilt = document.getElementById("filtrforaimod");
    const hidefilttex = document.getElementById("filterhidesec");
    const includfilttex = document.getElementById("filterincludesec");
    const exclusivesonly = new URLSearchParams(window.location.search).get("excl") === "y";
    if (aifilt && hidefilttex && includfilttex) {
        aifilt.textContent = hideaimoddef ? "Include likely AI-generated mods" : "Hide likely AI-generated mods";
        if (hideaimoddef) {
            includfilttex.insertAdjacentElement("afterend", aifilt);
        } else {
            hidefilttex.insertAdjacentElement("afterend", aifilt);
        }
    }
    const hidethrepartidef = localStorage.getItem("hidethrepartidef") === "y";
    const hidethrepartichec = document.getElementById("hidethrepartidef");
    if (hidethrepartichec) hidethrepartichec.checked = hidethrepartidef;
    const threpartifilt = document.getElementById("filtrforthreparti");
    if (threpartifilt && hidefilttex && includfilttex) {
        threpartifilt.textContent = hidethrepartidef ? "Include third-party mods" : "Hide third-party mods";
        if (hidethrepartidef) {
            includfilttex.insertAdjacentElement("afterend", threpartifilt);
        } else {
            hidefilttex.insertAdjacentElement("afterend", threpartifilt);
        }
    }
    if (hidefilttex) {
        hidefilttex.style.display = (hideaimoddef && hidethrepartidef) || exclusivesonly ? "none" : "";
    }
}


function settingscri_moddesc() {
    const moddesccheckb = document.getElementById("showmoddescrip");
    if (moddesccheckb.checked) localStorage.setItem("showmoddescrip", "y");
    else localStorage.setItem("showmoddescrip", "n");
    settingshow();
}

function settingscri_ttmbbuttonbig() {
    const moddesccheckb = document.getElementById("ttmbbuttonbig");
    if (moddesccheckb.checked) localStorage.setItem("ttmbbuttonbig", "y");
    else localStorage.setItem("ttmbbuttonbig", "n");
    settingshow();
}

function settingscri_modmaker() {
    const moddesccheckb = document.getElementById("showmodauth");
    if (moddesccheckb.checked) localStorage.setItem("showmodauth", "y");
    else localStorage.setItem("showmodauth", "n");
    settingshow();
}

function settingscri_tsmodsonttmb() {
    const tsmodsonttmbchec = document.getElementById("tsmodsonttmb");
    localStorage.setItem("tsmodsonttmb", tsmodsonttmbchec.checked ? "y" : "n");
    settingshow();
}

function settingscri_modsize() {
    const modsizeboxaae = document.getElementById("modsize");
    localStorage.setItem("modsize", modsizeboxaae.value);
    settingshow();
}

function settingscri_simplerhomepage() {
    const simplerhomepagechec = document.getElementById("simplerhomepage");
    localStorage.setItem("simplerhomepage", simplerhomepagechec.checked ? "y" : "n");
    settingshow();
}

function settingscri_aimoddef() {
    const hideaimoddefchec = document.getElementById("hideaimoddef");
    localStorage.setItem("hideaimoddef", hideaimoddefchec.checked ? "y" : "n");
    settingshow();
}

function settingscri_threpartidef() {
    const hidethrepartichec = document.getElementById("hidethrepartidef");
    localStorage.setItem("hidethrepartidef", hidethrepartichec.checked ? "y" : "n");
    settingshow();
}

function settingscri_catemoddef() {
    const hidecatemoddefchec = document.getElementById("hidecatemodfilt");
    localStorage.setItem("hidecatemodfilt", hidecatemoddefchec.checked ? "y" : "n");
    settingshow();
}
showdarkm();
settingshow();
const moddesccheckb = document.getElementById("showmoddescrip");
const modmakbox = document.getElementById("showmodauth");
const ttmbbuttonbigchec = document.getElementById("ttmbbuttonbig");
const hideaimoddefchec = document.getElementById("hideaimoddef");
const hidecatemoddefchec = document.getElementById("hidecatemodfilt");
const tsmodsonttmbchec = document.getElementById("tsmodsonttmb");
const hidethrepartichec = document.getElementById("hidethrepartidef");
if (hidethrepartichec) hidethrepartichec.addEventListener("change", settingscri_threpartidef);
if (moddesccheckb) moddesccheckb.addEventListener("change", settingscri_moddesc);
if (modmakbox) modmakbox.addEventListener("change", settingscri_modmaker);
if (ttmbbuttonbigchec) ttmbbuttonbigchec.addEventListener("change", settingscri_ttmbbuttonbig);
if (hideaimoddefchec) hideaimoddefchec.addEventListener("change", settingscri_aimoddef);
if (hidecatemoddefchec) hidecatemoddefchec.addEventListener("change", settingscri_catemoddef);
if (tsmodsonttmbchec) tsmodsonttmbchec.addEventListener("change", settingscri_tsmodsonttmb);
document.getElementById("simplerhomepage")?.addEventListener("change", settingscri_simplerhomepage);