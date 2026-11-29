// ============================================================================
// common-layout.js : सभी पेजों का कॉमन Header, Navigation Bar, Branch Switcher & Footer
// ============================================================================

const currentPageFile = window.location.pathname.split('/').pop() || 'index.html';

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
    { file: 'card-design.html', icon: 'fa-card-design', color: 'text-amber-300', label: 'शोक पत्र' },
    { file: 'branches.html', icon: 'fa-location-dot', color: 'text-lime-400', label: 'शाखाएँ' }
];

// ... existing code ...

        <div class="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-t border-slate-800 px-2.5 sm:px-6 py-2.5 shadow-inner">
            <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                ${navLinks.map(n => {
                    const active = (currentPageFile === n.file) || (currentPageFile === '' && n.file === 'index.html');
                    const badge = n.isNew ? `<span class="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full">NEW</span>` : '';
                    return `<a href="${n.file}" class="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs ${active ? 'font-extrabold bg-amber-400 text-slate-950 shadow-md' : 'font-bold bg-white/10 text-slate-100 hover:bg-white/20'} transition flex items-center gap-1.5"><i class="fa-solid ${n.icon} ${active ? '' : n.color}"></i> ${n.label} ${badge}</a>`;
                }).join('')}
            </div>
        </div>

// ... existing code ...

            <div>
                <h4 class="text-white font-bold text-sm mb-3 uppercase tracking-wider">त्वरित डिजिटल टूल्स</h4>
                <div class="grid grid-cols-2 gap-2 text-xs">
                    <a href="aadhaar-print.html" class="hover:text-amber-400 transition">• आधार प्रिंट</a>
                    <a href="pdf-tool.html" class="hover:text-amber-400 transition">• JPEG to PDF</a>
                    <a href="passport-tool.html" class="hover:text-amber-400 transition">• पासपोर्ट फोटो</a>
                    <a href="dob-tool.html" class="hover:text-amber-400 transition">• DOB Calculator</a>
                    <a href="system_info_scanner.html" class="hover:text-amber-400 transition font-bold text-teal-300">• PC डायग्नोस्टिक</a>
                    <a href="screen-share.html" class="hover:text-amber-400 transition font-bold text-cyan-300">• Screen Share (NEW)</a>
                    <a href="file-transfer.html" class="hover:text-amber-400 transition font-bold text-amber-300">• P2P File Share (NEW)</a>
                    <a href="hindi-tool.html" class="hover:text-amber-400 transition">• Hindi Typing</a>
                </div>
            </div>

// ... existing code ...
