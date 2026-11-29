// ============================================================================
// tools.js : आपके सभी टूल्स और सेवाओं का पूरा JavaScript कोड
// ============================================================================

function showToast(msg) {
    const toast = document.getElementById('custom-toast');
    const msgEl = document.getElementById('custom-toast-msg');
    if (!toast || !msgEl) return;
    msgEl.textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3500);
}

const branchData = {
    "chongribahar": {
        "name": "चोंगरीबहार शाखा",
        "address": "मुख्य मार्ग, चोंगरीबहार (जशपुर, छ.ग.)",
        "phone": "6264531630",
        "wa": "https://wa.me/916264531630?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20RUPESH%20COMPUTERS",
        "map": "https://maps.google.com/?q=Chongribahar"
    },
    "dokda": {
        "name": "दोकड़ा शाखा",
        "address": "ग्राम - दोकड़ा, मुख्य मार्ग (जशपुर, छ.ग.)",
        "phone": "9713926390",
        "wa": "https://wa.me/919713926390?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87%20RUPESH%20COMPUTERS",
        "map": "https://maps.google.com/?q=Dokda"
    }
};

function switchBranch(branchKey) {
    const data = branchData[branchKey] || branchData.chongribahar;
    const btnC = document.getElementById('btn-chongribahar');
    const btnD = document.getElementById('btn-dokda');

    if (btnC && btnD) {
        if (branchKey === 'chongribahar') {
            btnC.className = "px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-blue-600 text-white shadow-md";
            btnD.className = "px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-slate-200 text-slate-700 hover:bg-slate-300";
        } else {
            btnD.className = "px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-blue-600 text-white shadow-md";
            btnC.className = "px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-slate-200 text-slate-700 hover:bg-slate-300";
        }
    }

    const nameEl = document.getElementById('active-branch-name');
    const addrEl = document.getElementById('active-branch-address');
    const phoneEl = document.getElementById('active-branch-phone-text');
    const callEl = document.getElementById('active-branch-call');
    const waEl = document.getElementById('active-branch-wa');
    const mapEl = document.getElementById('active-branch-map');
    const mobCall = document.getElementById('mobile-call-btn');
    const mobWa = document.getElementById('mobile-wa-btn');

    if (nameEl) nameEl.textContent = data.name;
    if (addrEl) addrEl.textContent = data.address;
    if (phoneEl) phoneEl.textContent = data.phone;
    if (callEl) callEl.href = `tel:${data.phone}`;
    if (waEl) waEl.href = data.wa;
    if (mapEl) mapEl.href = data.map;
    if (mobCall) mobCall.href = `tel:${data.phone}`;
    if (mobWa) mobWa.href = data.wa;
}

function openPage(pageId) {
    const map = {
        'home': 'index.html',
        'services': 'services.html',
        'lpg-booking': 'lpg-booking.html',
        'aadhaar-print': 'aadhaar-print.html',
        'pdf-tool': 'pdf-tool.html',
        'passport-tool': 'passport-tool.html',
        'dob-tool': 'dob-tool.html',
        'scanner-tool': 'scanner-tool.html',
        'hindi-tool': 'hindi-tool.html',
        'screen-share': 'screen-share.html',
        'file-transfer': 'file-transfer.html',
        'system-scanner': 'system_info_scanner.html',
        'pwa-app': 'pwa-app.html',
        'branches': 'branches.html'
    };
    if (map[pageId]) window.location.href = map[pageId];
}

// ... existing code ...

