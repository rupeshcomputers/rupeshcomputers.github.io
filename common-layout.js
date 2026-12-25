// ============================================================================
// common-layout.js : सभी पेजों का एकीकृत Header, Navigation, Branch Switcher & Footer
// ============================================================================

const rawPathFile = window.location.pathname.split('/').pop() || 'index.html';
const currentPageFile = rawPathFile.includes('.') ? rawPathFile : (rawPathFile + '.html');

const navLinks = [
    { file: 'index.html', icon: 'fa-house', color: '', label: 'होम' },
    { file: 'services.html', icon: 'fa-layer-group', color: 'text-amber-400', label: 'सेवाएँ' },
    { file: 'lpg-booking.html', icon: 'fa-fire-flame-simple', color: 'text-orange-400', label: 'Indane गैस बुकिंग' },
    { file: 'aadhaar-print.html', icon: 'fa-id-card', color: 'text-sky-400', label: 'आधार प्रिंट' },
    { file: 'pdf-tool.html', icon: 'fa-file-pdf', color: 'text-rose-400', label: 'JPEG to PDF' },
    { file: 'passport-tool.html', icon: 'fa-id-badge', color: 'text-cyan-400', label: 'पासपोर्ट फोटो' },
    { file: 'dob-tool.html', icon: 'fa-cake-candles', color: 'text-purple-400', label: 'DOB Calculator' },
    { file: 'system_info_scanner.html', icon: 'fa-laptop-medical', color: 'text-teal-300', label: 'PC डायग्नोस्टिक' },
    { file: 'screen-share.html', icon: 'fa-desktop', color: 'text-cyan-300', label: 'Screen Share', isNew: true },
    { file: 'file-transfer.html', icon: 'fa-bolt', color: 'text-amber-300', label: 'P2P File Share', isNew: true },
    { file: 'scanner-tool.html', icon: 'fa-barcode', color: 'text-emerald-400', label: 'Barcode Reader' },
    { file: 'hindi-tool.html', icon: 'fa-language', color: 'text-pink-400', label: 'Hindi Typing & Kruti Dev' },
    { file: 'card-design.html', icon: 'fa-scroll', color: 'text-amber-300', label: 'शोक पत्र' },
    { file: 'branches.html', icon: 'fa-location-dot', color: 'text-lime-400', label: 'शाखाएँ' }
];

const branchesData = {
    chongribahar: {
        name: 'चोंगरीबहार शाखा',
        address: 'मुख्य मार्ग, चोंगरीबहार (जशपुर, छ.ग.)',
        phone: '6264531630',
        wa: '916264531630',
        email: 'chongribahar@rupeshcomputers.in',
        map: 'https://www.google.com/maps/place/RUPESH+COMPUTERS/@22.6518243,83.8980366,17z/data=!3m1!4b1!4m6!3m5!1s0x398a0d036f58090f:0x146afcf1e2ada44a!8m2!3d22.6518243!4d83.8980366!16s%2Fg%2F11c2md1s6s'
    },
    dokda: {
        name: 'दोकड़ा शाखा',
        address: 'ग्राम - दोकड़ा, मुख्य मार्ग (जशपुर, छ.ग.)',
        phone: '9713926390',
        wa: '919713926390',
        email: 'dokda@rupeshcomputers.in',
        map: 'https://www.google.com/maps/place/RUPESH+COMPUTERS+DOKRA/@22.621066,83.8673497,17z/data=!3m1!4b1!4m6!3m5!1s0x398a0dd4b9dc3cd1:0x5eb7596938aa479a!8m2!3d22.6210611!4d83.8699246!16s%2Fg%2F11ssfvd19m'
    }
};

function switchBranch(branchKey) {
    const b = branchesData[branchKey] || branchesData.chongribahar;
    try { localStorage.setItem('rc_selected_branch', branchKey); } catch (e) {}

    const btnC = document.getElementById('btn-chongribahar');
    const btnD = document.getElementById('btn-dokda');
    if (btnC && btnD) {
        const activeCls = 'px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-blue-600 text-white shadow-md cursor-pointer';
        const idleCls = 'px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer';
        btnC.className = branchKey === 'dokda' ? idleCls : activeCls;
        btnD.className = branchKey === 'dokda' ? activeCls : idleCls;
    }

    const waHref = `https://wa.me/${b.wa}?text=${encodeURIComponent('नमस्ते RUPESH COMPUTERS (' + b.name + ')')}`;
    const updates = [
        ['active-branch-name', 'textContent', b.name],
        ['active-branch-address', 'textContent', b.address],
        ['active-branch-call', 'href', `tel:${b.phone}`],
        ['active-branch-phone-text', 'textContent', b.phone],
        ['active-branch-wa', 'href', waHref],
        ['active-branch-map', 'href', b.map],
        ['mobile-call-btn', 'href', `tel:${b.phone}`],
        ['mobile-wa-btn', 'href', waHref]
    ];

    updates.forEach(([id, prop, val]) => {
        const el = document.getElementById(id);
        if (el) el[prop] = val;
    });
}