function handleQuickAction(type) {
    if (type === 'lpg') {
        appendBotReply(
            "Indane गैस बुकिंग नियम बताएं",
            "Indane गैस बुक करने के लिए WhatsApp (<b>7588888824</b>) पर <b>Hi</b> भेजें (भाषा चुनें → नाम कन्फर्म करें → रिफिल बुक करें) या <b>8454955555</b> पर मिस्ड कॉल करें।<br><br>⚠️ <b>नियम:</b> बुकिंग के समय किसी भी पेमेंट लिंक से पेमेंट न करें, केवल डिलीवरी मिलने के बाद ही पेमेंट करें। <button onclick=\"openPage('lpg-booking')\" class='mt-1.5 block font-bold text-orange-700 underline'>👉 गैस बुकिंग पेज खोलें</button>"
        );
    } else if (type === 'docs') {
        appendBotReply(
            "आय, जाति और निवास प्रमाण पत्र के दस्तावेज",
            "📄 <b>आवश्यक दस्तावेज:</b><br>• आधार कार्ड, राशन कार्ड एवं पासपोर्ट फोटो<br>• पटवारी व सरपंच प्रतिवेदन एवं स्व-घोषणा पत्र<br>• कक्षा 5वीं/8वीं/10वीं अंकसूची एवं वर्तमान बी-1<br>• जाति हेतु: 1950 के पूर्व का मिसल / अधिकार अभिलेख व वंशावली। <button onclick=\"openPage('services')\" class='mt-1.5 block font-bold text-blue-600 underline'>👉 सभी सेवाओं की सूची देखें</button>"
        );
    } else if (type === 'kisan') {
        appendBotReply(
            "धान खरीदी व किसान कोड की जानकारी",
            "🌾 <b>धान खरीदी व किसान पोर्टल:</b><br>• <a href='https://cgpaddyonline.co.in/markfedhq21/RptViewFarmerDetail.aspx' target='_blank' class='font-bold text-orange-700 underline'>धान खरीदी किसान विवरण देखें</a><br>• <a href='https://revenue.cg.nic.in/bhuiyanuser/User/Selection_Report_For_KhasraDetail.aspx' target='_blank' class='font-bold text-amber-700 underline'>भुइयां बी-1 / खसरा निकालें</a>"
        );
    } else if (type === 'remote' || type === 'tools') {
        appendBotReply(
            "वेबसाइट के नए व मुफ्त डिजिटल टूल्स",
            "🛠️ <b>हमारे 100% मुफ्त और विज्ञापन-मुक्त टूल्स:</b><br>• <button onclick=\"openPage('screen-share')\" class='font-bold text-indigo-700 underline'>🖥️ Live Screen Share & Remote Control (NEW)</button><br>• <button onclick=\"openPage('file-transfer')\" class='font-bold text-sky-700 underline'>⚡ P2P File & Text Transfer (NEW)</button><br>• <button onclick=\"openPage('system-scanner')\" class='font-bold text-teal-700 underline'>🩺 PC / लैपटॉप हार्डवेयर स्कैनर (NEW)</button><br>• <button onclick=\"openPage('passport-tool')\" class='font-bold text-blue-700 underline'>📸 पासपोर्ट फोटो मेकर</button> | <button onclick=\"openPage('pdf-tool')\" class='font-bold text-rose-700 underline'>📄 JPEG to PDF</button>"
        );
    } else if (type === 'branch') {
        appendBotReply(
            "शाखा पता व संपर्क नंबर",
            "📍 <b>चोंगरीबहार शाखा:</b> मुख्य मार्ग, चोंगरीबहार — 📞 <a href='tel:6264531630' class='font-bold text-blue-600 underline'>6264531630</a> (<a href='https://wa.me/916264531630' target='_blank' class='font-bold text-emerald-600 underline'>WhatsApp</a>)<br>📍 <b>दोकड़ा शाखा:</b> ग्राम दोकड़ा, मुख्य मार्ग — 📞 <a href='tel:9713926390' class='font-bold text-blue-600 underline'>9713926390</a> (<a href='https://wa.me/919713926390' target='_blank' class='font-bold text-emerald-600 underline'>WhatsApp</a>)<br>⏰ <b>समय:</b> सोम-शनि सुबह 10:00 से शाम 6:00 बजे तक।"
        );
    } else if (type === 'privacy') {
        appendBotReply(
            "क्या यह वेबसाइट सुरक्षित और विज्ञापन-मुक्त है?",
            "✅ हाँ! यह वेबसाइट व मोबाइल ऐप <b>100% विज्ञापन-मुक्त (No Ads)</b> है और आपका कोई भी फोटो या दस्तावेज़ डेटा किसी सर्वर पर सेव या शेयर नहीं होता।"
        );
    } else if (type === 'pwa') {
        appendBotReply(
            "मोबाइल ऐप इंस्टॉल कैसे करें?",
            "Chrome ब्राउज़र में ऊपर <b>3 डॉट (⋮)</b> पर क्लिक करके <b>Install app / Add to Home screen</b> दबाएं। <button onclick=\"openPage('pwa-app')\" class='mt-1.5 block font-bold text-blue-600 underline'>👉 मोबाइल ऐप पेज देखें</button>"
        );
    } else if (type === 'aadhaar') {
        appendBotReply(
            "आधार / पैन / सेवा सेतु स्टेटस लिंक दें",
            "• <a href='https://myaadhaarbeta.uidai.gov.in/CheckAadhaarStatus/en' target='_blank' class='font-bold text-blue-600 underline'>आधार कार्ड स्टेटस चेक करें</a><br>• <a href='https://www.trackpan.utiitsl.com/PANONLINE/forms/TrackPan/trackApp' target='_blank' class='font-bold text-blue-600 underline'>पैन कार्ड स्टेटस चेक करें</a><br>• <a href='https://sewasetu.cgstate.gov.in/workflow/trackAppStatus.html' target='_blank' class='font-bold text-blue-600 underline'>सेवा सेतु (आय/जाति/निवास) स्टेटस</a>"
        );
    }
}

function getLocalBotReply(message) {
    const lower = message.toLowerCase();
    if (lower.includes('नमस्ते') || lower.includes('hello') || lower.includes('hi') || lower.includes('प्रणाम')) {
        return "नमस्ते जी! 🙏 <b>रूपेश कंप्यूटर्स</b> में आपका स्वागत है। बताइए, आपको प्रमाण पत्र, सरकारी लिंक या हमारे किसी डिजिटल टूल के बारे में क्या जानकारी चाहिए?";
    } else if (lower.includes('screen') || lower.includes('स्क्रीन') || lower.includes('share') || lower.includes('transfer') || lower.includes('फ़ाइल') || lower.includes('फाइल') || lower.includes('scanner') || lower.includes('स्कैनर')) {
        return "🖥️ हमारी वेबसाइट पर 3 नए एडवांस टूल्स जोड़े गए हैं:<br>• <button onclick=\"openPage('screen-share')\" class='font-bold text-indigo-700 underline'>Live Screen Share & Control</button><br>• <button onclick=\"openPage('file-transfer')\" class='font-bold text-sky-700 underline'>P2P File & Text Share</button><br>• <button onclick=\"openPage('system-scanner')\" class='font-bold text-teal-700 underline'>PC / लैपटॉप हार्डवेयर स्कैनर</button>";
    } else if (lower.includes('gas') || lower.includes('lpg') || lower.includes('indane') || lower.includes('गैस')) {
        return "Indane गैस बुकिंग के लिए WhatsApp (<b>7588888824</b>) पर <b>Hi</b> भेजें या <b>8454955555</b> पर मिस्ड कॉल करें। ध्यान रहे: बुकिंग के समय किसी भी लिंक से पेमेंट न करें, केवल डिलीवरी मिलने के बाद ही पेमेंट करें। <button onclick=\"openPage('lpg-booking')\" class='mt-1 block font-bold text-orange-700 underline'>👉 गैस बुकिंग खोलें</button>";
    } else if (lower.includes('jati') || lower.includes('जाति') || lower.includes('niwas') || lower.includes('निवास') || lower.includes('aay') || lower.includes('आय') || lower.includes('दस्तावेज')) {
        return "जाति, निवास व आय प्रमाण पत्र के लिए पटवारी/सरपंच प्रतिवेदन, स्व-घोषणा पत्र, अंकसूची, वर्तमान बी-1 और आधार/राशन कार्ड आवश्यक हैं। पूरी सूची <button onclick=\"openPage('services')\" class='font-bold text-blue-600 underline'>सेवाएँ पेज</button> पर देखें।";
    } else if (lower.includes('धान') || lower.includes('किसान') || lower.includes('kisan') || lower.includes('खसरा') || lower.includes('बी-1')) {
        return "🌾 किसान विवरण एवं खसरा जाँचने के लिए:<br>• <a href='https://cgpaddyonline.co.in/markfedhq21/RptViewFarmerDetail.aspx' target='_blank' class='font-bold text-orange-700 underline'>धान खरीदी किसान विवरण</a><br>• <a href='https://revenue.cg.nic.in/bhuiyanuser/User/Selection_Report_For_KhasraDetail.aspx' target='_blank' class='font-bold text-amber-700 underline'>भुइयां बी-1 / खसरा</a>";
    } else if (lower.includes('time') || lower.includes('samay') || lower.includes('समय') || lower.includes('रविवार') || lower.includes('पता') || lower.includes('नंबर')) {
        return "📍 <b>चोंगरीबहार शाखा:</b> <a href='tel:6264531630' class='font-bold text-blue-600 underline'>6264531630</a> | <b>दोकड़ा शाखा:</b> <a href='tel:9713926390' class='font-bold text-blue-600 underline'>9713926390</a><br>⏰ दुकान सोमवार से शनिवार सुबह 10:00 से शाम 6:00 बजे तक खुली रहती है (रविवार बंद)।";
    } else if (lower.includes('tool') || lower.includes('टूल') || lower.includes('pdf') || lower.includes('फोटो') || lower.includes('hindi')) {
        return "🛠️ हमारी वेबसाइट पर <button onclick=\"openPage('passport-tool')\" class='font-bold text-indigo-600 underline'>पासपोर्ट फोटो</button>, <button onclick=\"openPage('pdf-tool')\" class='font-bold text-rose-600 underline'>JPEG to PDF</button>, <button onclick=\"openPage('hindi-tool')\" class='font-bold text-pink-600 underline'>Hindi & Kruti Dev</button>, <button onclick=\"openPage('dob-tool')\" class='font-bold text-purple-600 underline'>DOB Calculator</button> और <button onclick=\"openPage('scanner-tool')\" class='font-bold text-emerald-600 underline'>Barcode Reader</button> मुफ़्त उपलब्ध हैं।";
    } else if (lower.includes('app') || lower.includes('pwa') || lower.includes('install') || lower.includes('ऐप')) {
        return "आप अपने फोन में इस वेबसाइट को बिना Play Store के इंस्टॉल कर सकते हैं। यह 100% विज्ञापन-मुक्त और सुरक्षित है। <button onclick=\"openPage('pwa-app')\" class='font-bold text-blue-600 underline'>👉 ऐप गाइड देखें</button>";
    }
    return "धन्यवाद! रूपेश कंप्यूटर्स (चोंगरीबहार: <a href='tel:6264531630' class='font-bold text-blue-600 underline'>6264531630</a> और दोकड़ा: <a href='tel:9713926390' class='font-bold text-blue-600 underline'>9713926390</a>) में SBI कियोस्क, आधार सेंटर, और सभी प्रमाण पत्र बनाए जाते हैं। <button onclick=\"openPage('services')\" class='font-bold text-blue-600 underline'>सभी सेवाएँ देखें →</button>";
}