function injectTickerCss() {
    if (document.getElementById('rc-ticker-style')) return;
    const style = document.createElement('style');
    style.id = 'rc-ticker-style';
    style.textContent = `
        @keyframes rcTicker { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
        .rc-ticker-track { display: inline-block; white-space: nowrap; padding-left: 10%; animation: rcTicker 28s linear infinite; }
        .rc-ticker-wrap:hover .rc-ticker-track { animation-play-state: paused; }
    `;
    document.head.appendChild(style);
}

function injectCommonLayout() {
    injectTickerCss();

    const headerHtml = `
    <div class="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white text-xs sm:text-sm py-2 px-4 shadow-inner">
        <div class="max-w-7xl mx-auto flex items-center gap-2 overflow-hidden">
            <span class="bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0">सूचना</span>
            <div class="rc-ticker-wrap overflow-hidden flex-1">
                <div class="rc-ticker-track font-medium text-slate-200">
                    🙏 रूपेश कंप्यूटर्स (चोंगरीबहार और दोकड़ा) में आपका स्वागत है! | आधार कार्ड, SBI कियोस्क, आय-जाति-निवास प्रमाण पत्र एवं सभी ऑनलाइन कार्य तुरंत कराए जाते हैं। | समय: सोम-शनि (सुबह 10:00 से शाम 6:00 बजे तक) | रविवार अवकाश।
                </div>
            </div>
        </div>
    </div>
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
            <a href="index.html" class="flex items-center gap-3 text-left focus:outline-none">
                <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-800 text-white flex items-center justify-center text-lg sm:text-xl shadow-lg">
                    <i class="fa-solid fa-laptop-code"></i>
                </div>
                <div>
                    <div class="text-base sm:text-xl font-black tracking-tight text-slate-900 leading-none">RUPESH COMPUTERS</div>
                    <p class="text-[10px] sm:text-[11px] font-bold text-blue-700 tracking-wider uppercase mt-0.5">चोंगरीबहार &amp; दोकड़ा शाखा</p>
                </div>
            </a>
            <div class="flex items-center gap-1.5 sm:gap-2">
                <button type="button" id="btn-chongribahar" onclick="switchBranch('chongribahar')" class="px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-blue-600 text-white shadow-md cursor-pointer">चोंगरीबहार</button>
                <button type="button" id="btn-dokda" onclick="switchBranch('dokda')" class="px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer">दोकड़ा</button>
            </div>
        </div>
        <nav aria-label="मुख्य नेविगेशन" class="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-t border-slate-800 px-2.5 sm:px-6 py-2.5 shadow-inner">
            <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                ${navLinks.map(n => {
                    const active = (currentPageFile === n.file) || (currentPageFile === '' && n.file === 'index.html');
                    const newBadge = n.isNew ? '<span class="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">NEW</span>' : '';
                    return `<a href="${n.file}" class="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs ${active ? 'font-extrabold bg-amber-400 text-slate-950 shadow-md' : 'font-bold bg-white/10 text-slate-100 hover:bg-white/20'} transition flex items-center gap-1.5"><i class="fa-solid ${n.icon} ${active ? '' : n.color}"></i> ${n.label} ${newBadge}</a>`;
                }).join('')}
            </div>
        </nav>
    </header>
    <div class="bg-blue-950 text-white py-2.5 px-4 border-b border-blue-900">
        <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
                <span class="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded text-[10px]">चयनित शाखा</span>
                <span id="active-branch-name" class="font-bold text-amber-300">चोंगरीबहार शाखा</span>
                <span class="hidden sm:inline text-slate-400">|</span>
                <span id="active-branch-address" class="hidden sm:inline text-slate-200">मुख्य मार्ग, चोंगरीबहार (जशपुर, छ.ग.)</span>
            </div>
            <div class="flex items-center gap-2">
                <a id="active-branch-call" href="tel:6264531630" class="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white font-bold px-2.5 py-1 rounded-lg transition"><i class="fa-solid fa-phone"></i> <span id="active-branch-phone-text">6264531630</span></a>
                <a id="active-branch-wa" href="https://wa.me/916264531630" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-2.5 py-1 rounded-lg transition"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
                <a id="active-branch-map" href="${branchesData.chongribahar.map}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-amber-300 font-bold px-2.5 py-1 rounded-lg transition"><i class="fa-solid fa-location-dot"></i> लोकेशन</a>
            </div>
        </div>
    </div>`;

    const footerHtml = `
    <footer id="contact-footer" class="bg-slate-950 text-slate-300 border-t-4 border-amber-500 mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm">
            <div>
                <h3 class="text-white text-lg font-black mb-3 flex items-center gap-2">
                    <i class="fa-solid fa-laptop-code text-amber-400"></i> RUPESH COMPUTERS
                </h3>
                <p class="text-xs text-slate-400 leading-relaxed mb-3">
                    आधार कार्ड, SBI कियोस्क बैंकिंग, आय-जाति-निवास प्रमाण पत्र, धान पंजीयन, ऑनलाइन फॉर्म व सभी डिजिटल एवं कंप्यूटर सेवाएं एक ही छत के नीचे।
                </p>
                <p class="text-xs mb-2">
                    <i class="fa-solid fa-envelope text-amber-400 mr-1"></i>
                    <a href="mailto:help@rupeshcomputers.in" class="hover:text-amber-300 underline">help@rupeshcomputers.in</a>
                </p>
                <div class="inline-block bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-lg">
                    <i class="fa-regular fa-clock"></i> सोम - शनि: 10:00 AM - 06:00 PM (रविवार बंद)
                </div>
            </div>
            <div>
                <h4 class="text-white font-bold text-base mb-2.5 flex items-center gap-2">
                    <i class="fa-solid fa-location-dot text-amber-400"></i> चोंगरीबहार शाखा
                </h4>
                <p class="text-xs mb-1">मुख्य मार्ग, चोंगरीबहार (जशपुर, छ.ग.)</p>
                <p class="text-xs mb-1">मोबाइल / WhatsApp: <a href="tel:6264531630" class="text-amber-300 font-bold">6264531630</a></p>
                <p class="text-xs mb-2">ईमेल: <a href="mailto:chongribahar@rupeshcomputers.in" class="text-amber-300">chongribahar@rupeshcomputers.in</a></p>
                <div class="flex flex-wrap gap-3 text-xs font-bold">
                    <a href="https://wa.me/916264531630" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline"><i class="fa-brands fa-whatsapp"></i> WhatsApp चैट</a>
                    <a href="${branchesData.chongribahar.map}" target="_blank" rel="noopener noreferrer" class="text-amber-400 hover:underline"><i class="fa-solid fa-map-location-dot"></i> गूगल मैप</a>
                </div>
            </div>
            <div>
                <h4 class="text-white font-bold text-base mb-2.5 flex items-center gap-2">
                    <i class="fa-solid fa-location-dot text-amber-400"></i> दोकड़ा शाखा
                </h4>
                <p class="text-xs mb-1">ग्राम - दोकड़ा, मुख्य मार्ग (जशपुर, छ.ग.)</p>
                <p class="text-xs mb-1">मोबाइल / WhatsApp: <a href="tel:9713926390" class="text-amber-300 font-bold">9713926390</a></p>
                <p class="text-xs mb-2">ईमेल: <a href="mailto:dokda@rupeshcomputers.in" class="text-amber-300">dokda@rupeshcomputers.in</a></p>
                <div class="flex flex-wrap gap-3 text-xs font-bold">
                    <a href="https://wa.me/919713926390" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline"><i class="fa-brands fa-whatsapp"></i> WhatsApp चैट</a>
                    <a href="${branchesData.dokda.map}" target="_blank" rel="noopener noreferrer" class="text-amber-400 hover:underline"><i class="fa-solid fa-map-location-dot"></i> गूगल मैप</a>
                </div>
            </div>
        </div>
        <div class="bg-black/40 border-t border-slate-900 py-4 px-4 text-center text-xs text-slate-400 pb-16 sm:pb-4">
            <p class="mb-2 max-w-2xl mx-auto">⚠️ <b>अस्वीकरण (Disclaimer):</b> इस वेबसाइट पर दी गई सभी सरकारी लिंक और जानकारी केवल सुविधा के लिए हैं। अंतिम पुष्टि संबंधित विभाग की आधिकारिक वेबसाइट से अवश्य करें।</p>
            <p>© ${new Date().getFullYear()} <strong class="text-white">RUPESH COMPUTERS</strong> (चोंगरीबहार एवं दोकड़ा) • Website Created &amp; Designed by: <span class="text-amber-400 font-bold">अविनाश प्रसाद &amp; रूपेश प्रसाद</span></p>
        </div>
    </footer>`;

    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');
    if (headerEl) headerEl.innerHTML = headerHtml;
    if (footerEl) footerEl.innerHTML = footerHtml;

    const savedBranch = localStorage.getItem('rc_selected_branch') || 'chongribahar';
    switchBranch(savedBranch);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCommonLayout);
} else {
    injectCommonLayout();
}

window.addEventListener('load', () => {
    const headerEl = document.getElementById('site-header');
    if (headerEl && !headerEl.innerHTML.trim()) {
        injectCommonLayout();
    }
});