// ... existing code ...

window.addEventListener('DOMContentLoaded', () => {
    renderServices();
    switchBranch('chongribahar');
    setupPwa();
    initVisitorCounter();

    // सभी पेजों के ऊपर नेविगेशन बार में नए टूल्स के लिंक स्वतः जोड़ें
    const dobLink = document.querySelector('a[href="dob-tool.html"]');
    if (dobLink && dobLink.parentElement) {
        const navParent = dobLink.parentElement;
        const newTools = [
            { href: 'screen-share.html', icon: 'fa-desktop', color: 'text-cyan-300', label: 'Screen Share' },
            { href: 'file-transfer.html', icon: 'fa-bolt', color: 'text-amber-300', label: 'P2P File Share' },
            { href: 'system_info_scanner.html', icon: 'fa-laptop-medical', color: 'text-teal-300', label: 'PC Scanner' }
        ];
        let anchor = dobLink;
        newTools.forEach(t => {
            if (!navParent.querySelector(`a[href="${t.href}"]`)) {
                const isCurrent = window.location.pathname.endsWith(t.href);
                const linkEl = document.createElement('a');
                linkEl.href = t.href;
                linkEl.className = `px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs ${isCurrent ? 'font-extrabold bg-amber-400 text-slate-950 shadow-md' : 'font-bold bg-white/10 text-slate-100 hover:bg-white/20'} transition flex items-center gap-1.5`;
                linkEl.innerHTML = `<i class="fa-solid ${t.icon} ${isCurrent ? '' : t.color}"></i> ${t.label} <span class="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full">NEW</span>`;
                anchor.insertAdjacentElement('afterend', linkEl);
                anchor = linkEl;
            }
        });
    }
});
