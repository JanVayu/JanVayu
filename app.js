    /* ═══════════════════════════════════════════════════════════
       JANVAYU CORE JAVASCRIPT — ALL FUNCTIONALITY PRESERVED
       ═══════════════════════════════════════════════════════════ */

    // ── Dashboard: expand/collapse the "what's happening now" blurb ──
    function toggleHeroAlert() {
        const box = document.getElementById('heroLiveAlert');
        const btn = document.getElementById('heroLiveToggle');
        if (!box || !btn) return;
        const clamped = box.classList.toggle('clamped');
        btn.setAttribute('aria-expanded', String(!clamped));
        btn.innerHTML = clamped ? 'Read more &#9662;' : 'Show less &#9652;';
    }
    window.toggleHeroAlert = toggleHeroAlert;

    // ── Photo gallery lightbox ──
    let _galItems = [], _galIdx = 0;
    function _galShow() {
        const el = _galItems[_galIdx]; if (!el) return;
        const img = document.getElementById('galLbImg');
        const cap = document.getElementById('galLbCap');
        if (img) { img.src = el.dataset.full; img.alt = el.dataset.alt || ''; }
        if (cap) {
            const credit = el.dataset.credit || 'Unknown', lic = el.dataset.license || '', src = el.dataset.source || '';
            cap.innerHTML = '<span class="gal-cap-text">' + (el.dataset.alt || '') + '</span>' +
                '<span class="gal-cap-credit">Photo: ' + credit + (lic ? ' &middot; ' + lic : '') +
                (src ? ' &middot; <a href="' + src + '" target="_blank" rel="noopener">Wikimedia Commons</a>' : '') + '</span>';
        }
    }
    function galOpen(el) {
        _galItems = Array.from(document.querySelectorAll('.gal-item'));
        _galIdx = Math.max(0, _galItems.indexOf(el));
        _galShow();
        const lb = document.getElementById('galLightbox');
        if (lb) { lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); lb.removeAttribute('inert'); document.body.style.overflow = 'hidden'; }
    }
    function galNav(dir) {
        if (!_galItems.length) return;
        _galIdx = (_galIdx + dir + _galItems.length) % _galItems.length;
        _galShow();
    }
    function galClose() {
        const lb = document.getElementById('galLightbox');
        if (lb) { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lb.setAttribute('inert', ''); }
        document.body.style.overflow = '';
    }
    window.galOpen = galOpen; window.galNav = galNav; window.galClose = galClose;
    document.addEventListener('keydown', (e) => {
        const lb = document.getElementById('galLightbox');
        if (!lb || !lb.classList.contains('open')) return;
        if (e.key === 'Escape') galClose();
        else if (e.key === 'ArrowRight') galNav(1);
        else if (e.key === 'ArrowLeft') galNav(-1);
    });

    // ── Classy motion: reveal dashboard cards as they scroll into view ──
    // Scoped to the always-visible dashboard section (never a hidden panel),
    // progressive-enhancement only, with a failsafe so nothing stays hidden.
    (function classyReveal() {
        try {
            if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            if (!('IntersectionObserver' in window)) return;
            const run = () => {
                const dash = document.getElementById('section-dashboard');
                if (!dash) return;
                document.documentElement.classList.add('reveal-on');
                const io = new IntersectionObserver((entries) => {
                    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
                }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
                dash.querySelectorAll('.card').forEach(el => { el.setAttribute('data-reveal', ''); io.observe(el); });
                // Failsafe: never leave content hidden if the observer misfires.
                setTimeout(() => dash.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => el.classList.add('is-in')), 2600);
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
            else run();
        } catch (e) { /* motion is optional — never block the app */ }
    })();

    // ── Configuration ──
    // The browser never talks to api.waqi.info. The token is a server-side
    // setting and this function adds it (netlify/functions/waqi-proxy.mjs).
    const WAQI_PROXY = '/.netlify/functions/waqi-proxy';
    // There is no demo table. Until October 2026 a failed WAQI request fell
    // back to fixed figures for 21 cities (Delhi at AQI 312), with up to 5%
    // random noise added, and the homepage showed them under "Live PM2.5".
    // They also fed the WhatsApp share and the threshold alerts. A city with no
    // live reading now shows that it has none.

    const CITIES = {
        delhi: { name: 'Delhi', lat: 28.6139, lon: 77.2090, region: 'north' },
        mumbai: { name: 'Mumbai', lat: 19.0760, lon: 72.8777, region: 'west' },
        kolkata: { name: 'Kolkata', lat: 22.5726, lon: 88.3639, region: 'east' },
        chennai: { name: 'Chennai', lat: 13.0827, lon: 80.2707, region: 'south' },
        bangalore: { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, region: 'south' },
        hyderabad: { name: 'Hyderabad', lat: 17.3850, lon: 78.4867, region: 'south' },
        gurgaon: { name: 'Gurgaon', lat: 28.4595, lon: 77.0266, region: 'north' },
        noida: { name: 'Noida', lat: 28.5355, lon: 77.3910, region: 'north' },
        faridabad: { name: 'Faridabad', lat: 28.4089, lon: 77.3178, region: 'north' },
        ghaziabad: { name: 'Ghaziabad', lat: 28.6692, lon: 77.4538, region: 'north' },
        lucknow: { name: 'Lucknow', lat: 26.8467, lon: 80.9462, region: 'north' },
        kanpur: { name: 'Kanpur', lat: 26.4499, lon: 80.3319, region: 'north' },
        patna: { name: 'Patna', lat: 25.5941, lon: 85.1376, region: 'north' },
        jaipur: { name: 'Jaipur', lat: 26.9124, lon: 75.7873, region: 'north' },
        ahmedabad: { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714, region: 'west' },
        pune: { name: 'Pune', lat: 18.5204, lon: 73.8567, region: 'west' },
        beijing: { name: 'Beijing', lat: 39.9042, lon: 116.4074, region: 'intl' },
        london: { name: 'London', lat: 51.5074, lon: -0.1278, region: 'intl' },
        singapore: { name: 'Singapore', lat: 1.3521, lon: 103.8198, region: 'intl' },
        // Tier 1 additions
        chandigarh: { name: 'Chandigarh', lat: 30.7333, lon: 76.7794, region: 'north' },
        varanasi: { name: 'Varanasi', lat: 25.3176, lon: 82.9739, region: 'north' },
        agra: { name: 'Agra', lat: 27.1767, lon: 78.0081, region: 'north' },
        bhopal: { name: 'Bhopal', lat: 23.2599, lon: 77.4126, region: 'central' },
        indore: { name: 'Indore', lat: 22.7196, lon: 75.8577, region: 'central' },
        nagpur: { name: 'Nagpur', lat: 21.1458, lon: 79.0882, region: 'central' },
        kochi: { name: 'Kochi', lat: 9.9312, lon: 76.2673, region: 'south' },
        visakhapatnam: { name: 'Visakhapatnam', lat: 17.6868, lon: 83.2185, region: 'south' },
        thiruvananthapuram: { name: 'Thiruvananthapuram', lat: 8.5241, lon: 76.9366, region: 'south' },
        coimbatore: { name: 'Coimbatore', lat: 11.0168, lon: 76.9558, region: 'south' },
        // Tier 2 / NCAP non-attainment
        muzaffarpur: { name: 'Muzaffarpur', lat: 26.1197, lon: 85.3910, region: 'north' },
        gaya: { name: 'Gaya', lat: 24.7914, lon: 85.0002, region: 'north' },
        raipur: { name: 'Raipur', lat: 21.2514, lon: 81.6296, region: 'central' },
        jodhpur: { name: 'Jodhpur', lat: 26.2389, lon: 73.0243, region: 'north' },
        guwahati: { name: 'Guwahati', lat: 26.1445, lon: 91.7362, region: 'east' },
        dehradun: { name: 'Dehradun', lat: 30.3165, lon: 78.0322, region: 'north' },
        amritsar: { name: 'Amritsar', lat: 31.6340, lon: 74.8723, region: 'north' },
        // ── Extended coverage (ext: true) — selectable/searchable across the
        // platform, but NOT eagerly fetched on load; their live AQI is fetched
        // on demand when a user picks them, to stay inside the WAQI free tier. ──
        ludhiana: { name: 'Ludhiana', lat: 30.9010, lon: 75.8573, region: 'north', ext: true },
        jalandhar: { name: 'Jalandhar', lat: 31.3260, lon: 75.5762, region: 'north', ext: true },
        patiala: { name: 'Patiala', lat: 30.3398, lon: 76.3869, region: 'north', ext: true },
        bathinda: { name: 'Bathinda', lat: 30.2110, lon: 74.9455, region: 'north', ext: true },
        rohtak: { name: 'Rohtak', lat: 28.8955, lon: 76.6066, region: 'north', ext: true },
        panipat: { name: 'Panipat', lat: 29.3909, lon: 76.9635, region: 'north', ext: true },
        hisar: { name: 'Hisar', lat: 29.1492, lon: 75.7217, region: 'north', ext: true },
        sonipat: { name: 'Sonipat', lat: 28.9931, lon: 77.0151, region: 'north', ext: true },
        bhiwadi: { name: 'Bhiwadi', lat: 28.2100, lon: 76.8600, region: 'north', ext: true },
        alwar: { name: 'Alwar', lat: 27.5530, lon: 76.6346, region: 'north', ext: true },
        kota: { name: 'Kota', lat: 25.2138, lon: 75.8648, region: 'north', ext: true },
        udaipur: { name: 'Udaipur', lat: 24.5854, lon: 73.7125, region: 'north', ext: true },
        ajmer: { name: 'Ajmer', lat: 26.4499, lon: 74.6399, region: 'north', ext: true },
        bikaner: { name: 'Bikaner', lat: 28.0229, lon: 73.3119, region: 'north', ext: true },
        bareilly: { name: 'Bareilly', lat: 28.3670, lon: 79.4304, region: 'north', ext: true },
        moradabad: { name: 'Moradabad', lat: 28.8386, lon: 78.7733, region: 'north', ext: true },
        aligarh: { name: 'Aligarh', lat: 27.8974, lon: 78.0880, region: 'north', ext: true },
        meerut: { name: 'Meerut', lat: 28.9845, lon: 77.7064, region: 'north', ext: true },
        firozabad: { name: 'Firozabad', lat: 27.1591, lon: 78.3958, region: 'north', ext: true },
        prayagraj: { name: 'Prayagraj', lat: 25.4358, lon: 81.8463, region: 'north', ext: true },
        gorakhpur: { name: 'Gorakhpur', lat: 26.7606, lon: 83.3732, region: 'north', ext: true },
        saharanpur: { name: 'Saharanpur', lat: 29.9680, lon: 77.5460, region: 'north', ext: true },
        bhagalpur: { name: 'Bhagalpur', lat: 25.2445, lon: 86.9718, region: 'north', ext: true },
        srinagar: { name: 'Srinagar', lat: 34.0837, lon: 74.7973, region: 'north', ext: true },
        jammu: { name: 'Jammu', lat: 32.7266, lon: 74.8570, region: 'north', ext: true },
        shimla: { name: 'Shimla', lat: 31.1048, lon: 77.1734, region: 'north', ext: true },
        haridwar: { name: 'Haridwar', lat: 29.9457, lon: 78.1642, region: 'north', ext: true },
        surat: { name: 'Surat', lat: 21.1702, lon: 72.8311, region: 'west', ext: true },
        vadodara: { name: 'Vadodara', lat: 22.3072, lon: 73.1812, region: 'west', ext: true },
        rajkot: { name: 'Rajkot', lat: 22.3039, lon: 70.8022, region: 'west', ext: true },
        bhavnagar: { name: 'Bhavnagar', lat: 21.7645, lon: 72.1519, region: 'west', ext: true },
        jamnagar: { name: 'Jamnagar', lat: 22.4707, lon: 70.0577, region: 'west', ext: true },
        nashik: { name: 'Nashik', lat: 19.9975, lon: 73.7898, region: 'west', ext: true },
        aurangabad: { name: 'Chhatrapati Sambhajinagar', lat: 19.8762, lon: 75.3433, region: 'west', ext: true },
        solapur: { name: 'Solapur', lat: 17.6599, lon: 75.9064, region: 'west', ext: true },
        kolhapur: { name: 'Kolhapur', lat: 16.7050, lon: 74.2433, region: 'west', ext: true },
        thane: { name: 'Thane', lat: 19.2183, lon: 72.9781, region: 'west', ext: true },
        navimumbai: { name: 'Navi Mumbai', lat: 19.0330, lon: 73.0297, region: 'west', ext: true },
        panaji: { name: 'Panaji (Goa)', lat: 15.4909, lon: 73.8278, region: 'west', ext: true },
        jabalpur: { name: 'Jabalpur', lat: 23.1815, lon: 79.9864, region: 'central', ext: true },
        gwalior: { name: 'Gwalior', lat: 26.2183, lon: 78.1828, region: 'central', ext: true },
        ujjain: { name: 'Ujjain', lat: 23.1765, lon: 75.7885, region: 'central', ext: true },
        amravati: { name: 'Amravati', lat: 20.9374, lon: 77.7796, region: 'central', ext: true },
        akola: { name: 'Akola', lat: 20.7002, lon: 77.0082, region: 'central', ext: true },
        chandrapur: { name: 'Chandrapur', lat: 19.9615, lon: 79.2961, region: 'central', ext: true },
        ranchi: { name: 'Ranchi', lat: 23.3441, lon: 85.3096, region: 'east', ext: true },
        jamshedpur: { name: 'Jamshedpur', lat: 22.8046, lon: 86.2029, region: 'east', ext: true },
        dhanbad: { name: 'Dhanbad', lat: 23.7957, lon: 86.4304, region: 'east', ext: true },
        asansol: { name: 'Asansol', lat: 23.6739, lon: 86.9524, region: 'east', ext: true },
        durgapur: { name: 'Durgapur', lat: 23.5204, lon: 87.3119, region: 'east', ext: true },
        howrah: { name: 'Howrah', lat: 22.5958, lon: 88.2636, region: 'east', ext: true },
        siliguri: { name: 'Siliguri', lat: 26.7271, lon: 88.3953, region: 'east', ext: true },
        bidhannagar: { name: 'Bidhannagar', lat: 22.5808, lon: 88.4200, region: 'east', ext: true },
        bardhaman: { name: 'Bardhaman', lat: 23.2324, lon: 87.8615, region: 'east', ext: true },
        kharagpur: { name: 'Kharagpur', lat: 22.3460, lon: 87.2320, region: 'east', ext: true },
        haldia: { name: 'Haldia', lat: 22.0667, lon: 88.0698, region: 'east', ext: true },
        rourkela: { name: 'Rourkela', lat: 22.2604, lon: 84.8536, region: 'east', ext: true },
        // ── Ward Atlas cities from the ESRI Living Atlas layer that had no
        // CITIES entry yet. Needed so their live-air layer has a point to
        // interpolate from; coordinates are each city's own ward centroid. ──
        aizawl: { name: 'Aizawl', lat: 23.7350, lon: 92.7176, region: 'east', ext: true },
        ambala: { name: 'Ambala', lat: 30.3606, lon: 76.8129, region: 'north', ext: true },
        arrah: { name: 'Arrah', lat: 25.5626, lon: 84.6698, region: 'east', ext: true },
        bhilai: { name: 'Bhilai', lat: 21.2012, lon: 81.3586, region: 'central', ext: true },
        biharsharif: { name: 'Bihar Sharif', lat: 25.2030, lon: 85.5214, region: 'east', ext: true },
        bilaspur: { name: 'Bilaspur', lat: 22.0791, lon: 82.1577, region: 'central', ext: true },
        damoh: { name: 'Damoh', lat: 23.8363, lon: 79.4421, region: 'central', ext: true },
        davanagere: { name: 'Davanagere', lat: 14.4627, lon: 75.9194, region: 'south', ext: true },
        dharamshala: { name: 'Dharamshala', lat: 32.2122, lon: 76.3304, region: 'north', ext: true },
        gurugram: { name: 'Gurugram', lat: 28.4635, lon: 77.0363, region: 'north', ext: true },
        itanagar: { name: 'Itanagar', lat: 27.0968, lon: 93.6563, region: 'east', ext: true },
        jhansi: { name: 'Jhansi', lat: 25.4510, lon: 78.5670, region: 'north', ext: true },
        kakinada: { name: 'Kakinada', lat: 16.9576, lon: 82.2375, region: 'south', ext: true },
        kalyandombivli: { name: 'Kalyan-Dombivli', lat: 19.2284, lon: 73.1205, region: 'west', ext: true },
        karnal: { name: 'Karnal', lat: 29.6830, lon: 76.9884, region: 'north', ext: true },
        katihar: { name: 'Katihar', lat: 25.5416, lon: 87.5677, region: 'east', ext: true },
        kohima: { name: 'Kohima', lat: 25.6674, lon: 94.1032, region: 'east', ext: true },
        korba: { name: 'Korba', lat: 22.3742, lon: 82.6950, region: 'central', ext: true },
        murwara: { name: 'Murwara', lat: 23.8284, lon: 80.3951, region: 'central', ext: true },
        nandedwaghala: { name: 'Nanded-Waghala', lat: 19.1597, lon: 77.3161, region: 'west', ext: true },
        nayaraipur: { name: 'Naya Raipur', lat: 21.1605, lon: 81.7844, region: 'central', ext: true },
        pimprichinchwad: { name: 'Pimpri Chinchwad', lat: 18.6303, lon: 73.8054, region: 'west', ext: true },
        portblair: { name: 'Port Blair', lat: 11.6502, lon: 92.7294, region: 'south', ext: true },
        ratlam: { name: 'Ratlam', lat: 23.3302, lon: 75.0373, region: 'central', ext: true },
        raurkela: { name: 'Raurkela', lat: 22.2314, lon: 84.8468, region: 'east', ext: true },
        sagar: { name: 'Sagar', lat: 23.8372, lon: 78.7394, region: 'central', ext: true },
        sasaram: { name: 'Sasaram', lat: 24.9503, lon: 84.0165, region: 'east', ext: true },
        satna: { name: 'Satna', lat: 24.5685, lon: 80.8375, region: 'central', ext: true },
        shivamogga: { name: 'Shivamogga', lat: 13.9322, lon: 75.5720, region: 'south', ext: true },
        silchar: { name: 'Silchar', lat: 24.8207, lon: 92.7961, region: 'east', ext: true },
        silvassa: { name: 'Silvassa', lat: 20.2752, lon: 73.0055, region: 'west', ext: true },
        siwan: { name: 'Siwan', lat: 26.2207, lon: 84.3570, region: 'east', ext: true },
        thanesar: { name: 'Thanesar', lat: 29.9688, lon: 76.8469, region: 'north', ext: true },
        tumakuru: { name: 'Tumakuru', lat: 13.3366, lon: 77.1079, region: 'south', ext: true },
        vasaivirar: { name: 'Vasai-Virar', lat: 19.4199, lon: 72.8251, region: 'west', ext: true },
        vizianagaram: { name: 'Vizianagaram', lat: 18.1143, lon: 83.4062, region: 'south', ext: true },
        bhubaneswar: { name: 'Bhubaneswar', lat: 20.2961, lon: 85.8245, region: 'east', ext: true },
        cuttack: { name: 'Cuttack', lat: 20.4625, lon: 85.8830, region: 'east', ext: true },
        dibrugarh: { name: 'Dibrugarh', lat: 27.4728, lon: 94.9120, region: 'east', ext: true },
        agartala: { name: 'Agartala', lat: 23.8315, lon: 91.2868, region: 'east', ext: true },
        shillong: { name: 'Shillong', lat: 25.5788, lon: 91.8933, region: 'east', ext: true },
        imphal: { name: 'Imphal', lat: 24.8170, lon: 93.9368, region: 'east', ext: true },
        gangtok: { name: 'Gangtok', lat: 27.3389, lon: 88.6065, region: 'east', ext: true },
        mysuru: { name: 'Mysuru', lat: 12.2958, lon: 76.6394, region: 'south', ext: true },
        mangaluru: { name: 'Mangaluru', lat: 12.9141, lon: 74.8560, region: 'south', ext: true },
        hubballi: { name: 'Hubballi', lat: 15.3647, lon: 75.1240, region: 'south', ext: true },
        belagavi: { name: 'Belagavi', lat: 15.8497, lon: 74.4977, region: 'south', ext: true },
        kalaburagi: { name: 'Kalaburagi', lat: 17.3297, lon: 76.8343, region: 'south', ext: true },
        vijayawada: { name: 'Vijayawada', lat: 16.5062, lon: 80.6480, region: 'south', ext: true },
        guntur: { name: 'Guntur', lat: 16.3067, lon: 80.4365, region: 'south', ext: true },
        nellore: { name: 'Nellore', lat: 14.4426, lon: 79.9865, region: 'south', ext: true },
        tirupati: { name: 'Tirupati', lat: 13.6288, lon: 79.4192, region: 'south', ext: true },
        kurnool: { name: 'Kurnool', lat: 15.8281, lon: 78.0373, region: 'south', ext: true },
        warangal: { name: 'Warangal', lat: 17.9784, lon: 79.5941, region: 'south', ext: true },
        nizamabad: { name: 'Nizamabad', lat: 18.6725, lon: 78.0940, region: 'south', ext: true },
        madurai: { name: 'Madurai', lat: 9.9252, lon: 78.1198, region: 'south', ext: true },
        tiruchirappalli: { name: 'Tiruchirappalli', lat: 10.7905, lon: 78.7047, region: 'south', ext: true },
        salem: { name: 'Salem', lat: 11.6643, lon: 78.1460, region: 'south', ext: true },
        tirunelveli: { name: 'Tirunelveli', lat: 8.7139, lon: 77.7567, region: 'south', ext: true },
        erode: { name: 'Erode', lat: 11.3410, lon: 77.7172, region: 'south', ext: true },
        vellore: { name: 'Vellore', lat: 12.9165, lon: 79.1325, region: 'south', ext: true },
        thoothukudi: { name: 'Thoothukudi', lat: 8.7642, lon: 78.1348, region: 'south', ext: true },
        kozhikode: { name: 'Kozhikode', lat: 11.2588, lon: 75.7804, region: 'south', ext: true },
        thrissur: { name: 'Thrissur', lat: 10.5276, lon: 76.2144, region: 'south', ext: true },
        kollam: { name: 'Kollam', lat: 8.8932, lon: 76.6141, region: 'south', ext: true },
        kannur: { name: 'Kannur', lat: 11.8745, lon: 75.3704, region: 'south', ext: true },
        puducherry: { name: 'Puducherry', lat: 11.9416, lon: 79.8083, region: 'south', ext: true }
    };

    const INDIAN_CITIES = Object.keys(CITIES).filter(k => CITIES[k].region !== 'intl');
    // Core set eagerly fetched on load (extended cities are lazy-fetched on select).
    const CORE_CITIES = INDIAN_CITIES.filter(k => !CITIES[k].ext);
    let aqiData = {};
    let charts = {};
    let map = null;
    let mapMarkers = [];
    let usingLiveData = false;



    // ── Language / i18n System ──
    const TITLES = {
        en: 'जनवायु', hi: 'जनवायु', mr: 'जनवायू', ta: 'ஜன்வாயு', bn: 'জনবায়ু'
    };

    const I18N = {
        en: {
            hero_question: 'What are you breathing, <em>right now</em>?',
            hero_question_sub: 'Live air from India&rsquo;s continuous monitoring network, annual estimates for 983,149 areas, from states down to villages, in 5 languages.',
            hero_find_place: 'Your city, ward or village',
            hero_find_near: 'Near me',
            askhome_eyebrow: 'Ask JanVayu',
            askhome_title: 'Ask a question about the air, in your own words',
            askhome_sub: 'Live PM2.5, exposure and health calculators, rankings and trends, RTI drafts. Every answer names the source it came from, and answers in 10 Indian languages.',
            askhome_placeholder: 'e.g. Should I go jogging today?',
            askhome_button: 'Ask',
            about_heading: 'About JanVayu',
            about_intro: 'JanVayu (<span lang="hi">जनवायु</span>, meaning &ldquo;People&rsquo;s Air&rdquo;) is a citizen-led platform documenting India&rsquo;s air quality crisis: its live data, its human toll, its policies and its public memory. It brings together real-time PM2.5 across <strong>160 cities</strong>, a boundary atlas covering every administrative area in India, a live forecast and farm-fire tracker, health and economic-impact research, policy and accountability tracking, RTI tools, the <a href="/ask/">Ask JanVayu</a> AI assistant, and a multilingual wall of citizen testimony. Every figure is sourced and open. It is a public record, built for the <strong>#AQIForJanHit</strong> effort.',
            about_mission_h: 'Our Mission',
            about_mission_p1: 'JanVayu exists because clean air is a fundamental right. We measure the distance between what governments promise and what people actually breathe, using independent data, peer-reviewed research and RTI responses that anyone can check for themselves.',
            about_mission_p2: 'This platform is part of <strong>AirQuality for Janhit by MMSF Fellows, AIPC</strong>, the broader <strong>#AQIForJanHit</strong> campaign. We use real-time monitoring data, peer-reviewed research, RTI responses, and independent analysis to provide the accountability that India&rsquo;s air quality crisis demands.',
            about_datasources_h: 'Data Sources',
            about_partners_h: 'Janhit Partners',
            about_partners_intro: 'The organisations and initiatives JanVayu works alongside in the <strong>#AQIForJanHit</strong> effort for clean air as a public good.',
            hero_title: "India's air is killing <em>1.72 million people</em> every year",
            hero_sub: "JanVayu is India's citizen-led air quality platform. We track live pollution data, measure health impacts, follow the money, and hold governments accountable. Clean air is a right.",
            tagline: "Citizen Air Quality Platform",
            nav_myair: "My Air",
            nav_citydata: "Maps & Places",
            nav_data: "Health & Trends",
            nav_monitor: "Monitoring",
            nav_account: "Accountability",
            nav_action: "Take Action",
            nav_learn: "Learn",
            nav_resources: "Resources",
            nav_more: "More sections",
            nav_grp_health: "Health",
            nav_grp_learn: "Learn",
            nav_grp_resources: "Resources",
            nav_grp_about: "About",
            // Dropdown items
            dd_health: "Health Impact", dd_economic: "Economic Cost", dd_children: "Children's Health",
            dd_indoor: "Indoor Air", dd_trends: "Historical Trends",
            dd_compare: "City Comparison", dd_map: "Live Map", dd_forecast: "Air Quality Forecast",
            dd_policy: "Policy Tracker", dd_budget: "Budget Tracker", dd_accountability: "Political Accountability",
            dd_corporate: "Industrial Sources", dd_mission: "Mission Tracker", dd_progress: "Clean Air Wins",
            dd_actions: "Take Action", dd_citizen: "Citizen Plan", dd_legal: "Legal Framework",
            dd_voices: "Citizen Voices", dd_testimony: "Citizen Testimony", dd_migration: "Migration & Displacement",
            dd_tools: "Tools", dd_resources: "Reading List", dd_downloads: "Downloads", dd_about: "About",
            // Mobile nav groups
            navgroup_myair: "My Air", navgroup_citydata: "Maps & Places", navgroup_health: "Health & Trends",
            navgroup_learn: "Learn",
            mg_data: "Data & Analysis", mg_monitor: "Monitoring", mg_account: "Accountability",
            mg_action: "Take Action", mg_resources: "Resources",
            // Stats
            deaths_year: "Deaths/Year", annual_cost: "Annual Cost", delhi_pm25: "Delhi Annual PM2.5",
            right_now: "Right now",
            // UI
            back_home: "Back to home",
            // Footer
            lang_note: ""
        },
        hi: {
            hero_question: 'आप <em>अभी</em> क्या साँस ले रहे हैं?',
            hero_question_sub: 'भारत के सतत निगरानी नेटवर्क से लाइव हवा, 983,149 क्षेत्रों के वार्षिक अनुमान, राज्यों से लेकर गाँवों तक, 5 भाषाओं में।',
            hero_find_place: 'आपका शहर, वार्ड या गाँव',
            hero_find_near: 'मेरे पास',
            askhome_eyebrow: 'जनवायु से पूछें',
            askhome_title: 'हवा के बारे में अपने शब्दों में सवाल पूछें',
            askhome_sub: 'लाइव पीएम2.5, जोखिम और स्वास्थ्य गणनाएँ, रैंकिंग और रुझान, आरटीआई मसौदे। हर उत्तर अपना स्रोत बताता है, और 10 भारतीय भाषाओं में जवाब देता है।',
            askhome_placeholder: 'जैसे, क्या मैं आज दौड़ने जाऊँ?',
            askhome_button: 'पूछें',
            about_heading: 'जनवायु के बारे में',
            about_intro: 'जनवायु (<span lang="hi">जनवायु</span>, यानी &ldquo;लोगों की हवा&rdquo;) एक नागरिक-नेतृत्व वाला मंच है जो भारत के वायु गुणवत्ता संकट का दस्तावेज़ीकरण करता है: इसका लाइव डेटा, इसकी मानवीय क्षति, इसकी नीतियाँ और इसकी सार्वजनिक स्मृति। यह <strong>160 शहरों</strong> का रीयल-टाइम पीएम2.5, भारत के हर प्रशासनिक क्षेत्र का सीमा-एटलस, लाइव पूर्वानुमान और खेत-आग ट्रैकर, स्वास्थ्य और आर्थिक-प्रभाव शोध, नीति और जवाबदेही ट्रैकिंग, आरटीआई उपकरण, <a href="/ask/">Ask JanVayu</a> एआई सहायक, और नागरिक गवाही की बहुभाषी दीवार को एक साथ लाता है। हर आँकड़ा स्रोत-सहित और खुला है। यह एक सार्वजनिक अभिलेख है, जो <strong>#AQIForJanHit</strong> प्रयास के लिए बनाया गया है।',
            about_mission_h: 'हमारा उद्देश्य',
            about_mission_p1: 'जनवायु इसलिए है क्योंकि स्वच्छ हवा एक मौलिक अधिकार है। हम मापते हैं कि सरकारें जो वादा करती हैं और लोग वास्तव में जो हवा साँस लेते हैं, उनके बीच कितना फ़ासला है, स्वतंत्र डेटा, सहकर्मी-समीक्षित शोध और आरटीआई जवाबों के आधार पर, जिन्हें कोई भी ख़ुद जाँच सकता है।',
            about_mission_p2: 'यह मंच <strong>AirQuality for Janhit by MMSF Fellows, AIPC</strong> का हिस्सा है, यानी व्यापक <strong>#AQIForJanHit</strong> अभियान। हम रीयल-टाइम निगरानी डेटा, सहकर्मी-समीक्षित शोध, आरटीआई जवाब और स्वतंत्र विश्लेषण का उपयोग करके वह जवाबदेही प्रदान करते हैं जिसकी भारत के वायु गुणवत्ता संकट को आवश्यकता है।',
            about_datasources_h: 'डेटा स्रोत',
            about_partners_h: 'जनहित सहयोगी',
            about_partners_intro: 'स्वच्छ हवा को सार्वजनिक हित बनाने के <strong>#AQIForJanHit</strong> प्रयास में जनवायु जिन संगठनों और पहलों के साथ मिलकर काम करता है।',
            hero_title: "भारत की हवा हर साल <em>17.2 लाख (1.72 मिलियन) लोगों</em> की जान ले रही है",
            hero_sub: "जनवायु भारत का नागरिक-संचालित वायु गुणवत्ता मंच है। हम प्रदूषण के आंकड़े, स्वास्थ्य प्रभाव, बजट का हिसाब और सरकारी जवाबदेही पर नज़र रखते हैं। स्वच्छ हवा एक अधिकार है।",
            tagline: "नागरिक वायु गुणवत्ता मंच",
            nav_myair: "मेरी हवा",
            nav_citydata: "नक्शे और जगहें",
            nav_data: "स्वास्थ्य और रुझान",
            nav_monitor: "निगरानी",
            nav_account: "जवाबदेही",
            nav_action: "कार्रवाई करें",
            nav_learn: "जानें",
            nav_resources: "संसाधन",
            nav_more: "अधिक अनुभाग",
            nav_grp_health: "स्वास्थ्य",
            nav_grp_learn: "जानें",
            nav_grp_resources: "संसाधन",
            nav_grp_about: "परिचय",
            dd_health: "स्वास्थ्य प्रभाव", dd_economic: "आर्थिक लागत", dd_children: "बाल स्वास्थ्य",
            dd_indoor: "घरेलू वायु", dd_trends: "ऐतिहासिक रुझान",
            dd_compare: "शहर तुलना", dd_map: "लाइव मानचित्र", dd_forecast: "AQI पूर्वानुमान",
            dd_policy: "नीति ट्रैकर", dd_budget: "बजट ट्रैकर", dd_accountability: "राजनीतिक",
            dd_corporate: "औद्योगिक स्रोत", dd_mission: "मिशन ट्रैकर", dd_progress: "स्वच्छ हवा जीत",
            dd_actions: "कार्रवाई करें", dd_citizen: "नागरिक योजना", dd_legal: "कानूनी ढांचा",
            dd_voices: "नागरिक आवाज़ें", dd_testimony: "नागरिक गवाही", dd_migration: "पलायन",
            dd_tools: "उपकरण", dd_resources: "पठन सूची", dd_downloads: "डाउनलोड", dd_about: "परिचय",
            navgroup_myair: "मेरी हवा", navgroup_citydata: "नक्शे और जगहें", navgroup_health: "स्वास्थ्य और रुझान",
            navgroup_learn: "जानें",
            mg_data: "डेटा और विश्लेषण", mg_monitor: "निगरानी", mg_account: "जवाबदेही",
            mg_action: "कार्रवाई करें", mg_resources: "संसाधन",
            deaths_year: "मौतें/वर्ष", annual_cost: "वार्षिक लागत", delhi_pm25: "दिल्ली वार्षिक PM2.5",
            right_now: "अभी",
            back_home: "मुख्य पृष्ठ पर वापस",
            lang_note: "विस्तृत विश्लेषण अंग्रेज़ी में उपलब्ध है। हिन्दी अनुवाद चरणबद्ध रूप से जोड़ा जा रहा है।"
        },
        ta: {
            hero_question: '<em>இப்போது</em> நீங்கள் என்ன சுவாசிக்கிறீர்கள்?',
            hero_question_sub: 'இந்தியாவின் தொடர் கண்காணிப்பு வலையமைப்பிலிருந்து நேரடி காற்று, 983,149 பகுதிகளுக்கான ஆண்டு மதிப்பீடுகள், மாநிலங்கள் முதல் கிராமங்கள் வரை, 5 மொழிகளில்.',
            hero_find_place: 'உங்கள் நகரம், வார்டு அல்லது கிராமம்',
            hero_find_near: 'எனக்கு அருகில்',
            askhome_eyebrow: 'ஜன்வாயுவிடம் கேளுங்கள்',
            askhome_title: 'காற்றைப் பற்றி உங்கள் சொந்த வார்த்தைகளில் கேளுங்கள்',
            askhome_sub: 'நேரடி PM2.5, வெளிப்பாடு மற்றும் உடல்நல கணக்கீடுகள், தரவரிசைகள் மற்றும் போக்குகள், தகவல் அறியும் உரிமை வரைவுகள். ஒவ்வொரு பதிலும் அதன் ஆதாரத்தைக் குறிப்பிடுகிறது, 10 இந்திய மொழிகளில் பதிலளிக்கிறது.',
            askhome_placeholder: 'எ.கா. இன்று ஓட்டப்பயிற்சி செல்லலாமா?',
            askhome_button: 'கேள்',
            about_heading: 'ஜன்வாயு பற்றி',
            about_intro: 'ஜன்வாயு (<span lang="hi">जनवायु</span>, அதாவது &ldquo;மக்களின் காற்று&rdquo;) என்பது இந்தியாவின் காற்று தர நெருக்கடியை ஆவணப்படுத்தும் ஒரு குடிமக்கள் தலைமையிலான தளம்: அதன் நேரடி தரவு, அதன் மனித இழப்பு, அதன் கொள்கைகள் மற்றும் அதன் பொது நினைவு. இது <strong>160 நகரங்களில்</strong> நிகழ்நேர PM2.5, இந்தியாவின் ஒவ்வொரு நிர்வாகப் பகுதியையும் உள்ளடக்கிய எல்லை அட்லஸ், நேரடி முன்னறிவிப்பு மற்றும் வயல்-தீ கண்காணிப்பு, சுகாதார மற்றும் பொருளாதார-தாக்க ஆராய்ச்சி, கொள்கை மற்றும் பொறுப்புக்கூறல் கண்காணிப்பு, RTI கருவிகள், <a href="/ask/">Ask JanVayu</a> AI உதவியாளர், மற்றும் குடிமக்கள் சாட்சியத்தின் பன்மொழி சுவர் ஆகியவற்றை ஒன்றிணைக்கிறது. ஒவ்வொரு புள்ளிவிவரமும் ஆதாரத்துடன் திறந்தே உள்ளது. இது <strong>#AQIForJanHit</strong> முயற்சிக்காக உருவாக்கப்பட்ட ஒரு பொது பதிவு.',
            about_mission_h: 'எங்கள் நோக்கம்',
            about_mission_p1: 'தூய்மையான காற்று ஒரு அடிப்படை உரிமை என்பதால் ஜன்வாயு உள்ளது. அரசாங்கங்கள் அளிக்கும் வாக்குறுதிகளுக்கும் மக்கள் உண்மையில் சுவாசிக்கும் காற்றுக்கும் இடையிலான இடைவெளியை நாங்கள் அளக்கிறோம். இதற்கு யார் வேண்டுமானாலும் சரிபார்க்கக்கூடிய சுயாதீன தரவு, சக மதிப்பாய்வு ஆராய்ச்சி மற்றும் RTI பதில்களைப் பயன்படுத்துகிறோம்.',
            about_mission_p2: 'இந்த தளம் <strong>AirQuality for Janhit by MMSF Fellows, AIPC</strong> இன் ஒரு பகுதி, அதாவது பரந்த <strong>#AQIForJanHit</strong> பிரச்சாரம். நிகழ்நேர கண்காணிப்பு தரவு, சக மதிப்பாய்வு ஆராய்ச்சி, RTI பதில்கள் மற்றும் சுயாதீன பகுப்பாய்வைப் பயன்படுத்தி இந்தியாவின் காற்று தர நெருக்கடி கோரும் பொறுப்புக்கூறலை நாங்கள் வழங்குகிறோம்.',
            about_datasources_h: 'தரவு ஆதாரங்கள்',
            about_partners_h: 'ஜன்ஹித் பங்காளர்கள்',
            about_partners_intro: 'தூய்மையான காற்றை பொது நலனாக்கும் <strong>#AQIForJanHit</strong> முயற்சியில் ஜன்வாயு இணைந்து செயல்படும் அமைப்புகள் மற்றும் முயற்சிகள்.',
            hero_title: "இந்தியாவின் காற்று ஆண்டுதோறும் <em>17.2 லட்சம் (1.72 மில்லியன்) பேரைக்</em> கொல்கிறது",
            hero_sub: "ஜன்வாயு இந்தியாவின் குடிமக்கள் வழிநடத்தும் காற்றுத் தர தளமாகும். நாங்கள் மாசு தரவுகள், சுகாதார பாதிப்புகள், பட்ஜெட் கணக்கு மற்றும் அரசின் பொறுப்புணர்வை கண்காணிக்கிறோம். சுத்தமான காற்று ஒரு உரிமை.",
            tagline: "குடிமக்கள் காற்றுத் தர தளம்",
            nav_myair: "என் காற்று",
            nav_citydata: "வரைபடங்கள் & இடங்கள்",
            nav_data: "சுகாதாரம் & போக்கு",
            nav_monitor: "கண்காணிப்பு",
            nav_account: "பொறுப்புணர்வு",
            nav_action: "நடவடிக்கை எடுங்கள்",
            nav_learn: "கற்றுக்கொள்",
            nav_resources: "வளங்கள்",
            nav_more: "மேலும் பிரிவுகள்",
            nav_grp_health: "சுகாதாரம்",
            nav_grp_learn: "அறிக",
            nav_grp_resources: "வளங்கள்",
            nav_grp_about: "எங்களைப் பற்றி",
            dd_health: "சுகாதார பாதிப்பு", dd_economic: "பொருளாதார செலவு", dd_children: "குழந்தை சுகாதாரம்",
            dd_indoor: "உட்புற காற்று", dd_trends: "வரலாற்று போக்கு",
            dd_compare: "நகர ஒப்பீடு", dd_map: "நேரடி வரைபடம்", dd_forecast: "AQI கணிப்பு",
            dd_policy: "கொள்கை கண்காணிப்பான்", dd_budget: "பட்ஜெட் கண்காணிப்பான்", dd_accountability: "அரசியல்",
            dd_corporate: "தொழிற்சாலை ஆதாரங்கள்", dd_mission: "மிஷன் கண்காணிப்பான்", dd_progress: "சுத்தக்காற்று வெற்றிகள்",
            dd_actions: "நடவடிக்கை எடுங்கள்", dd_citizen: "குடிமக்கள் திட்டம்", dd_legal: "சட்ட கட்டமைப்பு",
            dd_voices: "குடிமக்கள் குரல்கள்", dd_testimony: "குடிமக்கள் சாட்சியம்", dd_migration: "இடப்பெயர்வு",
            dd_tools: "கருவிகள்", dd_resources: "வாசிப்புப் பட்டியல்", dd_downloads: "பதிவிறக்கங்கள்", dd_about: "பற்றி",
            navgroup_myair: "என் காற்று", navgroup_citydata: "வரைபடங்கள் & இடங்கள்", navgroup_health: "சுகாதாரம் & போக்கு",
            navgroup_learn: "கற்றுக்கொள்",
            mg_data: "தரவு & பகுப்பாய்வு", mg_monitor: "கண்காணிப்பு", mg_account: "பொறுப்புணர்வு",
            mg_action: "நடவடிக்கை எடுங்கள்", mg_resources: "வளங்கள்",
            deaths_year: "இறப்புகள்/ஆண்டு", annual_cost: "ஆண்டு செலவு", delhi_pm25: "டெல்லி ஆண்டு PM2.5",
            right_now: "இப்போது",
            back_home: "முகப்புக்குத் திரும்பு",
            lang_note: "விரிவான பகுப்பாய்வு ஆங்கிலத்தில் உள்ளது. தமிழ் மொழிபெயர்ப்பு படிப்படியாக சேர்க்கப்படுகிறது."
        },
        mr: {
            hero_question: 'तुम्ही <em>आत्ता</em> काय श्वास घेत आहात?',
            hero_question_sub: 'भारताच्या सतत निरीक्षण जाळ्यातून थेट हवा, 983,149 क्षेत्रांचे वार्षिक अंदाज, राज्यांपासून गावांपर्यंत, 5 भाषांमध्ये.',
            hero_find_place: 'तुमचे शहर, वॉर्ड किंवा गाव',
            hero_find_near: 'माझ्याजवळ',
            askhome_eyebrow: 'जनवायुला विचारा',
            askhome_title: 'हवेबद्दल आपल्या शब्दांत प्रश्न विचारा',
            askhome_sub: 'थेट पीएम2.5, संपर्क आणि आरोग्य गणना, क्रमवारी आणि कल, माहिती अधिकार मसुदे. प्रत्येक उत्तर त्याचा स्रोत सांगते, आणि 10 भारतीय भाषांमध्ये उत्तर देते.',
            askhome_placeholder: 'उदा. आज धावायला जाऊ का?',
            askhome_button: 'विचारा',
            about_heading: 'जनवायु विषयी',
            about_intro: 'जनवायु (<span lang="hi">जनवायु</span>, म्हणजे &ldquo;लोकांची हवा&rdquo;) हे भारताच्या हवा गुणवत्ता संकटाचे दस्तऐवजीकरण करणारे एक नागरिक-नेतृत्वाखालील व्यासपीठ आहे: त्याचा थेट डेटा, त्याची मानवी हानी, त्याची धोरणे आणि त्याची सार्वजनिक स्मृती. हे <strong>160 शहरांतील</strong> रिअल-टाइम PM2.5, भारतातील प्रत्येक प्रशासकीय क्षेत्राचा सीमा-नकाशा, थेट अंदाज आणि शेत-आग ट्रॅकर, आरोग्य आणि आर्थिक-परिणाम संशोधन, धोरण आणि उत्तरदायित्व ट्रॅकिंग, आरटीआय साधने, <a href="/ask/">Ask JanVayu</a> AI सहाय्यक, आणि नागरिक साक्षीची बहुभाषिक भिंत एकत्र आणते. प्रत्येक आकडा स्रोतासह आणि खुला आहे. हे <strong>#AQIForJanHit</strong> प्रयत्नासाठी तयार केलेले सार्वजनिक अभिलेख आहे.',
            about_mission_h: 'आमचे ध्येय',
            about_mission_p1: 'जनवायु अस्तित्वात आहे कारण स्वच्छ हवा हा मूलभूत अधिकार आहे. सरकारे जी आश्वासने देतात आणि लोक प्रत्यक्षात जी हवा श्वासात घेतात, यांच्यातील अंतर आम्ही मोजतो. त्यासाठी कोणीही स्वतः तपासू शकेल असा स्वतंत्र डेटा, समवयस्क-पुनरावलोकित संशोधन आणि आरटीआय उत्तरे वापरतो.',
            about_mission_p2: 'हे व्यासपीठ <strong>AirQuality for Janhit by MMSF Fellows, AIPC</strong> चा भाग आहे, म्हणजेच व्यापक <strong>#AQIForJanHit</strong> मोहीम. रिअल-टाइम निरीक्षण डेटा, समवयस्क-पुनरावलोकित संशोधन, आरटीआय उत्तरे आणि स्वतंत्र विश्लेषण वापरून आम्ही भारताच्या हवा गुणवत्ता संकटाला आवश्यक असलेले उत्तरदायित्व प्रदान करतो.',
            about_datasources_h: 'डेटा स्रोत',
            about_partners_h: 'जनहित भागीदार',
            about_partners_intro: 'स्वच्छ हवा हा सार्वजनिक हिताचा विषय बनवण्याच्या <strong>#AQIForJanHit</strong> प्रयत्नात जनवायु ज्या संस्था आणि उपक्रमांसोबत काम करते.',
            hero_title: "भारतातील हवा दरवर्षी <em>17.2 लाख (1.72 दशलक्ष) लोकांचा</em> बळी घेत आहे",
            hero_sub: "जनवायू हे भारताचे नागरिक-संचालित हवा गुणवत्ता व्यासपीठ आहे. आम्ही प्रदूषणाचे आकडे, आरोग्यावरील परिणाम, बजेटचा मागोवा आणि सरकारी जबाबदारी यांवर लक्ष ठेवतो. स्वच्छ हवा हा एक हक्क आहे.",
            tagline: "नागरिक हवा गुणवत्ता व्यासपीठ",
            nav_myair: "माझी हवा",
            nav_citydata: "नक्शे और जगहें",
            nav_data: "आरोग्य आणि कल",
            nav_monitor: "देखरेख",
            nav_account: "जबाबदारी",
            nav_action: "कृती करा",
            nav_learn: "शिका",
            nav_resources: "संसाधने",
            nav_more: "अधिक विभाग",
            nav_grp_health: "आरोग्य",
            nav_grp_learn: "जाणून घ्या",
            nav_grp_resources: "संसाधने",
            nav_grp_about: "आमच्याविषयी",
            dd_health: "आरोग्य प्रभाव", dd_economic: "आर्थिक खर्च", dd_children: "बाल आरोग्य",
            dd_indoor: "घरातील हवा", dd_trends: "ऐतिहासिक कल",
            dd_compare: "शहर तुलना", dd_map: "थेट नकाशा", dd_forecast: "AQI अंदाज",
            dd_policy: "धोरण ट्रॅकर", dd_budget: "बजेट ट्रॅकर", dd_accountability: "राजकीय",
            dd_corporate: "औद्योगिक स्रोत", dd_mission: "मिशन ट्रॅकर", dd_progress: "स्वच्छ हवा यश",
            dd_actions: "कृती करा", dd_citizen: "नागरिक योजना", dd_legal: "कायदेशीर चौकट",
            dd_voices: "नागरिक आवाज", dd_testimony: "नागरिक साक्ष", dd_migration: "स्थलांतर",
            dd_tools: "साधने", dd_resources: "वाचन सूची", dd_downloads: "डाउनलोड", dd_about: "माहिती",
            navgroup_myair: "माझी हवा", navgroup_citydata: "नक्शे और जगहें", navgroup_health: "आरोग्य आणि कल",
            navgroup_learn: "शिका",
            mg_data: "डेटा आणि विश्लेषण", mg_monitor: "देखरेख", mg_account: "जबाबदारी",
            mg_action: "कृती करा", mg_resources: "संसाधने",
            deaths_year: "मृत्यू/वर्ष", annual_cost: "वार्षिक खर्च", delhi_pm25: "दिल्ली वार्षिक PM2.5",
            right_now: "आत्ता",
            back_home: "मुख्यपृष्ठावर परत",
            lang_note: "तपशीलवार विश्लेषण इंग्रजीत उपलब्ध आहे. मराठी भाषांतर टप्प्याटप्प्याने जोडले जात आहे."
        },
        bn: {
            hero_question: 'আপনি <em>এখন</em> কী শ্বাস নিচ্ছেন?',
            hero_question_sub: 'ভারতের ধারাবাহিক পর্যবেক্ষণ নেটওয়ার্ক থেকে সরাসরি বাতাস, 983,149 এলাকার বার্ষিক অনুমান, রাজ্য থেকে গ্রাম পর্যন্ত, 5টি ভাষায়।',
            hero_find_place: 'আপনার শহর, ওয়ার্ড বা গ্রাম',
            hero_find_near: 'আমার কাছে',
            askhome_eyebrow: 'জনবায়ুকে জিজ্ঞাসা করুন',
            askhome_title: 'বাতাস নিয়ে নিজের ভাষায় প্রশ্ন করুন',
            askhome_sub: 'সরাসরি পিএম২.৫, সংস্পর্শ ও স্বাস্থ্য হিসাব, ক্রমতালিকা ও প্রবণতা, তথ্য অধিকার খসড়া। প্রতিটি উত্তর তার সূত্র জানায়, এবং 10টি ভারতীয় ভাষায় উত্তর দেয়।',
            askhome_placeholder: 'যেমন, আজ কি দৌড়াতে যাব?',
            askhome_button: 'জিজ্ঞাসা',
            about_heading: 'জনবায়ু সম্পর্কে',
            about_intro: 'জনবায়ু (<span lang="hi">जनवायु</span>, অর্থাৎ &ldquo;জনগণের বাতাস&rdquo;) হল একটি নাগরিক-নেতৃত্বাধীন প্ল্যাটফর্ম যা ভারতের বায়ুর মানের সংকট নথিভুক্ত করে: এর সরাসরি তথ্য, এর মানবিক ক্ষতি, এর নীতি এবং এর জনস্মৃতি। এটি <strong>160 শহরে</strong> রিয়েল-টাইম PM2.5, ভারতের প্রতিটি প্রশাসনিক এলাকার সীমানা-অ্যাটলাস, সরাসরি পূর্বাভাস ও খেত-আগুন ট্র্যাকার, স্বাস্থ্য ও অর্থনৈতিক-প্রভাব গবেষণা, নীতি ও জবাবদিহিতা ট্র্যাকিং, আরটিআই সরঞ্জাম, <a href="/ask/">Ask JanVayu</a> AI সহকারী, এবং নাগরিক সাক্ষ্যের একটি বহুভাষিক দেয়াল একত্র করে। প্রতিটি পরিসংখ্যান উৎসসহ ও উন্মুক্ত। এটি একটি জনসাধারণের নথি, <strong>#AQIForJanHit</strong> প্রয়াসের জন্য নির্মিত।',
            about_mission_h: 'আমাদের লক্ষ্য',
            about_mission_p1: 'জনবায়ু বিদ্যমান কারণ পরিষ্কার বাতাস একটি মৌলিক অধিকার। সরকার যে প্রতিশ্রুতি দেয় আর মানুষ আসলে যে বাতাসে শ্বাস নেয়, এ দুইয়ের মধ্যে ব্যবধান আমরা মাপি। এর জন্য আমরা স্বাধীন তথ্য, সমকক্ষ-পর্যালোচিত গবেষণা এবং আরটিআই উত্তর ব্যবহার করি, যা যে কেউ নিজে যাচাই করতে পারে।',
            about_mission_p2: 'এই প্ল্যাটফর্মটি <strong>AirQuality for Janhit by MMSF Fellows, AIPC</strong>-এর অংশ, অর্থাৎ বৃহত্তর <strong>#AQIForJanHit</strong> অভিযান। রিয়েল-টাইম পর্যবেক্ষণ তথ্য, সমকক্ষ-পর্যালোচিত গবেষণা, আরটিআই উত্তর এবং স্বাধীন বিশ্লেষণ ব্যবহার করে আমরা ভারতের বায়ুর মানের সংকট যে জবাবদিহিতা দাবি করে তা প্রদান করি।',
            about_datasources_h: 'তথ্য উৎস',
            about_partners_h: 'জনহিত অংশীদার',
            about_partners_intro: 'পরিষ্কার বাতাসকে জনস্বার্থে পরিণত করার <strong>#AQIForJanHit</strong> প্রচেষ্টায় জনবায়ু যেসব সংস্থা ও উদ্যোগের সঙ্গে কাজ করে।',
            hero_title: "ভারতের বায়ু প্রতি বছর <em>১৭.২ লক্ষ (১.৭২ মিলিয়ন) মানুষের</em> প্রাণ কেড়ে নিচ্ছে",
            hero_sub: "জনবায়ু ভারতের নাগরিক-পরিচালিত বায়ু মান প্ল্যাটফর্ম। আমরা দূষণের তথ্য, স্বাস্থ্যের প্রভাব, বাজেটের হিসাব এবং সরকারি জবাবদিহিতা পর্যবেক্ষণ করি। বিশুদ্ধ বাতাস একটি অধিকার।",
            tagline: "নাগরিক বায়ু মান প্ল্যাটফর্ম",
            nav_myair: "আমার বায়ু",
            nav_citydata: "মানচিত্র ও স্থান",
            nav_data: "স্বাস্থ্য ও প্রবণতা",
            nav_monitor: "পর্যবেক্ষণ",
            nav_account: "জবাবদিহিতা",
            nav_action: "পদক্ষেপ নিন",
            nav_learn: "শিখুন",
            nav_resources: "সম্পদ",
            nav_more: "আরও বিভাগ",
            nav_grp_health: "স্বাস্থ্য",
            nav_grp_learn: "জানুন",
            nav_grp_resources: "সম্পদ",
            nav_grp_about: "আমাদের সম্পর্কে",
            dd_health: "স্বাস্থ্য প্রভাব", dd_economic: "অর্থনৈতিক ব্যয়", dd_children: "শিশু স্বাস্থ্য",
            dd_indoor: "অন্দরের বায়ু", dd_trends: "ঐতিহাসিক প্রবণতা",
            dd_compare: "শহর তুলনা", dd_map: "সরাসরি মানচিত্র", dd_forecast: "AQI পূর্বাভাস",
            dd_policy: "নীতি ট্র্যাকার", dd_budget: "বাজেট ট্র্যাকার", dd_accountability: "রাজনৈতিক",
            dd_corporate: "শিল্প উৎস", dd_mission: "মিশন ট্র্যাকার", dd_progress: "বিশুদ্ধ বায়ু সাফল্য",
            dd_actions: "পদক্ষেপ নিন", dd_citizen: "নাগরিক পরিকল্পনা", dd_legal: "আইনি কাঠামো",
            dd_voices: "নাগরিক কণ্ঠস্বর", dd_testimony: "নাগরিক সাক্ষ্য", dd_migration: "অভিবাসন",
            dd_tools: "সরঞ্জাম", dd_resources: "পড়ার তালিকা", dd_downloads: "ডাউনলোড", dd_about: "সম্পর্কে",
            navgroup_myair: "আমার বায়ু", navgroup_citydata: "মানচিত্র ও স্থান", navgroup_health: "স্বাস্থ্য ও প্রবণতা",
            navgroup_learn: "শিখুন",
            mg_data: "তথ্য ও বিশ্লেষণ", mg_monitor: "পর্যবেক্ষণ", mg_account: "জবাবদিহিতা",
            mg_action: "পদক্ষেপ নিন", mg_resources: "সম্পদ",
            deaths_year: "মৃত্যু/বছর", annual_cost: "বার্ষিক ব্যয়", delhi_pm25: "দিল্লি বার্ষিক PM2.5",
            right_now: "এখন",
            back_home: "মূল পাতায় ফিরুন",
            lang_note: "বিস্তারিত বিশ্লেষণ ইংরেজিতে পাওয়া যায়। বাংলা অনুবাদ ধাপে ধাপে যোগ করা হচ্ছে।"
        }
    };

    let currentLang = 'en';

    function toggleLangMenu() {
        document.getElementById('langDropdown').classList.toggle('open');
    }

    // Close lang menu on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.lang-switcher')) {
            const dd = document.getElementById('langDropdown');
            if (dd) dd.classList.remove('open');
        }
    });

    function setLanguage(lang) {
        currentLang = lang;
        const t = I18N[lang];
        if (!t) return;

        // Update button label (the language switcher is an icon-only button, so
        // this label element is optional — guard against its absence, otherwise
        // setLanguage() throws here and NO translations are ever applied).
        const labels = { en: 'EN', hi: 'हि', ta: 'த', mr: 'म', bn: 'ব' };
        const langBtnLabel = document.getElementById('langBtnLabel');
        if (langBtnLabel) langBtnLabel.textContent = labels[lang] || lang.toUpperCase();

        // Update active state
        document.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
        const active = document.querySelector(`.lang-option[data-lang="${lang}"]`);
        if (active) active.classList.add('active');

        // Title script - highlight active language
        // Marathi uses Devanagari same as Hindi, so map to 'hi'
        const scriptLang = (lang === 'mr') ? 'hi' : (lang === 'en') ? 'hi' : lang;
        document.querySelectorAll('.logo-script').forEach(el => {
            el.classList.toggle('active', el.getAttribute('data-script-lang') === scriptLang);
        });

        // All data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = t[key];
                } else {
                    el.innerHTML = t[key];
                    // Re-add caret for nav items
                    if (key.startsWith('nav_') && !el.querySelector('.nav-caret')) {
                        el.innerHTML = t[key] + ' <span class="nav-caret"></span>';
                    }
                }
            }
        });

        // data-i18n-attr: "aria-label:key,title:key" — translates attributes without touching innerHTML.
        // Used by icon-only buttons (e.g. back-to-home) where the SVG must stay intact.
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const spec = el.getAttribute('data-i18n-attr') || '';
            spec.split(',').forEach(pair => {
                const [attr, key] = pair.split(':').map(s => (s || '').trim());
                if (attr && key && t[key]) el.setAttribute(attr, t[key]);
            });
        });

        // The first screen may be showing an answer rather than the question.
        // The loop above has just written the question back over it from the
        // table, so put the answer back, in the language now selected.
        if (typeof heroShowing !== 'undefined' && heroShowing) {
            if (heroShowing.notLive) renderHeroNotLive(heroShowing.notLive, heroShowing.place, heroShowing.spoken);
            else {
                const tab = document.getElementById('hero-source-tab');
                const src = tab && !tab.hidden ? tab.textContent : '';
                renderHeroVerdict(heroShowing.pm25, heroShowing.place, heroShowing.station);
                if (src && heroShowing.pm25 !== null) setHeroSource(src);
            }
        }

        // Desktop dropdown items
        const ddMap = {
            health: 'dd_health', economic: 'dd_economic', children: 'dd_children',
            indoor: 'dd_indoor', trends: 'dd_trends',
            compare: 'dd_compare', map: 'dd_map', forecast: 'dd_forecast',
            policy: 'dd_policy', budget: 'dd_budget', accountability: 'dd_accountability',
            corporate: 'dd_corporate', 'mission-tracker': 'dd_mission', progress: 'dd_progress',
            actions: 'dd_actions', 'citizen-action': 'dd_citizen', legal: 'dd_legal',
            voices: 'dd_voices', testimony: 'dd_testimony', migration: 'dd_migration',
            tools: 'dd_tools', resources: 'dd_resources', downloads: 'dd_downloads', about: 'dd_about'
        };
        document.querySelectorAll('.nav-dropdown-link').forEach(el => {
            const panel = el.getAttribute('data-panel');
            const key = ddMap[panel];
            if (key && t[key]) el.textContent = t[key];
        });

        // Mobile nav items
        const mobileMap = {
            dashboard: 'Dashboard', health: 'dd_health', economic: 'dd_economic',
            children: 'dd_children', indoor: 'dd_indoor', trends: 'dd_trends',
            compare: 'dd_compare', map: 'dd_map', forecast: 'dd_forecast',
            policy: 'dd_policy', budget: 'dd_budget', accountability: 'dd_accountability',
            corporate: 'dd_corporate', 'mission-tracker': 'dd_mission', progress: 'dd_progress',
            actions: 'dd_actions', 'citizen-action': 'dd_citizen', legal: 'dd_legal',
            voices: 'dd_voices', testimony: 'dd_testimony', migration: 'dd_migration',
            tools: 'dd_tools', resources: 'dd_resources', downloads: 'dd_downloads', about: 'dd_about'
        };
        document.querySelectorAll('.mobile-nav-item').forEach(el => {
            const panel = el.getAttribute('data-panel');
            if (panel === 'dashboard') {
                el.textContent = lang === 'en' ? 'Dashboard' : (lang === 'hi' ? 'डैशबोर्ड' : lang === 'ta' ? 'முகப்புப்பலகை' : lang === 'mr' ? 'डॅशबोर्ड' : 'ড্যাশবোর্ড');
            } else {
                const key = mobileMap[panel];
                if (key && t[key]) el.textContent = t[key];
            }
        });

        // Mobile nav group labels
        const groupLabels = document.querySelectorAll('.mobile-nav-group-label');
        const mgKeys = ['mg_data', 'mg_monitor', 'mg_account', 'mg_action', 'mg_resources'];
        groupLabels.forEach((el, i) => {
            if (mgKeys[i] && t[mgKeys[i]]) el.textContent = t[mgKeys[i]];
        });

        // Stat labels on hero
        document.querySelectorAll('.hero-stat-label').forEach(el => {
            if (el.textContent.includes('Deaths')) el.textContent = t.deaths_year || 'Deaths/Year';
            if (el.textContent.includes('Annual Cost') || el.textContent.includes('वार्षिक') || el.textContent.includes('ஆண்டு செலவு') || el.textContent.includes('বার্ষিক')) el.textContent = t.annual_cost || 'Annual Cost';
            if (el.textContent.includes('Delhi Annual') || el.textContent.includes('दिल्ली वार्षिक') || el.textContent.includes('டெல்லி') || el.textContent.includes('দিল্লি')) el.textContent = t.delhi_pm25 || 'Delhi Annual PM2.5';
        });
        document.querySelectorAll('.hero-stat-note').forEach(el => {
            if (el.textContent.includes('Right now') || el.textContent.includes('अभी') || el.textContent.includes('இப்போது') || el.textContent.includes('আত্ত') || el.textContent.includes('এখন')) el.textContent = t.right_now || 'Right now';
        });

        // Language note banner
        let banner = document.getElementById('lang-note-banner');
        if (t.lang_note) {
            if (!banner) {
                banner = document.createElement('div');
                banner.id = 'lang-note-banner';
                banner.style.cssText = 'background: var(--green-50); border-bottom: 1px solid var(--border); padding: 8px 16px; text-align: center; font-family: var(--sans); font-size: 0.8rem; color: var(--text-2);';
                const main = document.querySelector('main');
                if (main) main.parentNode.insertBefore(banner, main);
            }
            banner.textContent = t.lang_note;
            banner.style.display = 'block';
        } else if (banner) {
            banner.style.display = 'none';
        }

        // Close dropdown
        document.getElementById('langDropdown').classList.remove('open');

        // Remember it. currentLang was module state only, so choosing Hindi and
        // reloading put the reader back into English: the switcher worked and
        // then quietly undid itself on the next page load. Found while building
        // the /try candidate, which stores it on this same key.
        try { localStorage.setItem('janvayu-lang', lang); } catch (e) { /* private mode */ }
    }

    /* Apply a stored language at startup. Called once from init, after the
       markup the translator walks exists. English is the markup's own language,
       so there is nothing to do for it and no flash to cause. */
    function restoreLanguage() {
        var saved = null;
        try { saved = localStorage.getItem('janvayu-lang'); } catch (e) { /* private mode */ }
        if (saved && saved !== 'en' && I18N[saved]) setLanguage(saved);
    }

    // ── Hero City Selector ──
    // ── When no monitor near a place has reported lately ──────────────────
    // js/air-sources.js tries CPCB's daily bulletin and then a model. Whatever it finds is
    // worded as what it is, kept out of aqiData (so it never reaches the ranking, the ticker
    // or the alerts), and never given the "live" wording. See that file for why it exists.
    function heroDate(iso) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
        if (!m) return iso || '';
        return parseInt(m[3], 10) + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(m[2], 10) - 1];
    }

    // The tab on the figures under the headline. It says who published them, in the words
    // js/air-sources.js already uses for each source, and is hidden when there is no figure.
    function setHeroSource(text) {
        const el = document.getElementById('hero-source-tab');
        if (!el) return;
        el.textContent = text || '';
        el.hidden = !text;
    }

    // The reading as figures: rows of { n, label, tone, unit }. `n` and `label` are plain
    // text and are escaped here. With no rows the block is emptied and hidden, and the tab
    // goes with it, because a source with no figure under it names nothing.
    function setHeroFigs(rows) {
        const el = document.getElementById('heroFigs');
        if (!el) return;
        if (!rows || !rows.length) { el.innerHTML = ''; el.hidden = true; setHeroSource(''); return; }
        el.innerHTML = rows.map(r =>
            '<div class="hero-fig"><dt class="hero-fig-l">' + escapeHtml(r.label) + '</dt>' +
            '<dd class="hero-fig-n"' + (r.tone ? ' style="color:' + r.tone + '"' : '') + '>' + escapeHtml(String(r.n)) +
            (r.unit ? '<small>' + escapeHtml(r.unit) + '</small>' : '') + '</dd></div>').join('');
        el.hidden = false;
    }

    // The explanation under the figures: the first sentence in the paragraph's own ink, the
    // rest quieter. Both arguments are HTML the caller has already escaped.
    function heroLede(first, rest) {
        return first + (rest ? ' <span class="hero-sub-more">' + rest + '</span>' : '');
    }

    // Shown only when the bulletin on screen is older than yesterday's.
    function setHeroNotice(text) {
        const el = document.getElementById('heroNotice');
        if (!el) return;
        el.textContent = text || '';
        el.hidden = !text;
    }

    // The card beside the figures (below them on a phone) is where a reader picks a city
    // and shares it. It used to print the reading a second time. The figures under the
    // headline carry the reading now, so the card keeps only what they do not show: its
    // number and unit stay hidden, and the two lines under them show only when they add
    // something (a status line, a model's WHO multiple, an AQI the figures leave out).
    function heroCard(showLine, showAqi) {
        const pmEl = document.getElementById('delhi-live-pm25');
        const unitEl = document.getElementById('hero-pm25-unit');
        const whoEl = document.getElementById('delhi-who-multiple');
        const aqiRow = document.getElementById('hero-aqi-row');
        if (pmEl) pmEl.hidden = true;
        if (unitEl) unitEl.hidden = true;
        if (whoEl) whoEl.hidden = !showLine;
        if (aqiRow) aqiRow.hidden = !showAqi;
    }

    // While the reading loads, the block from the headline to the paragraph holds the
    // height it settled at on this reader's last visit at this width (an inline script in
    // index.html sets it before first paint). Once the reading is in, the hold is released
    // and the new height is remembered, so the search field under it stays where it is.
    function heroSettled() {
        const sec = document.getElementById('section-dashboard');
        if (sec) sec.classList.remove('hero-pending');
        const box = document.getElementById('heroRead');
        if (!box) return;
        box.style.minHeight = '';
        box.classList.remove('hero-known');
        const keep = () => {
            try { localStorage.setItem('janvayu-hero-h', JSON.stringify({ w: window.innerWidth, h: box.offsetHeight })); } catch (e) { /* private mode */ }
        };
        const later = () => (window.requestAnimationFrame || setTimeout)(keep);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(later); else later();
    }

    function renderHeroNotLive(r, placeName, spoken) {
        const labelEl = document.getElementById('hero-city-label');
        const pmEl = document.getElementById('delhi-live-pm25');
        const whoEl = document.getElementById('delhi-who-multiple');
        const aqiEl = document.getElementById('delhi-live-aqi');
        const qEl = document.getElementById('heroQuestion');
        const whyEl = document.getElementById('heroWhy');
        const rowsEl = document.getElementById('heroWho');
        const place = escapeHtml(spoken || placeName || 'that place');
        const grey = 'var(--text-3)';
        heroShowing = { pm25: null, place: placeName, notLive: r, spoken: spoken };
        if (rowsEl) rowsEl.hidden = true;
        const hide = (el) => { if (el) el.hidden = true; };
        hide(document.getElementById('heroSpread'));
        setHeroNotice('');
        heroCard(true, false);
        if (!r) {
            if (labelEl) labelEl.textContent = placeName + ' (no reading)';
            if (pmEl) { pmEl.textContent = '--'; pmEl.style.color = grey; }
            if (whoEl) { whoEl.textContent = 'No station has reported here in the last 6 hours'; whoEl.style.color = grey; }
            if (aqiEl) aqiEl.textContent = '--';
            renderHeroVerdict(null, placeName);
            return;
        }
        // The reading has settled (as a fallback). Released at the end of this call, once
        // the figures and the paragraph are in, so the height remembered is the settled one.
        setTimeout(heroSettled, 0);
        if (r.kind === 'daily') {
            const when = heroDate(r.date);
            const city = escapeHtml(r.city);
            const cat = String(r.category);
            // The card stands apart from the figures (below them on a phone), so it names its own source.
            if (labelEl) labelEl.textContent = placeName + ': CPCB daily bulletin, ' + when;
            // The AQI, its category and the stations are the figures; the card repeats none of them.
            heroCard(false, false);
            if (whoEl) { whoEl.textContent = 'A daily figure for the whole city'; whoEl.style.color = grey; }
            if (aqiEl) aqiEl.textContent = r.aqi + ' (' + cat + ', CPCB scale)';
            // The bulletin and its date are named once, on the tab. The headline says what kind
            // of figure this is, and the paragraph says why the reader is seeing it.
            if (qEl) { const dailyHead = 'The daily figure for ' + city; heroSetText(qEl, dailyHead, dailyHead); }
            setHeroFigs([
                { n: r.aqi, label: 'AQI, on CPCB’s scale' },
                { n: cat, label: 'CPCB’s category for that AQI' },
                { n: r.stations + ' of ' + r.stationsTotal, label: 'stations in ' + r.city + ' reporting that day' }
            ]);
            setHeroSource(r.source + ', ' + when);
            if (r.ageDays >= 2) setHeroNotice('This bulletin is ' + r.ageDays + ' days old. CPCB publishes one each afternoon, and a newer one has not reached this site.');
            if (whyEl) heroSetText(whyEl,
                heroLede('No monitor near <strong>' + place + '</strong> has reported in the last 6 hours.',
                    'So this is one figure for the whole of ' + city + ' for one day, which CPCB publishes about a day late.'),
                'No machine near ' + place + ' has reported lately. The figures above are for the whole of ' + city + ' on ' + when + ', from CPCB’s daily report.');
            return;
        }
        // model
        const n = Math.round(r.pm25);
        if (labelEl) labelEl.textContent = placeName + ': modelled estimate';
        if (pmEl) { pmEl.textContent = n; pmEl.style.color = grey; }
        if (whoEl) { whoEl.textContent = getWHOMultiple(r.pm25) + 'x WHO guideline (modelled)'; whoEl.style.color = grey; }
        if (aqiEl) aqiEl.textContent = r.aqi != null ? r.aqi + ' (model)' : '--';
        // The estimate is a figure under the headline. The card adds what it is against the
        // WHO guideline, and the model's AQI where it gives one.
        heroCard(true, r.aqi != null);
        if (qEl) heroSetText(qEl, 'A computer model’s estimate', 'A computer model’s estimate');
        setHeroFigs([{ n: n, unit: 'µg/m³', label: 'PM2.5, estimated by a model' }]);
        setHeroSource(r.source);
        if (whyEl) heroSetText(whyEl,
            heroLede('No monitor near <strong>' + place + '</strong> has reported lately, and CPCB&rsquo;s bulletin has no recent figure for it.',
                'A model is not a monitor, and it can read far too low in a polluted city.'),
            'No machine near ' + place + ' has reported lately. A computer model guesses about ' + n + ' units of PM2.5 there. It is a guess and can be too low.');
    }

    async function heroFallback(cityKey, cityName) {
        const c = CITIES[cityKey];
        if (!c || !window.JVAir) { renderHeroNotLive(null, cityName); return; }
        const cities = Object.keys(CITIES).filter(k => k !== '__nearme').map(k => ({ key: k, name: CITIES[k].name, lat: CITIES[k].lat, lon: CITIES[k].lon }));
        let r = null;
        try { r = await window.JVAir.reading({ lat: c.lat, lon: c.lon, key: cityKey, name: cityName }, { cities, skip: ['live'] }); } catch (e) { r = null; }
        // The reader may have chosen another city while this was loading.
        if ((document.getElementById('hero-city-select')?.value || 'delhi') !== cityKey) return;
        renderHeroNotLive(r, cityName);
    }

    function updateHeroCity(cityKey) {
        const cityName = CITIES[cityKey]?.name || cityKey;
        const labelEl = document.getElementById('hero-city-label');
        if (labelEl) labelEl.textContent = cityName + ': live reading';
        const pmEl = document.getElementById('delhi-live-pm25');
        const whoEl = document.getElementById('delhi-who-multiple');
        const aqiEl = document.getElementById('delhi-live-aqi');
        const data = aqiData[cityKey];
        if (data) {
            const pm25 = measuredPM25(data);
            // With a PM2.5 figure the chips under the search field give the WHO multiple, so
            // the card keeps only the station's AQI. Without one it says why there is none.
            heroCard(pm25 === null, true);
            setHeroNotice('');
            if (pm25 === null) {
                if (pmEl) { pmEl.textContent = '—'; pmEl.style.color = 'var(--text-3)'; }
                if (whoEl) { whoEl.textContent = 'PM2.5 not reported by this station'; whoEl.style.color = 'var(--text-3)'; }
            } else {
                const color = getPM25TextColor(pm25); // text on white card — must stay legible
                if (pmEl) { pmEl.textContent = pm25; pmEl.style.color = color; }
                if (whoEl) { whoEl.textContent = getWHOMultiple(pm25) + 'x WHO guideline'; whoEl.style.color = color; }
            }
            if (aqiEl) aqiEl.textContent = data.aqi;
            // Only name a station when the reading actually came from one.
            renderHeroVerdict(pm25, cityName, data.live ? data.station : null);
            // After the figures: with no figure there is nothing for a source to name.
            if (pm25 !== null) setHeroSource(data.live ? 'WAQI' + (data.station ? ': ' + data.station : '') : '');
            renderCitySpread(cityKey, cityName);
            updatePersonalImpact(cityKey, data);
            return;
        }
        // No cached data — extended cities aren't eagerly loaded, so fetch this
        // city's live AQI on demand and re-render when it lands.
        if (CITIES[cityKey] && !CITIES[cityKey]._fetching) {
            CITIES[cityKey]._fetching = true;
            heroCard(true, false);
            if (pmEl) { pmEl.textContent = '…'; pmEl.style.color = 'var(--text-3)'; }
            if (whoEl) { whoEl.textContent = 'Fetching live data…'; whoEl.style.color = 'var(--text-3)'; }
            if (aqiEl) aqiEl.textContent = '…';
            fetchAQI(cityKey).then(v => {
                CITIES[cityKey]._fetching = false;
                if (v) aqiData[cityKey] = v;
                if ((document.getElementById('hero-city-select')?.value || 'delhi') === cityKey) {
                    if (v) updateHeroCity(cityKey);
                    else { heroFallback(cityKey, cityName); updatePersonalImpact(cityKey, null); }
                }
            }).catch(() => { CITIES[cityKey]._fetching = false; });
        } else if (!CITIES[cityKey]) {
            heroCard(true, false);
            if (pmEl) { pmEl.textContent = '--'; pmEl.style.color = 'var(--text-3)'; }
            if (whoEl) { whoEl.textContent = 'No data'; whoEl.style.color = 'var(--text-3)'; }
            if (aqiEl) aqiEl.textContent = '--';
            renderHeroVerdict(null, cityName);
            updatePersonalImpact(cityKey, null);
        }
    }


    // ── The live ranking below the first screen ───────────────────────────
    // /try drew this from its own fetch; here it reads aqiData, which the
    // homepage already populates, so the bars and the first screen cannot
    // disagree about a city.
    function renderRanking() {
        const list = document.getElementById('worstList');
        const bars = document.getElementById('rankBars');
        if (!list && !bars) return;
        const rows = Object.keys(aqiData)
            .filter(k => k !== '__nearme' && aqiData[k] && CITIES[k])
            .map(k => ({ name: CITIES[k].name, pm: measuredPM25(aqiData[k]) }))
            .filter(r => r.pm !== null)
            .sort((a, b) => b.pm - a.pm);
        if (!rows.length) return;
        if (list) {
            list.innerHTML = rows.slice(0, 6).map(r =>
                '<div class="rk"><span>' + escapeHtml(r.name) + '</span><span>' + Math.round(r.pm) + '</span></div>').join('');
        }
        if (bars) {
            const max = rows[0].pm || 1;
            bars.innerHTML = rows.map(r => {
                const h = Math.max(3, Math.round((r.pm / max) * 100));
                return '<i style="height:' + h + '%;background:' + heroBandFor(r.pm).tone + '" title="' +
                       escapeHtml(r.name) + ' ' + Math.round(r.pm) + ' \u00b5g/m\u00b3"></i>';
            }).join('');
        }
    }
    window.renderRanking = renderRanking;

    // ── The bar ───────────────────────────────────────────────────────────
    // /try's chrome, wired to the functions the old chrome already used, so
    // the role, language, simple-language and theme controls behave exactly as
    // before and nothing had to be reimplemented.
    function toggleRolePopover() {
        const pop = document.getElementById('rolePopover');
        const btn = document.getElementById('ctlRole');
        if (!pop) return;
        const open = pop.hidden;
        document.getElementById('langPopover')?.setAttribute('hidden', '');
        document.getElementById('ctlLang')?.setAttribute('aria-expanded', 'false');
        if (open) buildRolePopover();
        pop.hidden = !open;
        btn?.setAttribute('aria-expanded', String(open));
    }

    // ROLE_CONFIG and switchRole are defined in index.html's inline script,
    // which is where the twelve roles have always lived. The popover reads the
    // same object the old dropdown read, so the two can never disagree about
    // which roles exist.
    // One reader for the saved role, because there are two pickers writing it:
    // this popover and the one in js/try-home.js on /try. They shared the key
    // and not the convention for "no role" — /try removes the key, this popover
    // used to store the string 'skip' — so the bar read "Everything" after one
    // of them and "Who you are" after the other, for the same state. The string
    // is migrated on read, so a visitor carrying one is not left on a label no
    // control can now produce.
    function currentRole() {
        let key = '';
        try {
            key = localStorage.getItem('janvayu-role') || sessionStorage.getItem('janvayu-role') || '';
        } catch (e) { key = ''; }
        if (key === 'skip') {
            try {
                localStorage.removeItem('janvayu-role');
                sessionStorage.removeItem('janvayu-role');
            } catch (e) { /* private mode; the value is then already gone */ }
            key = '';
        }
        return key;
    }

    function buildRolePopover() {
        const grid = document.getElementById('rolePopoverGrid');
        if (!grid || typeof ROLE_CONFIG === 'undefined') return;
        const current = currentRole();
        // Each role shows what it means, here, beside the choice. This used to be
        // a row of bare labels with a "What these roles mean" button under it,
        // and that button called openRoleChooser(), which opens #roleOverlay:
        // the OLD full-screen chooser, with its own logo and masthead. So the
        // new bar sent you into the old design to find out what you were
        // choosing between. ROLE_CONFIG already carries a one-line description
        // per role, so nothing had to be written to fix it.
        grid.classList.add('popgrid-roles');
        const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        let html = '';
        for (const key of Object.keys(ROLE_CONFIG)) {
            const r = ROLE_CONFIG[key];
            html += '<button type="button" aria-pressed="' + (key === current) + '" onclick="pickRole(\'' + key + '\')">' +
                    '<span class="rolename">' + esc(r.label) + '</span>' +
                    (r.description ? '<span class="roledesc">' + esc(r.description) + '</span>' : '') +
                    '</button>';
        }
        // The thirteenth button is the way out of a role, and on this page the
        // only one: the twelve above each set a role and none of them clears
        // one, so a visitor who picked Doctor once would keep the doctor
        // dashboard on every later visit with no control to undo it. (/try's
        // picker has no such item because re-clicking the active role there
        // clears it; here re-clicking just sets it again.) So it is not
        // redundant with the default state, even though a first visit is in
        // that state.
        //
        // What it said was wrong, though. "Every tool on the site, in the
        // order it was built" describes filtering and ordering that no role
        // does: a role adds a dashboard panel on this page and leads one of
        // the three columns on /try, and changes nothing else.
        html += '<button type="button" aria-pressed="' + (current === '') + '" onclick="clearRole()">' +
                '<span class="rolename">No role</span>' +
                '<span class="roledesc">Clears the choice. A role only adds a dashboard on top of the site; nothing is hidden either way.</span></button>';
        grid.innerHTML = html;
    }

    function clearRole() {
        // Not pickRole('skip'). That stored a string meaning "no role" which
        // /try neither writes nor recognises; removing the key is what both
        // pickers can now agree on.
        try {
            localStorage.removeItem('janvayu-role');
            sessionStorage.removeItem('janvayu-role');
        } catch (e) { /* private mode */ }
        try { dismissRoleDashboard(); } catch (e) { /* not on this page */ }
        const pop = document.getElementById('rolePopover');
        if (pop) pop.hidden = true;
        document.getElementById('ctlRole')?.setAttribute('aria-expanded', 'false');
        updateBarLabels();
    }

    function pickRole(key) {
        try { switchRole(key); } catch (e) { try { selectRole(key); } catch (e2) { /* both own persistence + re-render */ } }
        const pop = document.getElementById('rolePopover');
        if (pop) pop.hidden = true;
        document.getElementById('ctlRole')?.setAttribute('aria-expanded', 'false');
        updateBarLabels();
    }

    function toggleLangPopover() {
        const pop = document.getElementById('langPopover');
        const btn = document.getElementById('ctlLang');
        if (!pop) return;
        const open = pop.hidden;
        document.getElementById('rolePopover')?.setAttribute('hidden', '');
        document.getElementById('ctlRole')?.setAttribute('aria-expanded', 'false');
        if (open) {
            const grid = document.getElementById('langPopoverGrid');
            const langs = [['en','English'],['hi','\u0939\u093f\u0928\u094d\u0926\u0940'],['ta','\u0ba4\u0bae\u0bbf\u0bb4\u0bcd'],['mr','\u092e\u0930\u093e\u0920\u0940'],['bn','\u09ac\u09be\u0982\u09b2\u09be']];
            if (grid) grid.innerHTML = langs.map(l =>
                '<button type="button" aria-pressed="' + (l[0] === currentLang) + '" onclick="pickLang(\'' + l[0] + '\')">' + l[1] + '</button>').join('');
        }
        pop.hidden = !open;
        btn?.setAttribute('aria-expanded', String(open));
    }

    function pickLang(code) {
        setLanguage(code);
        const pop = document.getElementById('langPopover');
        if (pop) pop.hidden = true;
        document.getElementById('ctlLang')?.setAttribute('aria-expanded', 'false');
        updateBarLabels();
    }

    // markStuckBar() was here. It moved to js/chrome.js, which every page loads,
    // so the sticky hairline is no longer a thing only the homepage does.

    function updateBarLabels() {
        const l = document.getElementById('ctlLangLabel');
        if (l) l.textContent = (currentLang || 'en').toUpperCase();
        const s = document.getElementById('ctlSimple');
        if (s) s.setAttribute('aria-pressed', String(document.body.classList.contains('simple-language')));
        // The role control now says which role is set. It always read "Who you
        // are", which was survivable while the old switcher displayed the
        // choice; deleting that chrome left nothing on screen saying a role was
        // active at all.
        const r = document.getElementById('ctlRoleLabel');
        if (r) {
            const key = currentRole();
            const cfg = (typeof ROLE_CONFIG !== 'undefined' && key) ? ROLE_CONFIG[key] : null;
            r.textContent = cfg ? cfg.label : 'Who you are';
        }
    }

    // ── The index ─────────────────────────────────────────────────────────
    function openSiteIndex() {
        const el = document.getElementById('siteIndex');
        if (!el) return;
        el.hidden = false;
        document.getElementById('ctlIndex')?.setAttribute('aria-expanded', 'true');
        document.getElementById('siteIndexFilter')?.focus();
    }
    function closeSiteIndex() {
        const el = document.getElementById('siteIndex');
        if (!el) return;
        el.hidden = true;
        document.getElementById('ctlIndex')?.setAttribute('aria-expanded', 'false');
    }
    function filterSiteIndex(q) {
        q = (q || '').trim().toLowerCase();
        const grid = document.getElementById('siteIndexGrid');
        if (!grid) return;
        let shown = 0;
        grid.querySelectorAll('a').forEach(a => {
            const hit = !q || a.textContent.toLowerCase().includes(q);
            a.classList.toggle('hide', !hit);
            if (hit) shown++;
        });
        // A group heading with nothing under it is noise, so it goes too.
        grid.querySelectorAll('.grp').forEach(g => {
            let any = false;
            for (let n = g.nextElementSibling; n && !n.classList.contains('grp'); n = n.nextElementSibling) {
                if (n.tagName === 'A' && !n.classList.contains('hide')) { any = true; break; }
            }
            g.classList.toggle('hide', !any);
        });
        const none = document.getElementById('siteIndexNone');
        if (none) none.hidden = shown > 0;
    }

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (!document.getElementById('siteIndex')?.hidden) closeSiteIndex();
        const rp = document.getElementById('rolePopover'); if (rp && !rp.hidden) rp.hidden = true;
        const lp = document.getElementById('langPopover'); if (lp && !lp.hidden) lp.hidden = true;
    });
    document.addEventListener('click', e => {
        if (e.target.closest('.bar')) return;
        const rp = document.getElementById('rolePopover'); if (rp && !rp.hidden) rp.hidden = true;
        const lp = document.getElementById('langPopover'); if (lp && !lp.hidden) lp.hidden = true;
    });

    window.toggleRolePopover = toggleRolePopover;
    window.toggleLangPopover = toggleLangPopover;
    window.pickRole = pickRole;
    window.clearRole = clearRole;
    window.pickLang = pickLang;
    window.openSiteIndex = openSiteIndex;
    window.closeSiteIndex = closeSiteIndex;
    window.filterSiteIndex = filterSiteIndex;
    window.updateBarLabels = updateBarLabels;

    // ── The first screen: ask, then answer ────────────────────────────────
    // The hero used to lead with a statistic and a paragraph about what
    // JanVayu is. It now asks where you are and tells you what to do about
    // the air there. Bands are the CPCB National AQI PM2.5 24-hour sub-index
    // breakpoints (30/60/90/120/250 µg/m³), so the label under the verdict
    // agrees with the Indian standard rather than a US or WHO scale.
    //
    // Note there is a second advice table in this file, computeSolution(),
    // which keys off AQI rather than PM2.5 and drives the Personal Impact
    // section further down. The two answer different inputs and are not
    // merged here; reconciling them is its own change.
    const HERO_BANDS = [
        { to: 30,       key: 'good',   label: 'Good',         tone: 'var(--aqi-good)' },
        { to: 60,       key: 'sat',    label: 'Satisfactory', tone: 'var(--aqi-good)' },
        { to: 90,       key: 'mod',    label: 'Moderate',     tone: 'var(--aqi-moderate)' },
        { to: 120,      key: 'poor',   label: 'Poor',         tone: 'var(--aqi-poor)' },
        { to: 250,      key: 'vpoor',  label: 'Very poor',    tone: 'var(--aqi-very-poor)' },
        { to: Infinity, key: 'severe', label: 'Severe',       tone: 'var(--aqi-severe)' }
    ];

    // One verdict per band. `head` is the answer, `why` is the reason, and the
    // three columns answer the same question for the three people who ask it
    // differently. Written for somebody deciding what to do in the next hour.
    const HERO_VERDICTS = {
        good: { head: 'A good day to be outside.',
            why: 'Open the windows. This is about as clean as the air gets here, and across most of northern India it does not last into October.',
            plain: 'The air is clean today. Going outside is fine for everyone.',
            who: [['Fine', 'Go whenever suits you.'],
                  ['Fine', 'Assembly and outdoor games are fine.'],
                  ['Fine', 'An ordinary working day.'],
                  ['Fine', 'A good day for a match.'],
                  ['Fine', 'No precautions needed at this level.']] },
        sat: { head: 'Fine for most people today.',
            why: 'Ordinary activity is fine. If you are unusually sensitive you may notice it on a long run.',
            plain: 'The air is mostly clean. Normal activity is fine for almost everyone.',
            who: [['Fine', 'Go whenever suits you.'],
                  ['Fine', 'A normal school day, games included.'],
                  ['Fine', 'A normal shift. Drink water.'],
                  ['Fine', 'Play as usual.'],
                  ['Mostly fine', 'Carry your reliever, as you would anyway.']] },
        mod: { head: 'Sensitive groups should take it easy.',
            why: 'Most people will not notice this. Children, older people and anyone with a lung or heart condition should cut back on hard exercise outdoors.',
            plain: 'Most people are fine. Children, older people and anyone with breathing trouble should not exercise hard outside.',
            who: [['Fine', 'Short trips are fine. Take the quieter road if there is one.'],
                  ['Go easy', 'School is fine. Shorten PT and outdoor games.'],
                  ['Go easy', 'Take breaks indoors or in the shade, and ask for them.'],
                  ['Go easy', 'Cut hard training. A light session is fine.'],
                  ['Go easy', 'Avoid long exertion outdoors. Keep your reliever with you.']] },
        poor: { head: 'Cut down time outdoors.',
            why: 'Prolonged exposure at this level causes breathing discomfort in most people. Shorten what you can, and keep the windows shut on the traffic side.',
            plain: 'Staying outside for long will make most people feel it in their chest. Go out for less time. Keep windows shut on the road side.',
            who: [['Limit', 'Go early or late rather than at peak traffic, and keep it short.'],
                  ['Limit', 'Ask the school to move PT indoors.'],
                  ['Limit', 'A fitted N95 for the shift, and breaks away from the roadside. That is the employer&rsquo;s duty.'],
                  ['Limit', 'Move training indoors. Skip the match if you can.'],
                  ['Limit', 'Stay in where you can. Keep medication to hand.']] },
        vpoor: { head: 'Keep children indoors today.',
            why: 'Skip the run. A fitted N95 helps outside; a purifier helps in one room, not a house. If this is your normal, a purifier will not change it.',
            plain: 'Keep children inside. A well-fitted N95 mask helps outside. A purifier helps in one room, not a whole house.',
            who: [['Brief trips', 'Go once, in a fitted N95, and keep it short.'],
                  ['Stay in', 'No outdoor games. Ask whether the school will shorten the day.'],
                  ['Protect', 'A fitted N95 is the minimum. Push for shorter shifts and indoor breaks: at this level it is a workplace hazard.'],
                  ['Stay in', 'Call the match off. Indoor training only.'],
                  ['Stay in', 'Do not go out unless you must. Seek advice early if symptoms start.']] },
        severe: { head: 'Stay indoors. This is an emergency-level reading.',
            why: 'At this level everyone is affected. Keep the windows shut, run a purifier if you have one, and avoid going out at all if you can.',
            plain: 'This air is dangerous for everyone. Stay inside. Keep windows shut. Do not go out unless you have to.',
            who: [['Delay it', 'Send one person in a fitted N95, or go tomorrow if you can.'],
                  ['Stay in', 'Ask about closure. In Delhi and four adjoining districts, GRAP Stage III requires hybrid classes up to Class V and Stage IV extends them to Classes VI to IX and XI (CAQM GRAP, revised 29 Sep 2026).'],
                  ['Hazard', 'This is unsafe to work in. N95, the shortest exposure possible, and a real case for stopping work.'],
                  ['Cancelled', 'No outdoor sport at this level, for anybody.'],
                  ['Stay in', 'Windows shut, purifier if you have one, and get advice early.']] }
    };
    // The five decisions people actually face on a bad-air morning in India.
    // The first version of this asked about a child, asthma, and going for a
    // run, which is a middle-class urban framing: it treats being outdoors as
    // a choice. For most of the country it is not. Buying groceries, getting
    // to a shift, and whether a school will hold assembly are the questions,
    // and for an outdoor worker the honest answer is about masks, breaks and
    // whose duty they are, not about staying in.
    const HERO_WHO_LABELS = [
        'Going out to buy groceries',
        'Sending a child to school',
        'Working outside all day',
        'Playing a sport',
        'Older, or asthma and COPD'
    ];

    // Verdict headlines, translated: this string becomes the page's <h1>.
    const HERO_HEAD_I18N = {
        hi: { good: 'बाहर निकलने के लिए अच्छा दिन।', sat: 'आज ज़्यादातर लोगों के लिए ठीक है।',
              mod: 'संवेदनशील लोग सावधानी बरतें।', poor: 'बाहर कम समय बिताएँ।',
              vpoor: 'आज बच्चों को घर के अंदर रखें।', severe: 'घर के अंदर रहें। यह आपात स्तर की हवा है।' },
        ta: { good: 'வெளியே செல்ல நல்ல நாள்.', sat: 'இன்று பெரும்பாலானோருக்கு பரவாயில்லை.',
              mod: 'பாதிப்புக்குள்ளாகக்கூடியவர்கள் கவனமாக இருக்கவும்.', poor: 'வெளியில் செலவிடும் நேரத்தைக் குறையுங்கள்.',
              vpoor: 'இன்று குழந்தைகளை வீட்டிற்குள் வைத்திருங்கள்.', severe: 'வீட்டிற்குள் இருங்கள். இது அவசர நிலை காற்று.' },
        mr: { good: 'बाहेर पडण्यासाठी चांगला दिवस.', sat: 'आज बहुतेकांसाठी ठीक आहे.',
              mod: 'संवेदनशील लोकांनी काळजी घ्यावी.', poor: 'बाहेरचा वेळ कमी करा.',
              vpoor: 'आज मुलांना घरातच ठेवा.', severe: 'घरात रहा. ही आणीबाणीच्या पातळीची हवा आहे.' },
        bn: { good: 'বাইরে যাওয়ার জন্য ভালো দিন।', sat: 'আজ বেশিরভাগ মানুষের জন্য ঠিক আছে।',
              mod: 'সংবেদনশীল ব্যক্তিরা সাবধান থাকুন।', poor: 'বাইরে কম সময় কাটান।',
              vpoor: 'আজ শিশুদের ঘরে রাখুন।', severe: 'ঘরে থাকুন। এটি জরুরি মাত্রার বাতাস।' }
    };
    function heroHead(bandKey) {
        const t = HERO_HEAD_I18N[currentLang];
        return (t && t[bandKey]) || HERO_VERDICTS[bandKey].head;
    }

    // What the first screen is currently answering. setLanguage() re-applies
    // every data-i18n element from the table, which would otherwise paint the
    // question back over the top of the verdict.
    let heroShowing = null;

    function heroBandFor(pm) {
        for (let i = 0; i < HERO_BANDS.length; i++) if (pm <= HERO_BANDS[i].to) return HERO_BANDS[i];
        return HERO_BANDS[HERO_BANDS.length - 1];
    }

    // applySimpleMode() parks an element's original markup in dataset.technical
    // the first time simple mode is switched on, and restores it when switched
    // off. Anything written here has to update both copies, or the toggle puts
    // the question back over the top of the answer.
    function heroSetText(el, technicalHtml, simpleText) {
        if (!el) return;
        const simple = document.body.classList.contains('simple-language');
        if (el.dataset) {
            el.dataset.technical = technicalHtml;
            if (simpleText !== undefined) el.dataset.simple = simpleText;
        }
        el.innerHTML = (simple && simpleText !== undefined) ? simpleText : technicalHtml;
    }

    function renderHeroVerdict(pm25, placeName, stationName) {
        const qEl = document.getElementById('heroQuestion');
        const whyEl = document.getElementById('heroWhy');
        const whoEl = document.getElementById('heroWho');
        if (!qEl || !whyEl || !whoEl) return;
        const place = escapeHtml(placeName || 'that place');
        // The reading is in, or has failed: the room held for it is no longer needed. Released
        // at the end of this call, once the figures and the paragraph are in.
        setTimeout(heroSettled, 0);

        if (pm25 === null || pm25 === undefined || !isFinite(pm25)) {
            heroShowing = { pm25: null, place: placeName };
            setHeroFigs(null);
            heroSetText(whyEl,
                'No live reading for <strong>' + place + '</strong> right now. The nearest monitor may be offline.',
                'We cannot read the air in ' + place + ' right now. The nearest machine may be switched off.');
            whoEl.hidden = true;
            return;
        }

        heroShowing = { pm25: pm25, place: placeName, station: stationName };
        const band = heroBandFor(pm25);
        const v = HERO_VERDICTS[band.key];
        const n = Math.round(pm25);
        const head = heroHead(band.key);
        heroSetText(qEl, head, head);
        // Name the station, not the city. A city is not one number: measured on
        // 19 September 2026, four Delhi stations read 5, 28, 36 and 92 µg/m³ in
        // the same hour, and the page was quoting whichever happened to be
        // nearest the coordinates stored for "Delhi" as though it were Delhi.
        const where = stationName ? escapeHtml(stationName) : place;
        // The figures carry the number, the station and the band, so the paragraph is the
        // advice alone. Simple mode keeps its own full sentence.
        const whereText = stationName || placeName || 'that place';
        setHeroFigs([
            { n: n, unit: 'µg/m³', label: 'PM2.5 at ' + whereText, tone: getPM25TextColor(pm25) },
            { n: band.label, label: 'CPCB’s band for that level' }
        ]);
        const cut = v.why.indexOf('. ');
        heroSetText(whyEl,
            cut === -1 ? v.why : heroLede(v.why.slice(0, cut + 1), v.why.slice(cut + 2)),
            where + ' is reading ' + n + ' units of PM2.5. ' + v.plain);

        whoEl.innerHTML = v.who.map((row, i) =>
            '<div class="hero-who-row">' +
            '<div class="hero-who-who">' + HERO_WHO_LABELS[i] + '</div>' +
            '<div class="hero-who-tag" style="color:' + band.tone + '">' + row[0] + '</div>' +
            '<div class="hero-who-text">' + row[1] + '</div>' +
            '</div>').join('');
        whoEl.hidden = false;
        renderHeroBand(pm25, band);
    }

    // Where this reading sits across the six CPCB bands, and the two
    // comparisons that turn a number into something a person can hold: the
    // multiple of the WHO guideline, and Berkeley Earth's cigarette
    // equivalence at 22 µg/m³ over 24 hours, which the site already uses.
    function renderHeroBand(pm25, band) {
        const scale = document.getElementById('heroBand');
        const chips = document.getElementById('heroChips');
        if (scale) {
            const at = HERO_BANDS.indexOf(band);
            scale.innerHTML = HERO_BANDS.map((b, i) =>
                '<div class="hero-band-seg' + (i <= at ? ' on' : '') + '"' +
                (i <= at ? ' style="background:' + band.tone + '"' : '') + '></div>').join('');
            scale.hidden = false;
            const lbl = document.getElementById('heroBandLabel');
            if (lbl) { lbl.textContent = band.label + ' \u00b7 CPCB'; lbl.style.color = band.tone; }
        }
        if (chips) {
            const whoX = Math.round(pm25 / 5);
            const cigs = (pm25 / 22).toFixed(1);
            chips.innerHTML =
                '<span class="hero-chip">' + whoX + '\u00d7 WHO guideline</span>' +
                '<span class="hero-chip">\u2248 ' + cigs + ' cigarettes a day</span>';
            chips.hidden = false;
        }
    }

    // ── How much a city disagrees with itself ─────────────────────────────
    // The first screen reads ONE station, the nearest to the coordinates held
    // for a city. That is the right number for the person standing near it and
    // the wrong number for the city: on 19 September 2026 four Delhi stations
    // read 5, 28, 36 and 92 µg/m³ within the same hour. This says so, using
    // WAQI's /map/bounds/, which returns every station in a box in one call.
    //
    // A deliberate limitation, stated on the page rather than hidden: bounds
    // gives each station's overall AQI, not its PM2.5 sub-index, and WAQI
    // publishes AQI on the US EPA scale. Converting it to µg/m³ would be wrong
    // wherever PM2.5 is not the dominant pollutant, so the spread is shown as
    // AQI with the scale named, and the headline figure stays in µg/m³.
    const __spreadCache = {};

    async function fetchCitySpread(cityKey) {
        const c = CITIES[cityKey];
        if (!c || cityKey === '__nearme') return null;
        const hit = __spreadCache[cityKey];
        if (hit && Date.now() - hit.at < 10 * 60 * 1000) return hit.data;
        const d = 0.25;   // ~55 km: a city and its immediate ring, not its state
        const box = [c.lat - d, c.lon - d, c.lat + d, c.lon + d].map(v => v.toFixed(4)).join(',');
        try {
            const res = await fetch(WAQI_PROXY + '?bounds=' + box);
            const j = await res.json();
            if (j.status !== 'ok' || !Array.isArray(j.data)) return null;
            const rows = j.data
                .map(x => ({ name: (x.station && x.station.name) || '', aqi: parseInt(x.aqi, 10) }))
                .filter(x => x.name && isFinite(x.aqi))
                .sort((a, b) => a.aqi - b.aqi);
            if (rows.length < 2) return null;
            const out = { n: rows.length, lo: rows[0], hi: rows[rows.length - 1] };
            __spreadCache[cityKey] = { at: Date.now(), data: out };
            return out;
        } catch (e) { return null; }
    }

    // A station name from WAQI is "Anand Vihar, Delhi, Delhi, India". The city
    // and country repeat on every row, so only the first part is worth showing.
    function shortStation(name) {
        return String(name).split(',')[0].trim();
    }

    async function renderCitySpread(cityKey, cityName) {
        const el = document.getElementById('heroSpread');
        if (!el) return;
        const sp = await fetchCitySpread(cityKey);
        if (!sp) { el.hidden = true; el.innerHTML = ''; return; }
        el.innerHTML =
            'Across <strong>' + sp.n + ' stations</strong> in ' + escapeHtml(cityName) +
            ' right now the AQI runs <strong>' + sp.lo.aqi + '</strong> at ' + escapeHtml(shortStation(sp.lo.name)) +
            ' to <strong>' + sp.hi.aqi + '</strong> at ' + escapeHtml(shortStation(sp.hi.name)) +
            '. <span class="hero-spread-note">AQI on the US EPA scale WAQI publishes, not the µg/m³ above.</span>';
        el.hidden = false;
    }
    window.renderCitySpread = renderCitySpread;

    // ── Place search in the first screen ──────────────────────────────────
    function heroFindMatches(q) {
        q = (q || '').trim().toLowerCase();
        if (q.length < 2) return [];
        const starts = [], contains = [];
        Object.keys(CITIES).forEach(key => {
            if (key === '__nearme') return;
            const name = (CITIES[key].name || key).toLowerCase();
            if (name.startsWith(q)) starts.push(key);
            else if (name.includes(q)) contains.push(key);
        });
        return starts.concat(contains).slice(0, 6);
    }

    function heroFindType(value) {
        const box = document.getElementById('heroMatches');
        if (!box) return;
        const hits = heroFindMatches(value);
        if (!hits.length) { box.hidden = true; box.innerHTML = ''; return; }
        box.innerHTML = hits.map(k =>
            '<button class="hero-match" role="option" data-city="' + k + '">' +
            escapeHtml(CITIES[k].name || k) + '</button>').join('');
        box.hidden = false;
    }

    function heroFindEnter() {
        const input = document.getElementById('heroFind');
        const hits = heroFindMatches(input ? input.value : '');
        if (hits.length) heroPick(hits[0]);
    }

    function heroPick(cityKey) {
        const input = document.getElementById('heroFind');
        const box = document.getElementById('heroMatches');
        if (input) input.value = CITIES[cityKey] ? CITIES[cityKey].name : cityKey;
        if (box) { box.hidden = true; box.innerHTML = ''; }
        const sel = document.getElementById('hero-city-select');
        if (sel) sel.value = cityKey;
        updateHeroCity(cityKey);
    }

    document.addEventListener('click', e => {
        const hit = e.target.closest('.hero-match');
        if (hit && hit.dataset.city) { heroPick(hit.dataset.city); return; }
        const box = document.getElementById('heroMatches');
        if (box && !box.hidden && !e.target.closest('.hero-find')) { box.hidden = true; box.innerHTML = ''; }
    });

    // ── Ask JanVayu, answering on the homepage ────────────────────────────
    // Same endpoint as the Ask panel. The city defaults to whatever the first
    // screen is showing, so a question asked after a search is about the place
    // the visitor just looked up.
    function askHomeChip(btn) {
        const input = document.getElementById('askhome-q');
        if (!input || !btn) return;
        input.value = btn.dataset.q || btn.textContent.trim();
        input.focus();
        askHomeSubmit();
    }

    async function askHomeSubmit() {
        const input = document.getElementById('askhome-q');
        const out = document.getElementById('askhome-answer');
        const go = document.getElementById('askhome-go');
        if (!input || !out) return;
        const question = (input.value || '').trim();
        if (!question) { out.textContent = 'Type a question first.'; return; }

        const sel = document.getElementById('hero-city-select');
        const city = (sel && sel.value && sel.value !== '__nearme') ? sel.value : 'delhi';
        const lang = document.getElementById('askhome-lang')?.value || 'en';

        if (go) { go.disabled = true; go.textContent = 'Asking…'; }
        out.textContent = 'Reading the live data…';
        try {
            if (!navigator.onLine) throw new Error('offline');
            const res = await fetch('/.netlify/functions/air-query', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, city, lang })
            });
            const data = await res.json();
            const answer = cleanChatText(data.answer) || 'No answer came back. Try again in a moment.';
            let html = '<div>' + escapeHtml(answer).replace(/\n/g, '<br>') + '</div>';
            if (data.dataUsed) {
                html += '<h4>Data used</h4><div>' + escapeHtml(data.dataUsed.city) +
                    ', AQI ' + escapeHtml(String(data.dataUsed.aqi)) +
                    ', PM2.5 ' + escapeHtml(String(data.dataUsed.pm25 ?? 'not reported')) + ' µg/m³, station ' +
                    escapeHtml(String(data.dataUsed.station)) + ', updated ' + escapeHtml(String(data.dataUsed.time)) + '.</div>';
            }
            out.innerHTML = html;
        } catch (e) {
            out.textContent = (e && e.message === 'offline')
                ? 'You are offline. Ask needs a connection because it reads the live data before answering.'
                : 'Something went wrong reaching the answer service. Try again in a moment.';
        } finally {
            if (go) { go.disabled = false; go.textContent = 'Ask'; }
        }
    }

    window.heroFindType = heroFindType;
    window.heroFindEnter = heroFindEnter;
    window.heroPick = heroPick;
    window.askHomeChip = askHomeChip;
    window.askHomeSubmit = askHomeSubmit;

    // ── Personal Impact (cigarette equivalence + disease risk + solutions) ──
    // Berkeley Earth equivalence: 22 µg/m³ PM2.5 over 24 hours ≈ 1 cigarette.
    function updatePersonalImpact(cityKey, data) {
        const cityName = CITIES[cityKey]?.name || cityKey;
        const cityLabel = document.getElementById('personal-impact-city');
        if (cityLabel) cityLabel.textContent = cityName;

        const cigEl = document.getElementById('cigarette-count');
        const cigCtx = document.getElementById('cigarette-context');
        const diseaseEl = document.getElementById('disease-risk-body');
        const solutionEl = document.getElementById('solution-body');
        const bandEl = document.getElementById('solution-band');

        if (!data) {
            if (cigEl) { cigEl.textContent = '--'; cigEl.style.color = 'var(--text-3)'; }
            if (cigCtx) cigCtx.textContent = 'No live data right now.';
            if (diseaseEl) diseaseEl.innerHTML = '<div style="color: var(--text-3);">No live data.</div>';
            if (solutionEl) solutionEl.innerHTML = '<div style="color: var(--text-3);">No live data.</div>';
            if (bandEl) bandEl.textContent = '--';
            return;
        }

        // The cigarette figure is computed from PM2.5, so it needs a measured
        // PM2.5. Reading the overall AQI back through the PM2.5 breakpoint table
        // is right only when PM2.5 is the pollutant setting the AQI, and the
        // feed does not say when it is. The AQI-band cards below still apply.
        const pm25 = measuredPM25(data);
        const aqi = data.aqi;
        if (pm25 === null) {
            if (cigEl) { cigEl.textContent = '--'; cigEl.style.color = 'var(--text-3)'; }
            if (cigCtx) cigCtx.textContent = 'This station is not reporting PM2.5 right now, so there is no cigarette equivalent to show.';
        } else {
            if (cigEl) { cigEl.textContent = (pm25 / 22).toFixed(1); cigEl.style.color = getPM25TextColor(pm25); }
            if (cigCtx) cigCtx.textContent = `That's ≈ ${Math.round((pm25 / 22) * 7)} cigarettes/week of equivalent PM2.5 exposure.`;
        }

        const riskRows = computeDiseaseRisk(aqi);
        if (diseaseEl) {
            diseaseEl.innerHTML = riskRows.map(r => `
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span>${r.name}</span>
                    <span style="background: ${r.color}; color: #fff; font-weight: 600; font-size: 0.7rem; padding: 2px 8px; border-radius: 999px; text-transform: uppercase; letter-spacing: 0.04em;">${r.level}</span>
                </div>
            `).join('') + '<div style="color: var(--text-3); font-size: 0.7rem; margin-top: 4px;">Illustrative heuristic by AQI band, not an epidemiological estimate.</div>';
        }

        const sol = computeSolution(aqi);
        if (bandEl) { bandEl.textContent = sol.label; bandEl.style.color = sol.color; }
        if (solutionEl) {
            solutionEl.innerHTML = `
                <div style="border-left: 3px solid ${sol.color}; padding-left: 10px; margin-bottom: 8px;">
                    <strong style="color: ${sol.color};">${sol.headline}</strong>
                </div>
                <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 4px;">
                    ${sol.actions.map(a => `<li style="display: flex; gap: 8px; padding: 3px 0;"><span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: ${sol.color}; margin-top: 8px; flex-shrink: 0;"></span><span>${a}</span></li>`).join('')}
                </ul>
                <div style="margin-top: 10px; display: flex; gap: 6px; flex-wrap: wrap;">
                    <button class="btn btn-sm" style="font-size: 0.7rem;" onclick="showPanel('purifier-calc')">Purifier sizing</button>
                    <button class="btn btn-sm" style="font-size: 0.7rem;" onclick="showPanel('go-outside')">Go outside?</button>
                </div>
            `;
        }
    }

    function computeDiseaseRisk(aqi) {
        // US EPA AQI buckets (the scale WAQI reports): Good (<=50), Moderate (<=100),
        // Unhealthy for Sensitive Groups (<=150), Unhealthy (<=200), Very Unhealthy (<=300), Hazardous (>300)
        const band = aqi <= 50 ? 0 : aqi <= 100 ? 1 : aqi <= 150 ? 2 : aqi <= 200 ? 3 : aqi <= 300 ? 4 : 5;
        const levels = [
            // Tokens, not hexes: these are rendered as text, so the colour has
            // to flip with the theme. #F97316 reads 2.80:1 on white.
            { level: 'Low',      color: 'var(--ink-green)' },
            { level: 'Watch',    color: 'var(--ink-amber)' },
            { level: 'Elevated', color: 'var(--ink-orange)' },
            { level: 'High',     color: 'var(--ink-red)' },
            { level: 'Severe',   color: 'var(--ink-violet)' },
            { level: 'Extreme',  color: 'var(--ink-pink)' },
        ];
        // Each disease has its own sensitivity to AQI
        return [
            { name: 'Asthma flare-up',          ...levels[Math.min(5, band + 1)] },
            { name: 'Heart attack / stroke',     ...levels[band] },
            { name: 'Allergies & eye irritation',...levels[Math.min(5, band)] },
            { name: 'Respiratory infection',     ...levels[band] },
            { name: 'Children & elderly risk',   ...levels[Math.min(5, band + 1)] },
        ];
    }

    function computeSolution(aqi) {
        // Bands are the US EPA AQI bands that WAQI reports (2016 table).
        if (aqi <= 50) {
            return {
                label: 'Good', color: 'var(--aqi-good)',
                headline: 'Air is clean. Enjoy outdoors.',
                actions: [
                    'Outdoor exercise is safe for everyone.',
                    'Open windows to ventilate indoor spaces.',
                    'Kids and elderly: no restrictions.',
                ]
            };
        }
        if (aqi <= 100) {
            return {
                label: 'Moderate', color: 'var(--aqi-moderate)',
                headline: 'Mostly fine. Sensitive groups should watch.',
                actions: [
                    'Outdoor exercise OK for most. Reduce intensity if asthmatic.',
                    'Windows OK; close during traffic peaks.',
                    'Mask not needed unless you have a lung condition.',
                ]
            };
        }
        if (aqi <= 150) {
            return {
                label: 'Unhealthy for Sensitive Groups', color: 'var(--aqi-poor)',
                headline: 'Sensitive groups should limit prolonged outdoor exertion.',
                actions: [
                    'People with asthma, heart or lung disease, children and older adults: cut back on hard outdoor exercise.',
                    'Everyone else: reduce long or intense time outdoors, and avoid roadside running.',
                    'Close windows near traffic; run an air purifier in bedrooms.',
                    'Asthmatics: keep the inhaler ready.',
                ]
            };
        }
        if (aqi <= 200) {
            return {
                label: 'Unhealthy', color: 'var(--aqi-very-poor)',
                headline: 'Everyone should limit prolonged outdoor exertion.',
                actions: [
                    'A well-fitted N95 is advisable outdoors.',
                    'Move workouts indoors; avoid roadside running.',
                    'Close windows; run an air purifier in bedrooms.',
                    'Kids: shorten outdoor recess. Asthmatics: keep inhaler ready.',
                ]
            };
        }
        if (aqi <= 300) {
            return {
                label: 'Very Unhealthy', color: 'var(--aqi-severe)',
                headline: 'Stay indoors. Run a HEPA purifier.',
                actions: [
                    'A fitted N95 is advisable outdoors, even for brief exposure.',
                    'Run a HEPA purifier; size it for the room volume.',
                    'No outdoor exercise. Reschedule sports.',
                    'Schools: consider hybrid classes or a holiday for primary classes.',
                ]
            };
        }
        return {
            label: 'Hazardous', color: 'var(--aqi-hazardous)',
            headline: 'Emergency. Treat outdoor air as toxic.',
            actions: [
                'In Delhi-NCR, GRAP Stage III applies from CPCB AQI 401 and Stage IV above 450 (CAQM, revised 29 Sep 2026).',
                'Do not go outside without an N95 and eye protection.',
                'Seal gaps under doors and windows; keep medicines and emergency contacts close.',
                'Seek help immediately for chest pain or breathing trouble.',
            ]
        };
    }

    // The tracked city closest to a point, within 60 km, or null.
    function nearestTrackedCity(lat, lon) {
        let best = null, bestKm = 60;
        Object.keys(CITIES).forEach(k => {
            const c = CITIES[k];
            if (k === '__nearme' || !c || typeof c.lat !== 'number') return;
            const dy = (c.lat - lat) * 111.2, dx = (c.lon - lon) * 111.2 * Math.cos(lat * Math.PI / 180);
            const km = Math.sqrt(dy * dy + dx * dx);
            if (km < bestKm) { bestKm = km; best = k; }
        });
        return best;
    }

    // ── Near Me (geolocation → nearest station, within 30 km or not at all) ──
    async function loadNearestAQI() {
        const btn = document.getElementById('near-me-btn');
        const origText = btn ? btn.textContent : '';
        if (!navigator.geolocation) {
            alert('Your browser does not support geolocation. Please pick a city manually.');
            return;
        }
        if (btn) { btn.textContent = '… Locating'; btn.disabled = true; }
        try {
            const pos = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000, enableHighAccuracy: false });
            });
            // Two decimals is about a kilometre: close enough to find the nearest
            // station, coarse enough that neighbours share a cached answer and the
            // server is not sent a reader's exact position.
            const lat = pos.coords.latitude.toFixed(2);
            const lon = pos.coords.longitude.toFixed(2);
            // The nearest city we track gives the proxy a second place to look: WAQI's
            // own lookup by coordinates answered Bengaluru with a station in Delhi, 1,730 km
            // away, and called it "Very Unhealthy" (8 November 2026). The proxy now refuses
            // any station more than 30 km from the reader, whichever route found it.
            const nearKey = nearestTrackedCity(+lat, +lon);
            const url = `${WAQI_PROXY}?near=${lat},${lon}` + (nearKey ? `&slug=${encodeURIComponent(nearKey)}` : '');
            const res = await fetch(url);
            // A reply that is not JSON (a gateway error page) is "no reading", not an alert about parsing.
            let json = null;
            try { json = await res.json(); } catch (e) { json = null; }
            if (!json || json.status !== 'ok' || !json.data || json.data.aqi === '-') {
                // No monitor near the reader has reported lately. Say what else is known, worded
                // as what it is (CPCB's daily bulletin for the nearest city, or a model), and
                // do not call it live. js/air-sources.js holds the chain.
                const cities = Object.keys(CITIES).filter(k => k !== '__nearme').map(k => ({ key: k, name: CITIES[k].name, lat: CITIES[k].lat, lon: CITIES[k].lon }));
                const fb = window.JVAir ? await window.JVAir.reading({ lat: +lat, lon: +lon }, { cities, skip: ['live'] }) : null;
                CITIES['__nearme'] = { name: 'Near me', lat, lon };
                delete aqiData['__nearme'];
                const sel2 = document.getElementById('hero-city-select');
                if (sel2) {
                    let opt = sel2.querySelector('option[value="__nearme"]');
                    if (!opt) { opt = document.createElement('option'); opt.value = '__nearme'; sel2.insertBefore(opt, sel2.firstChild); }
                    opt.textContent = 'Near me (no live station)';
                    sel2.value = '__nearme';
                }
                renderHeroNotLive(fb, 'Near me', 'your location');
                return;
            }
            const d = json.data;
            const aqi = parseInt(d.aqi);
            const pm25 = iaqiToPM25(d.iaqi?.pm25?.v) || null;
            const km = json.jv && isFinite(json.jv.distance_km) ? json.jv.distance_km : null;
            const stationName = (d.city?.name || 'Nearest station') + (km !== null ? ` (${km} km away)` : '');

            // Inject as a synthetic "near-me" entry into aqiData so all the cards reuse the same flow.
            CITIES['__nearme'] = { name: 'Near me: ' + stationName, lat, lon };
            aqiData['__nearme'] = { aqi, pm25, pm10: iaqiToPM10(d.iaqi?.pm10?.v), time: d.time?.s || new Date().toISOString(), station: stationName, live: true };

            // Add or update the dropdown option so the user can switch back
            const sel = document.getElementById('hero-city-select');
            if (sel) {
                let opt = sel.querySelector('option[value="__nearme"]');
                if (!opt) {
                    opt = document.createElement('option');
                    opt.value = '__nearme';
                    sel.insertBefore(opt, sel.firstChild);
                }
                opt.textContent = 'Near me: ' + stationName;
                sel.value = '__nearme';
            }
            updateHeroCity('__nearme');
        } catch (e) {
            const msg = e && e.code === 1 ? 'Location permission denied. Pick a city manually.' :
                        e && e.code === 3 ? 'Location request timed out.' :
                        (e.message || 'Could not find a nearby station.');
            alert(msg);
        } finally {
            if (btn) { btn.textContent = origText; btn.disabled = false; }
        }
    }

    // ── Glossary Overlay (Cmd+K) ──
    const GLOSSARY_DATA = [
        { term: 'AQI', full: 'Air Quality Index', def: 'A standardised scale (0-500) converting pollutant concentrations into a single number. India\'s CPCB AQI: 0-50 Good, 51-100 Satisfactory, 101-200 Moderate, 201-300 Poor, 301-400 Very Poor, 401-500 Severe. The US AQI that WAQI reports names the bands differently (201-300 is "Very Unhealthy").', simple: 'A number from 0-500 that tells you how clean or dirty the air is. Under 50 is good. On India\'s CPCB scale, over 200 is poor or worse.' },
        { term: 'PM2.5', full: 'Fine Particulate Matter', def: 'Airborne particles smaller than 2.5 micrometres. Small enough to penetrate deep into lungs and bloodstream. WHO guideline: 5 µg/m³ annual mean.', simple: 'Tiny invisible particles that get deep into your lungs and blood. The WHO says safe is 5 or less. Delhi averaged 96 in 2025 on CPCB monitors (CREA 2026); IQAir put New Delhi at 82.2.' },
        { term: 'PM10', full: 'Coarse Particulate Matter', def: 'Particles smaller than 10 micrometres including dust, pollen, and construction debris. WHO guideline: 15 µg/m³ (annual).', simple: 'Larger dust particles from roads or construction. They irritate your nose and throat but don\'t go as deep as PM2.5.' },
        { term: 'µg/m³', full: 'Micrograms per cubic metre', def: 'Standard unit for measuring airborne particle concentration. One microgram is one-millionth of a gram.', simple: 'The unit used to measure pollution in the air. It counts how many millionths of a gram of particles are in one cubic metre of air. Lower is better.' },
        { term: 'GEMM', full: 'Global Exposure Mortality Model', def: 'A dose-response model (Burnett et al., 2018) estimating excess mortality from PM2.5 exposure.', simple: 'A formula that estimates how many people die from air pollution based on PM2.5 levels.' },
        { term: 'NCAP', full: 'National Clean Air Programme', def: 'India\'s flagship programme targeting up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 across 130-131 cities (CREA 2026; PIB). Rs 19,614 crore was earmarked for FY2019-20 to 2025-26 (CREA 2026).', simple: 'India\'s government plan to cut PM10 by up to 40% in 130-131 cities by 2025-26. Rs 19,614 crore was earmarked, with mixed results.' },
        { term: 'GRAP', full: 'Graded Response Action Plan', def: 'Emergency pollution control framework for Delhi-NCR. Stage I (AQI 201-300) to Stage IV (AQI >450). Enforced by CAQM.', simple: 'Emergency rules for Delhi that kick in when pollution gets bad. From firecracker-ban orders to shifting classes online.' },
        { term: 'CPCB', full: 'Central Pollution Control Board', def: 'India\'s apex environmental monitoring body under MoEFCC. Operates the CAAQMS monitoring network.', simple: 'India\'s main government body that monitors air and water pollution and runs official monitoring stations.' },
        { term: 'CAQM', full: 'Commission for Air Quality Management', def: 'Statutory body for Delhi-NCR air quality with quasi-judicial powers. Can issue binding directions.', simple: 'A special commission for Delhi-NCR with legal power to enforce pollution rules and activate GRAP stages.' },
        { term: 'RTI', full: 'Right to Information', def: 'Citizen\'s legal right under RTI Act 2005 to request information from public authorities. Response within 30 days.', simple: 'Your legal right to ask the government questions and get answers within 30 days.' },
        { term: 'WHO', full: 'World Health Organization', def: '2021 guidelines set PM2.5 at 5 µg/m³ (annual) and PM10 at 15 µg/m³, much stricter than India\'s NAAQS.', simple: 'The global health body that sets safe limits for air pollution. India\'s national average is nearly 10 times the WHO guideline (IQAir 2025); Delhi is about 16 times.' },
        { term: 'COPD', full: 'Chronic Obstructive Pulmonary Disease', def: 'Progressive lung diseases obstructing airflow. PM2.5 exposure is a leading risk factor.', simple: 'A lung disease that makes it hard to breathe. Long-term air pollution is a major cause.' },
        { term: 'IHD', full: 'Ischaemic Heart Disease', def: 'Reduced blood supply to the heart. PM2.5 increases risk through systemic inflammation.', simple: 'Heart disease caused by reduced blood flow. Air pollution increases heart attack risk.' },
        { term: 'ALRI', full: 'Acute Lower Respiratory Infection', def: 'Lower respiratory tract infections (pneumonia). A leading cause of death in children under 5 in India.', simple: 'Serious lung infections like pneumonia, especially dangerous for children under 5.' },
        { term: 'GBD', full: 'Global Burden of Disease', def: 'Comprehensive IHME study quantifying health loss. Its 2021 estimate attributes about 2.1 million deaths in India to air pollution, outdoor and household together (State of Global Air 2024). The Lancet Countdown\'s 1.84 million (2023) counts anthropogenic outdoor PM2.5 only.', simple: 'The world\'s largest health study. It says outdoor and indoor air pollution together killed about 2.1 million Indians in 2021.' },
        { term: 'CAAQMS', full: 'Continuous Ambient Air Quality Monitoring System', def: 'Automated stations measuring PM2.5, PM10, SO2, NO2, O3, CO in real-time. India has about 565 stations (CREA, Jan 2026).', simple: 'Automatic air quality stations that measure pollution 24/7. India has about 565 but coverage is uneven.' },
        { term: 'WAQI', full: 'World Air Quality Index', def: 'Independent project (aqicn.org) aggregating real-time data from more than 500,000 known stations in about 130 countries. JanVayu\'s live data source.', simple: 'A global project that collects air quality data and makes it free. JanVayu uses it for live data.' },
        { term: 'NAAQS', full: 'National Ambient Air Quality Standards', def: 'India\'s regulatory limits. PM2.5 annual: 40 µg/m³ (8x the WHO guideline of 5).', simple: 'India\'s official air quality limits. They are much less strict than the WHO guideline: India allows 40, the WHO says 5.' },
        { term: 'Stubble Burning', full: '', def: 'Burning crop residue after harvest in Punjab/Haryana. Major contributor to Delhi-NCR\'s winter pollution (Oct-Nov).', simple: 'When farmers burn leftover crop stalks. Causes massive pollution spikes in North India every October-November.' },
        { term: 'Temperature Inversion', full: '', def: 'Warm air layer trapping cooler surface air and pollutants near ground level. Common in Indo-Gangetic winters.', simple: 'When cold air gets trapped under warm air, acting like a lid that stops pollution from dispersing.' },
    ];

    function toggleGlossaryOverlay() {
        const overlay = document.getElementById('glossaryOverlay');
        if (overlay.classList.contains('open')) {
            closeGlossaryOverlay();
        } else {
            overlay.classList.add('open');
            document.getElementById('glossarySearchInput').value = '';
            renderGlossary('');
            setTimeout(() => document.getElementById('glossarySearchInput').focus(), 100);
        }
    }
    function closeGlossaryOverlay() {
        document.getElementById('glossaryOverlay').classList.remove('open');
    }
    function renderGlossary(query) {
        const q = query.toLowerCase().trim();
        const container = document.getElementById('glossaryResults');
        const filtered = q ? GLOSSARY_DATA.filter(g =>
            g.term.toLowerCase().includes(q) || g.full.toLowerCase().includes(q) ||
            g.def.toLowerCase().includes(q)
        ) : GLOSSARY_DATA;
        if (filtered.length === 0) {
            container.innerHTML = '<div class="glossary-empty">No terms found for "' + query + '"</div>';
            return;
        }
        container.innerHTML = filtered.map(g => `
            <div class="glossary-item">
                <div class="glossary-item-term">${g.term}${g.full ? ': ' + g.full : ''}</div>
                <div class="glossary-item-def">${simpleMode ? g.simple : g.def}</div>
            </div>
        `).join('');
    }
    function filterGlossary(q) { renderGlossary(q); }

    // Ctrl+K / Cmd+K shortcut
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleGlossaryOverlay();
        }
        if (e.key === 'Escape') {
            closeGlossaryOverlay();
            if (tourStep >= 0) dismissTour();
        }
    });

    // ── Intro Tour ──
    // Every one of these anchored to the pre-redesign chrome, and all four ids
    // went with it. showTourStep() skips a target it cannot find, which is the
    // right behaviour and is also why this went unnoticed: with no step left to
    // show, the tour opened its backdrop and dismissed itself in the same frame.
    // These are the bar's controls.
    const TOUR_STEPS = [
        { target: '#ctlRole', text: 'Who you are: pick a role and each answer leads with the part that is about you' },
        { target: '#ctlLang', text: 'Language: read the site in English, Hindi, Bengali, Marathi or Tamil' },
        { target: '#ctlSimple', text: 'Simple: switch all text to plain, easy language' },
        { target: '#ctlTheme', text: 'Theme: switch between light and dark' },
        { target: '#ctlIndex', text: 'Index: everything on this site, on one screen, filterable' },
    ];
    let tourStep = -1;
    function startTour() {
        tourStep = 0;
        const ov = document.getElementById('tourOverlay');
        ov.classList.add('active');
        // The dimmed backdrop blocks the whole page while the tour runs, so it
        // must always offer a way out: click anywhere outside the tooltip to
        // end the tour (Escape works too — see the keydown handler).
        if (!ov.dataset.dismissWired) {
            ov.dataset.dismissWired = '1';
            ov.addEventListener('click', dismissTour);
        }
        showTourStep();
    }
    function showTourStep() {
        // Remove previous tooltip
        document.querySelectorAll('.tour-tooltip').forEach(t => t.remove());
        if (tourStep >= TOUR_STEPS.length) { dismissTour(); return; }
        const step = TOUR_STEPS[tourStep];
        const el = document.querySelector(step.target);
        const rect = el ? el.getBoundingClientRect() : null;
        // Skip anchors that are missing OR invisible (display:none gives a
        // zero-size rect) — anchoring to them strands the tooltip off-screen.
        if (!rect || (rect.width === 0 && rect.height === 0)) { tourStep++; showTourStep(); return; }
        const tip = document.createElement('div');
        tip.className = 'tour-tooltip';
        tip.innerHTML = step.text + '<br><button onclick="nextTourStep()">' +
            (tourStep < TOUR_STEPS.length - 1 ? 'Next' : 'Done') + '</button>' +
            ' <button onclick="dismissTour()">Skip tour</button>';
        document.body.appendChild(tip);
        // Clamp into the viewport (tooltip is position:fixed)
        const top = Math.min(rect.bottom + 10, window.innerHeight - tip.offsetHeight - 8);
        tip.style.top = Math.max(8, top) + 'px';
        tip.style.left = Math.max(8, Math.min(rect.left + rect.width/2 - tip.offsetWidth/2,
            window.innerWidth - tip.offsetWidth - 8)) + 'px';
    }
    function nextTourStep() { tourStep++; showTourStep(); }
    function dismissTour() {
        tourStep = -1;
        document.getElementById('tourOverlay').classList.remove('active');
        document.querySelectorAll('.tour-tooltip').forEach(t => t.remove());
        // localStorage, not sessionStorage: the tour is for first-time
        // visitors — it must not re-arm (and block the page) every session.
        localStorage.setItem('janvayu-tour-done', '1');
    }
    // Auto-start tour on first visit (after role selection)
    const origSelectRole = window.selectRole;

    // ── Simple Language Toggle (site-wide) ──
    let simpleMode = sessionStorage.getItem('janvayu-simple-mode') === 'true';
    function toggleSimpleMode() {
        simpleMode = !simpleMode;
        sessionStorage.setItem('janvayu-simple-mode', simpleMode);
        applySimpleMode();
    }
    function applySimpleMode() {
        document.body.classList.toggle('simple-language', simpleMode);
        const headerBtn = document.getElementById('simpleModeToggle');
        if (headerBtn) headerBtn.classList.toggle('active', simpleMode);
        // The bar's Simple control shows its state through aria-pressed, which
        // is also what styles it. Without this it reads "false" while the mode
        // is plainly on, which is worse than having no indicator at all.
        const barBtn = document.getElementById('ctlSimple');
        if (barBtn) barBtn.setAttribute('aria-pressed', String(simpleMode));
        if (headerBtn) headerBtn.title = simpleMode ? 'Technical language mode' : 'Simple language mode';
        const glossaryBtn = document.getElementById('glossarySimpleToggle');
        if (glossaryBtn) glossaryBtn.innerHTML = simpleMode
            ? '<span class="si si-eye" style="margin-right:4px;"></span> Switch to technical language'
            : '<span class="si si-eye" style="margin-right:4px;"></span> Switch to simpler language';
        document.querySelectorAll('[data-simple]').forEach(el => {
            if (simpleMode) {
                if (!el.dataset.technical) el.dataset.technical = el.innerHTML;
                el.innerHTML = el.dataset.simple;
                if (el.tagName === 'DD') { el.style.color = 'var(--ink)'; el.style.fontWeight = '500'; }
            } else {
                if (el.dataset.technical) el.innerHTML = el.dataset.technical;
                el.style.color = ''; el.style.fontWeight = '';
            }
        });
    }
    // Alias for glossary button
    function toggleSimpleLanguage() { toggleSimpleMode(); }

    // ── Theme ──
    function toggleTheme() {
        const root = document.documentElement;
        const isDark = root.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        // The pre-redesign chrome carried #themeToggle with a Sargam icon inside
        // it, and this function rewrote that icon. Both are gone: the bar's
        // control is #ctlTheme and it is a text button. The old code reached for
        // #themeToggle unconditionally, so after the attribute flipped it threw
        // a TypeError on null, and initAllCharts() below never ran -- the page
        // changed theme while every chart kept the previous theme's colours
        // until a reload. Nothing errored visibly, so nothing reported it.
        JV_setTheme(next);
        try { initAllCharts(); } catch(e) {}
    }


    // The mobile nav drawer and its overlay are gone with the rest of the
    // pre-redesign chrome; the bar and the Index serve every width now.

    // ── Navigation ──
    function showPanel(panelId) {
        // Update top-level nav active states
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('has-active'));
        document.querySelectorAll('.nav-dropdown-link').forEach(l => l.classList.remove('active'));

        // Mark the dropdown link active
        const dropLink = document.querySelector(`.nav-dropdown-link[data-panel="${panelId}"]`);
        if (dropLink) {
            dropLink.classList.add('active');
            const parentItem = dropLink.closest('.nav-item');
            if (parentItem) parentItem.classList.add('has-active');
        }

        // Also check top-level direct links (Dashboard)
        const directLink = document.querySelector(`.nav-item > .nav-link[data-panel="${panelId}"]`);
        if (directLink && !directLink.querySelector('.nav-caret')) {
            directLink.classList.add('active');
        }

        // Ensure hero section is visible when navigating to any panel
        const hero = document.getElementById('section-dashboard');
        if (hero) hero.style.display = '';

        // Dashboard is special (always visible as hero)
        if (panelId === 'dashboard') {
            document.body.classList.remove('panel-open');
            document.getElementById('panel-container').innerHTML = '';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.replaceState(null, '', '#dashboard');
            return;
        }

        // Role dashboard: show the curated role view
        if (panelId === 'my-dashboard') {
            // This read sessionStorage alone, and nothing in the site has ever
            // written a role there: both pickers use localStorage. So the
            // #my-dashboard route found nothing and returned silently, for
            // every visitor, whatever role they had set.
            const savedRole = currentRole();
            if (savedRole && typeof showRoleDashboard === 'function') {
                showRoleDashboard(savedRole);
            }
            return;
        }

        // Load panel content from the original HTML
        loadPanel(panelId);
        window.history.replaceState(null, '', '#' + panelId);
        
        // Scroll to panel
        document.getElementById('panel-container').scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Update mobile nav active state
        document.querySelectorAll('.mobile-nav-item').forEach(i => i.classList.remove('active'));
        const mobileItem = document.querySelector(`.mobile-nav-item[data-panel="${panelId}"]`);
        if (mobileItem) mobileItem.classList.add('active');
    }

    // Back-to-home: return to dashboard hero and scroll to top.
    // Wired to the floating arrow button (bottom-left), visible after the user
    // has scrolled past the hero or has opened a panel via the dropdown nav.
    function backToHome() {
        try { showPanel('dashboard'); } catch (e) { window.scrollTo({ top: 0, behavior: 'smooth' }); }
        const btn = document.getElementById('backHomeBtn');
        if (btn) btn.classList.remove('visible');
    }
    window.backToHome = backToHome;

    // FAQ panel live search: filter <details> items (and their group headers)
    // by matching the query against each question + answer. Wired via
    // oninput="faqFilter(this.value)" on the FAQ search box.
    function faqFilter(q) {
        const query = (q || '').trim().toLowerCase();
        const groups = document.querySelectorAll('[data-faq-group]');
        let anyVisible = false;
        groups.forEach((group) => {
            let groupVisible = false;
            group.querySelectorAll('.faq-item').forEach((item) => {
                const text = (item.textContent || '').toLowerCase();
                const match = !query || text.indexOf(query) !== -1;
                item.style.display = match ? '' : 'none';
                if (match && query) item.open = true;      // expand matches while searching
                if (!query) item.open = false;             // collapse again when cleared
                if (match) groupVisible = true;
            });
            const title = group.querySelector('.faq-group-title');
            if (title) title.style.display = groupVisible ? '' : 'none';
            group.style.display = groupVisible ? '' : 'none';
            if (groupVisible) anyVisible = true;
        });
        const none = document.querySelector('.faq-noresults');
        if (none) none.style.display = anyVisible ? 'none' : '';
    }
    window.faqFilter = faqFilter;

    // Show the back-to-home button once the user has scrolled past the hero,
    // or any time a non-dashboard panel is currently loaded.
    (function initBackHomeButton() {
        function shouldShow() {
            const panelContainer = document.getElementById('panel-container');
            // .children only counts element nodes — ignores the placeholder HTML comment
            const hasOpenPanel = !!(panelContainer && panelContainer.children.length > 0);
            // Hide once the footer is reached so the button never sits on top of
            // (and blocks taps on) the footer links on mobile.
            const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 140);
            if (nearBottom) return false;
            return hasOpenPanel || window.scrollY > 320;
        }
        function update() {
            const btn = document.getElementById('backHomeBtn');
            if (!btn) return;
            btn.classList.toggle('visible', shouldShow());
        }
        // Debounce via rAF
        let raf = 0;
        window.addEventListener('scroll', () => {
            if (raf) return;
            raf = requestAnimationFrame(() => { raf = 0; update(); });
        }, { passive: true });
        // Also update right after a panel loads — wrap showPanel once available
        document.addEventListener('DOMContentLoaded', update);
        // Hook into showPanel so the button appears immediately on dropdown click
        const origShowPanel = window.showPanel;
        if (typeof origShowPanel === 'function') {
            window.showPanel = function(panelId) {
                const r = origShowPanel.apply(this, arguments);
                setTimeout(update, 50);
                return r;
            };
        }
    })();

    // Panels whose (large) markup lives in an external fragment, fetched on first
    // open instead of being inlined + parsed on every page load. Cached after first use.
    const LAZY_PANELS = { voices: '/panels/voices.html', resources: '/panels/resources.html', legal: '/panels/legal.html', about: '/panels/about.html' , accountability: '/panels/accountability.html', actions: '/panels/actions.html', 'source-selector': '/panels/source-selector.html', 'aqi-explainer': '/panels/aqi-explainer.html', budget: '/panels/budget.html', progress: '/panels/progress.html', 'citizen-action': '/panels/citizen-action.html', economic: '/panels/economic.html', gallery: '/panels/gallery.html', faq: '/panels/faq.html', team: '/panels/team.html', apportionment: '/panels/apportionment.html', airshed: '/panels/airshed.html', reduction: '/panels/reduction.html', lifetime: '/panels/lifetime.html' };
    const __panelFragmentCache = {};
    const SAFE_PANEL_ID = /^[a-z0-9_-]+$/i;
    function fetchPanelFragment(panelId) {
        if (typeof panelId !== 'string' || !SAFE_PANEL_ID.test(panelId) || !Object.prototype.hasOwnProperty.call(LAZY_PANELS, panelId)) return Promise.resolve('');
        if (Object.prototype.hasOwnProperty.call(__panelFragmentCache, panelId)) return Promise.resolve(__panelFragmentCache[panelId]);
        return fetch(LAZY_PANELS[panelId])
            .then(function(r){ return r.ok ? r.text() : ''; })
            .catch(function(e){ console.warn('Panel fragment load failed:', panelId, e); return ''; })
            .then(function(html){ __panelFragmentCache[panelId] = html; return html; });
    }
    function loadPanel(panelId) {
        const container = document.getElementById('panel-container');
        const validId = typeof panelId === 'string' && SAFE_PANEL_ID.test(panelId);
        const template = validId ? document.getElementById('tmpl-' + panelId) : null;
        // Set once here rather than in each of the three branches below: the
        // lazy-fetch branch was missed the first time and it is the one that
        // serves 17 of the panels. See .band-deep:last-child in styles.css for
        // what this governs.
        document.body.classList.add('panel-open');
        // Lazy panel: fetch its fragment on first open, then run the same inits.
        if (validId && Object.prototype.hasOwnProperty.call(LAZY_PANELS, panelId) && (!template || !template.innerHTML.trim())) {
            container.innerHTML = '<div class="panel active" style="padding:40px 0;"><p style="color:var(--text-3);">Loading&hellip;</p></div>';
            return fetchPanelFragment(panelId).then(function(html) {
                container.innerHTML = '<div class="panel active" style="padding:40px 0;">' + (html || '<p style="color:var(--text-3);">This section could not load. Please refresh.</p>') + '</div>';
                loadPanelInits(panelId);
            });
        }
        if (template) {
            container.innerHTML = '<div class="panel active" style="padding:40px 0;">' + template.innerHTML + '</div>';
            loadPanelInits(panelId);
        } else {
            container.innerHTML = '<div class="panel active" style="padding:40px 0;"><p style="color:var(--text-3);">Panel "' + escapeHtml(panelId) + '" is being loaded from the original platform. This redesign demonstrates the new visual framework. Import the full content from the original index.html to populate all panels.</p></div>';
        }
    }
    function loadPanelInits(panelId) {
            // Re-apply the active language to the freshly-injected panel markup:
            // panels load lazily, after setLanguage() has already run, so any
            // data-i18n elements inside them need translating on open.
            try {
                if (typeof currentLang !== 'undefined' && currentLang !== 'en' && typeof window.setLanguage === 'function') {
                    window.setLanguage(currentLang);
                }
            } catch (e) { /* i18n re-apply is best-effort */ }
            // Same problem, same fix, for simple language. A panel's markup is
            // injected long after applySimpleMode() last ran, so its
            // [data-simple] elements arrive holding the technical text and stay
            // that way. 199 of the site's 201 simple-language strings live in
            // panel markup, so without this the toggle changes nothing a
            // visitor can see.
            try {
                if (simpleMode) applySimpleMode();
            } catch (e) { /* simple-language re-apply is best-effort */ }
            // Re-init charts/map after DOM update
            setTimeout(() => {
                try { initAllCharts(); } catch(e) {}
                if (panelId === 'map') initMap();
                if (panelId === 'rankings') { try { initRankingsPanel(); } catch(e) { console.warn(e); } }
                if (panelId === 'compare') { try { initYoYPanel(); } catch(e) { console.warn(e); } }
                if (panelId === 'trends') { try { initHourlyTrendChart(); } catch(e) { console.warn(e); } }
                if (panelId === 'hyperlocal') {
                    try {
                        const sel = document.getElementById('hyperlocal-city');
                        if (sel) {
                            if (sel.options.length === 0) {
                                INDIAN_CITIES.forEach(k => {
                                    const opt = document.createElement('option');
                                    opt.value = k; opt.textContent = CITIES[k]?.name || k;
                                    sel.appendChild(opt);
                                });
                                sel.value = 'delhi';
                            }
                            // Trigger initial load every time the panel opens
                            setTimeout(() => loadHyperlocal(), 50);
                        }
                    } catch(e) { console.warn(e); }
                }
                if (panelId === 'city-policy') { try { initCityPolicyTracker(); } catch(e) { console.warn('City policy init:', e); } }
                if (panelId === 'urban-heat') {
                    try { window.updateHeatEstimate && window.updateHeatEstimate(); } catch(e) { console.warn('Urban heat init:', e); }
                    try { window.initUrbanHeatChart && window.initUrbanHeatChart(); } catch(e) { console.warn('Urban heat chart init:', e); }
                }
                // 'ward-map' is a pointer page since v26.6.151 — nothing to
                // initialise. Its 536 lines of JS went with it in v26.6.153;
                // the route stays so old links land somewhere useful.
                if (panelId === 'forecast') { try { initForecastPanel(); } catch(e) { console.warn('Forecast init:', e); } }
                if (panelId === 'fire-tracker') { try { initFireTracker(); } catch(e) { console.warn('Fire tracker init:', e); } }
                if (panelId === 'apportionment') { try { window.initApportionment && window.initApportionment(); } catch(e) { console.warn('Apportionment init:', e); } }
                if (panelId === 'airshed') { try { window.initAirshed && window.initAirshed(); } catch(e) { console.warn('Airshed init:', e); } }
                if (panelId === 'reduction') { try { window.initReduction && window.initReduction(); } catch(e) { console.warn('Reduction init:', e); } }
                if (panelId === 'lifetime') { try { window.initLifetime && window.initLifetime(); } catch(e) { console.warn('Lifetime init:', e); } }
                if (panelId === 'workshops') { try { window.initWorkshops && window.initWorkshops(); } catch(e) { console.warn('Workshops init:', e); } }
                if (panelId === 'source-selector') { try { window.initStationCheck && window.initStationCheck(); } catch(e) { console.warn('Station check init:', e); } }
                if (panelId === 'accountability') { try { window.initBulletins && window.initBulletins(); } catch(e) { console.warn('Bulletins init:', e); } }
            }, 150);
    }

    // ── Urban Heat Island estimator ──
    // Coefficients from the Artha Global Delhi white paper:
    //   built-up area 25%→55% (Δ30pts) ⇒ +0.6°C  ⇒ +0.020°C per 1% built-up
    //   tree cover    3%→11%  (Δ8pts)  ⇒ −1.0°C  ⇒ −0.125°C per 1% tree cover
    // Delta is reported relative to a reference neighbourhood: 40% built-up, 7% tree cover.
    window.updateHeatEstimate = function updateHeatEstimate() {
        const buEl = document.getElementById('uh-builtup');
        const trEl = document.getElementById('uh-tree');
        const deltaEl = document.getElementById('uh-delta');
        if (!buEl || !trEl || !deltaEl) return;
        const builtup = Number(buEl.value);
        const tree = Number(trEl.value);
        document.getElementById('uh-builtup-val').textContent = builtup + '%';
        document.getElementById('uh-tree-val').textContent = tree + '%';

        const REF_BUILTUP = 40, REF_TREE = 7;
        const delta = 0.020 * (builtup - REF_BUILTUP) - 0.125 * (tree - REF_TREE);
        const rounded = Math.round(delta * 10) / 10;
        const sign = rounded > 0 ? '+' : (rounded < 0 ? '−' : '');
        const color = rounded > 0.05 ? '#DC2626' : (rounded < -0.05 ? '#16A34A' : '#A16207');
        deltaEl.textContent = sign + Math.abs(rounded).toFixed(1) + '°C';
        deltaEl.style.color = color;

        const verdict = document.getElementById('uh-verdict');
        if (verdict) {
            if (rounded > 0.05) verdict.innerHTML = 'This neighbourhood runs <strong style="color:var(--red);">hotter</strong>: concrete is winning over canopy.';
            else if (rounded < -0.05) verdict.innerHTML = 'This neighbourhood runs <strong style="color:var(--green-600);">cooler</strong>: tree cover is doing the work.';
            else verdict.innerHTML = 'About average for Delhi: concrete and canopy roughly balance.';
        }
    };

    // ── Live 5-day PM2.5 forecast (Open-Meteo Air Quality API, key-less) ──
    // Mirrors the urban-heat ozone chart's use of Open-Meteo: a free, no-auth,
    // CAMS-based global model. Shown alongside the SAFAR/CPCB reliability
    // tracking so users can cross-check the official forecast. Frontend-only —
    // no Netlify Function needed (matches the $0/month, forkable design).
    let forecastChart = null;

    // CPCB PM2.5 sub-index bands (µg/m³) → { label, colour }.
    // The forecast strip's band. Its .color is used as TEXT, so it returns
    // tokens: the literals it used to return failed in light for five of seven
    // bands (#84CC16 measured 1.96:1 on the page) and in dark for two
    // (#7F1D1D at 1.70:1 on a card). This was missed by the first dark-mode
    // pass because that pass fixed the two band functions it knew by name.
    function pm25Band(v) {
        if (v == null || isNaN(v)) return { label: 'N/A', color: 'var(--fc-na)' };
        if (v <= 30)  return { label: 'Good',         color: 'var(--fc-good)' };
        if (v <= 60)  return { label: 'Satisfactory', color: 'var(--fc-satisfactory)' };
        if (v <= 90)  return { label: 'Moderate',     color: 'var(--fc-moderate)' };
        if (v <= 120) return { label: 'Poor',         color: 'var(--fc-poor)' };
        if (v <= 250) return { label: 'Very Poor',    color: 'var(--fc-very-poor)' };
        return { label: 'Severe', color: 'var(--fc-severe)' };
    }

    function fmtForecastDay(dayStr) {
        const [y, m, d] = dayStr.split('-').map(Number);
        const dt = new Date(y, m - 1, d); // local, avoids UTC off-by-one
        return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    }

    function initForecastPanel() {
        const sel = document.getElementById('forecast-city');
        if (!sel) return;
        if (sel.options.length === 0) {
            const keys = (typeof INDIAN_CITIES !== 'undefined' && INDIAN_CITIES.length)
                ? INDIAN_CITIES : Object.keys(CITIES || {});
            keys.forEach(k => {
                const c = CITIES && CITIES[k];
                if (!c || c.lat == null || c.lon == null) return;
                const opt = document.createElement('option');
                opt.value = k;
                opt.textContent = c.name || k;
                sel.appendChild(opt);
            });
            if ([...sel.options].some(o => o.value === 'delhi')) sel.value = 'delhi';
            sel.addEventListener('change', () => loadForecast(sel.value));
        }
        if (sel.value) loadForecast(sel.value);
    }

    async function loadForecast(cityKey) {
        const status = document.getElementById('forecast-status');
        const city = CITIES && CITIES[cityKey];
        if (!city) return;
        if (status) status.textContent = 'Loading forecast…';
        try {
            const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&hourly=pm2_5,pm10&timezone=auto&forecast_days=5`;
            const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
            if (!res.ok) throw new Error('Open-Meteo request failed');
            const data = await res.json();
            const times = data && data.hourly && data.hourly.time || [];
            const pm25 = data && data.hourly && data.hourly.pm2_5 || [];
            if (!times.length || !pm25.length) throw new Error('no forecast data');

            const byDay = {};
            for (let i = 0; i < times.length; i++) {
                const day = times[i].slice(0, 10);
                if (!byDay[day]) byDay[day] = [];
                if (pm25[i] != null && !isNaN(pm25[i])) byDay[day].push(pm25[i]);
            }
            const days = Object.keys(byDay).sort().filter(d => byDay[d].length).slice(0, 5);
            if (!days.length) throw new Error('no forecast data');
            const meanP25 = days.map(d => Math.round(byDay[d].reduce((a, b) => a + b, 0) / byDay[d].length));
            const maxP25 = days.map(d => Math.round(Math.max(...byDay[d])));

            renderForecastSummary(days, meanP25);
            try { await ensureChartJs(); } catch (_) {}
            renderForecastChart(days.map(fmtForecastDay), meanP25, maxP25);
            if (status) {
                const t = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
                status.textContent = `Updated ${t} · ${city.name || cityKey} · model forecast, cross-check against SAFAR/CPCB below.`;
            }
        } catch (e) {
            if (status) status.textContent = 'Live forecast unavailable right now. See the official sources below.';
            const sum = document.getElementById('forecast-summary');
            if (sum) sum.innerHTML = '';
            if (forecastChart) { try { forecastChart.destroy(); } catch (_) {} forecastChart = null; }
        }
    }

    function renderForecastSummary(days, meanP25) {
        const el = document.getElementById('forecast-summary');
        if (!el) return;
        el.innerHTML = days.map((d, i) => {
            const b = pm25Band(meanP25[i]);
            return `<div class="stat-strip-item">
                <div class="number-callout" style="color:${b.color};">${meanP25[i]}</div>
                <div class="stat-label">${fmtForecastDay(d)}<br><span style="color:${b.color}; font-weight:600;">${b.label}</span></div>
            </div>`;
        }).join('');
    }

    function renderForecastChart(labels, meanP25, maxP25) {
        const canvas = document.getElementById('forecastChart');
        if (!canvas || typeof Chart === 'undefined') return;
        if (forecastChart) { try { forecastChart.destroy(); } catch (_) {} }
        forecastChart = new Chart(canvas.getContext('2d'), {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Daily mean PM2.5',
                        data: meanP25,
                        borderColor: '#7C3AED',
                        backgroundColor: 'rgba(124,58,237,0.12)',
                        fill: true, tension: 0.3, pointRadius: 4, borderWidth: 2
                    },
                    {
                        label: 'Daily peak PM2.5',
                        data: maxP25,
                        borderColor: '#D97706',
                        backgroundColor: 'rgba(217,119,6,0.05)',
                        borderDash: [5, 4], fill: false, tension: 0.3, pointRadius: 3, borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'PM2.5 (µg/m³)' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // ── Urban Heat: today's hourly ozone vs temperature for one city ──
    // Demonstrates the "climate penalty" (Bloomer 2009) at the scale of a single
    // day: ground-level ozone is photochemical, so it builds up as sunlight and
    // heat peak in the afternoon and falls overnight. We pull hourly surface
    // ozone (CAMS) and 2 m air temperature for today from the free, key-less
    // Open-Meteo API and draw both curves on a dual axis.
    let uhChart = null;
    const uhChartCache = {}; // cityKey -> { ts, hours, ozone, temp }
    async function fetchOzoneHours(city) {
        const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&hourly=ozone&timezone=auto&forecast_days=1`;
        const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&hourly=temperature_2m&timezone=auto&forecast_days=1`;
        const [aqRes, wxRes] = await Promise.all([fetch(aqUrl), fetch(wxUrl)]);
        if (!aqRes.ok || !wxRes.ok) throw new Error('Open-Meteo request failed');
        const aq = await aqRes.json();
        const wx = await wxRes.json();
        const times = aq?.hourly?.time || [];
        const ozone = aq?.hourly?.ozone || [];
        const temp = wx?.hourly?.temperature_2m || [];
        if (!times.length || !ozone.length || !temp.length) throw new Error('No hourly data');
        const hours = times.map(t => t.slice(11, 16)); // "HH:MM"
        return { hours, ozone, temp };
    }
    window.initUrbanHeatChart = async function initUrbanHeatChart(force) {
        const canvas = document.getElementById('uhOzoneHourChart');
        const status = document.getElementById('uh-chart-status');
        const sel = document.getElementById('uh-chart-city');
        if (!canvas) return;
        // Populate the city selector once
        if (sel && sel.options.length === 0) {
            INDIAN_CITIES.forEach(k => {
                const opt = document.createElement('option');
                opt.value = k; opt.textContent = CITIES[k]?.name || k;
                sel.appendChild(opt);
            });
            sel.value = 'delhi';
        }
        const cityKey = (sel && sel.value) || 'delhi';
        const city = CITIES[cityKey];
        try { await ensureChartJs(); }
        catch (e) { if (status) status.textContent = 'Chart library could not load.'; return; }

        let series;
        const cached = uhChartCache[cityKey];
        if (!force && cached && (Date.now() - cached.ts < 30 * 60 * 1000)) {
            series = cached;
        } else {
            if (status) status.innerHTML = '<span class="pulse"></span> Loading today&rsquo;s hourly readings…';
            try {
                series = await fetchOzoneHours(city);
                series.ts = Date.now();
                uhChartCache[cityKey] = series;
            } catch (e) {
                if (uhChart) { try { uhChart.destroy(); } catch (err) {} uhChart = null; }
                if (status) status.textContent = 'Could not load hourly data right now. Try the Refresh button in a moment.';
                return;
            }
        }

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const gridColor = isDark ? '#334155' : '#E2E8F0';
        // Mark the current hour so people can read "where we are now"
        const nowHH = new Date().getHours();
        const nowIdx = series.hours.findIndex(h => parseInt(h, 10) === nowHH);

        if (uhChart) { try { uhChart.destroy(); } catch (e) {} uhChart = null; }
        uhChart = new Chart(canvas, {
            type: 'line',
            data: {
                labels: series.hours,
                datasets: [
                    {
                        label: 'Ozone (µg/m³)', yAxisID: 'yOzone',
                        data: series.ozone,
                        borderColor: '#EA580C', backgroundColor: 'rgba(234,88,12,0.12)',
                        borderWidth: 2.5, pointRadius: 0, tension: 0.35, fill: true
                    },
                    {
                        label: 'Air temperature (°C)', yAxisID: 'yTemp',
                        data: series.temp,
                        borderColor: '#DC2626', backgroundColor: 'transparent',
                        borderWidth: 2, borderDash: [5, 4], pointRadius: 0, tension: 0.35, fill: false
                    }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: true, labels: { boxWidth: 14, font: { size: 11 } } },
                    tooltip: { callbacks: { title: (items) => items.length ? `${items[0].label} today` : '' } }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { maxTicksLimit: 12, font: { size: 10 } },
                        title: { display: true, text: 'Hour of day (local time)' }
                    },
                    yOzone: {
                        position: 'left', beginAtZero: true,
                        grid: { color: gridColor },
                        title: { display: true, text: 'Ozone (µg/m³)', color: '#EA580C' },
                        ticks: { color: '#EA580C' }
                    },
                    yTemp: {
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        title: { display: true, text: 'Temperature (°C)', color: '#DC2626' },
                        ticks: { color: '#DC2626' }
                    }
                }
            }
        });

        if (status) {
            // Find the afternoon ozone peak to narrate the relationship
            let peakI = 0;
            for (let i = 1; i < series.ozone.length; i++) if (series.ozone[i] > series.ozone[peakI]) peakI = i;
            const peakHour = series.hours[peakI];
            const nowO3 = nowIdx >= 0 ? Math.round(series.ozone[nowIdx]) : null;
            const nowT = nowIdx >= 0 ? Math.round(series.temp[nowIdx]) : null;
            status.textContent = `${city.name} today: ozone peaks around ${peakHour}, riding the afternoon heat`
                + (nowO3 != null ? `. Right now it's ${nowT}°C with ozone near ${nowO3} µg/m³.` : '.');
        }
    };

    // "My area". The retired ward panel named your nearest ward, which it could
    // only do because it had the whole city's centroids loaded; the map has no
    // such file — boundaries arrive as tiles for whatever is on screen. So this
    // takes you to your location at a zoom where the chosen level actually
    // renders, which works at every level rather than only inside a listed city.
    window.mapLocateMe = function mapLocateMe() {
        const note = (m) => { const el = document.getElementById('map-boundary-note'); if (el) el.textContent = m; };
        if (!navigator.geolocation) { note('Geolocation is not available in this browser.'); return; }
        if (!map) return;
        note('Locating…');
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude: lat, longitude: lon } = pos.coords;
                const lvl = BOUNDARY_LEVELS[boundaryLevel];
                // Zoom past the level's minimum so features are actually drawn,
                // not just technically in range.
                const z = lvl ? Math.min(lvl.max, Math.max(lvl.min + 1, 12)) : 11;
                map.setView([lat, lon], z);
                // Defer to boundaryDescribe rather than restating the level here:
                // it already knows which metric is selected and whether this
                // level carries it, and a second copy of that sentence went
                // stale the moment the colour menu arrived.
                note(boundaryLevel && lvl
                    ? `Showing your area. ${boundaryDescribe(boundaryLevel)}`
                    : 'Showing your area. Pick a level from Boundaries to colour it by air, heat or land cover.');
            },
            () => note('Could not get your location (permission denied?).'),
            { timeout: 8000 });
    };

    // ── "Who breathes it" overlays: schools & health centres ──
    // Live vector tiles from indianopenmaps.com (ramSeraph's mirror of NCOG
    // UDISE / Bharatmaps data). Tiles are only fetched for the visible
    // viewport, and only when the user switches a toggle on.
    let _vectorGridPromise = null;
    function loadScriptOnce(src) {
        return new Promise((resolve, reject) => {
            const el = document.createElement('script');
            el.src = src;
            el.async = true;
            el.onload = resolve;
            el.onerror = reject;
            document.head.appendChild(el);
        });
    }
    function ensureVectorGrid() {
        if (window.L && L.vectorGrid) return Promise.resolve();
        if (!_vectorGridPromise) {
            _vectorGridPromise = loadScriptOnce('/assets/vendor/leaflet.vectorgrid.bundled.min.js')
                .catch((e) => { _vectorGridPromise = null; throw e; });
        }
        return _vectorGridPromise;
    }

    // The boundary layers need VectorGrid plus the PMTiles reader and the
    // adapter that joins them — loaded in that order because the adapter
    // extends L.VectorGrid.Protobuf and reads the pmtiles global at define
    // time, so it must come last.
    let _pmtilesPromise = null;
    function ensurePMTiles() {
        if (window.L && L.vectorGrid && typeof L.vectorGrid.pmtiles === 'function') return Promise.resolve();
        if (!_pmtilesPromise) {
            _pmtilesPromise = ensureVectorGrid()
                .then(() => loadScriptOnce('/assets/vendor/pmtiles.min.js'))
                .then(() => loadScriptOnce('/assets/vendor/leaflet-pmtiles-adapter.js'))
                .catch((e) => { _pmtilesPromise = null; throw e; });
        }
        return _pmtilesPromise;
    }
    // NOTE on dotRadius: these tile sets top out at low native zooms (schools
    // z10, health centres z7) while the city view sits at z11-13, so Leaflet
    // stretches the rendered canvas 2-16×. The radii below are pre-stretch
    // values chosen so dots land at a sane on-screen size after scaling.
    const RECEPTOR_LAYERS = {
        schools: {
            url: 'https://indianopenmaps.com/not-so-open/education/schools/udise/ncog/{z}/{x}/{y}.pbf',
            layer: 'NCOG_UDISE_Schools', maxNativeZoom: 10, dotRadius: 1.1, color: '#7C3AED',
            attribution: 'Schools: UDISE/NCOG via indianopenmaps.com',
            popup: (p) => `<strong>${p.school_nam || 'School'}</strong><br>` +
                `${p.sch_catego || p.sch_cate_1 || 'School'}${p.sch_mgmt ? ' · ' + p.sch_mgmt : ''}` +
                `${p.tot_enr_cp ? '<br>' + p.tot_enr_cp + ' students enrolled' : ''}` +
                '<div style="font-size:0.68rem;color:#888;margin-top:4px;">Children are among the most vulnerable to dirty air.</div>',
        },
        health: {
            url: 'https://indianopenmaps.com/not-so-open/health/centers/bharatmaps/{z}/{x}/{y}.pbf',
            layer: 'Bharatmaps_Health_Centers', maxNativeZoom: 7, color: '#0891B2',
            // z7 tiles stretched to a z12 city view smear beyond recognition, so
            // this layer harvests the decoded tile points and draws them as real
            // circle markers instead (collector mode below).
            collector: true, idProp: 'objectid',
            attribution: 'Health centres: Bharatmaps via indianopenmaps.com',
            popup: (p) => `<strong>${p.facility_n || 'Health facility'}</strong>` +
                `${p.facility_t ? '<br>' + p.facility_t : ''}${p.dtname ? '<br>' + p.dtname + ' district' : ''}`,
        },
    };

    // Build a VectorGrid that renders nothing itself but harvests every decoded
    // point feature into crisp L.circleMarkers at true lat/lngs (sharp at any
    // zoom, unlike overzoom-stretched canvas tiles).
    function buildCollectorLayer(cfg) {
        const markers = L.layerGroup();
        const canvas = L.canvas({ padding: 0.3, pane: 'jv-receptors' });
        const seen = new Set();
        const Grid = L.VectorGrid.Protobuf.extend({
            _getVectorTilePromise: function (coords) {
                return L.VectorGrid.Protobuf.prototype._getVectorTilePromise.call(this, coords).then((tile) => {
                    try {
                        const lyr = tile && tile.layers && tile.layers[cfg.layer];
                        if (lyr && lyr.features) {
                            const scale = Math.pow(2, coords.z) * (lyr.extent || 4096);
                            lyr.features.forEach((feat) => {
                                (feat.geometry || []).forEach(ring => (Array.isArray(ring) ? ring : [ring]).forEach(pt => {
                                    const lon = (coords.x * (lyr.extent || 4096) + pt.x) / scale * 360 - 180;
                                    const yy = (coords.y * (lyr.extent || 4096) + pt.y) / scale;
                                    const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * yy))) * 180 / Math.PI;
                                    const key = (cfg.idProp && feat.properties[cfg.idProp]) || `${lon.toFixed(5)},${lat.toFixed(5)}`;
                                    if (seen.has(key)) return;
                                    seen.add(key);
                                    L.circleMarker([lat, lon], {
                                        renderer: canvas, radius: 5, fillColor: cfg.color,
                                        color: '#fff', weight: 1, fillOpacity: 0.85,
                                    }).bindPopup(cfg.popup(feat.properties), { maxWidth: 240 }).addTo(markers);
                                }));
                            });
                        }
                    } catch (e) { console.warn('[JanVayu] collector tile:', e); }
                    return tile;
                });
            },
        });
        const grid = new Grid(cfg.url, {
            rendererFactory: L.canvas.tile,
            maxNativeZoom: cfg.maxNativeZoom,
            interactive: false,
            attribution: cfg.attribution,
            vectorTileLayerStyles: { [cfg.layer]: { fill: false, stroke: false, radius: 0, opacity: 0, fillOpacity: 0 } },
        });
        return L.layerGroup([grid, markers]);
    }
    const receptorLayers = {};   // kind → VectorGrid layer (while on)
    // Until v26.6.151 this ran on either the ward panel's map or the unified
    // one, chosen by a `target` argument. The ward panel is gone and there is
    // only one map now; the argument is still accepted because index.html
    // passes 'main', and ignored.
    window.toggleReceptorLayer = async function toggleReceptorLayer(btn, kind) {
        const cfg = RECEPTOR_LAYERS[kind];
        const mp = map;
        const statusEl = document.getElementById('map-boundary-note');
        const store = receptorLayers;
        if (!cfg || !mp) return;
        const willBeOn = !btn.classList.contains('active');
        btn.classList.toggle('active', willBeOn);
        btn.setAttribute('aria-pressed', willBeOn ? 'true' : 'false');
        if (!willBeOn) {
            if (store[kind]) { try { mp.removeLayer(store[kind]); } catch (e) {} delete store[kind]; }
            return;
        }
        try { await ensureVectorGrid(); } catch (e) {
            btn.classList.remove('active');
            if (statusEl) statusEl.textContent = 'The overlay library could not load. Try again in a moment.';
            return;
        }
        if (store[kind]) return;
        try {
            // Receptor dots must sit ABOVE the boundary choropleth (grid tiles
            // default to the tile pane, underneath it).
            if (!mp.getPane('jv-receptors')) {
                mp.createPane('jv-receptors').style.zIndex = 450;
            }
            let layer;
            if (cfg.collector) {
                layer = buildCollectorLayer(cfg);
            } else {
                layer = L.vectorGrid.protobuf(cfg.url, {
                    pane: 'jv-receptors',
                    rendererFactory: L.canvas.tile,
                    maxNativeZoom: cfg.maxNativeZoom,
                    interactive: true,
                    attribution: cfg.attribution,
                    vectorTileLayerStyles: {
                        [cfg.layer]: { radius: cfg.dotRadius, weight: 0, fill: true, fillColor: cfg.color, fillOpacity: 0.7 },
                    },
                });
                layer.on('click', (e) => {
                    const p = e.layer && e.layer.properties;
                    if (!p) return;
                    L.popup({ maxWidth: 240 }).setLatLng(e.latlng).setContent(cfg.popup(p)).openOn(mp);
                });
            }
            layer.addTo(mp);
            store[kind] = layer;
        } catch (e) {
            console.warn('[JanVayu] receptor layer:', e);
            btn.classList.remove('active');
            if (statusEl) statusEl.textContent = 'Could not load that overlay right now (indianopenmaps.com may be busy).';
        }
    };

    // ── PM2.5/AQI Utilities ──
    const WHO_PM25_GUIDELINE = 5;

    function getAQIColor(aqi) {
        if (aqi <= 50) return '#22C55E';
        if (aqi <= 100) return '#EAB308';
        if (aqi <= 150) return '#F97316';
        if (aqi <= 200) return '#EF4444';
        if (aqi <= 300) return '#7C3AED';
        return '#831843';
    }
    // WAQI reports the US EPA AQI (2016 table, aqicn.org/sources), so the names
    // and band edges here are the US EPA ones: 0-50 Good, 51-100 Moderate,
    // 101-150 Unhealthy for Sensitive Groups, 151-200 Unhealthy, 201-300 Very
    // Unhealthy, 301-500 Hazardous. They are not the CPCB (India) names.
    function getAQILabel(aqi) {
        if (aqi <= 50) return 'Good';
        if (aqi <= 100) return 'Moderate';
        if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
        if (aqi <= 200) return 'Unhealthy';
        if (aqi <= 300) return 'Very Unhealthy';
        return 'Hazardous';
    }
    function getPM25Class(pm25) {
        if (pm25 <= 5) return 'who-good';
        if (pm25 <= 10) return 'who-it4';
        if (pm25 <= 15) return 'who-it3';
        if (pm25 <= 25) return 'who-it2';
        if (pm25 <= 35) return 'who-it1';
        if (pm25 <= 55) return 'who-above';
        return 'who-severe';
    }
    function getPM25Color(pm25) {
        if (pm25 <= 5) return '#00e400';
        if (pm25 <= 10) return '#92d050';
        if (pm25 <= 15) return '#ffff00';
        if (pm25 <= 25) return '#ff7e00';
        if (pm25 <= 35) return '#ff0000';
        if (pm25 <= 55) return '#99004c';
        return '#7e0023';
    }
    // Text-legible variant of the PM2.5 band colours. The EPA-style swatch
    // colours above (bright green, pure yellow) are fine as dots/backgrounds
    // but wash out as text on a white card — pure #ffff00 is effectively
    // invisible.
    //
    // These used to be literal dark shades, and the comment said they were
    // "for use as TEXT on light backgrounds". That was true and it was the
    // bug: in dark mode the card goes dark and the shade stays dark. The
    // worst, #7e0023, measured 1.55:1 on 240 elements across every panel.
    // A colour picked here cannot know which theme it landed in, so each
    // band is a token defined for both themes in styles.css.
    //
    // Returns a CSS var(), so callers must assign it to a style property.
    // It will NOT work on a <canvas> context, which cannot resolve var();
    // the share-card renderer deliberately still uses getAQIColor().
    function getPM25TextColor(pm25) {
        if (pm25 <= 5) return 'var(--pm-b1)';
        if (pm25 <= 10) return 'var(--pm-b2)';
        if (pm25 <= 15) return 'var(--pm-b3)';
        if (pm25 <= 25) return 'var(--pm-b4)';
        if (pm25 <= 35) return 'var(--pm-b5)';
        if (pm25 <= 55) return 'var(--pm-b6)';
        return 'var(--pm-b7)';
    }
    // The AQI band as TEXT. getAQIColor() above stays as it is: it is the
    // swatch, used for chart bars, map polygons and the canvas share card,
    // where a var() cannot be resolved and contrast against a page surface
    // is not the question being asked.
    // Ink for text painted directly ON a swatch colour. The swatches span pure
    // yellow (#ffff00) to near-black maroon (#7e0023), so neither white nor
    // black works for all of them: .city-rank-aqi hardcoded white and put it on
    // #ff0000 at 4.00:1 and on #ffff00 at 1.07:1.
    //
    // The choice is made by comparing the two candidate ratios, not by testing
    // luminance against a fixed cutoff. A cutoff is how this class of bug keeps
    // coming back: it passes a contrast check while still picking the worse ink
    // for colours that sit near the threshold.
    function onSwatchInk(hex) {
        var h = String(hex || '').replace('#', '');
        if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
        if (!/^[0-9a-f]{6}$/i.test(h)) return 'var(--on-accent)';
        function lin(c) { c /= 255; return c <= 0.04045 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4); }
        var L = 0.2126*lin(parseInt(h.slice(0,2),16)) + 0.7152*lin(parseInt(h.slice(2,4),16)) + 0.0722*lin(parseInt(h.slice(4,6),16));
        var withWhite = 1.05 / (L + 0.05);
        var withInk   = (L + 0.05) / 0.05446;   // #0e0e0c
        return withInk >= withWhite ? '#0e0e0c' : '#ffffff';
    }
    function getAQITextColor(aqi) {
        if (aqi <= 50) return 'var(--aqi-good)';
        if (aqi <= 100) return 'var(--aqi-moderate)';
        if (aqi <= 150) return 'var(--aqi-poor)';
        if (aqi <= 200) return 'var(--aqi-very-poor)';
        if (aqi <= 300) return 'var(--aqi-severe)';
        return 'var(--aqi-hazardous)';
    }
    function getWHOMultiple(pm25) { return (pm25 / WHO_PM25_GUIDELINE).toFixed(1); }

    // PM2.5 as the station measured it, or null. Until October 2026 most of
    // this file filled a missing value with 0.7 x AQI and printed it in
    // µg/m³. AQI is the worst of several sub-indices on a non-linear scale, so
    // no fixed factor turns it into a concentration; a station that does not
    // report PM2.5 is shown as not reporting it.
    function measuredPM25(d) { return d && d.pm25 > 0 ? d.pm25 : null; }

    // WAQI returns iaqi.{pm25,pm10}.v as US-EPA sub-index values (unitless), not µg/m³.
    // Convert back to concentration using the standard EPA breakpoint table so downstream
    // displays (PM2.5/PM10 popup rows, WHO multiple, cigarette equivalence) are real µg/m³.
    const PM25_BREAKPOINTS = [
        [0,     12.0,    0,  50],
        [12.1,  35.4,   51, 100],
        [35.5,  55.4,  101, 150],
        [55.5, 150.4,  151, 200],
        [150.5,250.4,  201, 300],
        [250.5,350.4,  301, 400],
        [350.5,500.4,  401, 500]
    ];
    const PM10_BREAKPOINTS = [
        [0,    54,    0,  50],
        [55,  154,   51, 100],
        [155, 254,  101, 150],
        [255, 354,  151, 200],
        [355, 424,  201, 300],
        [425, 504,  301, 400],
        [505, 604,  401, 500]
    ];
    function iaqiToConcentration(iaqi, table) {
        if (iaqi == null || iaqi === '' || isNaN(iaqi)) return null;
        const v = Number(iaqi);
        for (const [bpLo, bpHi, iLo, iHi] of table) {
            if (v >= iLo && v <= iHi) {
                return Math.round(((v - iLo) / (iHi - iLo)) * (bpHi - bpLo) + bpLo);
            }
        }
        if (v > 500) return Math.round(table[table.length - 1][1]); // off-scale: cap at top breakpoint
        return null;
    }
    function iaqiToPM25(v) { return iaqiToConcentration(v, PM25_BREAKPOINTS); }
    function iaqiToPM10(v) { return iaqiToConcentration(v, PM10_BREAKPOINTS); }

    // ── Data Fetch ──
    async function fetchAQI(cityKey) {
        const city = CITIES[cityKey];
        if (!city) return null;
        try {
            // `near`, not `geo`: the proxy refuses a station more than 30 km from the
            // city, because WAQI's own coordinate lookup has returned Delhi for Bengaluru.
            const url = `${WAQI_PROXY}?near=${city.lat},${city.lon}&slug=${encodeURIComponent(cityKey)}`;
            const res = await fetch(url, { method: 'GET', mode: 'cors' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (data.status === 'ok' && data.data && data.data.aqi !== '-') {
                const aqi = parseInt(data.data.aqi);
                if (!isNaN(aqi) && aqi > 0) {
                    usingLiveData = true;
                    return { aqi, pm25: iaqiToPM25(data.data.iaqi?.pm25?.v), pm10: iaqiToPM10(data.data.iaqi?.pm10?.v), time: data.data.time?.s || new Date().toISOString(), station: data.data.city?.name || city.name, live: true };
                }
            }
        } catch (e) { console.warn(`[JanVayu] ${cityKey}:`, e.message); }
        return null;
    }

    async function fetchAllAQI() {
        const liveStatus = document.getElementById('live-status');
        if (liveStatus) liveStatus.innerHTML = '<span class="pulse"></span> Connecting to WAQI API...';
        usingLiveData = false;
        let successCount = 0;

        const results = await Promise.allSettled(CORE_CITIES.map(c => fetchAQI(c)));
        results.forEach((result, i) => {
            if (result.status === 'fulfilled' && result.value) {
                aqiData[CORE_CITIES[i]] = result.value;
                successCount++;
            }
        });

        const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        try { updateTicker(); updateDashboard(); initAllCharts().catch(e => console.error('initAllCharts:', e)); checkAlerts(); initArchiveData(); loadDashboardLiveNews(); updateGlobalTimestamp(); populateExtendedCitySelectors(); } catch(e) { console.error(e); }

        if (liveStatus) {
            // The count that used to sit here was successCount — how many of
            // the eagerly-polled cities answered this cycle. That is an
            // implementation detail, and printing it where a reader looks for
            // coverage made the platform look a fraction of its size. What is
            // worth stating is the coverage itself: live monitor data for
            // every one of our cities, drawn from the ~565 continuous stations
            // that are the whole of India's network, plus the satellite layer
            // that reaches the 983,149 areas the monitors never will.
            liveStatus.innerHTML = usingLiveData
                ? `<span class="pulse"></span> Live readings for ${successCount} of ${CORE_CITIES.length} cities right now &middot; refreshed ${timeStr}`
                  + `<span style="display:block;font-weight:400;font-size:0.72rem;color:var(--text-3);margin-top:2px;">A city shows a live reading only if a monitor within 30 km has reported in the last 6 hours. Where none has, it shows none rather than an old or distant figure.</span>`
                  + `<span style="display:block;font-weight:400;font-size:0.72rem;color:var(--text-3);margin-top:2px;">`
                  + `Drawn from India's ~565 continuous CPCB monitors (CREA, Jan 2026), the whole continuous (CAAQMS) network. `
                  + `Yearly satellite figures cover all <strong style="font-weight:600;">983,149</strong> areas, down to the village.</span>`
                : `<span style="color:var(--amber);">Live readings could not be loaded.</span> Figures that need a live reading are left blank; try again in a minute.`;
            liveStatus.title = `Live readings come from CPCB monitors via WAQI, so they exist only where there is a machine: `
                + `roughly 565 continuous stations for 1.4 billion people, which is the whole of India's continuous (CAAQMS) network (CREA, Jan 2026), not the limit of ours. `
                + `JanVayu tracks ${INDIAN_CITIES.length} cities; ${CORE_CITIES.length} are polled as the page loads `
                + `(${successCount} answered this cycle) and the rest load when you select them, to stay inside the data source's free tier. `
                + `The satellite layer is what closes the gap: annual and seasonal PM2.5, surface heat and land cover for all `
                + `983,149 administrative areas down to the village. It is a yearly average rather than today's air, and the only `
                + `estimate that reaches everywhere.`;
        }
    }

    function updateTicker() {
        const ticker = document.getElementById('tickerTrack');
        if (!ticker) return;
        const sorted = Object.entries(aqiData).filter(([, d]) => measuredPM25(d) !== null)
            .sort((a, b) => b[1].pm25 - a[1].pm25);
        const items = sorted.map(([key, data]) => {
            const pm25 = data.pm25;
            return `<div class="ticker-item"><span class="ticker-city">${CITIES[key]?.name || key}</span><span class="pm25-badge ${getPM25Class(pm25)}">${pm25}</span><span class="who-multiple">${getWHOMultiple(pm25)}x</span></div>`;
        }).join('');
        ticker.innerHTML = items + items; // duplicate for seamless scroll
    }

    function updateDashboard() {
        updateHeroCity('delhi');

        // Ranked by measured PM2.5 only; a city whose station does not report
        // it cannot be placed on a PM2.5 ranking.
        const sorted = Object.entries(aqiData).filter(([k, d]) => k !== '__nearme' && measuredPM25(d) !== null)
            .sort((a, b) => b[1].pm25 - a[1].pm25);
        if (sorted.length > 0) {
            const worstPM25 = sorted[0][1].pm25;
            const el = document.getElementById('worst-city-pm25');
            if (el) { el.textContent = worstPM25; el.style.color = getPM25TextColor(worstPM25); }
            const nameEl = document.getElementById('worst-city-name');
            if (nameEl) nameEl.textContent = (CITIES[sorted[0][0]]?.name || sorted[0][0]) + ' PM2.5';
        }

        const worstEl = document.getElementById('worst-cities');
        if (worstEl) {
            worstEl.innerHTML = sorted.slice(0, 5).map((item, i) => {
                const pm25 = item[1].pm25;
                return `<div class="city-rank"><span class="rank-num ${i < 3 ? 'top' : ''}">${i+1}</span><span class="city-rank-name">${CITIES[item[0]]?.name || item[0]}</span><span class="city-rank-aqi" style="background:${getPM25Color(pm25)};color:${onSwatchInk(getPM25Color(pm25))}">${pm25} <small style="opacity:0.8">(${getWHOMultiple(pm25)}x)</small></span><button class="share-aqi-btn" onclick="generateAQICard('${item[0]}')" title="Download AQI card for ${CITIES[item[0]]?.name || item[0]}"><span class="si si-share"></span></button></div>`;
            }).join('');
        }

        const bestEl = document.getElementById('best-cities');
        if (bestEl) {
            bestEl.innerHTML = sorted.slice(-5).reverse().map((item, i) => {
                const pm25 = item[1].pm25;
                return `<div class="city-rank"><span class="rank-num">${i+1}</span><span class="city-rank-name">${CITIES[item[0]]?.name || item[0]}</span><span class="city-rank-aqi" style="background:${getPM25Color(pm25)};color:${onSwatchInk(getPM25Color(pm25))}">${pm25} <small style="opacity:0.8">(${getWHOMultiple(pm25)}x)</small></span><button class="share-aqi-btn" onclick="generateAQICard('${item[0]}')" title="Download AQI card for ${CITIES[item[0]]?.name || item[0]}"><span class="si si-share"></span></button></div>`;
            }).join('');
        }

        // Update share card preview if visible
        if (document.getElementById('share-card-preview')) updateShareCardPreview();
    }

    // ── Charts ──
    // Friendly fallback when a third-party library fails to load (blocked CDN,
    // offline, network error). Renders a single in-panel message instead of
    // letting the chart-using surface stay silently empty.
    function renderLibraryFallback(scope, libName) {
        // `scope` may be a CSS selector (string) or a DOM node.
        const root = (typeof scope === 'string') ? document.querySelector(scope) : scope;
        if (!root) return;
        // If a fallback is already rendered, leave it alone.
        if (root.querySelector('.lib-fallback')) return;
        const div = document.createElement('div');
        div.className = 'lib-fallback';
        div.style.cssText = 'margin: 14px 0; padding: 14px 16px; border-radius: 10px; background: var(--bg-section); border-left: 3px solid var(--accent); font-size: 0.88rem; line-height: 1.5; color: var(--ink);';
        div.innerHTML = '<strong>' + libName + ' could not be loaded.</strong> ' +
            'This is usually a corporate-network or regional CDN block. ' +
            'Try opening JanVayu on a different network, or <a href="#dashboard" onclick="showPanel(\'dashboard\'); return false;" style="color: var(--accent); text-decoration: underline;">return to the dashboard</a>. ' +
            'All other panels still work normally.';
        root.appendChild(div);
    }

    async function initAllCharts() {
            try { await ensureChartJs(); }
            catch (e) {
                console.warn('[JanVayu] Chart.js failed to load:', e);
                renderLibraryFallback('#panel-container .panel.active', 'Chart.js');
                return;
            }
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const textColor = isDark ? '#94A3B8' : '#64748B';
            const gridColor = isDark ? '#334155' : '#E2E8F0';
            Chart.defaults.color = textColor;
            Object.values(charts).forEach(c => c?.destroy?.());
            charts = {};

            const metroCtx = document.getElementById('metroChart');
            if (metroCtx) {
                const metros = ['delhi', 'mumbai', 'kolkata', 'chennai', 'bangalore', 'hyderabad'];
                charts.metro = new Chart(metroCtx, { type: 'bar', data: { labels: metros.map(c => CITIES[c].name), datasets: [{ data: metros.map(c => aqiData[c]?.aqi || 0), backgroundColor: metros.map(c => getAQIColor(aqiData[c]?.aqi || 0)),
                    borderRadius: 6, borderSkipped: false, barPercentage: 0.7
                }] }, options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => 'AQI: ' + ctx.raw } } }, scales: { x: { max: 500, grid: { color: gridColor, drawBorder: false }, ticks: { font: { family: "'JetBrains Mono', monospace", size: 10 } } }, y: { grid: { display: false }, ticks: { font: { family: "'DM Sans', sans-serif", size: 11 } } } } } });
            }

            const regionCtx = document.getElementById('regionChart');
            if (regionCtx) {
                const north = ['delhi', 'lucknow', 'patna'].map(c => aqiData[c]?.aqi || 0);
                const south = ['chennai', 'bangalore', 'hyderabad'].map(c => aqiData[c]?.aqi || 0);
                charts.region = new Chart(regionCtx, { type: 'bar', data: { labels: ['North India', 'South India'], datasets: [{ label: 'Average AQI', data: [north.reduce((a, b) => a + b, 0) / north.length, south.reduce((a, b) => a + b, 0) / south.length], backgroundColor: ['rgba(239,68,68,0.8)', 'rgba(34,197,94,0.8)'],
                    borderRadius: 8, borderSkipped: false, barPercentage: 0.5
                }] }, options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => 'Avg AQI: ' + Math.round(ctx.raw) } } }, scales: { x: { max: 400, grid: { color: gridColor, drawBorder: false } }, y: { grid: { display: false }, ticks: { font: { size: 12, weight: 600 } } } } } });
            }

            // econChart created below with Dalberg data

            const ncapCtx = document.getElementById('ncapChart');
            if (ncapCtx) {
                charts.ncap = new Chart(ncapCtx, { type: 'bar', data: { labels: ['Delhi', 'Noida'], datasets: [{ label: 'Released (₹ Cr)', data: [81.36, 56], backgroundColor: '#3B82F6' }, { label: 'Spent (₹ Cr)', data: [14.1, 30], backgroundColor: '#22C55E' }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { title: { display: true, text: 'NCAP funds released and spent, cumulative to Dec 2025 (Delhi) and Jan 2026 (Noida), ResGov city briefs', font: { size: 11 } } }, scales: { y: { grid: { color: gridColor } } } } });
            }

            // BUDGET TRACKER CHARTS
            const budgetNcapCtx = document.getElementById('budgetNcapChart');
            if (budgetNcapCtx) {
                charts.budgetNcap = new Chart(budgetNcapCtx, { 
                    type: 'bar', 
                    data: { 
                        labels: ['MoEFCC Direct', 'XV-FC Grants', 'Total NCAP'],
                        datasets: [
                            { label: 'Released', data: [2395, 11021, 13415], backgroundColor: '#3B82F6' },
                            { label: 'Spent', data: [1417, 8513, 9929], backgroundColor: '#22C55E' }
                        ]
                    }, 
                    options: { responsive: true, maintainAspectRatio: false, scales: { y: { grid: { color: gridColor }, title: { display: true, text: '₹ Crore' } } } } 
                });
            }

            const budgetSpendingCtx = document.getElementById('budgetSpendingChart');
            if (budgetSpendingCtx) {
                charts.budgetSpending = new Chart(budgetSpendingCtx, { 
                    type: 'doughnut', 
                    data: { 
                        labels: ['Road Dust (68%)', 'Transport (14%)', 'Waste/Biomass (12%)', 'Monitoring (3%)', 'Industry (<1%)', 'Domestic (<1%)'], 
                        datasets: [{ 
                            data: [68, 14, 12, 3, 1, 1], 
                            backgroundColor: ['#94A3B8', '#3B82F6', '#F59E0B', '#7C3AED', '#EF4444', '#16803C'] 
                        }] 
                    }, 
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { font: { size: 10 } } } } } 
                });
            }

            const budgetMoefccCtx = document.getElementById('budgetMoefccChart');
            if (budgetMoefccCtx) {
                charts.budgetMoefcc = new Chart(budgetMoefccCtx, { 
                    type: 'line', 
                    data: { 
                        labels: ['2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'], 
                        datasets: [
                            { label: 'MoEFCC Budget (₹ Cr; BE, except 2024-25 = revised estimate)', data: [2954, 3100, 2870, 3030, 3079, 3125.96, 3413], borderColor: '#7C3AED', backgroundColor: 'rgba(124,58,237,0.1)', fill: true, tension: 0.4 },
                            { label: 'Pollution Control (₹ Cr; Expenditure Budget, with 2020-21 as the revised estimate)', data: [460, 460, 470, 460, 756, 858, 854], borderColor: '#EF4444', backgroundColor: 'rgba(27,107,74,0.08)', fill: true, tension: 0.4 }
                        ] 
                    }, 
                    options: { responsive: true, maintainAspectRatio: false, scales: { y: { grid: { color: gridColor } } } } 
                });
            }

            const compareCtx = document.getElementById('compareChart');
            if (compareCtx) {
                // Get selected cities for comparison
                const c1 = document.getElementById('compare-city1')?.value || 'delhi';
                const c2 = document.getElementById('compare-city2')?.value || 'mumbai';
                const c3 = document.getElementById('compare-city3')?.value || 'beijing';
                const cities = [c1, c2, c3];
                const labels = cities.map(c => CITIES[c]?.name || c);
                const data = cities.map(c => aqiData[c]?.aqi || 0);
                const colors = cities.map(c => aqiData[c]?.aqi ? getAQIColor(aqiData[c].aqi) : '#ccc');
                
                charts.compare = new Chart(compareCtx, { 
                    type: 'bar', 
                    data: { 
                        labels: labels, 
                        datasets: [{ 
                            label: 'Live AQI',
                            data: data, 
                            backgroundColor: colors 
                        }] 
                    }, 
                    options: { 
                        responsive: true, 
                        maintainAspectRatio: false, 
                        plugins: { legend: { display: false } }, 
                        scales: { y: { max: 500, grid: { color: gridColor } } } 
                    } 
                });
            }

            const historyCtx = document.getElementById('historyChart');
            if (historyCtx) {
                // LongPMInd (Wang et al. 2024, ESSD 16, 3565-3577), the same
                // reconstruction the district history map uses: the plain mean
                // of Delhi's 11 districts, 1980-2022. It replaced eleven typed-in
                // "illustrative" values that put 2015 at 122 µg/m³ (LongPMInd: 82).
                fetch('/data/district-history.json').then(r => r.ok ? r.json() : null).then(h => {
                    if (!h || !historyCtx.isConnected) return;
                    const keys = Object.keys(h.districts).filter(k => k.endsWith('|Delhi'));
                    if (!keys.length) return;
                    const series = h.years.map((y, i) => {
                        const vals = keys.map(k => h.districts[k].a[i]).filter(v => v != null && isFinite(v));
                        return vals.length ? Math.round(vals.reduce((x, v) => x + v, 0) / vals.length * 10) / 10 : null;
                    });
                    if (charts.history) { try { charts.history.destroy(); } catch (e) {} }
                    charts.history = new Chart(historyCtx, { type: 'line', data: { labels: h.years.map(String), datasets: [
                        { label: 'Delhi annual PM2.5, µg/m³ (LongPMInd reconstruction: a validated model estimate, not a measurement)', data: series, borderColor: '#7C3AED', backgroundColor: 'rgba(124,58,237,0.1)', fill: true, tension: 0.3, pointRadius: 2 },
                        { label: 'WHO guideline (5 µg/m³)', data: h.years.map(() => 5), borderColor: '#22C55E', borderDash: [5, 5], fill: false, pointRadius: 0 }
                    ] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: gridColor } } } } });
                }).catch(() => {});
            }
            const econCtx = document.getElementById('econChart');
            if (econCtx) {
                charts.econ = new Chart(econCtx, { type:'doughnut', data:{ labels:['Presenteeism (reduced productivity)','Premature mortality','Reduced consumer footfall','Absenteeism','Health expenditure'], datasets:[{data:[35,28,18,12,7],backgroundColor:['#EF4444','#7C3AED','#F59E0B','#3B82F6','#22C55E']}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'right',labels:{font:{size:10}}}}}});
            }

            const seasonalCtx = document.getElementById('seasonalChart');
            if (seasonalCtx) {
                loadDelhiSeasonal().then(seasonal => {
                    if (!seasonal) return;
                    const cfg = seasonalShareChart(seasonal);
                    cfg.options.scales.y.grid = { color: gridColor };
                    if (charts.seasonal) { try { charts.seasonal.destroy(); } catch (e) {} }
                    charts.seasonal = new Chart(seasonalCtx, cfg);
                });
            }
        }

    // ── Share ──
    function shareSection(section) {
        const url = window.location.origin + window.location.pathname + '#' + section;
        if (navigator.share) {
            navigator.share({ title: 'JanVayu: ' + section, url: url });
        } else {
            navigator.clipboard.writeText(url);
            alert('Link copied to clipboard');
        }
    }

    // ── Share AQI Card (Canvas-based image generator) ──
    function getAQICardGradient(ctx, aqi, w, h) {
        // Bold radial gradient: brighter center, darker edges
        var cx = w / 2, cy = h * 0.4;
        var outerR = Math.max(w, h) * 0.9;
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, outerR);
        if (aqi <= 50) {
            g.addColorStop(0, '#10B981'); // emerald center
            g.addColorStop(0.5, '#047857');
            g.addColorStop(1, '#022C22'); // deep teal edge
        } else if (aqi <= 100) {
            g.addColorStop(0, '#F59E0B'); // golden center
            g.addColorStop(0.5, '#B45309');
            g.addColorStop(1, '#451A03'); // rich amber edge
        } else if (aqi <= 200) {
            g.addColorStop(0, '#F97316'); // coral center
            g.addColorStop(0.5, '#C2410C');
            g.addColorStop(1, '#431407'); // deep orange edge
        } else if (aqi <= 300) {
            g.addColorStop(0, '#EF4444'); // crimson center
            g.addColorStop(0.5, '#B91C1C');
            g.addColorStop(1, '#450A0A'); // dark red edge
        } else if (aqi <= 400) {
            g.addColorStop(0, '#A78BFA'); // violet center
            g.addColorStop(0.5, '#6D28D9');
            g.addColorStop(1, '#1E1B4B'); // deep purple edge
        } else {
            g.addColorStop(0, '#9F1239'); // dark maroon center
            g.addColorStop(0.5, '#4C0519');
            g.addColorStop(1, '#0C0A09'); // near-black edge
        }
        return g;
    }

    // Polyfill for CanvasRenderingContext2D.roundRect (Safari < 16, older browsers)
    if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
        CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
            if (typeof r === 'number') r = [r];
            var rad = r[0] || 0;
            this.moveTo(x + rad, y);
            this.arcTo(x + w, y, x + w, y + h, rad);
            this.arcTo(x + w, y + h, x, y + h, rad);
            this.arcTo(x, y + h, x, y, rad);
            this.arcTo(x, y, x + w, y, rad);
            this.closePath();
        };
    }

    async function generateAQICard(cityKey, opts) {
        const data = aqiData[cityKey];
        if (!data) { if (!(opts && opts.preview)) alert('Only a live reading can be shared, and there is none for this place right now (or it is still loading).'); return null; }
        const city = CITIES[cityKey];
        if (!city) return null;
        // A shared card is read as a measurement, so it is drawn only from a live
        // reading that carries PM2.5. The fallback table (live: false) and an
        // AQI-derived guess at PM2.5 must never leave the site as "right now".
        const shareBlock = shareableReadingProblem(data);
        if (shareBlock) { if (!(opts && opts.preview)) alert(shareBlock); return null; }

        const format = (opts && opts.format) || 'square';
        const W = format === 'landscape' ? 1200 : 1080;
        const H = format === 'landscape' ? 630 : 1080;
        const isLand = format === 'landscape';
        const S = isLand ? 0.58 : 1; // scale factor for landscape

        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        const aqi = data.aqi;
        const pm25 = data.pm25;
        const whoX = getWHOMultiple(pm25);
        const cigPerDay = (pm25 / 22).toFixed(1);
        const label = getAQILabel(aqi);
        const color = getAQIColor(aqi);
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
        const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
        const cityAnnualPM25 = CITY_ANNUAL_PM25[cityKey] || null;

        // ── Background: radial gradient ──
        ctx.fillStyle = getAQICardGradient(ctx, aqi, W, H);
        ctx.fillRect(0, 0, W, H);

        // ── Bokeh / particle pattern overlay ──
        ctx.save();
        // Seeded random for deterministic pattern per city
        var seed = 0;
        for (var ci = 0; ci < cityKey.length; ci++) seed += cityKey.charCodeAt(ci);
        function seededRand() { seed = (seed * 16807 + 0) % 2147483647; return (seed & 0x7FFFFFFF) / 2147483647; }
        // Scattered circles of varying sizes at 8-10% opacity
        var numParticles = isLand ? 60 : 90;
        for (var pi = 0; pi < numParticles; pi++) {
            var px = seededRand() * W;
            var py = seededRand() * H;
            var pr = seededRand() * (isLand ? 40 : 60) + 4;
            var pAlpha = 0.03 + seededRand() * 0.07; // 3%-10%
            ctx.beginPath();
            ctx.arc(px, py, pr, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + pAlpha.toFixed(3) + ')';
            ctx.fill();
        }
        // Second pass: tiny dots for texture
        for (var pi2 = 0; pi2 < numParticles * 2; pi2++) {
            var dx = seededRand() * W;
            var dy = seededRand() * H;
            var dr = seededRand() * 3 + 1;
            ctx.beginPath();
            ctx.arc(dx, dy, dr, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + (0.04 + seededRand() * 0.06).toFixed(3) + ')';
            ctx.fill();
        }
        ctx.restore();

        // ── Noise texture: many tiny semi-transparent dots ──
        ctx.save();
        for (var ni = 0; ni < 800; ni++) {
            var nx = seededRand() * W;
            var ny = seededRand() * H;
            ctx.beginPath();
            ctx.arc(nx, ny, 0.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + (0.02 + seededRand() * 0.04).toFixed(3) + ')';
            ctx.fill();
        }
        ctx.restore();

        // ── Layout spacing ──
        var padX = Math.round(60 * S);
        var padY = Math.round(50 * S);

        // ── Brand: top-left, small ──
        var brandY = padY + Math.round(24 * S);
        ctx.save();
        ctx.textAlign = 'left';
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.font = 'bold ' + Math.round(20 * S) + 'px system-ui, -apple-system, sans-serif';
        ctx.fillText('JanVayu जनवायु', padX, brandY);
        ctx.restore();

        // ── City name: large, centered ──
        var cityNameY = brandY + Math.round(isLand ? 60 : 80) * S;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold ' + Math.round(52 * S) + 'px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(city.name.toUpperCase(), W / 2, cityNameY);
        ctx.restore();

        // ── Date: small, muted, centered below city ──
        var dateTextY = cityNameY + Math.round(32 * S);
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = Math.round(16 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(dateStr + ', ' + timeStr, W / 2, dateTextY);

        // ── AQI Number: HERO element, massive ──
        var aqiFontSize = Math.round(isLand ? 130 : 220) * S;
        var aqiNumY = dateTextY + Math.round(isLand ? 110 : 180) * S;
        ctx.save();
        ctx.font = 'bold ' + aqiFontSize + 'px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        // Pass 1: colored shadow / outer glow (large blur)
        ctx.shadowColor = color;
        ctx.shadowBlur = 80;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.6;
        ctx.fillText(aqi, W / 2, aqiNumY);
        ctx.fillText(aqi, W / 2, aqiNumY); // double for stronger glow
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        // Pass 2: white text with slight dark shadow for legibility
        ctx.shadowColor = 'rgba(0,0,0,0.4)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(aqi, W / 2, aqiNumY);
        // Pass 3: no composite mode, just clean white on top
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(aqi, W / 2, aqiNumY);
        ctx.restore();

        // ── Category pill/badge ──
        var pillTextSize = Math.round(24 * S);
        var pillY = aqiNumY + Math.round(isLand ? 16 : 24) * S;
        var pillLabel = label.toUpperCase();
        ctx.font = 'bold ' + pillTextSize + 'px system-ui, sans-serif';
        var pillTextW = ctx.measureText(pillLabel).width + Math.round(48 * S);
        var pillH = Math.round(42 * S);
        var pillR = pillH / 2;
        var pillX = W / 2 - pillTextW / 2;
        // Pill background with category color
        ctx.save();
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.moveTo(pillX + pillR, pillY);
        ctx.arcTo(pillX + pillTextW, pillY, pillX + pillTextW, pillY + pillH, pillR);
        ctx.arcTo(pillX + pillTextW, pillY + pillH, pillX, pillY + pillH, pillR);
        ctx.arcTo(pillX, pillY + pillH, pillX, pillY, pillR);
        ctx.arcTo(pillX, pillY, pillX + pillTextW, pillY, pillR);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1.0;
        // Pill border
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pillX + pillR, pillY);
        ctx.arcTo(pillX + pillTextW, pillY, pillX + pillTextW, pillY + pillH, pillR);
        ctx.arcTo(pillX + pillTextW, pillY + pillH, pillX, pillY + pillH, pillR);
        ctx.arcTo(pillX, pillY + pillH, pillX, pillY, pillR);
        ctx.arcTo(pillX, pillY, pillX + pillTextW, pillY, pillR);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
        // Pill text
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold ' + pillTextSize + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pillLabel, W / 2, pillY + pillH - Math.round(12 * S));

        // ── Stats glass card ──
        var statsCardY = pillY + pillH + Math.round(isLand ? 24 : 40) * S;
        var statsCardX = padX + Math.round(20 * S);
        var statsCardW = W - (statsCardX * 2);
        var statsCardH = Math.round(isLand ? 90 : 120) * S;
        var statsCardR = Math.round(16 * S);
        // Frosted glass background
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.beginPath();
        ctx.roundRect(statsCardX, statsCardY, statsCardW, statsCardH, statsCardR);
        ctx.fill();
        // Glass border
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(statsCardX, statsCardY, statsCardW, statsCardH, statsCardR);
        ctx.stroke();
        ctx.restore();

        // Stats columns inside the glass card
        var statColW = statsCardW / 3;
        var statNumSize = Math.round(44 * S);
        var statLabelSize = Math.round(14 * S);
        var statNumY = statsCardY + Math.round(isLand ? 42 : 55) * S;
        var statLabelY = statNumY + Math.round(isLand ? 20 : 24) * S;
        var statTitleY = statsCardY + Math.round(isLand ? 18 : 22) * S;

        function drawStatCol(colIdx, title, value, unit) {
            var cx = statsCardX + statColW * colIdx + statColW / 2;
            // Title label (small, muted)
            ctx.fillStyle = 'rgba(255,255,255,0.5)';
            ctx.font = statLabelSize + 'px system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(title, cx, statTitleY);
            // Big number
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold ' + statNumSize + 'px system-ui, -apple-system, sans-serif';
            ctx.fillText(value, cx, statNumY);
            // Unit label below
            ctx.fillStyle = 'rgba(255,255,255,0.4)';
            ctx.font = statLabelSize + 'px system-ui, sans-serif';
            ctx.fillText(unit, cx, statLabelY);
        }

        drawStatCol(0, 'PM2.5', '' + pm25, 'µg/m³');
        drawStatCol(1, 'WHO', whoX + '×', 'limit');
        drawStatCol(2, 'CIGS', cigPerDay, '/day');

        // Vertical separators inside glass card
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        for (var vi = 1; vi < 3; vi++) {
            var vx = statsCardX + statColW * vi;
            ctx.beginPath();
            ctx.moveTo(vx, statsCardY + Math.round(10 * S));
            ctx.lineTo(vx, statsCardY + statsCardH - Math.round(10 * S));
            ctx.stroke();
        }

        // ── Factoid: punchy, italic, in curly quotes ──
        var factoidY = statsCardY + statsCardH + Math.round(isLand ? 32 : 48) * S;
        var factoid = '';
        if (aqi <= 50) factoid = 'Cleaner than 85% of Indian cities today';
        else if (aqi <= 100) factoid = 'You’re breathing ' + cigPerDay + ' cigarettes worth of air';
        else if (aqi <= 200) factoid = 'This air is ' + whoX + '× above what WHO says is safe';
        else if (aqi <= 300) factoid = 'At this level, children should not play outdoors';
        else if (aqi <= 400) factoid = 'Equivalent to smoking ' + cigPerDay + ' cigarettes today';
        else factoid = 'Emergency level: stay indoors, seal windows';

        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = 'italic ' + Math.round(22 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        // Wrap long factoids onto two lines if needed
        var factoidLine = '“' + factoid + '”';
        var maxFactoidW = W - padX * 2 - Math.round(40 * S);
        var factoidMeasured = ctx.measureText(factoidLine).width;
        if (factoidMeasured > maxFactoidW) {
            // Simple word-wrap into two lines
            var words = factoidLine.split(' ');
            var line1 = '', line2 = '';
            for (var wi = 0; wi < words.length; wi++) {
                var test = line1 ? line1 + ' ' + words[wi] : words[wi];
                if (ctx.measureText(test).width <= maxFactoidW) {
                    line1 = test;
                } else {
                    line2 = words.slice(wi).join(' ');
                    break;
                }
            }
            ctx.fillText(line1, W / 2, factoidY);
            if (line2) ctx.fillText(line2, W / 2, factoidY + Math.round(28 * S));
        } else {
            ctx.fillText(factoidLine, W / 2, factoidY);
        }
        ctx.restore();

        // ── Context bar: thick, multi-color gradient ──
        var barYStart = factoidY + Math.round(isLand ? 38 : 54) * S;
        // If factoid wrapped, push bar down further
        if (factoidMeasured > maxFactoidW) barYStart += Math.round(28 * S);
        var barX = padX + Math.round(20 * S);
        var barW = W - barX * 2;
        var barH = Math.round(20 * S);
        var barR = barH / 2;

        // Bar label
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.font = Math.round(13 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PM2.5 CONTEXT', W / 2, barYStart - Math.round(8 * S));

        // Scale: max of pm25, cityAvg, 100
        var cityAvg = cityAnnualPM25 || pm25;
        var scaleMax = Math.max(pm25, cityAvg, 100) * 1.2;

        // Full-length gradient bar (green -> yellow -> orange -> red -> purple)
        var fullBarGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        fullBarGrad.addColorStop(0, '#22C55E');
        fullBarGrad.addColorStop(0.25, '#EAB308');
        fullBarGrad.addColorStop(0.5, '#F97316');
        fullBarGrad.addColorStop(0.75, '#EF4444');
        fullBarGrad.addColorStop(1, '#7C3AED');
        ctx.fillStyle = fullBarGrad;
        ctx.beginPath();
        ctx.roundRect(barX, barYStart, barW, barH, barR);
        ctx.fill();
        // Dim overlay on unfilled portion
        var filledW = Math.min(pm25 / scaleMax, 1) * barW;
        if (filledW < barW) {
            ctx.save();
            ctx.fillStyle = 'rgba(0,0,0,0.55)';
            // clip to only the unfilled area
            ctx.beginPath();
            ctx.rect(barX + filledW, barYStart, barW - filledW, barH);
            ctx.fill();
            ctx.restore();
        }

        // WHO marker (5 ug/m3) - solid green line
        var whoBarPos = barX + (5 / scaleMax) * barW;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(whoBarPos, barYStart - 4);
        ctx.lineTo(whoBarPos, barYStart + barH + 4);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold ' + Math.round(12 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WHO 5', whoBarPos, barYStart + barH + Math.round(18 * S));

        // City annual avg marker - dashed line
        if (cityAnnualPM25) {
            var avgBarPos = barX + Math.min(cityAnnualPM25 / scaleMax, 1) * barW;
            ctx.strokeStyle = 'rgba(255,255,255,0.7)';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(avgBarPos, barYStart - 4);
            ctx.lineTo(avgBarPos, barYStart + barH + 4);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(255,255,255,0.7)';
            ctx.font = Math.round(12 * S) + 'px system-ui, sans-serif';
            ctx.fillText('2024 avg ' + cityAnnualPM25, avgBarPos, barYStart + barH + Math.round(18 * S));
        }

        // Today's value marker - white triangle pointing down
        var todayBarPos = barX + Math.min(pm25 / scaleMax, 1) * barW;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(todayBarPos, barYStart - 6);
        ctx.lineTo(todayBarPos - 7, barYStart - 18);
        ctx.lineTo(todayBarPos + 7, barYStart - 18);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold ' + Math.round(13 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▲ ' + pm25, todayBarPos, barYStart - Math.round(22 * S));

        // ── Footer: URL, small, bottom-center ──
        var footerY = H - Math.round(30 * S);
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = Math.round(16 * S) + 'px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('janvayu.in', W / 2, footerY);

        // Preview mode: return the canvas, skip download/share
        if (opts && opts.preview) return canvas;

        // ── Download or share ──
        canvas.toBlob(function(blob) {
            if (!blob) return;
            var citySlug = city.name.toLowerCase().replace(/\s+/g, '-');
            var dateSlug = now.toISOString().slice(0, 10);
            var filename = 'janvayu-' + citySlug + '-' + dateSlug + '.png';

            // Try Web Share API with file (mobile)
            if (opts && opts.share && navigator.canShare) {
                var file = new File([blob], filename, { type: 'image/png' });
                var shareData = {
                    title: city.name + ' AQI: ' + aqi + ' - JanVayu',
                    text: city.name + ' AQI is ' + aqi + ' (' + label + '). PM2.5: ' + pm25 + ' µg/m³ (' + whoX + '× WHO). Check janvayu.in for live data.',
                    files: [file]
                };
                if (navigator.canShare(shareData)) {
                    navigator.share(shareData).catch(function() {});
                    return;
                }
            }

            // Fallback: download
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function() { URL.revokeObjectURL(url); }, 5000);
        }, 'image/png');
    }

    // Why a city reading cannot be shared, or null when it can. Sharing sends a
    // number out of the site with "right now" on it, so it needs a live station
    // reading that reports PM2.5 itself.
    function shareableReadingProblem(data) {
        if (!data || !data.live) return 'Live data for this city has not loaded, so there is no current reading to share. Try again in a minute.';
        if (!(data.pm25 > 0) || !(data.aqi > 0)) return 'This station is not reporting PM2.5 right now, so there is no reading to share.';
        return null;
    }

    function shareOnWhatsApp(cityKey) {
        var data = aqiData[cityKey];
        if (!data) { alert('Only a live reading can be shared, and there is none for this place right now.'); return; }
        var city = CITIES[cityKey];
        if (!city) return;
        var block = shareableReadingProblem(data);
        if (block) { alert(block); return; }
        var aqi = data.aqi;
        var pm25 = data.pm25;
        var whoX = getWHOMultiple(pm25);
        var cigPerDay = (pm25 / 22).toFixed(1);
        var label = getAQILabel(aqi);
        var text = '' + city.name + ' Air Quality Right Now'
            + '\n\nAQI: ' + aqi + ' (' + label + ')'
            + '\nPM2.5: ' + pm25 + ' µg/m³ (' + whoX + '× WHO limit)'
            + '\n≈ ' + cigPerDay + ' cigarettes/day'
            + '\nStation: ' + data.station + (data.time ? ', ' + data.time : '')
            + '\n\nCheck live data: https://www.janvayu.in/';
        var url = 'https://wa.me/?text=' + encodeURIComponent(text);
        window.open(url, '_blank');
    }

    function shareHealthResultWhatsApp() {
        var pm25 = parseFloat(document.getElementById('health-pm25')?.value || 0);
        var mortalityEl = document.getElementById('mortality-risk');
        var lifeEl = document.getElementById('life-years-lost');
        var mortality = mortalityEl ? mortalityEl.textContent : '--';
        var lifeYears = lifeEl ? lifeEl.textContent : '--';
        var whoX = getWHOMultiple(pm25);
        if (mortality === '--') { alert('Calculate your health risk first.'); return; }
        var text = 'My air pollution health risk:'
            + '\n\nPM2.5: ' + pm25 + ' µg/m³ (' + whoX + '× WHO guideline)'
            + '\nExcess mortality risk: ' + mortality
            + '\nLife expectancy lost: ' + lifeYears
            + '\n\nCheck yours: janvayu.in/#health';
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    }

    function shareExposureDiaryWhatsApp() {
        var statsEl = document.getElementById('diary-stats');
        if (!statsEl || !statsEl.innerHTML || statsEl.innerHTML.indexOf('--') >= 0) { alert('Calculate your exposure first.'); return; }
        var cards = statsEl.querySelectorAll('.card');
        var weighted = '', cigs = '', worst = '';
        if (cards[0]) { var v = cards[0].querySelector('[style*="1.75rem"]'); if (v) weighted = v.textContent.trim(); }
        if (cards[1]) { var v = cards[1].querySelector('[style*="1.75rem"]'); if (v) cigs = v.textContent.trim(); }
        if (cards[3]) { var v = cards[3].querySelector('[style*="1.1rem"]'); if (v) worst = v.textContent.trim(); }
        var text = 'My daily PM2.5 exposure:'
            + '\n\nWeighted exposure: ' + weighted + ' µg/m³'
            + '\n= ' + cigs + ' cigarettes/day'
            + '\nWorst window: ' + worst
            + '\n\nCheck yours: janvayu.in/#exposure-diary';
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    }

    function shareMigrationResultWhatsApp() {
        var resultEl = document.getElementById('migration-result');
        if (!resultEl || !resultEl.innerHTML.trim()) { alert('Compare cities first.'); return; }
        var fromName = document.getElementById('migrate-from')?.selectedOptions[0]?.text || '';
        var toName = document.getElementById('migrate-to')?.selectedOptions[0]?.text || '';
        var verdictEl = resultEl.querySelector('[style*="2.5rem"]');
        var years = verdictEl ? verdictEl.textContent.trim() : '';
        var cigCards = resultEl.querySelectorAll('[style*="1.5rem"][style*="font-weight"]');
        var cigsSaved = cigCards.length > 0 ? cigCards[0].textContent.trim() : '';
        var text = 'Air quality migration comparison:'
            + '\n\nMoving from ' + fromName + ' to ' + toName
            + ' = ' + years + ' life expectancy'
            + (cigsSaved ? '\n' + cigsSaved + ' fewer cigarettes/year' : '')
            + '\n\nCompare cities: janvayu.in/#migration-calc';
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    }

    function shareSchoolClosureWhatsApp() {
        var grapEl = document.getElementById('grap-status');
        var predEl = document.getElementById('school-prediction');
        if (!grapEl || !predEl) { alert('School closure data not loaded yet.'); return; }
        var aqiEl = grapEl.querySelector('[style*="2.5rem"]');
        var stageEl = grapEl.querySelector('[style*="1.25rem"]');
        var statusEl = predEl.querySelector('[style*="1.5rem"]');
        var aqi = aqiEl ? aqiEl.textContent.trim() : '?';
        var stage = stageEl ? stageEl.textContent.trim() : '?';
        var status = statusEl ? statusEl.textContent.trim() : '?';
        var text = 'NCR School Closure Status:'
            + '\n\n' + status
            + '\nNCR Average AQI: ' + aqi
            + '\nGRAP Status: ' + stage
            + '\n\nCheck live: janvayu.in/#school-closure';
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    }

    function sharePurifierResultWhatsApp() {
        var resultEl = document.getElementById('purifier-result');
        if (!resultEl || resultEl.textContent.indexOf('Enter room') >= 0) { alert('Calculate purifier sizing first.'); return; }
        var area = document.getElementById('purifier-area')?.value || '?';
        var cadrEl = resultEl.querySelector('[style*="2rem"]');
        var cadr = cadrEl ? cadrEl.textContent.trim() : '?';
        var text = 'My air purifier calculation:'
            + '\n\nFor my ' + area + ' sq ft room, I need a purifier with CADR >= ' + cadr
            + '\n\nCalculate yours: janvayu.in/#purifier-calc';
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    }

    function updateShareCardPreview() {
        var cityKey = document.getElementById('share-card-city') ? document.getElementById('share-card-city').value : null;
        var format = document.getElementById('share-card-format') ? document.getElementById('share-card-format').value : 'square';
        var preview = document.getElementById('share-card-preview');
        if (!preview) return;
        if (!cityKey || !aqiData[cityKey]) {
            preview.innerHTML = '<p style="color: var(--text-3); padding: 2rem;">Select a city with available data to preview.</p>';
            return;
        }
        // Render the actual canvas card and embed it as an image in the preview
        try {
            Promise.resolve(generateAQICard(cityKey, { format: format, preview: true })).then(function(canvas) {
                if (!canvas) {
                    var why = shareableReadingProblem(aqiData[cityKey]) || 'No card could be drawn for this city.';
                    preview.innerHTML = '<p style="color: var(--text-3); padding: 2rem;"></p>';
                    preview.firstChild.textContent = why;
                    return;
                }
                preview.innerHTML = '';
                var img = document.createElement('img');
                img.src = canvas.toDataURL('image/png');
                img.style.cssText = 'width: 100%; height: auto; display: block; border-radius: 12px;';
                img.alt = 'AQI card preview';
                preview.appendChild(img);
            }).catch(function(e) {
                console.warn('[JanVayu] Preview render failed:', e);
                preview.innerHTML = '<p style="color: var(--text-3); padding: 2rem;">Preview unavailable. Click Download to generate the card.</p>';
            });
        } catch (e) {
            console.warn('[JanVayu] Preview error:', e);
        }
    }

    // ── Init ──
    // ── Searchable city combobox ──
    // Wraps a native <select> in a type-to-filter combobox WITHOUT removing the
    // select: the select keeps holding the value and firing 'change', so every
    // downstream handler (updateHeroCity, generateAQICard, …) keeps working. The
    // combobox is a WAI-ARIA listbox pattern (role=combobox + role=listbox).
    window.enhanceCityCombobox = function enhanceCityCombobox(select) {
        if (!select || select.dataset.comboEnhanced) return;
        select.dataset.comboEnhanced = '1';
        const opts = Array.from(select.querySelectorAll('option'))
            .map(o => ({ value: o.value, label: (o.textContent || '').trim() }))
            .filter(o => o.value);
        const wrap = document.createElement('div');
        wrap.className = 'city-combo';
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'city-combo-input';
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-expanded', 'false');
        input.setAttribute('autocomplete', 'off');
        input.setAttribute('placeholder', 'Type to search a city…');
        const lbl = select.getAttribute('aria-label');
        if (lbl) input.setAttribute('aria-label', lbl);
        // Visible search affordance — otherwise the input (pre-filled with the
        // current city) reads as a plain dropdown and nobody realises they can type.
        const icon = document.createElement('span');
        icon.className = 'city-combo-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.5" y2="16.5"></line></svg>';
        const listId = 'combo-list-' + (select.id || ('c' + Math.floor(opts.length * 997)));
        const list = document.createElement('ul');
        list.className = 'city-combo-list';
        list.id = listId;
        list.setAttribute('role', 'listbox');
        list.hidden = true;
        input.setAttribute('aria-controls', listId);
        const cur = opts.find(o => o.value === select.value);
        if (cur) input.value = cur.label;
        select.parentNode.insertBefore(wrap, select);
        wrap.appendChild(icon);
        wrap.appendChild(input);
        wrap.appendChild(list);
        wrap.appendChild(select);
        select.style.display = 'none';
        select.setAttribute('tabindex', '-1');
        select.setAttribute('aria-hidden', 'true');
        let active = -1;
        let filtered = opts.slice();
        function renderList(items) {
            list.innerHTML = items.map((o, i) =>
                '<li role="option" class="city-combo-opt" id="' + listId + '-opt-' + i + '" data-value="' + o.value + '">' + o.label + '</li>'
            ).join('') || '<li class="city-combo-empty" aria-disabled="true">No match</li>';
        }
        function openList() { list.hidden = false; input.setAttribute('aria-expanded', 'true'); }
        function closeList() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; input.removeAttribute('aria-activedescendant'); }
        function doFilter(q) {
            q = (q || '').trim().toLowerCase();
            filtered = q ? opts.filter(o => o.label.toLowerCase().indexOf(q) !== -1) : opts.slice();
            renderList(filtered);
        }
        function highlight() {
            Array.from(list.querySelectorAll('.city-combo-opt')).forEach((li, i) => {
                const on = i === active;
                li.classList.toggle('active', on);
                if (on) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest' }); }
            });
        }
        function choose(o) {
            if (!o) return;
            select.value = o.value;
            input.value = o.label;
            select.dispatchEvent(new Event('change', { bubbles: true }));
            closeList();
        }
        input.addEventListener('focus', () => { doFilter(''); openList(); input.select(); });
        input.addEventListener('input', () => { doFilter(input.value); openList(); active = -1; });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) { doFilter(''); openList(); } active = Math.min(active + 1, filtered.length - 1); highlight(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); highlight(); }
            else if (e.key === 'Enter') { if (!list.hidden && active >= 0 && filtered[active]) { e.preventDefault(); choose(filtered[active]); } }
            else if (e.key === 'Escape') { closeList(); }
        });
        input.addEventListener('blur', () => {
            // If they typed a full match, accept it; otherwise restore the current selection.
            setTimeout(() => {
                if (list.hidden) return;
                const typed = input.value.trim().toLowerCase();
                const exact = opts.find(o => o.label.toLowerCase() === typed);
                if (exact) choose(exact);
                else { const c = opts.find(o => o.value === select.value); if (c) input.value = c.label; closeList(); }
            }, 120);
        });
        list.addEventListener('mousedown', (e) => {
            const li = e.target.closest('.city-combo-opt');
            if (li) { e.preventDefault(); choose(opts.find(o => o.value === li.getAttribute('data-value'))); }
        });
        document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) closeList(); });
        // Keep the input label in sync if the value is changed elsewhere in code.
        select.addEventListener('change', () => {
            const c = opts.find(o => o.value === select.value);
            if (c && document.activeElement !== input) input.value = c.label;
        });
    };

    document.addEventListener('DOMContentLoaded', async () => {
        console.log('[JanVayu] Initializing redesigned version...');
        try { window.enhanceCityCombobox(document.getElementById('hero-city-select')); } catch (e) { console.warn('city combobox:', e); }

        // A language chosen on an earlier visit. Runs here, before the panels
        // load, for the same reason setLanguage() is re-run on panel injection:
        // the translator only reaches markup that exists when it walks.
        try { restoreLanguage(); } catch (e) { console.warn('restoreLanguage:', e); }

        // ── PWA: register service worker for offline shell + last-known AQI cache ──
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(err => console.warn('[JanVayu] SW register failed:', err));
            // A new worker that superseded an older one says so on activate.
            // The page it is speaking to was built by the previous release, so
            // reload it once. Guarded by the version in sessionStorage: without
            // that, a worker that re-activates would reload the page forever.
            navigator.serviceWorker.addEventListener('message', (e) => {
                if (!e.data || e.data.type !== 'janvayu-sw-updated') return;
                var key = 'janvayu-sw-reloaded';
                try {
                    if (sessionStorage.getItem(key) === e.data.version) return;
                    sessionStorage.setItem(key, e.data.version);
                } catch (err) { return; }   // private mode: skip rather than loop
                console.info('[JanVayu] new version active, reloading once:', e.data.version);
                location.reload();
            });
        }

        // ── PWA: capture install prompt and surface a discreet banner ──
        let deferredInstallPrompt = null;
        const pwaDismissed = (function () {
            try { return localStorage.getItem('janvayu-pwa-dismissed') === '1'; } catch (e) { return false; }
        })();
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            if (pwaDismissed) return;
            // Reveal the "Install app" button in the section-nav (no floating banner).
            const navBtn = document.getElementById('navInstallBtn');
            if (navBtn) navBtn.style.display = '';
        });
        window.installJanVayuPWA = async function () {
            if (!deferredInstallPrompt) return;
            deferredInstallPrompt.prompt();
            try { await deferredInstallPrompt.userChoice; } catch (e) {}
            deferredInstallPrompt = null;
            const navBtn = document.getElementById('navInstallBtn');
            if (navBtn) navBtn.style.display = 'none';
        };
        window.dismissPWABanner = function () {
            const banner = document.getElementById('pwa-install-banner');
            if (banner) banner.classList.remove('show');
            try { localStorage.setItem('janvayu-pwa-dismissed', '1'); } catch (e) {}
        };

        // Nav links
        // Desktop nav: top-level links (direct, like Dashboard)
        document.querySelectorAll('.nav-item > .nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                // If this link has a dropdown, clicking it goes to its default panel
                showPanel(link.dataset.panel);
            });
        });

        // Desktop nav: dropdown links
        document.querySelectorAll('.nav-dropdown-link').forEach(link => {
            link.addEventListener('click', () => showPanel(link.dataset.panel));
        });


        // Anchor link routing: load panel from URL hash
        function handleHash() {
            const hash = window.location.hash.replace('#', '');
            // The standalone pages carry a cut-down bar (js/chrome.js) whose
            // Index control cannot open the site index in place, because the
            // index is built from this page's markup. It links to /#index and
            // this opens it on arrival.
            if (hash === 'index') { try { openSiteIndex(); } catch (e) {} return; }
            if (hash && hash !== 'dashboard') {
                const tmpl = document.getElementById('tmpl-' + hash);
                // Lazy panels (gallery, voices, resources, …) have no inline
                // tmpl-* template — they load from an external fragment — so
                // also accept any registered LAZY_PANELS id here, otherwise a
                // #gallery-style anchor link silently does nothing.
                if (tmpl || LAZY_PANELS[hash]) { showPanel(hash); }
            }
        }
        handleHash();
        window.addEventListener('hashchange', handleHash);

        try { populateExtendedCitySelectors(); } catch(e) { console.warn('ext city selectors:', e); }
        try { await fetchAllAQI(); } catch(e) { console.error(e); }
        try { renderRanking(); } catch (e) { /* the ranking is not on every page */ }
        try { initAllCharts(); } catch(e) { console.error(e); }

        // Auto-refresh AQI + news every 10 minutes, social feeds every 15 minutes
        setInterval(async () => {
            try { await fetchAllAQI(); } catch(e) {}
            try { renderRanking(); } catch (e) { /* the ranking is not on every page */ }
        }, 10 * 60 * 1000);

        setInterval(() => {
            // Refresh social cache so next panel visit gets fresh data
            SOCIAL_CACHE.lastFetch = 0;
            newsCache.lastFetch = 0;
            // If voices panel is active, refresh it
            const voicesFeed = document.getElementById('voices-live-feed');
            if (voicesFeed) loadVoicesLive();
            // If social feed panel is active, refresh it
            const socialFeed = document.getElementById('social-feed-container');
            if (socialFeed) loadSocialFeed();
            // If news panel is active, refresh it
            const newsFeed = document.getElementById('news-feed-container');
            if (newsFeed) loadNewsFilter();
        }, 15 * 60 * 1000);

        // Update global timestamp
        updateGlobalTimestamp();

        // Restore simple-language mode from session
        if (simpleMode) applySimpleMode();
        try { updateBarLabels(); } catch (e) { /* the bar is not on every page */ }

        console.log('[JanVayu] Ready — auto-refresh: AQI every 10m, feeds every 15m');
    });
    

    // ── Calculator & Tool Functions ──
    function calculateSafeHours() {
            const aqi = parseInt(document.getElementById('safe-aqi').value);
            const activity = parseFloat(document.getElementById('safe-activity').value);
            const health = parseFloat(document.getElementById('safe-health').value);
            let baseHours = 24;
            if (aqi > 50) baseHours = Math.max(0.5, 12 - ((aqi - 50) / 30));
            if (aqi > 200) baseHours = Math.max(0.25, 4 - ((aqi - 200) / 100));
            if (aqi > 400) baseHours = 0;
            const adjustedHours = Math.max(0, baseHours / (activity * health));
            document.getElementById('safe-result').style.display = 'block';
            document.getElementById('safe-hours').textContent = adjustedHours === 0 ? 'AVOID OUTDOORS' : adjustedHours.toFixed(1) + ' hours';
            document.getElementById('safe-hours').style.color = adjustedHours < 2 ? '#EF4444' : adjustedHours < 4 ? '#F59E0B' : '#22C55E';
            document.getElementById('safe-advice').textContent = (aqi > 300 ? 'Severe. Stay indoors. N95 if unavoidable.' : aqi > 200 ? 'Very poor. Avoid outdoor exercise.' : 'Reduce prolonged exertion.') + ' Rule of thumb, not a medical threshold.';
        }

    function calculateHealthRisk() {
            const age = parseInt(document.getElementById('health-age').value);
            const pm25 = parseFloat(document.getElementById('health-pm25').value);
            const outdoor = parseFloat(document.getElementById('health-outdoor').value);
            const conditions = parseFloat(document.getElementById('health-conditions').value);
            const baselineRisk = Math.exp(0.1 * Math.log(1 + 5/2.5));
            const currentRisk = Math.exp(0.1 * Math.log(1 + pm25/2.5));
            const excessRisk = ((currentRisk / baselineRisk) - 1) * 100 * conditions * (outdoor / 8);
            // AQLI (EPIC): 0.98 years of life expectancy per 10 µg/m³ of sustained PM2.5 above the WHO guideline of 5.
            const yearsLost = Math.max(0, pm25 - 5) * 0.098;
            const cigarettes = (pm25 * outdoor / 24) / 22;
            document.getElementById('mortality-risk').textContent = '+' + excessRisk.toFixed(1) + '% (illustrative)';
            document.getElementById('life-years-lost').textContent = yearsLost.toFixed(1) + ' years (AQLI)';
            document.getElementById('cigarette-equiv').textContent = cigarettes.toFixed(1) + ' cig/day';
        }

    function calculateEconomicLoss() {
            const employees = parseInt(document.getElementById('econ-employees').value);
            const salary = parseInt(document.getElementById('econ-salary').value);
            const cityKey = document.getElementById('econ-city').value;
            const cityAQI = aqiData[cityKey]?.aqi || 150;
            const productivityLoss = Math.max(0, (cityAQI - 50) / 10) * 0.01;
            const annualLoss = salary * 12 * employees * productivityLoss;
            document.getElementById('econ-result').style.display = 'block';
            document.getElementById('econ-loss').textContent = 'Rs ' + (annualLoss / 100000).toFixed(1) + ' Lakhs/year';
            document.getElementById('econ-detail').innerHTML = `Productivity loss: ${(productivityLoss * 100).toFixed(1)}%<br>Based on ${CITIES[cityKey]?.name} AQI: ${cityAQI}<br><em>Illustrative working model (1% per 10 AQI points above 50), not a published figure.</em>`;
        }

    async function updateComparison(forceRefresh = false) {
            const cities = [
                document.getElementById('compare-city1').value,
                document.getElementById('compare-city2').value,
                document.getElementById('compare-city3').value
            ];

            // Show loading state
            document.getElementById('comparison-result').innerHTML = cities.map(c =>
                `<div class="card stat-card"><div style="font-size: 0.75rem; font-weight: 600; margin-bottom: 0.5rem;">${escapeHtml(CITIES[c]?.name || c)}</div><div class="stat-value" style="color: var(--text-3);">...</div><div class="stat-label">Fetching live data</div></div>`
            ).join('');

            // Fetch data in parallel instead of sequentially
            const citiesToFetch = cities.filter(c => forceRefresh || !aqiData[c] || CITIES[c]?.region === 'intl');
            const results = await Promise.allSettled(citiesToFetch.map(c => fetchAQI(c)));
            results.forEach((result, i) => {
                if (result.status === 'fulfilled' && result.value) {
                    aqiData[citiesToFetch[i]] = result.value;
                }
            });

            // Update timestamp
            const updateTimeEl = document.getElementById('compare-update-time');
            if (updateTimeEl) {
                updateTimeEl.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
            }

            // Render comparison cards with live data
            document.getElementById('comparison-result').innerHTML = cities.map(c => {
                const data = aqiData[c];
                const aqi = data?.aqi || '--';
                const label = data ? getAQILabel(data.aqi) : 'No data';
                const color = data ? getAQITextColor(data.aqi) : 'var(--text-3)';
                const pm25 = data?.pm25 ? `PM2.5: ${data.pm25}` : '';
                return `<div class="card stat-card" style="position: relative;">
                    <button class="share-aqi-btn" onclick="generateAQICard('${escapeHtml(c)}')" title="Download AQI card" style="position: absolute; top: 8px; right: 8px;"><span class="si si-share"></span></button>
                    <div style="font-size: 0.75rem; font-weight: 600; margin-bottom: 0.5rem;">${escapeHtml(CITIES[c]?.name || c)}</div>
                    <div class="stat-value" style="color: ${color}">${aqi}</div>
                    <div class="stat-label">${label}</div>
                    <div style="font-size: 0.625rem; color: var(--text-3); margin-top: 0.25rem;">${pm25}</div>
                </div>`;
            }).join('');

            // Update chart with live data
            if (charts.compare) {
                const aqiValues = cities.map(c => aqiData[c]?.aqi || 0);
                const colors = cities.map(c => getAQIColor(aqiData[c]?.aqi || 0));
                charts.compare.data.labels = cities.map(c => CITIES[c]?.name || c);
                charts.compare.data.datasets[0].data = aqiValues;
                charts.compare.data.datasets[0].backgroundColor = colors;
                charts.compare.update('none');
            }
        }

    let mapMarkerLayer = null;
    let mapHeatLayer = null;

    async function initMap() {
            try { await ensureLeaflet(); }
            catch (e) {
                console.warn('[JanVayu] Leaflet failed to load:', e);
                const mapPanel = document.querySelector('#panel-container .panel.active') || document.getElementById('india-map');
                renderLibraryFallback(mapPanel, 'Leaflet (map library)');
                return;
            }
            // Destroy old map instance if DOM was replaced (panel navigation)
            if (map) {
                try { map.remove(); } catch(e) {}
                map = null;
                mapMarkers = [];
                mapMarkerLayer = null;
                mapHeatLayer = null;
                histMarkerLayer = null;
                histSliderActive = false;
                mapSourcesLegend = null;
            }
            const mapContainer = document.getElementById('india-map');
            if (!mapContainer) {
                console.warn('[JanVayu] Map container not found');
                return;
            }
            try {
                map = L.map('india-map').setView([22.5, 78.5], 5);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap | AQI data from WAQI API (Live)'
                }).addTo(map);
                mapMarkerLayer = L.layerGroup().addTo(map);
                updateMapMarkers();
                // Restore heatmap state if user had it on (button-toggle .active class)
                const heatBtn = document.getElementById('map-toggle-heatmap-btn');
                if (heatBtn && heatBtn.classList.contains('active')) toggleMapLayer('heatmap', true);
                // Restore indianopenmaps overlays the same way (old layers died with the old map)
                Object.keys(OPENMAPS_OVERLAYS).forEach(name => {
                    delete openmapsOverlayLayers[name];
                    const b = document.getElementById(`map-toggle-${name}-btn`);
                    if (b && b.classList.contains('active')) toggleMapLayer(name, true);
                });
                // Villages are viewport-driven, not in OPENMAPS_OVERLAYS, but
                // restore the same way — the old layer died with the old map.
                villageGroup = null;
                villageRenderer = null;   // belonged to the old map
                villageOnMap.clear();
                const vb = document.getElementById('map-toggle-villages-btn');
                if (vb && vb.classList.contains('active')) toggleMapLayer('villages', true);
            } catch (e) {
                console.error('[JanVayu] Error initializing map:', e);
            }
        }

    // ── Farm-fire / stubble-burning tracker (NASA FIRMS via /fire-tracker) ──
    let fireMap = null;
    let fireLayer = null;
    async function initFireTracker() {
        const host = document.getElementById('fire-map');
        if (!host) return;
        try { await ensureLeaflet(); }
        catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Leaflet (map library)'); return; }
        if (fireMap) { try { fireMap.remove(); } catch (_) {} fireMap = null; fireLayer = null; }
        try {
            fireMap = L.map('fire-map', { scrollWheelZoom: false }).setView([29.5, 75.8], 6);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap © CARTO | Fires: NASA FIRMS'
            }).addTo(fireMap);
            fireLayer = L.layerGroup().addTo(fireMap);
            loadFires();
        } catch (e) { console.error('Fire map init:', e); }
    }
    async function loadFires() {
        if (!fireMap || !fireLayer) return;
        const area = document.getElementById('fire-area')?.value || 'nwindia';
        const days = document.getElementById('fire-days')?.value || '3';
        const countEl = document.getElementById('fire-count');
        const noteEl = document.getElementById('fire-status');
        if (countEl) countEl.textContent = '…';
        if (noteEl) noteEl.textContent = 'Loading NASA FIRMS detections…';
        // Recenter for the chosen area
        fireMap.setView(area === 'india' ? [22.5, 80] : [29.5, 75.8], area === 'india' ? 5 : 6);
        try {
            const res = await fetch(`/.netlify/functions/fire-tracker?area=${area}&days=${days}`, { signal: AbortSignal.timeout(15000) });
            const data = await res.json();
            fireLayer.clearLayers();
            const fires = data.fires || [];
            const confName = { h: 'high', n: 'nominal', l: 'low' };
            fires.forEach(f => {
                const col = f.conf === 'h' ? '#B91C1C' : f.conf === 'l' ? '#F59E0B' : '#EA580C';
                L.circleMarker([f.lat, f.lon], { radius: 4, fillColor: col, color: '#fff', weight: 0.5, fillOpacity: 0.8 })
                    .addTo(fireLayer)
                    .bindPopup(`<strong>Active fire</strong><br>${f.date} ${String(f.time).padStart(4, '0')} UTC<br>Confidence: ${confName[f.conf] || f.conf}${f.frp ? '<br>FRP ' + f.frp + ' MW' : ''}`);
            });
            const count = data.count != null ? data.count : fires.length;
            if (countEl) countEl.textContent = count;
            if (noteEl) {
                if (data.note) noteEl.textContent = data.note;
                else if (count === 0) noteEl.textContent = 'No active fires detected in this window. Stubble burning is seasonal: the belt lights up from mid-October to late November. (Off-season now, so a near-empty map is expected.)';
                else noteEl.textContent = `${count} detection(s) · ${data.source} · last ${days} day(s).`;
            }
        } catch (e) {
            if (noteEl) noteEl.textContent = 'Fire data is unavailable right now. NASA FIRMS may be busy. Try again shortly.';
            if (countEl) countEl.textContent = 'n/a';
        }
    }
    window.initFireTracker = initFireTracker;
    window.loadFires = loadFires;

    // ── Source apportionment ring: where a city's PM2.5 comes from ──
    let apportionData = null;
    let apportionChart = null;
    const APPORTION_BUCKETS = [
        { key: 'transport',          label: 'Transport',          color: '#EA580C' },
        { key: 'industry',           label: 'Industry',           color: '#7C3AED' },
        { key: 'residential_biomass',label: 'Biomass & burning',  color: '#CA8A04' },
        { key: 'dust_construction',  label: 'Dust & construction',color: '#A16207' },
        { key: 'power',              label: 'Power',              color: '#0891B2' },
        { key: 'other',              label: 'Other (secondary, transboundary)', color: '#64748B' }
    ];
    // --- 43-year district history (LongPMInd) --------------------------------
    // One series over time, so: a line, one axis, no legend (the heading names
    // it), recessive reference lines at India's annual limit and the WHO
    // guideline, and a crosshair on hover. Drawn as inline SVG rather than via a
    // chart library because the site's CSP blocks third-party script hosts and a
    // 43-point line does not need 60 KB of dependency.
    var BAND_NAME = { a: 'annual', w: 'winter', s: 'summer', r: 'monsoon', o: 'post-monsoon' };
    var __histData = null;
    async function airshedHistory(dt, st) {
        var wrap = document.getElementById('airshed-chart');
        if (!wrap) return;
        if (!__histData) {
            try {
                var r = await fetch('/data/district-history.json');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                __histData = await r.json();
            } catch (e) {
                wrap.innerHTML = '<p style="color:var(--text-3); font-size:0.9rem;">The historical series could not load.</p>';
                return;
            }
        }
        var d = __histData, rec = d.districts[dt + '|' + st];
        var note = document.getElementById('airshed-hist-note');
        if (!rec) {
            wrap.innerHTML = '<p style="color:var(--text-3); font-size:0.9rem;">No reconstructed series for this district: it is smaller than one ~10 km grid cell and its centroid falls over water.</p>';
            if (note) note.textContent = '';
            return;
        }
        var band = (document.getElementById('airshed-band') || {}).value || 'a';
        if (note) {
            note.textContent = d.years[0] + '–' + d.years[d.years.length - 1] +
                (rec.pt ? ' · point sample: this district is smaller than one grid cell' : '');
        }

        var years = d.years, vals = rec[band];
        var pts = [];
        for (var i = 0; i < years.length; i++) if (vals[i] !== null) pts.push([years[i], vals[i]]);
        if (!pts.length) { wrap.innerHTML = '<p style="color:var(--text-3);">No data for this season.</p>'; return; }

        // R is sized for the reference-line labels that sit outside the plot.
        // At 54 they rendered clipped to "India's ar..." and "WHO guid...",
        // which a viewBox scales down but never reveals.
        var W = 720, H = 260, L = 44, R = 104, T = 16, B = 30;
        var iw = W - L - R, ih = H - T - B;
        var ymax = Math.max(45, Math.ceil(Math.max.apply(null, pts.map(function (p) { return p[1]; })) / 20) * 20);
        var x = function (yr) { return L + (yr - years[0]) / (years[years.length - 1] - years[0]) * iw; };
        var y = function (v) { return T + ih - (v / ymax) * ih; };
        var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };

        var o = [];
        // Recessive gridlines and y labels.
        for (var g = 0; g <= ymax; g += ymax > 120 ? 40 : 20) {
            o.push('<line x1="' + L + '" y1="' + y(g) + '" x2="' + (W - R) + '" y2="' + y(g) + '" stroke="var(--border)" stroke-width="1"/>');
            o.push('<text x="' + (L - 8) + '" y="' + (y(g) + 4) + '" text-anchor="end" font-size="11" fill="var(--text-3)">' + g + '</text>');
        }
        // The two standards. Dashed and labelled, so the line is read against a rule.
        [[40, "India's limit", 'var(--std-over)'], [5, 'WHO guideline', 'var(--std-who)']].forEach(function (s2) {
            if (s2[0] > ymax) return;
            o.push('<line x1="' + L + '" y1="' + y(s2[0]) + '" x2="' + (W - R) + '" y2="' + y(s2[0]) + '" stroke="' + s2[2] + '" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.75"/>');
            o.push('<text x="' + (W - R + 6) + '" y="' + (y(s2[0]) + 4) + '" font-size="10.5" fill="' + s2[2] + '">' + s2[1] + '</text>');
        });
        // x labels, every decade.
        years.forEach(function (yr) {
            if (yr % 10 !== 0) return;
            o.push('<text x="' + x(yr) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="var(--text-3)">' + yr + '</text>');
        });
        // The series: 2px, no marker on every point.
        var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1); }).join(' ');
        o.push('<path d="' + path + '" fill="none" stroke="var(--green-700)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>');
        // Direct label on the last point only.
        var last = pts[pts.length - 1];
        o.push('<circle cx="' + x(last[0]) + '" cy="' + y(last[1]) + '" r="4" fill="var(--green-700)"/>');
        o.push('<text x="' + (x(last[0]) + 9) + '" y="' + (y(last[1]) + 4) + '" text-anchor="start" font-size="12" font-weight="700" fill="var(--ink)">' + last[1].toFixed(1) + '</text>');
        // Hover targets, one invisible column per year.
        pts.forEach(function (p) {
            o.push('<rect class="ah-hit" data-yr="' + p[0] + '" data-v="' + p[1] + '" x="' + (x(p[0]) - iw / pts.length / 2) + '" y="' + T + '" width="' + (iw / pts.length) + '" height="' + ih + '" fill="transparent"/>');
        });
        o.push('<line id="ah-cross" x1="0" y1="' + T + '" x2="0" y2="' + (T + ih) + '" stroke="var(--text-3)" stroke-width="1" opacity="0"/>');

        wrap.innerHTML =
            '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' +
            esc(dt + ', ' + BAND_NAME[band] + ' mean PM2.5 from ' + years[0] + ' to ' + years[years.length - 1] +
                '. ' + pts[0][1] + ' in ' + pts[0][0] + ', ' + last[1] + ' in ' + last[0] +
                '. India’s annual limit is 40 micrograms per cubic metre and the WHO guideline is 5.') +
            '" style="display:block; max-width:100%; overflow:visible;">' + o.join('') + '</svg>' +
            '<div id="ah-tip" role="status" style="position:absolute; pointer-events:none; opacity:0; background:var(--ink); color:#fff; font-size:0.78rem; padding:0.3rem 0.5rem; border-radius:6px; white-space:nowrap; transform:translate(-50%,-130%);"></div>';

        var tip = document.getElementById('ah-tip'), cross = document.getElementById('ah-cross');
        var svg = wrap.querySelector('svg');
        wrap.querySelectorAll('.ah-hit').forEach(function (h) {
            var show = function () {
                var yr = h.getAttribute('data-yr'), v = h.getAttribute('data-v');
                var rect = svg.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
                var sx = x(+yr) / W * rect.width;
                tip.textContent = yr + ': ' + v + ' µg/m³';
                tip.style.left = sx + 'px';
                tip.style.top = (y(+v) / H * rect.height + (rect.top - wr.top)) + 'px';
                tip.style.opacity = '1';
                cross.setAttribute('x1', x(+yr)); cross.setAttribute('x2', x(+yr));
                cross.setAttribute('opacity', '0.45');
            };
            h.addEventListener('mouseenter', show);
            h.addEventListener('focus', show);
            h.addEventListener('mouseleave', function () { tip.style.opacity = '0'; cross.setAttribute('opacity', '0'); });
        });
    }

    // --- Airshed panel -------------------------------------------------------
    // 89% of the variance in district annual PM2.5 is BETWEEN states, not within
    // them (scripts/build-airshed-decomposition.py computes the split from the
    // same rows this reads). That is the whole point of the panel: NCAP sets
    // city targets, and a city acting alone can only reach the local remainder.
    // Deliberately says the gap names no cause, because a district under its
    // state median is not thereby well run.
    var __airshedData = null;
    // ── De-weathering: what is left of a trend once the weather is removed ──
    // Its own fetch and its own try/catch, so a failure here cannot take the
    // rest of the airshed panel down with it.
    //
    // v26.6.193: switched from data/deweathered.json (Delhi-NCR, Sept-Oct only,
    // 2018-2022) to data/deweathered-national.json (44 cities, whole years,
    // 2018-2024). The old file is NOT deleted and is still surfaced below,
    // because it carries something the national run does not: 95% confidence
    // intervals and a placebo test on shuffled data. Replacing it outright
    // would have quietly traded rigour for coverage and told nobody.
    var __deweatherData = null;      // national, 44 cities
    var __deweatherDelhi = null;     // the narrower Delhi-NCR run, with intervals

    function dwEsc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

    async function renderDeweatherCity(slug) {
        var host = document.getElementById('airshed-weather-body');
        if (!host || !__deweatherData) return;
        var d = __deweatherData, m = d._meta;
        var c = d.cities.filter(function (x) { return x.city === slug; })[0] || d.cities[0];

        var years = Object.keys(c.annual_raw).sort();
        var vals = years.map(function (y) { return Math.max(c.annual_raw[y], c.annual_normalised[y]); });
        var top = Math.max.apply(null, vals) * 1.08;

        var rows = years.map(function (y) {
            var a = c.annual_raw[y], b = c.annual_normalised[y];
            var pa = Math.round(a / top * 100), pb = Math.round(b / top * 100);
            return '<tr>' +
                '<th scope="row" style="text-align:left; font-weight:600; padding:0.35rem 0.75rem 0.35rem 0; white-space:nowrap;">' + dwEsc(y) + '</th>' +
                '<td style="padding:0.35rem 0.5rem 0.35rem 0; width:44%;">' +
                  '<span style="display:block; height:0.55rem; border-radius:2px; background:var(--border);">' +
                  '<span style="display:block; height:100%; border-radius:2px; width:' + pa + '%; background:#94a3b8;"></span></span></td>' +
                '<td style="padding:0.35rem 1rem 0.35rem 0; font-variant-numeric:tabular-nums; white-space:nowrap;">' + a.toFixed(1) + '</td>' +
                '<td style="padding:0.35rem 0.5rem 0.35rem 0; width:44%;">' +
                  '<span style="display:block; height:0.55rem; border-radius:2px; background:var(--border);">' +
                  '<span style="display:block; height:100%; border-radius:2px; width:' + pb + '%; background:var(--green-700);"></span></span></td>' +
                '<td style="padding:0.35rem 0; font-variant-numeric:tabular-nums; white-space:nowrap;">' + b.toFixed(1) + '</td>' +
                '</tr>';
        }).join('');

        var raw = c.trend_raw, norm = c.trend_normalised;
        var shift = norm - raw;
        var reading;
        if (Math.abs(shift) < 0.5) {
            reading = 'Removing the weather barely moves this city’s number, so the measured trend was already close to the underlying one.';
        } else if (norm < raw) {
            reading = 'The fall is <strong>steeper</strong> once the weather is out, which means the weather had been <em>hiding</em> part of the improvement rather than flattering it.';
        } else {
            reading = 'The trend is <strong>less favourable</strong> once the weather is out, so some of what the raw figures showed was weather rather than emissions.';
        }
        var falling = norm < 0;

        host.innerHTML =
            '<table style="width:100%; border-collapse:collapse; font-size:0.9rem;">' +
            '<caption class="sr-only">' + dwEsc(c.city) + ' annual mean PM2.5 by year, as measured and with weather removed</caption>' +
            '<thead><tr style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.04em; color:var(--text-3);">' +
            '<th scope="col" style="text-align:left; padding-bottom:0.4rem;">Year</th>' +
            '<th scope="col" colspan="2" style="text-align:left; padding-bottom:0.4rem;">As measured</th>' +
            '<th scope="col" colspan="2" style="text-align:left; padding-bottom:0.4rem;">Weather removed</th>' +
            '</tr></thead><tbody>' + rows + '</tbody></table>' +
            '<p style="font-size:0.9rem; line-height:1.65; color:var(--text-2); margin-top:0.9rem;">' +
            'Over ' + dwEsc(c.years[0]) + '&ndash;' + dwEsc(c.years[c.years.length - 1]) + ', ' + dwEsc(c.city) +
            '&rsquo;s measured PM2.5 moves by <strong>' + (raw > 0 ? '+' : '') + raw.toFixed(2) +
            '</strong> &micro;g/m&sup3; a year. With the weather removed, <strong>' + (norm > 0 ? '+' : '') + norm.toFixed(2) +
            '</strong>. ' + reading + ' On this measure the city is <strong style="color:' +
            (falling ? 'var(--green-700)' : '#b91c1c') + ';">' + (falling ? 'getting cleaner' : 'getting worse') + '</strong>.</p>' +
            '<p style="font-size:0.82rem; color:var(--text-3); margin-top:0.5rem;">' +
            dwEsc(c.stations) + ' stations &middot; ' + Number(c.station_days).toLocaleString('en-IN') + ' station-days &middot; ' +
            'held-out R&sup2; ' + dwEsc(c.r2) + ' &middot; nationally ' + dwEsc(m.cities_falling_normalised) + ' of ' +
            dwEsc(m.cities) + ' cities are falling once weather is removed</p>' +
            '<div class="alert alert-info" style="margin-top:0.9rem; font-size:0.85rem;">' +
            '<strong>No confidence intervals here, so read the direction, not the decimals.</strong> These 44 city trends are point estimates. ' +
            'The narrower Delhi-NCR run below does carry 95% intervals, and it declines to call a direction because both of them contain zero. ' +
            'Do not rank cities by hundredths of a microgram.</div>' +
            '<details class="apportion-method" style="margin-top:0.9rem;">' +
            '<summary>What this can and cannot say</summary><div class="apportion-method-body">' +
            '<p><strong>It rules out one explanation, not all of them.</strong> ' + dwEsc(m.caveat) + '</p>' +
            '<p><strong>R&sup2; is not a league table.</strong> It says how much of <em>this</em> city&rsquo;s day-to-day variance its own meteorology explains, which depends on the city&rsquo;s climate. A city with a lower R&sup2; does not have a less trustworthy trend.</p>' +
            '<p><strong>Why your city may not be here.</strong> A city needs ' + dwEsc(m.inclusion) + '. 194 cities with some data did not qualify. That is a statement about where India has put its instruments, not about their air, and it is worth asking a municipal corporation about.</p>' +
            '<p><strong>Method.</strong> ' + dwEsc(m.method) + '</p>' +
            '<p><strong>The window ends in 2024</strong> because CPCB&rsquo;s feed into the source archive stops on 1 September 2025.</p>' +
            '<p><strong>Sources.</strong> PM2.5 from ' + dwEsc(m.pm25_source) + '. Meteorology from ' + dwEsc(m.met_source) + '.</p>' +
            '</div></details>' +
            '<div id="airshed-weather-delhi" style="margin-top:1rem;"></div>';

        renderDeweatherDelhi();
    }

    // The Delhi-NCR run: narrower, and the only one with intervals. Kept as a
    // companion rather than replaced, because coverage and rigour are not the
    // same thing and the national file has only the first.
    async function renderDeweatherDelhi() {
        var host = document.getElementById('airshed-weather-delhi');
        if (!host) return;
        if (!__deweatherDelhi) {
            try {
                var r = await fetch('/data/deweathered.json');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                __deweatherDelhi = await r.json();
            } catch (e) {
                console.warn('Delhi de-weathered companion load failed:', e);
                return;   // the national view above stands on its own
            }
        }
        var d = __deweatherDelhi, m = d._meta;
        var MONTHS = ['', 'January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December'];
        var months = (m.comparison_months || []).map(function (i) { return MONTHS[i]; }).join(' and ');
        var called = d.trend_normalised.verdict.indexOf('no direction') === -1;
        var ratio = (d.trend_raw.slope_per_year !== 0)
            ? Math.round(Math.abs(d.trend_normalised.slope_per_year / d.trend_raw.slope_per_year) * 100)
            : null;

        host.innerHTML =
            '<details class="apportion-method">' +
            '<summary>The same method run harder, on Delhi-NCR alone, with confidence intervals</summary>' +
            '<div class="apportion-method-body">' +
            '<p>Before the national run there was a narrower one: Delhi-NCR, ' + dwEsc(months) +
              ' only, ' + dwEsc(m.window) + '. It is worth keeping, because it carries two things the 44-city version does not.</p>' +
            '<p><strong>Confidence intervals.</strong> Across ' + dwEsc(months) + ' the measured figures fall by ' +
              Math.abs(d.trend_raw.slope_per_year).toFixed(1) + ' &micro;g/m&sup3; a year and only ' +
              Math.abs(d.trend_normalised.slope_per_year).toFixed(1) + ' survives the weather adjustment' +
              (ratio !== null ? ', about ' + ratio + '% of it' : '') + '. ' +
              (called ? 'That remainder is distinguishable from no change.'
                      : '<strong>Neither is distinguishable from no change</strong>: both 95% intervals contain zero, so no direction is claimed. The 44-city table above would have reported a direction for the same data, because it computes no intervals. That difference is the reason this run is still here.') + '</p>' +
            '<p><strong>A placebo test.</strong> ' + dwEsc(m.placebo_note) + ' It scores ' + dwEsc(m.r2_placebo_shuffled) +
              '. Meteorology alone predicts daily PM2.5 at R&sup2; ' + dwEsc(m.r2_meteorology_only) +
              ', and the adjustment removes ' + dwEsc(m.variance_removed_pct) + '% of the day-to-day variance.</p>' +
            '<p><strong>Why only two months.</strong> Station coverage in that window is uneven and seasonal, so every year is compared on ' +
              dwEsc(months) + ' alone, the months present in all five. 2021 is missing April to August, its cleaner months, and 2022 is missing November and December, its worst. Averaged against each other they manufacture a trend out of nothing.</p>' +
            '<p><strong>Not comparable with the table above.</strong> Different window, different months, a different source archive and a different question. ' + dwEsc(m.not_national) + '</p>' +
            '<p><strong>The 2020 lockdowns are inside it.</strong> ' + dwEsc(m.covid_note) + '</p>' +
            '<p style="font-size:0.82rem; color:var(--text-3);">' + dwEsc(m.stations) + ' stations &middot; ' +
              dwEsc(m.station_days) + ' station-days &middot; held-out R&sup2; ' + dwEsc(m.holdout_r2) + '</p>' +
            '</div></details>';
    }

    async function renderDeweather() {
        var host = document.getElementById('airshed-weather-body');
        var sel = document.getElementById('airshed-weather-city');
        if (!host) return;
        if (!__deweatherData) {
            try {
                var r = await fetch('/data/deweathered-national.json');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                __deweatherData = await r.json();
            } catch (e) {
                console.warn('De-weathered data load failed:', e);
                host.innerHTML = '<p style="color:var(--text-3); font-size:0.9rem;">The weather-adjusted figures could not load.</p>';
                return;
            }
        }
        var d = __deweatherData, m = d._meta;
        var cities = d.cities.slice().sort(function (a, b) { return a.city.localeCompare(b.city); });

        var countEl = document.getElementById('dw-city-count');
        if (countEl) countEl.textContent = m.cities;
        var basis = document.getElementById('airshed-weather-basis');
        if (basis) basis.textContent = m.cities + ' cities · ' + m.window + ' · ' +
            m.cities_falling_normalised + ' falling, ' + (m.cities - m.cities_falling_normalised) + ' rising';

        if (sel && !sel.options.length) {
            sel.innerHTML = cities.map(function (c) {
                return '<option value="' + dwEsc(c.city) + '">' + dwEsc(c.city) + '</option>';
            }).join('');
            var pref = ['Delhi', 'Lucknow', 'Mumbai'].filter(function (n) {
                return cities.some(function (c) { return c.city === n; });
            })[0] || cities[0].city;
            sel.value = pref;
            sel.addEventListener('change', function () { renderDeweatherCity(sel.value); });
        }
        renderDeweatherCity(sel ? sel.value : cities[0].city);
    }

    window.initAirshed = async function initAirshed() {
        var sel = document.getElementById('airshed-district');
        if (!sel) return;
        if (!__airshedData) {
            try {
                var r = await fetch('/data/airshed.json');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                __airshedData = await r.json();
            } catch (e) {
                console.warn('Airshed data load failed:', e);
                var ro = document.getElementById('airshed-readout');
                if (ro) ro.innerHTML = '<p style="color:var(--text-3);">The district figures could not load. Please try again.</p>';
                return;
            }
        }
        var d = __airshedData, esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
        var band = function (v) { return v >= 60 ? 'var(--std-over)' : v >= 40 ? 'var(--std-warn)' : v >= 20 ? 'var(--std-ok)' : 'var(--std-who)'; };

        var shareEl = document.getElementById('airshed-share');
        if (shareEl) shareEl.textContent = Math.round(d._meta.between_state_variance_share * 100) + '%';
        var basis = document.getElementById('airshed-basis');
        if (basis) basis.textContent = d._meta.districts + ' districts · ' + d._meta.states + ' states and UTs · 2024 annual mean';

        if (!sel.options.length) {
            var byState = {};
            d.districts.forEach(function (x) { (byState[x.st] = byState[x.st] || []).push(x); });
            Object.keys(byState).sort().forEach(function (st) {
                var g = document.createElement('optgroup');
                g.label = st;
                byState[st].forEach(function (x) {
                    var o = document.createElement('option');
                    o.value = x.st + '|' + x.dt;
                    o.textContent = x.dt;
                    g.appendChild(o);
                });
                sel.appendChild(g);
            });
            sel.addEventListener('change', render);
        }

        // Independent of the district selector: this is one airshed-wide result.
        try { renderDeweather(); } catch (e) { console.warn('De-weather render:', e); }

        function render() {
            var key = sel.value, parts = key.split('|');
            var row = d.districts.find(function (x) { return x.st === parts[0] && x.dt === parts[1]; });
            var out = document.getElementById('airshed-readout');
            if (!row || !out) return;
            var nat = d._meta.national_median, gap = row.gap;
            var dir = gap > 0 ? 'above' : gap < 0 ? 'below' : 'level with';
            var regional = row.sm - nat;
            var cell = function (label, val, colour) {
                return '<div style="flex:1 1 8rem; min-width:8rem; padding:0.75rem 0.9rem; border:1px solid var(--border); border-radius:8px;">' +
                    '<div style="font-size:0.75rem; letter-spacing:0.04em; text-transform:uppercase; color:var(--text-3); margin-bottom:0.25rem;">' + label + '</div>' +
                    '<div style="font-family:var(--serif); font-size:1.5rem; color:' + (colour || 'var(--ink)') + ';">' + val + '</div></div>';
            };
            airshedHistory(row.dt, row.st);
            out.innerHTML =
                '<div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">' +
                cell(esc(row.dt), row.pm.toFixed(1) + ' <span style="font-size:0.9rem;">&micro;g/m&sup3;</span>', band(row.pm)) +
                cell(esc(row.st) + ' median', row.sm.toFixed(1), band(row.sm)) +
                cell('India median', nat.toFixed(1), band(nat)) +
                '</div>' +
                '<p style="font-size:1.0625rem; line-height:1.7; color:var(--text-2); max-width:48rem;">' +
                '<strong>' + esc(row.st) + '</strong> as a whole sits <strong>' + Math.abs(regional).toFixed(1) + '</strong> &micro;g/m&sup3; ' +
                (regional >= 0 ? 'above' : 'below') + ' the national median. <strong>' + esc(row.dt) + '</strong> is a further <strong>' +
                Math.abs(gap).toFixed(1) + '</strong> ' + dir + ' its own state, putting it ' + Math.abs(row.pm - nat).toFixed(1) + ' ' +
                (row.pm >= nat ? 'above' : 'below') + ' the country overall. ' +
                (Math.abs(gap) < Math.abs(regional)
                    ? 'The region is doing most of the work here.'
                    : 'This district departs from its state by more than the state departs from the country, which is unusual and worth a look at the map.') +
                '</p>' +
                '<p style="font-size:0.9rem; color:var(--text-3); max-width:48rem; margin-top:0.5rem;">' +
                'Annual average for 2024, not today’s air. Being below a state median is not evidence of good local policy: see the note below.</p>';
        }

        // Default to New Delhi: it is the district most readers arrive looking for,
        // and it is the clearest case of the point (its state median is 92.7).
        var pick = d.districts.find(function (x) { return x.st === 'Delhi' && x.dt === 'New Delhi'; }) || d.districts[0];
        sel.value = pick.st + '|' + pick.dt;
        render();

        var bandSel = document.getElementById('airshed-band');
        if (bandSel && !bandSel.dataset.wired) {
            bandSel.dataset.wired = '1';
            bandSel.addEventListener('change', function () {
                var p2 = sel.value.split('|');
                airshedHistory(p2[1], p2[0]);
            });
        }

        var wrap = document.getElementById('airshed-states');
        if (wrap && !wrap.innerHTML) {
            var meds = Object.entries(d.state_medians), max = meds[0][1];
            wrap.innerHTML = meds.map(function (kv) {
                var pct = Math.max(2, (kv[1] / max) * 100);
                return '<div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.3rem;">' +
                    '<div style="flex:0 0 9.5rem; font-size:0.85rem; color:var(--text-2); text-align:right;">' + esc(kv[0]) + '</div>' +
                    '<div style="flex:1; background:var(--bg-section); border-radius:3px; overflow:hidden;">' +
                    '<div style="width:' + pct + '%; height:14px; background:' + band(kv[1]) + ';"></div></div>' +
                    '<div style="flex:0 0 3.2rem; font-size:0.85rem; color:var(--text-3);">' + kv[1].toFixed(1) + '</div></div>';
            }).join('');
        }
    };

    window.initApportionment = async function initApportionment() {
        const sel = document.getElementById('apportion-city');
        if (!sel) return;
        if (!apportionData) {
            try {
                const r = await fetch('/data/apportionment.json');
                apportionData = await r.json();
            } catch (e) {
                const legend = document.getElementById('apportion-legend');
                if (legend) legend.innerHTML = '<p style="color:var(--text-3);">Apportionment data could not load. Please refresh.</p>';
                return;
            }
        }
        if (sel.options.length === 0) {
            apportionData.cities.forEach(function (c) {
                const opt = document.createElement('option');
                opt.value = c.key; opt.textContent = c.name;
                sel.appendChild(opt);
            });
            sel.value = 'delhi';
            sel.onchange = function () { window.renderApportionRing(sel.value); };
        }
        try { await ensureChartJs(); } catch (e) {
            const legend = document.getElementById('apportion-legend');
            if (legend) legend.innerHTML = '<p style="color:var(--text-3);">Chart library could not load.</p>';
            return;
        }
        window.renderApportionRing(sel.value || 'delhi');
    };
    window.renderApportionRing = function renderApportionRing(cityKey) {
        if (!apportionData) return;
        const c = apportionData.cities.find(function (x) { return x.key === cityKey; });
        if (!c) return;
        const canvas = document.getElementById('apportionRing');
        const legend = document.getElementById('apportion-legend');
        const basisEl = document.getElementById('apportion-basis');
        const sourceEl = document.getElementById('apportion-source');
        const centerEl = document.getElementById('apportion-center');
        if (!canvas) return;

        const rows = APPORTION_BUCKETS
            .map(function (b) { return { b: b, val: c.shares[b.key] || 0 }; })
            .filter(function (r) { return r.val > 0; })
            .sort(function (a, b) { return b.val - a.val; });

        if (basisEl) basisEl.textContent = c.basis;
        if (centerEl && rows.length) {
            centerEl.innerHTML = '<span class="apportion-center-pct">' + Math.round(rows[0].val) + '%</span>' +
                '<span class="apportion-center-lbl">' + rows[0].b.label + '</span>';
        }

        if (legend) {
            legend.innerHTML = rows.map(function (r) {
                return '<div class="apportion-row">' +
                    '<span class="apportion-swatch" style="background:' + r.b.color + ';"></span>' +
                    '<span class="apportion-rowlabel">' + r.b.label + '</span>' +
                    '<span class="apportion-rowbar"><span class="apportion-rowbar-fill" style="width:' + Math.min(100, r.val) + '%;background:' + r.b.color + ';"></span></span>' +
                    '<span class="apportion-rowval">' + (Math.round(r.val * 10) / 10) + '%</span>' +
                    '</div>';
            }).join('');
        }

        if (sourceEl) {
            const conf = c.confidence ? (c.confidence.charAt(0).toUpperCase() + c.confidence.slice(1)) : '';
            sourceEl.innerHTML = '<p class="apportion-src-line"><strong>Source:</strong> ' + escapeHtml(c.source) +
                (c.year ? ' (' + escapeHtml(c.year) + ')' : '') + ' &middot; ' + escapeHtml(c.basis) +
                (conf ? ' &middot; confidence: ' + conf : '') + '</p>' +
                '<p class="apportion-caveat">' + escapeHtml(c.caveat || '') + '</p>';
        }

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (apportionChart) { try { apportionChart.destroy(); } catch (e) {} apportionChart = null; }
        apportionChart = new Chart(canvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: rows.map(function (r) { return r.b.label; }),
                datasets: [{
                    data: rows.map(function (r) { return r.val; }),
                    backgroundColor: rows.map(function (r) { return r.b.color; }),
                    borderColor: isDark ? '#0f172a' : '#ffffff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '62%',
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: function (ctx) { return ctx.label + ': ' + (Math.round(ctx.parsed * 10) / 10) + '%'; } } }
                }
            }
        });
    };


    // --- "What would it take?" reduction calculator --------------------------
    // Annual mean from LongPMInd, source shares from a city-specific study, and
    // a slider per source. The arithmetic is deliberately transparent: mass_i =
    // share_i x annual, and cutting a source removes its cut fraction of that
    // mass. Everything that makes real air not behave that way is said in the
    // method note rather than smuggled into a coefficient.
    var __reductionData = null;
    var __reductionCuts = {};

    function rdEsc(t) {
        return String(t).replace(/[&<>"]/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
        });
    }
    function rdCity(key) {
        if (!__reductionData) return null;
        return __reductionData.cities.find(function (x) { return x.key === key; }) || null;
    }
    function rdRows(c) {
        return APPORTION_BUCKETS.map(function (b) {
            return { key: b.key, label: b.label, color: b.color, pct: c.shares[b.key] || 0 };
        }).filter(function (r) { return r.pct > 0; });
    }
    function rdRemaining(c) {
        // Returns the annual mean left after the current cuts.
        return rdRows(c).reduce(function (sum, r) {
            var mass = r.pct / 100 * c.annual;
            var cut = Math.min(100, Math.max(0, __reductionCuts[r.key] || 0));
            return sum + mass * (1 - cut / 100);
        }, 0);
    }

    window.initReduction = async function initReduction() {
        var sel = document.getElementById('reduction-city');
        if (!sel) return;
        if (!__reductionData) {
            try {
                var r = await fetch('/data/reduction.json');
                if (!r.ok) throw new Error('HTTP ' + r.status);
                __reductionData = await r.json();
            } catch (e) {
                var head = document.getElementById('reduction-headline');
                if (head) head.innerHTML = '<p style="color:var(--text-3);">The city figures could not load. Please try again.</p>';
                return;
            }
        }
        if (!sel.options.length) {
            __reductionData.cities.forEach(function (c) {
                var o = document.createElement('option');
                o.value = c.key; o.textContent = c.name;
                sel.appendChild(o);
            });
            sel.value = 'delhi';
            sel.addEventListener('change', function () { window.renderReduction(sel.value, true); });
        }
        window.renderReduction(sel.value || 'delhi', true);
    };

    window.renderReduction = function renderReduction(cityKey, reset) {
        var c = rdCity(cityKey);
        if (!c) return;
        if (reset) { __reductionCuts = {}; }

        var rows = rdRows(c);
        var basisEl = document.getElementById('reduction-basis');
        if (basisEl) basisEl.textContent = c.annual.toFixed(1) + ' µg/m³ annual mean, ' + c.annual_year + ' · shares ' + c.basis;

        // Headline: the distance to the two standards, stated as mass and as a
        // share, because "cut 55%" and "remove 49 µg/m³" land differently.
        var head = document.getElementById('reduction-headline');
        if (head) {
            var toNaaqs = c.cut_needed_pct > 0
                ? '<strong>' + c.name + '</strong> averages <strong>' + c.annual.toFixed(1) + ' µg/m³</strong>. Reaching India’s own limit of 40 means removing <strong>' + c.gap_naaqs.toFixed(1) + ' µg/m³</strong>, which is <strong>' + c.cut_needed_pct.toFixed(1) + '%</strong> of the mass.'
                : '<strong>' + c.name + '</strong> averages <strong>' + c.annual.toFixed(1) + ' µg/m³</strong>, already inside India’s limit of 40.';
            var whoPct = c.annual > 0 ? (c.gap_who / c.annual * 100) : 0;
            head.innerHTML = '<p style="font-size:1.0625rem; line-height:1.7; color:var(--text-2); max-width:48rem;">' + toNaaqs +
                ' Reaching the WHO guideline of 5 means removing <strong>' + c.gap_who.toFixed(1) + ' µg/m³</strong>, or <strong>' + whoPct.toFixed(1) + '%</strong>.</p>';
        }

        // Presets. Each is a claim someone actually makes, made checkable.
        var presets = document.getElementById('reduction-presets');
        if (presets && !presets.dataset.wired) {
            presets.dataset.wired = '1';
            presets.addEventListener('click', function (ev) {
                var btn = ev.target.closest('button[data-rd-preset]');
                if (!btn) return;
                var sel2 = document.getElementById('reduction-city');
                var cc = rdCity(sel2 ? sel2.value : 'delhi');
                if (!cc) return;
                var mode = btn.getAttribute('data-rd-preset');
                __reductionCuts = {};
                if (mode === 'transport') { __reductionCuts.transport = 100; }
                else if (mode === 'half') { rdRows(cc).forEach(function (r) { __reductionCuts[r.key] = 50; }); }
                else if (mode === 'local') {
                    rdRows(cc).forEach(function (r) { if (r.key !== 'other') __reductionCuts[r.key] = 100; });
                }
                window.renderReduction(cc.key, false);
            });
        }
        if (presets) {
            presets.innerHTML =
                '<button type="button" class="rd-preset" data-rd-preset="transport">Every vehicle off the road</button>' +
                '<button type="button" class="rd-preset" data-rd-preset="half">Halve every source</button>' +
                '<button type="button" class="rd-preset" data-rd-preset="local">Remove everything local</button>' +
                '<button type="button" class="rd-preset" data-rd-preset="reset">Reset</button>';
        }

        // Sliders.
        var sliders = document.getElementById('reduction-sliders');
        if (sliders) {
            sliders.innerHTML = rows.map(function (r) {
                var mass = r.pct / 100 * c.annual;
                var cut = Math.min(100, Math.max(0, __reductionCuts[r.key] || 0));
                return '<div class="rd-slider">' +
                    '<label class="rd-slider-label" for="rd-' + r.key + '">' +
                    '<span class="rd-swatch" style="background:' + r.color + ';"></span>' +
                    rdEsc(r.label) +
                    '<span class="rd-slider-mass">' + mass.toFixed(1) + ' µg/m³</span></label>' +
                    '<input type="range" id="rd-' + r.key + '" class="rd-range" min="0" max="100" step="5" value="' + cut + '"' +
                    ' data-rd-source="' + r.key + '"' +
                    ' aria-label="Cut ' + rdEsc(r.label) + ', currently ' + cut + ' percent">' +
                    '<output class="rd-slider-out" for="rd-' + r.key + '">&minus;' + cut + '%</output>' +
                    '</div>';
            }).join('');
            if (!sliders.dataset.wired) {
                sliders.dataset.wired = '1';
                sliders.addEventListener('input', function (ev) {
                    var el = ev.target;
                    if (!el || !el.getAttribute || !el.getAttribute('data-rd-source')) return;
                    __reductionCuts[el.getAttribute('data-rd-source')] = Number(el.value);
                    var sel3 = document.getElementById('reduction-city');
                    var cc = rdCity(sel3 ? sel3.value : 'delhi');
                    if (!cc) return;
                    var out = el.parentNode.querySelector('.rd-slider-out');
                    // textContent, not innerHTML: el.value is read back out of the
                    // DOM, and writing DOM text back as markup is the sink CodeQL
                    // flags. U+2212 is what &minus; resolves to, so this renders
                    // identically to the initial pass above.
                    if (out) out.textContent = '\u2212' + Number(el.value) + '%';
                    rdDrawBar(cc);
                    rdVerdict(cc);
                });
            }
        }

        rdDrawBar(c);
        rdVerdict(c);

        var srcEl = document.getElementById('reduction-source');
        if (srcEl) {
            var conf = c.confidence ? (c.confidence.charAt(0).toUpperCase() + c.confidence.slice(1)) : '';
            srcEl.innerHTML =
                '<p class="apportion-src-line"><strong>Shares:</strong> ' + rdEsc(c.source) +
                (c.year ? ' (' + rdEsc(c.year) + ')' : '') + ' · ' + rdEsc(c.basis) +
                (conf ? ' · confidence: ' + conf : '') + '</p>' +
                (c.caveat ? '<p class="apportion-caveat">' + rdEsc(c.caveat) + '</p>' : '') +
                '<p class="apportion-caveat"><strong>Annual mean:</strong> ' + rdEsc(__reductionData._meta.annual_source) + '</p>';
        }
    };

    // Horizontal stacked bar, inline SVG. The two standards are rules across
    // the bar rather than numbers beside it, so the remaining mass is read
    // against them directly.
    function rdDrawBar(c) {
        var wrap = document.getElementById('reduction-chart');
        if (!wrap) return;
        var rows = rdRows(c);
        var remaining = rdRemaining(c);
        var W = 720, H = 132, L = 8, R = 8, T = 30, BAR = 46;
        var iw = W - L - R;
        // Scale is fixed to the city's own starting mass, so the bar shrinks
        // visibly as sources are cut instead of rescaling to fill the width.
        var xmax = Math.max(c.annual, 45);
        var x = function (v) { return L + (v / xmax) * iw; };
        var o = [];

        var cursor = 0;
        rows.forEach(function (r) {
            var mass = r.pct / 100 * c.annual;
            var cut = Math.min(100, Math.max(0, __reductionCuts[r.key] || 0));
            var kept = mass * (1 - cut / 100);
            if (kept <= 0) return;
            var x0 = x(cursor), x1 = x(cursor + kept);
            o.push('<rect x="' + x0.toFixed(2) + '" y="' + T + '" width="' + Math.max(0, x1 - x0).toFixed(2) + '" height="' + BAR +
                '" fill="' + r.color + '"><title>' + rdEsc(r.label) + ': ' + kept.toFixed(1) + ' µg/m³</title></rect>');
            cursor += kept;
        });
        // The mass removed, drawn as a hatched ghost so the effort is visible.
        if (cursor < c.annual - 0.05) {
            var gx0 = x(cursor), gx1 = x(c.annual);
            o.push('<rect x="' + gx0.toFixed(2) + '" y="' + T + '" width="' + (gx1 - gx0).toFixed(2) + '" height="' + BAR +
                '" fill="url(#rdHatch)" stroke="var(--border)" stroke-width="1"><title>Removed: ' +
                (c.annual - cursor).toFixed(1) + ' µg/m³</title></rect>');
        }

        [[40, 'India’s limit, 40', 'var(--std-over)'], [5, 'WHO, 5', 'var(--std-who)']].forEach(function (s) {
            if (s[0] > xmax) return;
            var px = x(s[0]);
            o.push('<line x1="' + px.toFixed(2) + '" y1="' + (T - 10) + '" x2="' + px.toFixed(2) + '" y2="' + (T + BAR + 8) +
                '" stroke="' + s[2] + '" stroke-width="1.5" stroke-dasharray="5 4"/>');
            o.push('<text x="' + Math.min(W - 4, px + 5).toFixed(2) + '" y="' + (T - 14) + '" font-size="11" fill="' + s[2] +
                '" text-anchor="' + (px > W - 120 ? 'end' : 'start') + '">' + s[1] + '</text>');
        });

        o.push('<text x="' + L + '" y="' + (T + BAR + 22) + '" font-size="11.5" fill="var(--text-3)">0</text>');
        o.push('<text x="' + (W - R) + '" y="' + (T + BAR + 22) + '" font-size="11.5" fill="var(--text-3)" text-anchor="end">' +
            xmax.toFixed(0) + ' µg/m³</text>');

        wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' +
            rdEsc(c.name) + ' annual PM2.5 of ' + c.annual.toFixed(1) + ' µg/m³ by source, ' + remaining.toFixed(1) +
            ' µg/m³ remaining after the cuts chosen">' +
            '<defs><pattern id="rdHatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
            '<line x1="0" y1="0" x2="0" y2="6" stroke="var(--border)" stroke-width="2"/></pattern></defs>' +
            o.join('') + '</svg>';
    }

    function rdVerdict(c) {
        var el = document.getElementById('reduction-verdict');
        if (!el) return;
        var remaining = rdRemaining(c);
        // Floating-point: with no cuts the sum of the parts misses the whole by
        // ~1e-14, which printed as "Removed -0.0". Clamp rather than round.
        var removed = Math.max(0, c.annual - remaining);
        remaining = Math.min(c.annual, remaining);
        var pct = c.annual > 0 ? removed / c.annual * 100 : 0;
        var meetsNaaqs = remaining <= 40.0001, meetsWho = remaining <= 5.0001;
        var tone = meetsWho ? 'var(--std-who)' : meetsNaaqs ? 'var(--std-ok)' : remaining >= 60 ? 'var(--std-over)' : 'var(--std-warn)';
        var line;
        if (meetsWho) {
            line = 'That reaches the WHO guideline. No large Indian city is anywhere near this, and nothing on this page suggests a route to it.';
        } else if (meetsNaaqs) {
            line = (removed < 0.05 ? 'Before any cut, ' + c.name + ' is already inside India’s annual limit, with ' : 'That clears India’s annual limit, with ') +
                (40 - remaining).toFixed(1) + ' µg/m³ to spare. It is still ' +
                (remaining / 5).toFixed(1) + '× the WHO guideline, which is the number tied to health rather than to compliance.' +
                (removed < 0.05 ? ' Move a slider to see what closing the rest would take.' : '');
        } else {
            line = 'Still <strong>' + (remaining - 40).toFixed(1) + ' µg/m³ above</strong> India’s own limit. ' +
                (removed < 0.05
                    ? 'Nothing has been cut yet: move a slider, or try a preset.'
                    : 'Cutting ' + pct.toFixed(0) + '% of the mass was not enough.');
        }
        el.innerHTML =
            '<div class="rd-verdict-num" style="color:' + tone + ';">' + remaining.toFixed(1) +
            ' <span class="rd-verdict-unit">µg/m³ left</span></div>' +
            '<p class="rd-verdict-line">' + line + '</p>' +
            '<p class="rd-verdict-note">Removed ' + removed.toFixed(1) + ' µg/m³ of ' + c.annual.toFixed(1) +
            '. Cutting a source here removes that fraction of its attributed share, which real atmospheric chemistry does not guarantee.</p>';
    }


    // --- "The air you were born into" ---------------------------------------
    // The same LongPMInd series the airshed panel charts, read as one person's
    // record instead of a district trend: the year you were born, the years
    // since, and how many of them cleared each standard. Shares the __histData
    // cache with airshedHistory(), so opening one panel warms the other.
    var LIFE_AQLI_YEARS_PER_10 = 0.98;   // AQLI (EPIC): years of life expectancy per 10 µg/m³ sustained above 5
    var LIFE_WHO = 5, LIFE_NAAQS = 40;

    async function lifeLoad() {
        if (__histData) return __histData;
        var r = await fetch('/data/district-history.json');
        if (!r.ok) throw new Error('HTTP ' + r.status);
        __histData = await r.json();
        return __histData;
    }

    window.initLifetime = async function initLifetime() {
        var dsel = document.getElementById('life-district');
        var ysel = document.getElementById('life-year');
        if (!dsel || !ysel) return;
        var d;
        try { d = await lifeLoad(); } catch (e) {
            var ro = document.getElementById('life-readout');
            if (ro) ro.innerHTML = '<p style="color:var(--text-3);">The historical series could not load. Please try again.</p>';
            return;
        }

        if (!dsel.options.length) {
            // Keys are "District|State"; group by state so a long list is navigable.
            var byState = {};
            Object.keys(d.districts).forEach(function (k) {
                var p = k.split('|');
                (byState[p[1]] = byState[p[1]] || []).push({ dt: p[0], key: k });
            });
            Object.keys(byState).sort().forEach(function (st) {
                var g = document.createElement('optgroup');
                g.label = st;
                byState[st].sort(function (a, b) { return a.dt.localeCompare(b.dt); }).forEach(function (x) {
                    var o = document.createElement('option');
                    o.value = x.key; o.textContent = x.dt;
                    g.appendChild(o);
                });
                dsel.appendChild(g);
            });
            if (d.districts['New Delhi|Delhi']) dsel.value = 'New Delhi|Delhi';
            dsel.addEventListener('change', window.renderLifetime);
        }
        if (!ysel.options.length) {
            d.years.forEach(function (yr) {
                var o = document.createElement('option');
                o.value = String(yr); o.textContent = String(yr);
                ysel.appendChild(o);
            });
            ysel.value = '1995';
            ysel.addEventListener('change', window.renderLifetime);
        }
        var basis = document.getElementById('life-basis');
        if (basis) basis.textContent = d.years[0] + '–' + d.years[d.years.length - 1] + ' · LongPMInd, ~10 km · annual mean';
        window.renderLifetime();
    };

    window.renderLifetime = function renderLifetime() {
        var d = __histData;
        if (!d) return;
        var dsel = document.getElementById('life-district');
        var ysel = document.getElementById('life-year');
        var out = document.getElementById('life-readout');
        if (!dsel || !ysel || !out) return;
        var rec = d.districts[dsel.value];
        if (!rec) {
            out.innerHTML = '<p style="color:var(--text-3);">No reconstructed series for this district: it is smaller than one ~10 km grid cell and its centroid falls over water.</p>';
            var ch0 = document.getElementById('life-chart'); if (ch0) ch0.innerHTML = '';
            var st0 = document.getElementById('life-story'); if (st0) st0.innerHTML = '';
            return;
        }
        var born = Number(ysel.value);
        var years = d.years, vals = rec.a;
        var i0 = years.indexOf(born);
        if (i0 < 0) i0 = 0;

        var span = [];
        for (var i = i0; i < years.length; i++) if (vals[i] !== null) span.push({ yr: years[i], v: vals[i] });
        if (!span.length) { out.innerHTML = '<p style="color:var(--text-3);">No data for this district.</p>'; return; }

        var vBorn = vals[i0], vNow = span[span.length - 1].v, yNow = span[span.length - 1].yr;
        var mean = span.reduce(function (s, p) { return s + p.v; }, 0) / span.length;
        var aboveNaaqs = span.filter(function (p) { return p.v > LIFE_NAAQS; }).length;
        var withinWho = span.filter(function (p) { return p.v <= LIFE_WHO; }).length;
        var worst = span.reduce(function (a, b) { return b.v > a.v ? b : a; });
        var best = span.reduce(function (a, b) { return b.v < a.v ? b : a; });
        var aqli = Math.max(0, (mean - LIFE_WHO) / 10 * LIFE_AQLI_YEARS_PER_10);
        var band = function (v) { return v >= 60 ? 'var(--std-over)' : v >= 40 ? 'var(--std-warn)' : v >= 20 ? 'var(--std-ok)' : 'var(--std-who)'; };
        var dtName = dsel.value.split('|')[0], stName = dsel.value.split('|')[1];

        var cell = function (label, val, colour, sub) {
            return '<div class="life-cell">' +
                '<div class="life-cell-label">' + label + '</div>' +
                '<div class="life-cell-val" style="color:' + (colour || 'var(--ink)') + ';">' + val + '</div>' +
                (sub ? '<div class="life-cell-sub">' + sub + '</div>' : '') + '</div>';
        };
        out.innerHTML = '<div class="life-cells">' +
            cell('In ' + born, vBorn === null ? 'n/a' : vBorn.toFixed(1) + ' <span class="life-unit">µg/m³</span>', vBorn === null ? null : band(vBorn)) +
            cell('In ' + yNow, vNow.toFixed(1) + ' <span class="life-unit">µg/m³</span>', band(vNow),
                (vBorn ? (vNow >= vBorn ? '+' : '&minus;') + Math.abs((vNow - vBorn) / vBorn * 100).toFixed(0) + '% since ' + born : '')) +
            cell('Your years above 40', aboveNaaqs + ' <span class="life-unit">of ' + span.length + '</span>',
                aboveNaaqs > 0 ? 'var(--std-over)' : 'var(--std-who)', 'India&rsquo;s annual limit') +
            cell('Your years within 5', withinWho + ' <span class="life-unit">of ' + span.length + '</span>',
                withinWho > 0 ? 'var(--std-who)' : 'var(--std-over)', 'WHO guideline') +
            '</div>';

        lifeChart(rec, years, born, yNow);

        var story = document.getElementById('life-story');
        if (story) {
            var dir = vNow > vBorn ? 'risen' : vNow < vBorn ? 'fallen' : 'not moved';
            var noneLine = withinWho === 0
                ? ' Not one of those years was within the WHO guideline of 5 µg/m³.'
                : ' ' + withinWho + ' of them were within the WHO guideline of 5 µg/m³.';
            story.innerHTML =
                '<p style="font-size:1.0625rem; line-height:1.7; color:var(--text-2); max-width:48rem;">' +
                'Someone born in <strong>' + rdEsc(dtName) + '</strong>, ' + rdEsc(stName) + ', in <strong>' + born +
                '</strong> has lived ' + span.length + ' years under a district average of <strong>' + mean.toFixed(1) +
                ' µg/m³</strong>. Over that time the annual mean has <strong>' + dir + '</strong> from ' +
                (vBorn === null ? 'n/a' : vBorn.toFixed(1)) + ' to ' + vNow.toFixed(1) + '. The worst year was <strong>' +
                worst.yr + '</strong> at ' + worst.v.toFixed(1) + ', the cleanest <strong>' + best.yr + '</strong> at ' +
                best.v.toFixed(1) + '.' + noneLine + '</p>' +
                '<p style="font-size:1.0625rem; line-height:1.7; color:var(--text-2); max-width:48rem; margin-top:0.75rem;">' +
                'Applying the Air Quality Life Index relationship to that lifetime average, about one year of life expectancy for every 10 µg/m³ sustained above 5, gives <strong>' +
                aqli.toFixed(1) + ' years</strong>. That is a population relationship from cohort studies, applied to a district average and stated for scale. It predicts nothing about any one person, and it assumes the exposure continues.</p>' +
                '<p class="apportion-caveat" style="max-width:48rem;">' + rdEsc(d._meta.reconstruction_note) + '</p>';
        }
    };

    // The lifetime line: the whole series in grey so the period before you is
    // visible, your own years drawn over it, and a marker on the birth year.
    function lifeChart(rec, years, born, yNow) {
        var wrap = document.getElementById('life-chart');
        if (!wrap) return;
        var vals = rec.a, pts = [];
        for (var i = 0; i < years.length; i++) if (vals[i] !== null) pts.push([years[i], vals[i]]);
        if (!pts.length) { wrap.innerHTML = ''; return; }

        var W = 720, H = 260, L = 44, R = 104, T = 18, B = 30;
        var iw = W - L - R, ih = H - T - B;
        var ymax = Math.max(45, Math.ceil(Math.max.apply(null, pts.map(function (p) { return p[1]; })) / 20) * 20);
        var x = function (yr) { return L + (yr - years[0]) / (years[years.length - 1] - years[0]) * iw; };
        var y = function (v) { return T + ih - (v / ymax) * ih; };
        var o = [];

        for (var g = 0; g <= ymax; g += ymax > 120 ? 40 : 20) {
            o.push('<line x1="' + L + '" y1="' + y(g) + '" x2="' + (W - R) + '" y2="' + y(g) + '" stroke="var(--border)" stroke-width="1"/>');
            o.push('<text x="' + (L - 8) + '" y="' + (y(g) + 4) + '" text-anchor="end" font-size="11" fill="var(--text-3)">' + g + '</text>');
        }
        [[LIFE_NAAQS, "India's limit", 'var(--std-over)'], [LIFE_WHO, 'WHO guideline', 'var(--std-who)']].forEach(function (s) {
            if (s[0] > ymax) return;
            o.push('<line x1="' + L + '" y1="' + y(s[0]) + '" x2="' + (W - R) + '" y2="' + y(s[0]) + '" stroke="' + s[2] +
                '" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.75"/>');
            o.push('<text x="' + (W - R + 6) + '" y="' + (y(s[0]) + 4) + '" font-size="10.5" fill="' + s[2] + '">' + s[1] + '</text>');
        });
        years.forEach(function (yr) {
            if (yr % 10 !== 0) return;
            o.push('<text x="' + x(yr) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="var(--text-3)">' + yr + '</text>');
        });

        var path = function (subset) {
            return subset.map(function (p, i) { return (i ? 'L' : 'M') + x(p[0]).toFixed(2) + ' ' + y(p[1]).toFixed(2); }).join(' ');
        };
        var beforeYou = pts.filter(function (p) { return p[0] <= born; });
        var yourYears = pts.filter(function (p) { return p[0] >= born; });

        // Your lifetime, shaded, so the span reads as a block of time.
        if (yourYears.length > 1) {
            o.push('<rect x="' + x(born).toFixed(2) + '" y="' + T + '" width="' + (x(yNow) - x(born)).toFixed(2) +
                '" height="' + ih + '" fill="var(--green-700)" opacity="0.06"/>');
        }
        if (beforeYou.length > 1) {
            o.push('<path d="' + path(beforeYou) + '" fill="none" stroke="var(--text-3)" stroke-width="1.5" opacity="0.45"/>');
        }
        o.push('<path d="' + path(yourYears) + '" fill="none" stroke="var(--green-700)" stroke-width="2.5"/>');

        var vBorn = vals[years.indexOf(born)];
        if (vBorn !== null && vBorn !== undefined) {
            o.push('<circle cx="' + x(born).toFixed(2) + '" cy="' + y(vBorn).toFixed(2) + '" r="5" fill="var(--green-700)" stroke="var(--bg)" stroke-width="2"/>');
            var anchor = x(born) > W - R - 90 ? 'end' : 'start';
            o.push('<text x="' + (x(born) + (anchor === 'end' ? -9 : 9)).toFixed(2) + '" y="' + (y(vBorn) - 9).toFixed(2) +
                '" font-size="11.5" fill="var(--ink)" text-anchor="' + anchor + '">born ' + born + '</text>');
        }

        wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Annual mean PM2.5 from ' +
            years[0] + ' to ' + years[years.length - 1] + ', with the years from ' + born + ' onward highlighted">' +
            o.join('') + '</svg>';
    }

    function updateMapMarkers() {
            if (!map || !mapMarkerLayer) return;
            try {
                mapMarkerLayer.clearLayers();
                mapMarkers = [];
                Object.entries(CITIES).forEach(([key, city]) => {
                    if (!city.lat || city.region === 'intl' || city.ext) return;
                    const data = aqiData[key];
                    const aqi = data?.aqi;
                    const color = aqi ? getAQITextColor(aqi) : 'var(--text-3)';
                    const label = aqi ? getAQILabel(aqi) : 'No data';
                    const pm25 = data?.pm25;
                    const pm10 = data?.pm10;
                    const cigPerDay = pm25 ? (pm25 / 22).toFixed(1) : null;
                    const popupHtml = `
                        <div style="min-width: 180px; font-family: var(--sans, system-ui);">
                            <strong style="font-size: 0.95rem;">${city.name}</strong>
                            <div style="display: flex; align-items: baseline; gap: 6px; margin-top: 4px;">
                                <span style="font-size: 1.6rem; font-weight: 700; color: ${color};">${aqi || '?'}</span>
                                <span style="color: ${color}; font-size: 0.78rem; font-weight: 600;">${label}</span>
                            </div>
                            ${pm25 ? `<div style="font-size: 0.75rem; color: #555;">PM2.5: <strong>${pm25}</strong> µg/m³ · ${getWHOMultiple(pm25)}× WHO</div>` : ''}
                            ${pm10 ? `<div style="font-size: 0.75rem; color: #555;">PM10: ${pm10} µg/m³</div>` : ''}
                            ${cigPerDay ? `<div style="font-size: 0.72rem; color: var(--red); margin-top: 4px;">≈ ${cigPerDay} cigarettes/day equivalent</div>` : ''}
                            ${data?.time ? `<div style="font-size: 0.65rem; color: #888; margin-top: 6px;">Updated: ${data.time}</div>` : ''}
                            <div style="display: flex; gap: 6px; margin-top: 8px;">
                                <button onclick="document.getElementById('hero-city-select').value='${key}';updateHeroCity('${key}');showPanel('dashboard');" style="flex: 1; padding: 4px 10px; background: var(--accent, #1B6B4A); color: var(--on-accent); border: 0; border-radius: 4px; font-size: 0.75rem; cursor: pointer;">View on dashboard</button>
                                <button onclick="generateAQICard('${key}')" style="padding: 4px 10px; background: #374151; color: #fff; border: 0; border-radius: 4px; font-size: 0.75rem; cursor: pointer;" title="Download shareable AQI card">Share</button>
                            </div>
                        </div>`;
                    const marker = L.circleMarker([city.lat, city.lon], {
                        radius: aqi ? Math.min(20, 8 + aqi/50) : 8,
                        fillColor: color, color: '#fff', weight: 2, fillOpacity: 0.85
                    }).addTo(mapMarkerLayer).bindPopup(popupHtml);
                    mapMarkers.push(marker);
                });
                // Refresh heatmap data if it's currently on
                if (mapHeatLayer && map.hasLayer(mapHeatLayer)) {
                    rebuildHeatLayer();
                }
                // Re-colour constituency/district choropleths with the new readings
                try { refreshOpenmapsOverlayColors(); } catch (e) {}
            } catch (e) {
                console.error('[JanVayu] Error updating map markers:', e);
            }
        }

    function buildHeatPoints() {
            const points = [];
            Object.entries(CITIES).forEach(([key, city]) => {
                if (!city.lat || city.region === 'intl' || city.ext) return;
                const aqi = aqiData[key]?.aqi;
                if (!aqi) return;
                // Intensity scaled so AQI 200 already gets meaningful weight at India-wide
                // zoom — the previous 0..1/500 scale washed out everything below "Severe".
                const intensity = Math.min(1, Math.max(0.25, aqi / 250));
                points.push([city.lat, city.lon, intensity]);
            });
            return points;
        }

    function rebuildHeatLayer() {
            if (!map) return;
            if (mapHeatLayer) { try { map.removeLayer(mapHeatLayer); } catch(e){} mapHeatLayer = null; }
            if (typeof L.heatLayer !== 'function') {
                console.warn('[JanVayu] leaflet.heat plugin not loaded yet — retrying in 400ms');
                setTimeout(rebuildHeatLayer, 400);
                return;
            }
            // Heat blobs need to be large at India-wide zoom or they disappear into
            // single pixels per city. Tuned for default zoom 5; the maxZoom bump keeps
            // them visible when the user zooms in.
            mapHeatLayer = L.heatLayer(buildHeatPoints(), {
                radius: 55,
                blur: 40,
                maxZoom: 9,
                minOpacity: 0.45,
                gradient: { 0.0: '#22C55E', 0.2: '#EAB308', 0.4: '#F97316', 0.6: '#EF4444', 0.8: '#7C3AED', 1.0: '#831843' }
            }).addTo(map);
        }

    function toggleMapLayer(name, on) {
            if (!map) return;
            if (name === 'markers') {
                if (on) { if (!map.hasLayer(mapMarkerLayer)) mapMarkerLayer.addTo(map); }
                else    { if (map.hasLayer(mapMarkerLayer)) map.removeLayer(mapMarkerLayer); }
            } else if (name === 'heatmap') {
                if (on) { rebuildHeatLayer(); }
                else if (mapHeatLayer) { try { map.removeLayer(mapHeatLayer); } catch(e){} mapHeatLayer = null; }
            } else if (name === 'villages') {
                toggleVillagesOverlay(on);
            } else if (OPENMAPS_OVERLAYS[name]) {
                toggleOpenmapsOverlay(name, on);
            }
        }

    // ── indianopenmaps overlays: constituencies, districts, pollution sources ──
    // Boundary geometry is vendored (simplified) in /data/openmaps/, refreshed
    // by scripts/fetch-openmaps.mjs. Assembly constituencies stream as vector
    // tiles from indianopenmaps.com because 4,000+ ACs are too heavy to vendor.
    const openmapsOverlayLayers = {};   // name → Leaflet layer while toggled on
    const openmapsJsonCache = {};
    async function fetchOpenmapsJson(file) {
        if (!openmapsJsonCache[file]) {
            openmapsJsonCache[file] = fetch(`/data/openmaps/${file}`)
                .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
                .catch(e => { delete openmapsJsonCache[file]; throw e; });
        }
        return openmapsJsonCache[file];
    }

    // Estimate AQI for a point from the live city readings already on the
    // dashboard (inverse-distance weighting over monitored cities). Returns
    // null when the nearest monitored city is too far to be meaningful.
    function estimateAQIAt(lat, lon, maxKm) {
        let num = 0, den = 0, nearest = null, nearestD2 = Infinity;
        Object.entries(CITIES).forEach(([key, city]) => {
            const aqi = aqiData[key]?.aqi;
            if (!aqi || !city.lat || city.region === 'intl' || city.ext) return;
            const dx = (lon - city.lon) * Math.cos(lat * Math.PI / 180), dy = lat - city.lat;
            const d2 = dx * dx + dy * dy;
            if (d2 < nearestD2) { nearestD2 = d2; nearest = { key, city, aqi }; }
            const w = 1 / (d2 + 1e-4);
            num += w * aqi; den += w;
        });
        if (!den || !nearest) return null;
        const nearestKm = Math.round(Math.sqrt(nearestD2) * 111);
        if (nearestKm > (maxKm || 200)) return null;
        return { aqi: Math.round(num / den), nearestName: nearest.city.name, nearestAqi: nearest.aqi, nearestKm };
    }

    function openmapsAqiChip(est) {
        if (!est) return '<div style="font-size:0.75rem; color:var(--text-3); margin-top:4px;">No monitor close enough for a live estimate.</div>';
        const color = getAQITextColor(est.aqi);
        return `<div style="display:flex; align-items:baseline; gap:6px; margin-top:4px;">
                    <span style="font-size:1.5rem; font-weight:700; color:${color};">${est.aqi}</span>
                    <span style="color:${color}; font-size:0.75rem; font-weight:600;">${getAQILabel(est.aqi)}</span>
                </div>
                <div style="font-size:0.7rem; color:var(--text-3);">Estimated from live monitors · nearest: ${est.nearestName} (AQI ${est.nearestAqi}, ~${est.nearestKm} km)</div>`;
    }

    const OPENMAPS_SOURCE_TYPES = {
        industrial: { label: 'Red/Orange-category industrial park', color: '#B91C1C' },
        coalmines:  { label: 'Coal mine',                           color: '#374151' },
        landfills:  { label: 'Landfill',                            color: '#A16207' },
        dumpsites:  { label: 'Dumpsite',                            color: '#CA8A04' },
        sez:        { label: 'Special Economic Zone',               color: '#7C3AED' },
    };

    const OPENMAPS_OVERLAYS = {
        constituencies: {
            async build() {
                const geo = await fetchOpenmapsJson('constituencies.json');
                return L.geoJSON(geo, {
                    attribution: 'Constituencies: LGD/Bharatmaps via <a href="https://indianopenmaps.com" target="_blank" rel="noopener">indianopenmaps.com</a>',
                    style: f => {
                        const est = estimateAQIAt(f.properties.cy, f.properties.cx);
                        return { weight: 0.7, color: '#6b7280', fillColor: est ? getAQIColor(est.aqi) : '#9CA3AF', fillOpacity: est ? 0.45 : 0.12 };
                    },
                    onEachFeature: (f, lyr) => {
                        const p = f.properties;
                        lyr.bindPopup(() => {
                            const est = estimateAQIAt(p.cy, p.cx);
                            return `<div style="min-width:200px;">
                                <strong style="font-size:0.95rem;">${p.pc}</strong>
                                <div style="font-size:0.75rem; color:#555;">Lok Sabha constituency · ${p.st}</div>
                                ${openmapsAqiChip(est)}
                                <div style="font-size:0.75rem; margin-top:8px;">This is the air your MP answers for.</div>
                                <div style="display:flex; gap:6px; margin-top:6px;">
                                    <button onclick="showPanel('accountability')" style="flex:1; padding:4px 8px; background:var(--accent,#1B6B4A); color: var(--on-accent); border:0; border-radius:4px; font-size:0.72rem; cursor:pointer;">Hold them accountable</button>
                                    <button onclick="showPanel('rti-assistant')" style="padding:4px 8px; background:#374151; color:#fff; border:0; border-radius:4px; font-size:0.72rem; cursor:pointer;">File an RTI</button>
                                </div></div>`;
                        }, { maxWidth: 260 });
                    }
                });
            }
        },
        districts: {
            async build() {
                const geo = await fetchOpenmapsJson('districts.json');
                return L.geoJSON(geo, {
                    attribution: 'Districts: LGD/Bharatmaps via <a href="https://indianopenmaps.com" target="_blank" rel="noopener">indianopenmaps.com</a>',
                    style: f => {
                        const est = estimateAQIAt(f.properties.cy, f.properties.cx);
                        return { weight: 0.6, color: '#6b7280', fillColor: est ? getAQIColor(est.aqi) : '#9CA3AF', fillOpacity: est ? 0.45 : 0.12 };
                    },
                    onEachFeature: (f, lyr) => {
                        const p = f.properties;
                        lyr.bindPopup(() => `<div style="min-width:190px;">
                                <strong style="font-size:0.95rem;">${p.dt}</strong>
                                <div style="font-size:0.75rem; color:#555;">District · ${p.st}</div>
                                ${openmapsAqiChip(estimateAQIAt(p.cy, p.cx))}
                                <div style="font-size:0.68rem; color:#888; margin-top:6px;">Most districts have no monitor at all. That gap is part of the story.</div>
                            </div>`, { maxWidth: 250 });
                    }
                });
            }
        },
        sources: {
            async build() {
                const data = await fetchOpenmapsJson('pollution-sources.json');
                const renderer = L.canvas({ padding: 0.3 });
                const group = L.layerGroup([], { attribution: 'Sources: SBM, GatiShakti, Coal-mines dataset (Harvard Dataverse) via <a href="https://indianopenmaps.com" target="_blank" rel="noopener">indianopenmaps.com</a>' });
                Object.entries(OPENMAPS_SOURCE_TYPES).forEach(([kind, cfg]) => {
                    (data.layers[kind] || []).forEach(pt => {
                        const detail =
                            kind === 'coalmines' ? `${pt.d ? pt.d + ' · ' : ''}${pt.s}${pt.mt ? '<br>' + pt.mt + ' MT coal/yr (2019-20)' : ''}${pt.o ? ' · ' + pt.o : ''}` :
                            kind === 'industrial' ? `${pt.d ? pt.d + ' · ' : ''}${pt.s}<br>CPCB pollution category: <strong style="color:${pt.c === 'red' ? '#B91C1C' : '#EA580C'}; text-transform:capitalize;">${pt.c}</strong>` :
                            `${pt.u ? pt.u + ' · ' : ''}${pt.s}`;
                        L.circleMarker([pt.lat, pt.lon], {
                            renderer, radius: kind === 'coalmines' || kind === 'industrial' ? 4 : 3,
                            fillColor: kind === 'industrial' && pt.c === 'orange' ? '#EA580C' : cfg.color,
                            color: '#fff', weight: 0.5, fillOpacity: 0.75
                        }).bindPopup(`<strong>${pt.n}</strong><div style="font-size:0.75rem; color:#555;">${cfg.label}</div><div style="font-size:0.75rem; color:#555;">${detail}</div>`)
                          .addTo(group);
                    });
                });
                return group;
            }
        },
        assembly: {
            async build() {
                await ensureVectorGrid();
                const grid = L.vectorGrid.protobuf('https://indianopenmaps.com/not-so-open/constituencies/assembly/lgd/{z}/{x}/{y}.pbf', {
                    rendererFactory: L.canvas.tile,
                    maxNativeZoom: 10,
                    interactive: true,
                    attribution: 'Assembly constituencies: LGD via <a href="https://indianopenmaps.com" target="_blank" rel="noopener">indianopenmaps.com</a>',
                    vectorTileLayerStyles: {
                        LGD_Assembly_Constituencies: { fill: true, fillOpacity: 0.03, fillColor: '#7C3AED', weight: 1, color: '#7C3AED', opacity: 0.7 },
                    },
                });
                grid.on('click', (e) => {
                    const p = e.layer && e.layer.properties;
                    if (!p || !map) return;
                    const est = estimateAQIAt(e.latlng.lat, e.latlng.lng);
                    L.popup({ maxWidth: 250 }).setLatLng(e.latlng).setContent(`<div style="min-width:190px;">
                            <strong style="font-size:0.95rem;">${p.ac_name || 'Assembly constituency'}</strong>
                            <div style="font-size:0.75rem; color:#555;">Vidhan Sabha constituency${p.dist_name ? ' · ' + p.dist_name : ''}${p.pc_name ? '<br>Lok Sabha seat: ' + p.pc_name : ''}</div>
                            ${openmapsAqiChip(est)}
                            <div style="font-size:0.75rem; margin-top:6px;">This is the air your MLA answers for. <a href="#" onclick="showPanel('accountability'); return false;">Hold them accountable →</a></div>
                        </div>`).openOn(map);
                });
                return grid;
            }
        },
    };

    // ── Village boundaries (LGD via indianopenmaps) ──────────────────────────
    // 584,615 village polygons cannot be held on the map (or in the repo) at
    // once, so this layer is viewport-driven: geometry is vendored as one
    // quantized TopoJSON per district in /data/villages/, and we load only the
    // districts whose bbox intersects the current view, above a zoom floor.
    // Built by scripts/build-villages.mjs.
    const VILLAGE_MIN_ZOOM = 9;      // below this the whole country would load
    const VILLAGE_MAX_DISTRICTS = 14; // guard against a huge pan at low zoom
    const VILLAGE_AQI_MAX_KM = 50;   // rural India is far from monitors: past
                                     // this, say so rather than invent a number
    // Annual mean PM2.5 (µg/m³) is a concentration, not an AQI index, so it
    // gets its own scale — banded on the WHO annual guideline (5) and its
    // interim targets, up to India's own annual NAAQS limit (40).
    // Bands are anchored on the WHO guideline (5) and India's annual NAAQS
    // limit (40), then split again above it: 57% of Indian villages fall in
    // 40-60, so a single band there would paint most of the country one flat
    // colour and hide the gradient people actually live along.
    const PM25_ANNUAL_BANDS = [
        { max: 5,        color: '#16A34A', label: 'Meets the WHO guideline' },
        { max: 15,       color: '#84CC16', label: 'WHO interim target 3' },
        { max: 25,       color: '#FACC15', label: 'WHO interim target 2' },
        { max: 40,       color: '#FB923C', label: "Within India's limit" },
        { max: 50,       color: '#F87171', label: "Above India's limit" },
        { max: 60,       color: '#DC2626', label: "Well above India's limit" },
        { max: Infinity, color: '#7F1D1D', label: 'Severe' },
    ];
    function pm25AnnualBand(v) {
        return PM25_ANNUAL_BANDS.find(b => v <= b.max) || PM25_ANNUAL_BANDS[PM25_ANNUAL_BANDS.length - 1];
    }

    // ── One map, every Indian boundary level ────────────────────────────
    // Wards lived in their own panel behind a city dropdown; villages were a
    // layer here. A user asking "how polluted is my place" had to know whether
    // their place was a ward or a village to find the right screen — our data
    // model leaking into the navigation, and the dropdown capped wards at 142
    // cities out of 3,675. These are PMTiles archives read by range request,
    // so the browser pulls only what is on screen: rendering Delhi NCR styles
    // 671 wards from 109 KB, against 224 KB for Delhi's ward file alone.
    const BOUNDARY_LEVELS = {
        state:       { label: 'State',        min: 3,  max: 7,  note: '36 states and union territories' },
        district:    { label: 'District',     min: 4,  max: 9,  note: '785 districts (zila)' },
        subdistrict: { label: 'Block/Tehsil', min: 6,  max: 11, note: '6,471 sub-districts (block, mandal or tehsil)' },
        panchayat:   { label: 'Panchayat',    min: 7,  max: 10, note: '319,287 gram panchayats' },
        village:     { label: 'Village',      min: 8,  max: 12, note: '584,615 villages' },
        ulb:         { label: 'City/ULB',     min: 6,  max: 12, note: '3,359 urban local bodies' },
        ward:        { label: 'Ward',         min: 9,  max: 13, note: '68,596 municipal wards' },
    };
    // All seven levels now carry every metric. Villages were the last gap and
    // were never a data gap — their tile archive is 267 MB and cannot ship, so
    // the numbers had nowhere to go until build-village-layers.py wrote them
    // into the per-district TopoJSON the village loader already fetches.
    const LANDCOVER_LEVELS = ['ward', 'subdistrict', 'panchayat', 'ulb', 'district', 'state', 'village'];
    const SEASON_LEVELS = LANDCOVER_LEVELS;
    const SEASON_KEYS = ['w', 's', 'r', 'o'];

    // What the polygons are coloured by. Air is the only metric every level
    // carries; the rest come from satellite passes, and the note below names
    // which levels have them rather than leaving the user with a grey map and
    // no explanation.
    const BOUNDARY_METRICS = {
        p: {
            label: 'Annual PM2.5', plain: 'annual PM2.5', unit: 'µg/m³', levels: null,
            band: (v) => pm25AnnualBand(v),
            ramp: 'blue is cleaner, red is dirtier',
        },
        h: {
            label: 'Surface heat', plain: 'surface heat', unit: '°C', levels: ['ward', 'ulb', 'subdistrict', 'district', 'state', 'panchayat', 'village'],
            band: (v) => HEAT_BANDS.find(x => v <= x.max) || HEAT_BANDS[HEAT_BANDS.length - 1],
            ramp: 'blue is cool ground, dark red is baking',
        },
        // Seasons share the annual bands on purpose: the same colour has to
        // mean the same µg/m³, or switching season would look like the air
        // changed when only the scale had. Winter reads redder and the monsoon
        // bluer, which is exactly the thing an annual mean hides.
        w: { label: 'Winter air', plain: 'winter air', unit: ' µg/m³', levels: SEASON_LEVELS, season: 'Dec–Feb',
             band: (v) => pm25AnnualBand(v), ramp: 'blue is cleaner, red is dirtier' },
        s: { label: 'Summer air', plain: 'summer air', unit: ' µg/m³', levels: SEASON_LEVELS, season: 'Mar–May',
             band: (v) => pm25AnnualBand(v), ramp: 'blue is cleaner, red is dirtier' },
        r: { label: 'Monsoon air', plain: 'monsoon air', unit: ' µg/m³', levels: SEASON_LEVELS, season: 'Jun–Sep',
             band: (v) => pm25AnnualBand(v), ramp: 'blue is cleaner, red is dirtier' },
        o: { label: 'Post-monsoon air', plain: 'post-monsoon air', unit: ' µg/m³', levels: SEASON_LEVELS, season: 'Oct–Nov',
             band: (v) => pm25AnnualBand(v), ramp: 'blue is cleaner, red is dirtier' },
        t: {
            label: 'Tree cover', plain: 'tree cover', unit: '%', levels: LANDCOVER_LEVELS,
            band: (v) => TREE_BANDS.find(x => v <= x.max) || TREE_BANDS[TREE_BANDS.length - 1],
            ramp: 'pale is treeless, deep green is forest',
        },
        g: {
            label: 'Green cover', plain: 'green cover', unit: '%', levels: LANDCOVER_LEVELS,
            band: (v) => GREEN_BANDS.find(b => v <= b.max) || GREEN_BANDS[GREEN_BANDS.length - 1],
            ramp: 'brown is bare, green is vegetated, and cropland counts as green',
        },
        // Not from the tiles: a ~40 km CAMS model calibrated against the 2024
        // satellite product and rebuilt monthly, joined by district code at
        // draw time. District only — a 40 km cell cannot resolve a ward, and
        // drawing it on one would invent detail the model does not have.
        y: {
            // The year is not hardcoded: the layer rebuilds itself monthly and
            // rolls into a new year on its own, so the label is filled in from
            // the data file once it loads.
            label: 'This year so far (modelled, ~40 km)', plain: 'this year so far, modelled',
            unit: ' µg/m³', levels: ['district'], join: 'district',
            band: (v) => pm25AnnualBand(v),
            ramp: 'blue is cleaner, red is dirtier; this is a coarse model, separate from the satellite layer',
        },
        b: {
            label: 'Built-up', plain: 'built-up land', unit: '%', levels: LANDCOVER_LEVELS,
            band: (x) => BUILT_BANDS.find(y => x <= y.max) || BUILT_BANDS[BUILT_BANDS.length - 1],
            ramp: 'pale is open ground, dark orange is dense',
        },
    };
    // Land-surface temperature, not air temperature: this is how hot the ground
    // itself gets under a clear pre-monsoon sky, which runs well above the
    // number on a weather forecast. Bands are set against that, not against
    // what a thermometer in the shade would read.
    const HEAT_BANDS = [
        { max: 30,  color: '#2563eb', label: 'Cool ground' },
        { max: 35,  color: '#38bdf8', label: 'Mild' },
        { max: 40,  color: '#fbbf24', label: 'Warm' },
        { max: 45,  color: '#f97316', label: 'Hot' },
        { max: 50,  color: '#dc2626', label: 'Very hot' },
        { max: 999, color: '#7f1d1d', label: 'Extreme surface heat' },
    ];
    // Eight bands, not five, and bunched at the top — because these now cover
    // rural India as well as wards, and rural India is almost uniformly
    // vegetated. Half of all gram panchayats are 97% or more "green", so a
    // ramp calibrated on wards (where the median is 42%) put two-thirds of the
    // countryside in one colour and drew a flat green sheet. The bands stay
    // absolute rather than per-level, so the same colour means the same
    // number whether you are looking at a ward or a block.
    // Tree canopy only — WorldCover class 10. This is the layer that answers
    // what people mean by "is there any greenery here", which green cover
    // could not: green counts cropland, so the median gram panchayat is 97%
    // green and 12% treed. Bands come from the national distribution across
    // all six levels, and no band holds more than about a quarter of any of
    // them, so the map separates everywhere rather than only in cities.
    const TREE_BANDS = [
        { max: 2,   color: '#efe9d9', label: 'Effectively treeless' },
        { max: 5,   color: '#d9d3ae', label: 'Almost no trees' },
        { max: 10,  color: '#bcd07a', label: 'Very few trees' },
        { max: 20,  color: '#94c356', label: 'Some tree cover' },
        { max: 35,  color: '#63a83c', label: 'Moderate tree cover' },
        { max: 50,  color: '#3d8b2f', label: 'Well treed' },
        { max: 70,  color: '#246b26', label: 'Heavily treed' },
        { max: 100, color: '#14401a', label: 'Forest' },
    ];
    const GREEN_BANDS = [
        { max: 10,  color: '#b45309', label: 'Almost bare' },
        { max: 30,  color: '#d97706', label: 'Very little green' },
        { max: 50,  color: '#fbbf24', label: 'Low green cover' },
        { max: 70,  color: '#bef264', label: 'Moderate green cover' },
        { max: 85,  color: '#84cc16', label: 'Mostly green' },
        { max: 93,  color: '#4ade80', label: 'Largely green' },
        { max: 97,  color: '#22c55e', label: 'Very green' },
        { max: 100, color: '#15803d', label: 'Almost entirely green' },
    ];
    const BUILT_BANDS = [
        { max: 1,   color: '#fef3c7', label: 'Essentially unbuilt' },
        { max: 3,   color: '#fde68a', label: 'Barely built up' },
        { max: 7,   color: '#fdba74', label: 'Lightly built up' },
        { max: 15,  color: '#fb923c', label: 'Partly built up' },
        { max: 30,  color: '#f97316', label: 'Substantially built up' },
        { max: 50,  color: '#ea580c', label: 'Half built up' },
        { max: 75,  color: '#c2410c', label: 'Densely built' },
        { max: 100, color: '#7c2d12', label: 'Almost entirely built' },
    ];

    let boundaryLayer = null;
    let boundaryLevel = '';
    let boundaryMetric = 'p';

    // Features seen at the current level, keyed so panning back and forth does
    // not count a ward twice. Capped because a slow pan across the country at
    // panchayat level would otherwise accumulate 300,000 objects.
    const boundaryFeatures = new Map();
    const BOUNDARY_FEATURE_CAP = 20000;

    function rememberBoundaryFeature(p) {
        if (boundaryFeatures.size >= BOUNDARY_FEATURE_CAP) return;
        const id = `${p.c || ''}|${p.n || ''}|${p.u || ''}`;
        if (!boundaryFeatures.has(id)) boundaryFeatures.set(id, p);
    }

    function boundaryNote(msg) {
        const el = document.getElementById('map-boundary-note');
        if (el) el.textContent = msg || '';
    }

    // The current-year layer is the one metric that is not baked into the
    // tiles. It is a ~40 km model calibrated to the satellite product, rebuilt
    // monthly, so it ships as a small JSON keyed by district code and is joined
    // at draw time. Fetched only when someone actually selects it.
    let currentYearAir = null, currentYearPromise = null;
    function loadCurrentYearAir() {
        if (currentYearAir) return Promise.resolve(currentYearAir);
        if (!currentYearPromise) {
            currentYearPromise = fetch('/data/current-year-air.json')
                .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
                .then(j => { currentYearAir = j; nameCurrentYear(j); return j; })
                .catch(e => { currentYearPromise = null; throw e; });
        }
        return currentYearPromise;
    }

    // Put the real year on the metric and in the menu, from the data rather
    // than from a constant in this file. The monthly rebuild rolls into a new
    // year by itself; a hardcoded "2026" would quietly go wrong next January.
    function nameCurrentYear(j) {
        const year = j && j._meta && j._meta.year;
        if (!year) return;
        BOUNDARY_METRICS.y.label = year + ' so far (modelled, ~40 km)';
        BOUNDARY_METRICS.y.plain = year + ' so far, modelled';
        const opt = document.querySelector('#map-boundary-metric option[value="y"]');
        if (opt) opt.textContent = 'Colour: ' + year + ' so far';
    }

    // One place that answers "what is this feature's value for this metric",
    // so the tile path, the village path and the popup cannot disagree.
    function metricValue(props, key) {
        if (!props) return null;
        const m = BOUNDARY_METRICS[key];
        if (m && m.join) {
            if (!currentYearAir) return null;
            const rec = currentYearAir.districts && currentYearAir.districts[String(props.c)];
            return rec && typeof rec.v === 'number' ? rec.v : null;
        }
        return typeof props[key] === 'number' ? props[key] : null;
    }

    // Everything a boundary knows about itself, in one place. Villages arrive
    // through a different loader from the other six levels but carry the same
    // nine numbers, and when this markup lived inside the tile layer's click
    // handler the village popup was a separate, shorter copy that fell behind
    // every time a metric was added. One function, one answer.
    function boundaryPopupBody(p) {
        const v = typeof p.p === 'number' ? p.p : null;
        return (v == null
            ? 'No annual estimate for this area.'
            : `<strong>${v} µg/m³</strong>: annual average PM2.5, 2024.<br>` +
              `<span style="color:var(--text-3)">${pm25AnnualBand(v).label}. ` +
              `India's annual limit is 40; the WHO guideline is 5. ` +
              `A yearly average, not today's air.</span>`)
            + boundaryExtrasHtml(p);
    }

    // The season line and the land-cover block, shared by the tile popup and
    // the village popup. Villages keep their own headline — a big number and
    // the WHO multiple — so only the part below it is common.
    // "January–July" rather than "to end of month 7". The layer is rebuilt on
    // the 3rd of each month, so this window moves on its own.
    function currentYearWindow(meta) {
        const months = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December'];
        const m = meta && meta.through_month;
        if (!m || m < 1 || m > 12) return '';
        return m === 1 ? 'January' : 'January–' + months[m - 1];
    }

    function boundaryExtrasHtml(p) {
        // Every metric this feature carries, not only the one being coloured —
        // someone who clicked a ward to check its air should not have to
        // change the dropdown to learn how green it is. The seasonal cycle is
        // the point of having seasons at all, so it gets its own line rather
        // than four entries in the metric list.
        const seasons = SEASON_KEYS.filter(k => typeof p[k] === 'number');
        const seasonLine = seasons.length >= 2
            ? `<div style="margin-top:.4rem;padding-top:.35rem;border-top:1px solid var(--border)">` +
              `<span style="color:var(--text-3);font-size:.72rem">Through the year (µg/m³)</span><br>` +
              seasons.map(k => {
                  const m = BOUNDARY_METRICS[k];
                  const peak = p[k] === Math.max(...seasons.map(j => p[j]));
                  return `${m.label.replace(' air', '')} <strong${peak ? ' style="color:var(--ink-red)"' : ''}>${p[k]}</strong>`;
              }).join(' · ') + `</div>`
            : '';
        // The current-year figure is a different instrument on a different
        // scale, so it gets its own line and its own words rather than sitting
        // in the list as if it were another satellite measure.
        const cur = metricValue(p, 'y');
        const meta = currentYearAir && currentYearAir._meta;
        const curLine = cur == null ? '' :
            `<div style="margin-top:.4rem;padding-top:.35rem;border-top:1px solid var(--border)">` +
            `<span style="color:var(--text-3);font-size:.72rem">This year so far` +
            `${meta ? ` (${meta.year}, ${currentYearWindow(meta)})` : ''}</span><br>` +
            `<strong>${cur} µg/m³</strong> <span style="color:var(--text-3)">Modelled at ~40 km and ` +
            `calibrated to the satellite series, so it is district-scale and not a like-for-like ` +
            `reading of the ${meta ? 'annual' : ''} figure above.</span></div>`;
        const extras = ['h', 't', 'g', 'b'].filter(k => typeof p[k] === 'number');
        const land = extras.map(k => {
            const m = BOUNDARY_METRICS[k];
            return `${m.label}: <strong>${p[k]}${m.unit}</strong> <span style="color:var(--text-3)">(${m.band(p[k]).label.toLowerCase()})</span>`;
        }).join('<br>');
        const credit = [
            extras.indexOf('h') !== -1 ? 'Landsat 8/9 surface temperature, pre-monsoon mean' : '',
            // Spell out what "green" counts. In a ward it is mostly parks and
            // scrub; in a gram panchayat it is mostly farmland, and a reader
            // seeing "97%" would otherwise picture forest.
            extras.some(k => k === 't' || k === 'g' || k === 'b')
                ? 'ESA WorldCover 2021, 10 m. Green counts trees, shrub, grass, cropland and wetland; tree cover is canopy only' : '',
        ].filter(Boolean).join(' · ');
        return curLine + seasonLine
            + (land ? `<div style="margin-top:.4rem;padding-top:.35rem;border-top:1px solid var(--border)">${land}` +
                      `<div style="color:var(--text-3);font-size:.7rem;margin-top:.2rem">${credit}</div></div>` : '');
    }

    function boundaryDescribe(level) {
        const c = BOUNDARY_LEVELS[level];
        if (!c) return '';
        if (map && map.getZoom() < c.min) return `${c.note}. Zoom in to zoom level ${c.min} or higher to see them.`;
        const m = BOUNDARY_METRICS[boundaryMetric] || BOUNDARY_METRICS.p;
        if (!m.levels || m.levels.indexOf(level) !== -1) {
            return `${c.note}. Coloured by ${m.plain || m.label.toLowerCase()}: ${m.ramp}. Tap one for its figures.`;
        }
        // Name the levels that do have it, rather than a hardcoded "wards
        // only" that went stale the moment blocks and panchayats were added.
        const where = m.levels.map(k => (BOUNDARY_LEVELS[k] || {}).label || k).join(', ');
        return `${c.note}. ${m.label} is measured for ${where} so far, so these are coloured by annual PM2.5. ` +
               `Switch the level to see it.`;
    }

    // ── Relationship: any two metrics, at whatever level is showing ─────
    // This replaces the ward panel's correlation view, which could only ever
    // compare the active layer against built-up, inside one of 142 cities.
    // Here it is any pair of the nine metrics at any of seven levels.
    //
    // The honest limit, stated in the caption rather than hidden: it covers
    // the areas whose tiles the browser has loaded at this level, not all
    // 68,596 wards. A whole-country figure would need a precomputed stats
    // file; this is what the map can answer truthfully by itself.
    let boundaryCorrChart = null;

    function pearson(pts) {
        const n = pts.length;
        if (n < 5) return null;
        const mx = pts.reduce((s, q) => s + q.x, 0) / n;
        const my = pts.reduce((s, q) => s + q.y, 0) / n;
        let sxy = 0, sxx = 0, syy = 0;
        pts.forEach(q => { const dx = q.x - mx, dy = q.y - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; });
        return (sxx && syy) ? sxy / Math.sqrt(sxx * syy) : 0;
    }

    window.renderBoundaryCorrelation = async function renderBoundaryCorrelation() {
        const card = document.getElementById('map-corr-card');
        const canvas = document.getElementById('map-corr-chart');
        const note = document.getElementById('map-corr-note');
        if (!card || !canvas || !note) return;
        const xKey = (document.getElementById('map-corr-x') || {}).value || 'b';
        const yKey = (document.getElementById('map-corr-y') || {}).value || 'h';
        const mx = BOUNDARY_METRICS[xKey], my = BOUNDARY_METRICS[yKey];
        if (!mx || !my) return;

        if (!boundaryLevel) {
            note.textContent = 'Pick a level from Boundaries first. This compares the areas on the map.';
            canvas.style.display = 'none';
            return;
        }
        if (xKey === yKey) {
            note.textContent = 'Pick two different measures.';
            canvas.style.display = 'none';
            return;
        }
        const pts = [];
        boundaryFeatures.forEach(p => {
            const x = p[xKey], y = p[yKey];
            if (typeof x === 'number' && typeof y === 'number') {
                pts.push({ x, y, name: p.n || p.u || 'area' });
            }
        });
        const r = pearson(pts);
        if (r == null) {
            canvas.style.display = 'none';
            note.textContent = pts.length
                ? `Only ${pts.length} area${pts.length === 1 ? '' : 's'} loaded with both measures. Zoom to a town or city and try again.`
                : `No area on screen has both ${mx.label.toLowerCase()} and ${my.label.toLowerCase()}. ` +
                  `Zoom in until the boundaries draw, or pick measures this level carries.`;
            return;
        }
        canvas.style.display = '';
        const strength = Math.abs(r) < 0.15 ? 'barely any pattern' :
                         Math.abs(r) < 0.35 ? 'a weak pattern' :
                         Math.abs(r) < 0.6 ? 'a clear pattern' : 'a strong pattern';
        const lvl = ((BOUNDARY_LEVELS[boundaryLevel] || {}).label || boundaryLevel).toLowerCase();
        const plural = lvl.endsWith('s') ? lvl : lvl + 's';

        // The headline is the finding in ordinary words. An r on its own tells
        // a reader who already knows what r is something they could have
        // guessed from the shape of the dots; it tells everyone else nothing.
        const xl = mx.plain || mx.label.toLowerCase(), yl = my.plain || my.label.toLowerCase();
        const lead = Math.abs(r) < 0.15
            ? `Across these ${plural}, ${yl} and ${xl} do not really move together.`
            : `Where ${xl} is higher, ${yl} tends to be ${r < 0 ? 'lower' : 'higher'}.`;

        // Then make it concrete: top fifth against bottom fifth, in the units
        // people actually feel, rather than asking anyone to read a coefficient.
        const sorted = pts.slice().sort((a, b) => a.x - b.x);
        const cut = Math.max(1, Math.floor(sorted.length / 5));
        const mean = (arr) => arr.reduce((s, q) => s + q.y, 0) / arr.length;
        const lowMean = mean(sorted.slice(0, cut));
        const highMean = mean(sorted.slice(-cut));
        const gap = Math.abs(highMean - lowMean);
        const dp = my.unit === '%' ? 0 : 1;
        const concrete = Math.abs(r) < 0.15 ? '' :
            `The fifth with the <em>least</em> ${escapeHtml(xl)} average <strong>${lowMean.toFixed(dp)}${my.unit}</strong>; ` +
            `the fifth with the <em>most</em> average <strong>${highMean.toFixed(dp)}${my.unit}</strong> ` +
            `a difference of <strong>${gap.toFixed(dp)}${my.unit}</strong>. `;

        note.innerHTML =
            `<strong style="font-size:0.86rem">${escapeHtml(lead)}</strong><br>` +
            `<span>${concrete}Based on the ` +
            `<strong>${pts.length.toLocaleString('en-IN')}</strong> ${escapeHtml(plural)} drawn on the map right now. ` +
            `zoom or pan somewhere else and press Compare again to ask about a different place.</span>` +
            `<br><span style="color:var(--text-3)">Each dot is one ${escapeHtml(lvl)}: left to right is ${escapeHtml(xl)}, ` +
            `bottom to top is ${escapeHtml(yl)}. Statisticians would call this ${strength} ` +
            `(r&nbsp;=&nbsp;${r.toFixed(2)}). Places differ in many ways at once, so this shows the two ` +
            `move together, which does not mean one causes the other.</span>`;

        try { await ensureChartJs(); } catch (e) { canvas.style.display = 'none'; return; }
        if (boundaryCorrChart) { try { boundaryCorrChart.destroy(); } catch (e) {} boundaryCorrChart = null; }
        boundaryCorrChart = new Chart(canvas.getContext('2d'), {
            type: 'scatter',
            data: { datasets: [{ data: pts.slice(0, 4000), backgroundColor: 'rgba(22,163,74,0.45)', pointRadius: 2.5, pointHoverRadius: 5 }] },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: c => `${c.raw.name}: ${c.raw.x}${mx.unit}, ${c.raw.y}${my.unit}` } },
                },
                scales: {
                    x: { title: { display: true, text: `${mx.label} (${mx.unit})`, font: { size: 10 } }, ticks: { font: { size: 9 } } },
                    y: { title: { display: true, text: `${my.label} (${my.unit})`, font: { size: 10 } }, ticks: { font: { size: 9 } } },
                },
            },
        });
    };

    // Re-colouring means re-styling every feature, and VectorGrid resolves
    // styles when a tile is parsed — so the layer is rebuilt. Tiles are
    // already in the browser's HTTP cache, so this is not a refetch.
    window.setBoundaryMetric = function setBoundaryMetric(metric) {
        boundaryMetric = BOUNDARY_METRICS[metric] ? metric : 'p';
        // Season and colour are two ways of setting the same thing, so picking
        // a non-air colour has to clear the season rather than leave the two
        // controls disagreeing about what is on screen.
        if (boundaryMetric !== 'p') {
            const sel = document.getElementById('map-boundary-season');
            if (sel) sel.value = '';
        }
        // Metrics that join an external file have to have it in hand before the
        // layer draws, or the first paint is a grey map that silently corrects
        // itself on the next pan.
        const m = BOUNDARY_METRICS[boundaryMetric];
        if (m && m.join) {
            boundaryNote('Loading this year\u2019s figures\u2026');
            loadCurrentYearAir()
                // setBoundaryLevel writes its own note last, but only if a
                // level is showing. With none picked, the "loading" line would
                // otherwise sit there for good.
                .then(() => { boundaryLevel ? window.setBoundaryLevel(boundaryLevel) : boundaryNote(''); })
                .catch(() => {
                    boundaryMetric = 'p';
                    const sel = document.getElementById('map-boundary-metric');
                    if (sel) sel.value = 'p';
                    boundaryNote('This year\u2019s figures could not be loaded \u2014 showing annual PM2.5.');
                    if (boundaryLevel) window.setBoundaryLevel(boundaryLevel);
                });
            return;
        }
        if (boundaryLevel) window.setBoundaryLevel(boundaryLevel);
    };

    window.setBoundarySeason = function setBoundarySeason(season) {
        boundaryMetric = SEASON_KEYS.indexOf(season) !== -1 ? season : 'p';
        const sel = document.getElementById('map-boundary-metric');
        if (sel) sel.value = 'p';       // a season is still the air layer
        if (boundaryLevel) window.setBoundaryLevel(boundaryLevel);
    };

    window.setBoundaryLevel = async function setBoundaryLevel(level) {
        try { await ensureLeaflet(); } catch (e) { boundaryNote('Map library could not load.'); return; }
        if (!map) return;
        if (level) {
            try { await ensurePMTiles(); }
            catch (e) { boundaryNote('Boundary tile reader could not load. Try again in a moment.'); return; }
        }
        if (boundaryLayer) { try { map.removeLayer(boundaryLayer); } catch (e) {} boundaryLayer = null; }
        // Mixing wards and districts in one scatter would be meaningless, so
        // the cache resets whenever the level does. Changing only the colour
        // keeps it — the same features are being restyled.
        if (level !== boundaryLevel) boundaryFeatures.clear();
        boundaryLevel = level || '';
        if (!boundaryLevel) {
            try { toggleVillagesOverlay(false); } catch (e) {}
            boundaryNote('');
            return;
        }

        const cfg = BOUNDARY_LEVELS[boundaryLevel];

        // Villages stay on the older per-district TopoJSON path. Their tile
        // archive is 267 MB and GitHub refuses any file over 100 MB, so it
        // cannot ship the way the other six do. Same selector, same place in
        // the hierarchy for the user, and since v26.6.153 the same nine
        // metrics too — different loader underneath, until the archives move
        // to a release and this special case goes away.
        if (boundaryLevel === 'village') {
            try { toggleVillagesOverlay(true); } catch (e) {}
            try { restyleVillages(); } catch (e) {}
            boundaryNote(boundaryDescribe('village'));
            return;
        }
        try { toggleVillagesOverlay(false); } catch (e) {}

        if (!cfg || typeof L.vectorGrid.pmtiles !== 'function') {
            boundaryNote('Boundary tiles are unavailable.');
            return;
        }
        const metric = BOUNDARY_METRICS[boundaryMetric] || BOUNDARY_METRICS.p;
        const metricHere = !metric.levels || metric.levels.indexOf(boundaryLevel) !== -1;
        const key = metricHere ? boundaryMetric : 'p';
        const active = BOUNDARY_METRICS[key];
        const styleFor = (props) => {
            // Every feature the layer draws passes through here, which is the
            // only place the browser sees a boundary's full property set —
            // the tile decoder inside VectorGrid is private, so there is no
            // second way to read them in bulk. The relationship card below
            // the map reads this cache.
            if (props) rememberBoundaryFeature(props);
            const v = metricValue(props, key);
            return {
                fill: true,
                fillColor: v == null ? '#cbd5e1' : active.band(v).color,
                fillOpacity: v == null ? 0.25 : 0.6,
                color: '#ffffff', weight: 0.4, opacity: 0.55,
            };
        };
        boundaryLayer = L.vectorGrid.pmtiles(`/data/tiles/${boundaryLevel}.pmtiles`, {
            rendererFactory: L.canvas.tile,
            interactive: true,
            minZoom: cfg.min,
            maxNativeZoom: cfg.max,
            vectorTileLayerStyles: { [boundaryLevel]: styleFor },
            getFeatureId: (f) => f.properties && (f.properties.c || f.properties.n),
        });
        boundaryLayer.on('click', (e) => {
            const p = (e.layer && e.layer.properties) || {};
            const where = [p.n || 'Unnamed', p.u ? `(${p.u})` : ''].filter(Boolean).join(' ');
            const body = boundaryPopupBody(p);
            L.popup({ maxWidth: 280 })
                .setLatLng(e.latlng)
                .setContent(`<div style="font-size:.85rem"><strong>${escapeHtml(where)}</strong>` +
                            `<div style="color:var(--text-3);font-size:.75rem;margin-bottom:.35rem">${cfg.label}</div>${body}</div>`)
                .openOn(map);
            L.DomEvent.stop(e);
        });
        boundaryLayer.addTo(map);
        boundaryNote(boundaryDescribe(boundaryLevel));
        map.off('zoomend.boundary').on('zoomend.boundary', () => {
            if (!boundaryLevel) return;
            boundaryNote(boundaryDescribe(boundaryLevel));
        });
    };

    let villageGroup = null;
    // One shared canvas for every district. Leaflet canvases do their own
    // hit-testing and don't let clicks fall through to a canvas underneath, so
    // a renderer per district would make all but the topmost one unclickable.
    let villageRenderer = null;
    let villageIndex = null;
    let villageIndexPromise = null;
    let _topojsonPromise = null;
    const villageDistrictCache = {};
    const villageOnMap = new Set();
    let villageNoteControl = null;

    function ensureTopojson() {
        if (window.topojson && window.topojson.feature) return Promise.resolve();
        if (!_topojsonPromise) {
            _topojsonPromise = new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = '/assets/vendor/topojson-client.min.js';
                s.async = true;
                s.onload = resolve;
                s.onerror = (e) => { _topojsonPromise = null; reject(e); };
                document.head.appendChild(s);
            });
        }
        return _topojsonPromise;
    }

    function loadVillageIndex() {
        if (villageIndex) return Promise.resolve(villageIndex);
        if (!villageIndexPromise) {
            villageIndexPromise = fetch('/data/villages/_index.json')
                .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
                .then(j => { villageIndex = j; return j; })
                .catch(e => { villageIndexPromise = null; throw e; });
        }
        return villageIndexPromise;
    }

    function loadVillageDistrict(id) {
        if (!villageDistrictCache[id]) {
            // .json, not .topojson: Netlify keys compression off content-type,
            // and an unknown extension is served as uncompressed
            // application/octet-stream — 1.4 MB instead of ~350 KB brotli'd.
            villageDistrictCache[id] = fetch(`/data/villages/${id}.json`)
                .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
                .then(topo => {
                    const key = Object.keys(topo.objects)[0];
                    return topojson.feature(topo, topo.objects[key]);
                })
                .catch(e => { delete villageDistrictCache[id]; throw e; });
        }
        return villageDistrictCache[id];
    }

    // Which property the village fill reads. Villages carry all nine metrics
    // since v26.6.153; before that this was hardcoded to 'p'.
    function villageMetricKey() {
        const m = BOUNDARY_METRICS[boundaryMetric];
        if (!m) return 'p';
        return (!m.levels || m.levels.indexOf('village') !== -1) ? boundaryMetric : 'p';
    }

    let villageLegend = null;
    function villageLegendControl() {
        const ctl = L.control({ position: 'bottomright' });
        ctl.onAdd = function () {
            const d = L.DomUtil.create('div');
            d.id = 'village-legend';
            d.style.cssText = 'background:rgba(255,255,255,0.93);border:1px solid #d1d5db;border-radius:8px;padding:6px 9px;font-size:0.68rem;line-height:1.7;color:var(--ink-slate);box-shadow:0 2px 8px rgba(0,0,0,0.12);max-width:210px;';
            d.innerHTML = villageLegendHtml();
            return d;
        };
        return ctl;
    }

    // Bands are objects with {max, color, label}; PM2.5's last band runs to
    // Infinity and the rest stop at 100, so the range text has to handle both.
    function villageLegendHtml() {
        const key = villageMetricKey();
        const yr = (villageIndex && villageIndex._meta && villageIndex._meta.pm25Year) || 2024;
        const BANDS = { p: PM25_ANNUAL_BANDS, w: PM25_ANNUAL_BANDS, s: PM25_ANNUAL_BANDS,
                        r: PM25_ANNUAL_BANDS, o: PM25_ANNUAL_BANDS,
                        h: HEAT_BANDS, t: TREE_BANDS, g: GREEN_BANDS, b: BUILT_BANDS };
        const bands = BANDS[key] || PM25_ANNUAL_BANDS;
        const m = BOUNDARY_METRICS[key] || BOUNDARY_METRICS.p;
        const unit = key === 'p' || SEASON_KEYS.indexOf(key) !== -1 ? ' µg/m³' : (m.unit === '%' ? '%' : m.unit);
        const heading = key === 'p' ? `Annual PM2.5 · ${yr}`
            : m.season ? `${m.label} · ${m.season} ${yr}`
            : m.label;
        const foot = key === 'p' || SEASON_KEYS.indexOf(key) !== -1
            ? 'Satellite-derived average, not today\'s air. WHO guideline 5, India\'s limit 40.'
            : key === 'h' ? 'Land-surface temperature under a clear pre-monsoon sky, hotter than the air in the shade.'
            : 'ESA WorldCover 2021, 10 m. Green counts cropland; tree cover is canopy only.';
        return `<strong style="font-size:0.66rem;text-transform:uppercase;letter-spacing:0.04em;">${heading}</strong><br>` +
            bands.map((b, i) => {
                const lo = i === 0 ? 0 : bands[i - 1].max;
                const range = (b.max === Infinity || b.max === 999) ? `${lo}+` : `${lo}–${b.max}`;
                return `<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${b.color};margin-right:5px;"></span>${range}${unit}`;
            }).join('<br>') +
            `<div style="margin-top:5px;font-size:0.63rem;color:var(--ink-slate);line-height:1.45;">${foot}</div>`;
    }

    function villageNote(text) {
        if (!map) return;
        if (!villageNoteControl) {
            villageNoteControl = L.control({ position: 'bottomleft' });
            villageNoteControl.onAdd = function () {
                const d = L.DomUtil.create('div');
                d.id = 'village-note';
                d.style.cssText = 'background:rgba(255,255,255,0.92);border:1px solid #d1d5db;border-radius:8px;padding:5px 9px;font-size:0.68rem;color:var(--ink-slate);box-shadow:0 2px 8px rgba(0,0,0,0.12);max-width:230px;';
                return d;
            };
            villageNoteControl.addTo(map);
        }
        const el = document.getElementById('village-note');
        if (el) el.innerHTML = text;
    }

    async function refreshVillages() {
        if (!villageGroup || !map) return;
        const z = map.getZoom();
        if (z < VILLAGE_MIN_ZOOM) {
            villageGroup.clearLayers();
            villageOnMap.clear();
            villageNote(`Zoom in to see village boundaries (zoom ${VILLAGE_MIN_ZOOM}+).`);
            return;
        }
        let idx;
        try { idx = await loadVillageIndex(); } catch (e) { villageNote('Could not load the village index.'); return; }
        const b = map.getBounds();
        const hits = Object.keys(idx).filter(id => {
            if (id.charAt(0) === '_') return false;   // _meta, not a district
            const bb = idx[id] && idx[id].b;          // [minLon, minLat, maxLon, maxLat]
            if (!bb) return false;
            return bb[0] <= b.getEast() && bb[2] >= b.getWest() &&
                   bb[1] <= b.getNorth() && bb[3] >= b.getSouth();
        });
        if (hits.length > VILLAGE_MAX_DISTRICTS) {
            villageNote(`${hits.length} districts in view. Zoom in a little to load village boundaries.`);
            return;
        }
        // Drop districts that have panned out of view, so the layer stays light.
        villageOnMap.forEach(id => {
            if (!hits.includes(id)) {
                const lyr = villageDistrictCache[id + '__layer'];
                if (lyr) { try { villageGroup.removeLayer(lyr); } catch (e) {} delete villageDistrictCache[id + '__layer']; }
                villageOnMap.delete(id);
            }
        });
        const pending = hits.filter(id => !villageOnMap.has(id));
        if (!pending.length) {
            if (villageOnMap.size) villageNote(`Village boundaries · ${villageOnMap.size} district${villageOnMap.size > 1 ? 's' : ''} loaded`);
            return;
        }
        villageNote(`Loading villages for ${pending.length} district${pending.length > 1 ? 's' : ''}…`);
        try { await ensureTopojson(); } catch (e) { villageNote('Could not load the map decoder.'); return; }
        await Promise.all(pending.map(async (id) => {
            if (villageOnMap.has(id)) return;
            villageOnMap.add(id);   // claim before await, so a fast pan can't double-add
            try {
                const geo = await loadVillageDistrict(id);
                if (!villageGroup || !villageOnMap.has(id)) return;
                const lyr = L.geoJSON(geo, {
                    renderer: villageRenderer || (villageRenderer = L.canvas({ padding: 0.3 })),
                    attribution: 'Village boundaries: LGD via <a href="https://indianopenmaps.com" target="_blank" rel="noopener">indianopenmaps.com</a> · Annual PM2.5: <a href="https://registry.opendata.aws/surface-pm2-5-v6gl/" target="_blank" rel="noopener">SatPM2.5 V6GL03</a> (ACAG, WashU)',
                    // Coloured by whatever the Colour menu is on, from values
                    // baked into this district's TopoJSON. The live estimate
                    // stays out of the fill: it comes from city monitors and
                    // is usually absent out here.
                    style: (f) => {
                        // Same as the tile levels: this is where the browser
                        // sees each feature's full property set, so it is
                        // where the Compare card below the map gets its data.
                        if (f.properties) rememberBoundaryFeature(f.properties);
                        const key = villageMetricKey();
                        const active = BOUNDARY_METRICS[key] || BOUNDARY_METRICS.p;
                        const v = f.properties && f.properties[key];
                        if (typeof v !== 'number') {
                            return { weight: 0.5, color: '#0F766E', opacity: 0.75, fill: true, fillColor: '#14B8A6', fillOpacity: 0.06 };
                        }
                        return { weight: 0.4, color: '#334155', opacity: 0.55, fill: true, fillColor: active.band(v).color, fillOpacity: 0.62 };
                    },
                    onEachFeature: (f, l) => {
                        const p = f.properties || {};
                        l.on('click', (e) => {
                            const c = e.latlng;
                            const est = estimateAQIAt(c.lat, c.lng, VILLAGE_AQI_MAX_KM);
                            const yr = (villageIndex && villageIndex._meta && villageIndex._meta.pm25Year) || 2024;
                            let annual = '<div style="font-size:0.75rem; color:#888; margin-top:6px;">No annual estimate for this village.</div>';
                            if (typeof p.p === 'number') {
                                const b = pm25AnnualBand(p.p);
                                annual = `<div style="margin-top:6px;">
                                    <div style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.04em; color:#666;">Annual average · ${yr}</div>
                                    <div style="display:flex; align-items:baseline; gap:6px;">
                                        <span style="font-size:1.5rem; font-weight:700; color:${b.color};">${p.p}</span>
                                        <span style="font-size:0.75rem; color:#555;">µg/m³ · ${b.label}</span>
                                    </div>
                                    <div style="font-size:0.7rem; color:#777;">${(p.p / 5).toFixed(0)}× the WHO guideline of 5 · India's limit is 40</div>
                                </div>`;
                            }
                            L.popup({ maxWidth: 280 }).setLatLng(c).setContent(`<div style="min-width:210px;">
                                <strong style="font-size:0.95rem;">${p.n || 'Village'}</strong>
                                <div style="font-size:0.75rem; color:#555;">Village${p.d ? ' · ' + p.d : ''}${p.st ? ', ' + p.st : ''}</div>
                                ${annual}
                                ${boundaryExtrasHtml(p)}
                                <div style="border-top:1px solid #e5e7eb; margin-top:8px; padding-top:6px;">
                                    <div style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.04em; color:#666;">Right now</div>
                                    ${openmapsAqiChip(est)}
                                </div>
                                <div style="font-size:0.7rem; color:#777; margin-top:8px;">Two different things: the annual figure is satellite-derived for this village (~1 km); "right now" is inferred from the nearest city monitor, not measured here. A ~1 km satellite estimate also smooths hyperlocal sources, so a kiln or smelter next door won't show up in it.</div>
                            </div>`).openOn(map);
                        });
                    },
                });
                villageDistrictCache[id + '__layer'] = lyr;
                villageGroup.addLayer(lyr);
            } catch (e) {
                villageOnMap.delete(id);
            }
        }));
        villageNote(villageOnMap.size
            ? `Village boundaries · ${villageOnMap.size} district${villageOnMap.size > 1 ? 's' : ''} loaded`
            : 'No village data for this area.');
    }

    function toggleVillagesOverlay(on) {
        if (!map) return;
        if (!on) {
            if (villageGroup) { try { map.removeLayer(villageGroup); } catch (e) {} villageGroup = null; }
            villageRenderer = null;
            villageOnMap.clear();
            Object.keys(villageDistrictCache).forEach(k => { if (k.endsWith('__layer')) delete villageDistrictCache[k]; });
            map.off('moveend zoomend', refreshVillages);
            if (villageNoteControl) { try { map.removeControl(villageNoteControl); } catch (e) {} villageNoteControl = null; }
            if (villageLegend) { try { map.removeControl(villageLegend); } catch (e) {} villageLegend = null; }
            return;
        }
        if (villageGroup) return;
        villageGroup = L.layerGroup().addTo(map);
        map.on('moveend zoomend', refreshVillages);
        if (!villageLegend) { villageLegend = villageLegendControl(); villageLegend.addTo(map); }
        refreshVillages();
    }

    // Changing the Colour menu while villages are showing. The districts on
    // screen are already loaded and their properties already hold every
    // metric, so this is a restyle, not a refetch — no district file is asked
    // for twice because the user tried tree cover and went back to air.
    function restyleVillages() {
        if (!villageGroup) return;
        const key = villageMetricKey();
        const active = BOUNDARY_METRICS[key] || BOUNDARY_METRICS.p;
        villageGroup.eachLayer(lyr => {
            if (!lyr.setStyle) return;
            lyr.setStyle(f => {
                const v = f.properties && f.properties[key];
                if (typeof v !== 'number') {
                    return { weight: 0.5, color: '#0F766E', opacity: 0.75, fill: true, fillColor: '#14B8A6', fillOpacity: 0.06 };
                }
                return { weight: 0.4, color: '#334155', opacity: 0.55, fill: true, fillColor: active.band(v).color, fillOpacity: 0.62 };
            });
        });
        const el = document.getElementById('village-legend');
        if (el) el.innerHTML = villageLegendHtml();
    }

    let mapSourcesLegend = null;
    function sourcesLegendControl() {
        const ctl = L.control({ position: 'bottomright' });
        ctl.onAdd = function () {
            const d = L.DomUtil.create('div');
            d.style.cssText = 'background:rgba(255,255,255,0.92);border:1px solid #d1d5db;border-radius:8px;padding:6px 9px;font-size:0.68rem;line-height:1.7;color:var(--ink-slate);box-shadow:0 2px 8px rgba(0,0,0,0.12);';
            d.innerHTML = '<strong style="font-size:0.66rem;text-transform:uppercase;letter-spacing:0.04em;">Pollution sources</strong><br>' +
                Object.values(OPENMAPS_SOURCE_TYPES).map(c =>
                    `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${c.color};margin-right:5px;"></span>${c.label}`
                ).join('<br>');
            return d;
        };
        return ctl;
    }

    async function toggleOpenmapsOverlay(name, on) {
        const btn = document.getElementById(`map-toggle-${name}-btn`);
        if (!on) {
            if (openmapsOverlayLayers[name]) { try { map.removeLayer(openmapsOverlayLayers[name]); } catch (e) {} delete openmapsOverlayLayers[name]; }
            if (name === 'sources' && mapSourcesLegend) { try { map.removeControl(mapSourcesLegend); } catch (e) {} mapSourcesLegend = null; }
            return;
        }
        if (openmapsOverlayLayers[name]) return;
        if (btn) { btn.style.opacity = '0.55'; btn.disabled = true; }
        try {
            const layer = await OPENMAPS_OVERLAYS[name].build();
            // The user may have toggled off (or left the map) while we fetched.
            if (!map || !document.getElementById(`map-toggle-${name}-btn`)?.classList.contains('active')) return;
            layer.addTo(map);
            openmapsOverlayLayers[name] = layer;
            if (name === 'sources' && !mapSourcesLegend) { mapSourcesLegend = sourcesLegendControl(); mapSourcesLegend.addTo(map); }
        } catch (e) {
            console.warn('[JanVayu] overlay ' + name + ':', e);
            if (btn) { btn.classList.remove('active'); btn.setAttribute('aria-pressed', 'false'); }
        } finally {
            if (btn) { btn.style.opacity = ''; btn.disabled = false; }
        }
    }

    // Re-colour boundary overlays when fresh AQI readings arrive.
    function refreshOpenmapsOverlayColors() {
        ['constituencies', 'districts'].forEach(name => {
            const lyr = openmapsOverlayLayers[name];
            if (!lyr || !map || !map.hasLayer(lyr)) return;
            lyr.eachLayer(l => {
                const p = l.feature && l.feature.properties;
                if (!p) return;
                const est = estimateAQIAt(p.cy, p.cx);
                l.setStyle({ fillColor: est ? getAQIColor(est.aqi) : '#9CA3AF', fillOpacity: est ? 0.45 : 0.12 });
            });
        });
    }

    // Button-toggle wrapper: flips the .active style and aria-pressed,
    // then delegates to toggleMapLayer with the resulting on/off state.
    function toggleMapLayerBtn(btn, name) {
            const willBeOn = !btn.classList.contains('active');
            btn.classList.toggle('active', willBeOn);
            btn.setAttribute('aria-pressed', willBeOn ? 'true' : 'false');
            toggleMapLayer(name, willBeOn);
            updateLayerMenuCount();
        }

    // The nine layer toggles live inside a closed "Layers" menu, so with it
    // shut there is nothing to say which are on. The summary carries a count
    // instead. Recounted from the buttons themselves rather than tracked
    // separately, so it cannot disagree with what is actually drawn.
    function updateLayerMenuCount() {
        const badge = document.getElementById('map-layers-count');
        if (!badge) return;
        const on = document.querySelectorAll('#map-layers-menu .map-layer-btn.active').length;
        badge.textContent = on ? String(on) : '';
    }
    window.updateLayerMenuCount = updateLayerMenuCount;

    // Every toggle in the menu runs one of three different handlers, so rather
    // than edit each, one delegated listener refreshes the count after any
    // click inside the panel.
    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('#map-layers-menu .map-menu-panel')) {
            setTimeout(updateLayerMenuCount, 0);
        }
    });

    // ── Historical Time-Slider Overlay ──────────────────────────────
    // Cities that have historical-aqi climatology data (subset of CITIES)
    const HIST_CITIES = ['delhi','mumbai','kolkata','chennai','bangalore','hyderabad',
                         'lucknow','kanpur','patna','jaipur','pune','ahmedabad'];
    // Cache: histCache[city][month] = { city, month, years: [{ year, pm25 }] }
    const histCache = {};
    let histMarkerLayer = null;
    let histSliderActive = false;

    // Build month steps: Jan 2024 .. current month
    function buildHistMonthSteps() {
        const steps = [];
        const now = new Date();
        const endYear = now.getFullYear();
        const endMonth = now.getMonth() + 1; // 1-indexed
        for (let y = 2024; y <= endYear; y++) {
            const mEnd = (y === endYear) ? endMonth : 12;
            for (let m = 1; m <= mEnd; m++) {
                steps.push({ year: y, month: m });
            }
        }
        return steps;
    }

    const HIST_MONTH_STEPS = buildHistMonthSteps();
    const MONTH_NAMES = ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

    function initTimeSlider() {
        const slider = document.getElementById('map-time-slider');
        if (!slider || HIST_MONTH_STEPS.length === 0) return;
        slider.max = HIST_MONTH_STEPS.length - 1;
        slider.value = HIST_MONTH_STEPS.length - 1;
        updateSliderLabel(HIST_MONTH_STEPS.length - 1);
    }

    function updateSliderLabel(idx) {
        const label = document.getElementById('map-ts-label');
        if (!label) return;
        const step = HIST_MONTH_STEPS[idx];
        if (step) label.textContent = MONTH_NAMES[step.month] + ' ' + step.year;
    }

    function toggleHistoricalSlider() {
        const btn = document.getElementById('map-toggle-history-btn');
        const bar = document.getElementById('map-time-slider-bar');
        if (!btn || !bar) return;
        const willBeOn = !btn.classList.contains('active');
        btn.classList.toggle('active', willBeOn);
        btn.setAttribute('aria-pressed', willBeOn ? 'true' : 'false');
        if (willBeOn) {
            bar.classList.add('visible');
            initTimeSlider();
            // Trigger load for current slider position
            const slider = document.getElementById('map-time-slider');
            if (slider) onTimeSliderChange(slider.value);
        } else {
            bar.classList.remove('visible');
            restoreLiveMapMarkers();
        }
    }

    function pm25Color(pm25) {
        if (pm25 == null) return '#9CA3AF';
        if (pm25 < 30) return '#22C55E';
        if (pm25 < 60) return '#EAB308';
        if (pm25 < 90) return '#F97316';
        if (pm25 < 150) return '#EF4444';
        return '#7C3AED';
    }

    function pm25Label(pm25) {
        if (pm25 == null) return 'No data';
        if (pm25 < 30) return 'Good';
        if (pm25 < 60) return 'Moderate';
        if (pm25 < 90) return 'Unhealthy (SG)';
        if (pm25 < 150) return 'Unhealthy';
        return 'Very Unhealthy';
    }
    // Text-legible variant of pm25Color for numbers shown on white popups.
    function pm25TextColor(pm25) {
        if (pm25 == null) return '#6B7280';
        if (pm25 < 30) return '#15803d';
        if (pm25 < 60) return '#a16207';
        if (pm25 < 90) return '#c2410c';
        if (pm25 < 150) return '#dc2626';
        return '#6d28d9';
    }

    async function fetchHistMonth(month) {
        // Fetch data for all HIST_CITIES for a given month (1-12), using cache
        const toFetch = [];
        for (const city of HIST_CITIES) {
            if (!histCache[city]) histCache[city] = {};
            if (!histCache[city][month]) toFetch.push(city);
        }
        if (toFetch.length > 0) {
            const results = await Promise.allSettled(
                toFetch.map(city =>
                    fetch(`/.netlify/functions/historical-aqi?city=${city}&month=${month}`)
                        .then(r => r.json())
                        .then(data => { histCache[city][month] = data; })
                )
            );
        }
    }

    async function onTimeSliderChange(idx) {
        idx = parseInt(idx);
        const step = HIST_MONTH_STEPS[idx];
        if (!step) return;
        updateSliderLabel(idx);

        // Mark live button as inactive
        const liveBtn = document.getElementById('map-ts-live-btn');
        if (liveBtn) liveBtn.classList.remove('active');
        histSliderActive = true;

        const loadingEl = document.getElementById('map-time-slider-loading');
        // Show loading only if we need to fetch
        let needsFetch = false;
        for (const city of HIST_CITIES) {
            if (!histCache[city] || !histCache[city][step.month]) { needsFetch = true; break; }
        }
        if (needsFetch && loadingEl) loadingEl.style.display = 'block';

        await fetchHistMonth(step.month);
        if (loadingEl) loadingEl.style.display = 'none';

        renderHistoricalMarkers(step.year, step.month);
    }

    function renderHistoricalMarkers(year, month) {
        if (!map) return;
        // Hide live markers and heatmap
        if (mapMarkerLayer && map.hasLayer(mapMarkerLayer)) map.removeLayer(mapMarkerLayer);
        if (mapHeatLayer && map.hasLayer(mapHeatLayer)) {
            try { map.removeLayer(mapHeatLayer); } catch(e) {}
            mapHeatLayer = null;
        }
        // Deactivate heatmap button visually
        const heatBtn = document.getElementById('map-toggle-heatmap-btn');
        if (heatBtn) { heatBtn.classList.remove('active'); heatBtn.setAttribute('aria-pressed','false'); }
        const markBtn = document.getElementById('map-toggle-markers-btn');
        if (markBtn) { markBtn.classList.remove('active'); markBtn.setAttribute('aria-pressed','false'); }

        // Create or clear historical layer
        if (!histMarkerLayer) histMarkerLayer = L.layerGroup();
        histMarkerLayer.clearLayers();
        histMarkerLayer.addTo(map);

        for (const cityKey of HIST_CITIES) {
            const city = CITIES[cityKey];
            if (!city || !city.lat) continue;
            const data = histCache[cityKey]?.[month];
            if (!data || !data.years) continue;
            const entry = data.years.find(y => y.year === year);
            const pm25 = entry?.pm25 ?? null;
            const color = pm25Color(pm25);
            const textColor = pm25TextColor(pm25); // legible on the white popup
            const label = pm25Label(pm25);
            const whoX = pm25 ? (pm25 / 5).toFixed(0) : null;
            const popupHtml = `
                <div style="min-width: 170px; font-family: var(--sans, system-ui);">
                    <strong style="font-size: 0.95rem;">${city.name}</strong>
                    <div style="font-size: 0.72rem; color: #888; margin-bottom: 4px;">${MONTH_NAMES[month]} ${year} (historical)</div>
                    <div style="display: flex; align-items: baseline; gap: 6px;">
                        <span style="font-size: 1.6rem; font-weight: 700; color: ${textColor};">${pm25 != null ? pm25 : '?'}</span>
                        <span style="font-size: 0.78rem; color: ${textColor}; font-weight: 600;">PM2.5 &micro;g/m&sup3;</span>
                    </div>
                    <div style="font-size: 0.75rem; color: #555;">${label}${whoX ? ' &middot; ' + whoX + '&times; WHO guideline' : ''}</div>
                    <div style="font-size: 0.65rem; color: #888; margin-top: 6px;">Illustrative monthly working values, not a published series</div>
                </div>`;
            const radius = pm25 != null ? Math.min(20, 8 + pm25 / 30) : 8;
            const marker = L.circleMarker([city.lat, city.lon], {
                radius: radius,
                fillColor: color, color: '#fff', weight: 2, fillOpacity: 0.85
            }).addTo(histMarkerLayer).bindPopup(popupHtml);
            if (pm25 != null) {
                marker.bindTooltip(String(pm25), {
                    permanent: false, direction: 'top'
                });
            }
        }
    }

    function restoreLiveMapMarkers() {
        histSliderActive = false;
        const liveBtn = document.getElementById('map-ts-live-btn');
        if (liveBtn) liveBtn.classList.add('active');

        // Remove historical layer
        if (histMarkerLayer && map) {
            try { map.removeLayer(histMarkerLayer); } catch(e) {}
            histMarkerLayer.clearLayers();
        }

        // Restore live markers
        if (mapMarkerLayer && map && !map.hasLayer(mapMarkerLayer)) mapMarkerLayer.addTo(map);
        const markBtn = document.getElementById('map-toggle-markers-btn');
        if (markBtn) { markBtn.classList.add('active'); markBtn.setAttribute('aria-pressed','true'); }
    }

    function exportData(format) {
            const data = { timestamp: new Date().toISOString(), source: 'JanVayu / WAQI', cities: aqiData };
            let blob, url;
            if (format === 'json') {
                blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                url = URL.createObjectURL(blob);
                const a = document.createElement('a'); a.href = url; a.download = 'janvayu-data.json'; a.click();
                URL.revokeObjectURL(url);
            } else if (format === 'csv') {
                let csv = 'City,AQI,PM2.5,PM10,Station,Time\n';
                Object.entries(aqiData).forEach(([city, d]) => { csv += `${CITIES[city]?.name || city},${d.aqi},${d.pm25 || ''},${d.pm10 || ''},"${d.station || ''}",${d.time || ''}\n`; });
                blob = new Blob([csv], { type: 'text/csv' });
                url = URL.createObjectURL(blob);
                const a = document.createElement('a'); a.href = url; a.download = 'janvayu-data.csv'; a.click();
                URL.revokeObjectURL(url);
            } else if (format === 'api') {
                alert('WAQI API:\nhttps://api.waqi.info/feed/{city}/?token=YOUR_TOKEN\n\nGet free token:\nhttps://aqicn.org/data-platform/token/');
            }
        }

    function generateWidget() {
            const city = document.getElementById('widget-city').value;
            const size = document.getElementById('widget-size').value;
            const dims = { small: ['220', '110'], medium: ['320', '160'], large: ['420', '210'] };
            document.getElementById('widget-code').style.display = 'block';
            document.getElementById('widget-code').textContent = `<iframe src="https://www.janvayu.in/embed/aqi/?city=${encodeURIComponent(city)}&theme=light" width="${dims[size][0]}" height="${dims[size][1]}" frameborder="0" style="border-radius:8px;border:0;" loading="lazy" title="Live AQI for ${city} on JanVayu"></iframe>`;
        }

    function copyRTI() {
        const el = document.getElementById('rti-template');
        if (el) { navigator.clipboard.writeText(el.textContent).then(() => alert('RTI template copied!')); }
    }

    // ── Global Timestamp (uses server-side feed-status for truth) ──
    async function updateGlobalTimestamp() {
        const el = document.getElementById('global-last-updated');
        const versionEl = document.querySelector('[data-auto-timestamp]');
        try {
            const res = await fetch('/.netlify/functions/feed-status', { signal: AbortSignal.timeout(4000) });
            const text = await res.text();
            if (text.startsWith('{')) {
                const data = JSON.parse(text);
                if (data.last_updated) {
                    const d = new Date(data.last_updated);
                    const timeStr = d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
                    if (el) el.textContent = 'Feeds last updated: ' + timeStr + ' (auto-updates every 4h)';
                    if (versionEl) versionEl.textContent = 'Server auto-refresh: ' + timeStr;
                    return;
                }
            }
        } catch (e) { /* fall through to client timestamp */ }
        // Fallback to client-side timestamp
        const now = new Date();
        const timeStr = now.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        if (el) el.textContent = 'Data last refreshed: ' + timeStr;
        if (versionEl) versionEl.textContent = 'Last auto-refresh: ' + timeStr;
    }

    // ── Dashboard Live News (auto-updating) ──
    async function loadDashboardLiveNews() {
        const container = document.getElementById('dashboard-live-news');
        if (!container) return;

        let articles = [];

        // Try news proxy first
        try {
            const controller = new AbortController();
            setTimeout(() => controller.abort(), 5000);
            const res = await fetch('/.netlify/functions/news-proxy', { signal: controller.signal });
            const text = await res.text();
            if (text.startsWith('{')) {
                const data = JSON.parse(text);
                articles = (data.articles || []).slice(0, 6).map(a => ({
                    title: a.title, url: a.link, date: new Date(a.date), source: a.source || 'News'
                }));
            }
        } catch(e) {}

        // Supplement with Reddit
        try {
            const controller = new AbortController();
            setTimeout(() => controller.abort(), 5000);
            const res = await fetch('/.netlify/functions/reddit-feed', { signal: controller.signal });
            const text = await res.text();
            if (text.startsWith('{')) {
                const data = JSON.parse(text);
                articles = articles.concat((data.posts || []).slice(0, 4).map(p => ({
                    title: p.title, url: p.url, date: new Date(p.created), source: 'r/' + p.sub
                })));
            }
        } catch(e) {}

        // Direct Reddit fallback
        if (articles.length === 0) {
            try {
                const posts = await fetchRedditPosts('india', 'air pollution OR AQI', 5);
                articles = posts.map(p => ({ title: p.title, url: p.url, date: p.created, source: 'r/' + p.sub }));
            } catch(e) {}
        }

        // Sort by date
        articles.sort((a, b) => (b.date || 0) - (a.date || 0));

        // Deduplicate
        const seen = new Set();
        articles = articles.filter(a => {
            const key = (a.title || '').substring(0, 40).toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        if (articles.length === 0) {
            // Hardcoded fallback
            container.innerHTML = `
                <div style="padding: 6px 0; border-bottom: 1px solid var(--border-light);"><span class="badge badge-danger">2026</span><span style="margin-left: 6px;">Delhi exceeded the daily NAAQS on 212 of 365 days in 2025 (CREA)</span></div>
                <div style="padding: 6px 0; border-bottom: 1px solid var(--border-light);"><span class="badge badge-warning">2026</span><span style="margin-left: 6px;">CREA: 103 of 231 cities with at least 80% PM2.5 data exceeded the PM2.5 NAAQS in 2025</span></div>
                <div style="padding: 6px 0;"><span class="badge badge-info">2026</span><span style="margin-left: 6px;">Delhi has spent about 17% of its NCAP funds available (ResGov, Dec 2025)</span></div>`;
            return;
        }

        container.innerHTML = articles.slice(0, 5).map((a, i) => {
            const timeAgo = getTimeAgo(a.date);
            const badges = ['badge-danger', 'badge-warning', 'badge-info', 'badge-success'];
            return `<div style="padding: 6px 0;${i < articles.length - 1 ? ' border-bottom: 1px solid var(--border-light);' : ''}">
                <a href="${a.url}" target="_blank" rel="noopener" style="color: var(--text); text-decoration: none; font-size: 0.8rem; font-weight: 500;">${escapeHtml((a.title || '').substring(0, 80))}${(a.title||'').length > 80 ? '...' : ''}</a>
                <div style="font-size: 0.65rem; color: var(--text-3); margin-top: 2px;">${escapeHtml(a.source || '')} · ${timeAgo}</div>
            </div>`;
        }).join('');
    }

    // ── Voices Live Feed (auto-updating citizen voices) ──
    async function loadVoicesLive(filter = 'all') {
        const container = document.getElementById('voices-live-feed');
        const timeEl = document.getElementById('voices-live-time');
        if (!container) return;

        let posts = [];

        // Fetch Reddit via proxy (with fallback)
        if (filter === 'all' || filter === 'reddit') {
            try {
                const controller = new AbortController();
                setTimeout(() => controller.abort(), 5000);
                const res = await fetch('/.netlify/functions/reddit-feed', { signal: controller.signal });
                const text = await res.text();
                if (text.startsWith('{')) {
                    const data = JSON.parse(text);
                    posts = posts.concat((data.posts || []).map(p => ({
                        platform: 'reddit', title: p.title, url: p.url, author: p.author,
                        created: new Date(p.created), text: p.text || '', score: p.score,
                        comments: p.comments, sub: p.sub
                    })));
                }
            } catch(e) {}
            // Direct Reddit fallback
            if (posts.length === 0) {
                try {
                    const results = await Promise.allSettled(REDDIT_SUBS.map(s => fetchRedditPosts(s.sub, s.query, 8)));
                    posts = posts.concat(results.filter(r => r.status === 'fulfilled').flatMap(r => r.value));
                } catch(e) {}
            }
        }

        // Twitter via proxy
        // X/Twitter is not fetched: the API is no longer freely readable and the
        // endpoint returned nothing. Left here rather than deleted so the next
        // person can see it was a deliberate removal, not an oversight.
        if (false && (filter === 'all' || filter === 'twitter')) {
            try {
                const controller = new AbortController();
                setTimeout(() => controller.abort(), 4000);
                const res = await fetch('/.netlify/functions/twitter-feed', { signal: controller.signal });
                const text = await res.text();
                if (text.startsWith('{')) {
                    const data = JSON.parse(text);
                    posts = posts.concat((data.posts || []).map(p => ({
                        platform: 'twitter', title: p.text, url: p.link,
                        created: new Date(p.date), author: p.author, text: p.description?.substring(0, 200) || ''
                    })));
                }
            } catch(e) {}
            // Always add curated links as fallback
            if (!posts.some(p => p.platform === 'twitter')) {
                posts = posts.concat(getCuratedTwitterPosts());
            }
        }

        // News via proxy
        if (filter === 'all' || filter === 'news') {
            try {
                const controller = new AbortController();
                setTimeout(() => controller.abort(), 4000);
                const res = await fetch('/.netlify/functions/news-proxy', { signal: controller.signal });
                const text = await res.text();
                if (text.startsWith('{')) {
                    const data = JSON.parse(text);
                    posts = posts.concat((data.articles || []).slice(0, 10).map(a => ({
                        platform: 'news', title: a.title, url: a.link,
                        created: new Date(a.date), author: a.source, text: a.snippet || ''
                    })));
                }
            } catch(e) {}
        }

        // Sort and deduplicate
        posts.sort((a, b) => (b.created || 0) - (a.created || 0));
        const seen = new Set();
        posts = posts.filter(p => {
            const key = (p.title || '').substring(0, 50);
            if (!key || seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        if (posts.length === 0) {
            // No live or curated content available — hide the card entirely
            // so users go straight to the curated highlights below.
            const card = document.getElementById('voices-live-card');
            if (card) { card.style.display = 'none'; return; }
            container.innerHTML = '<div style="text-align: center; padding: 1.5rem; color: var(--text-3); font-size: 0.85rem;">No live posts available right now. Curated highlights are shown below.</div>';
        } else {
            const platformColors = { reddit: '#FF4500', twitter: '#1D9BF0', instagram: '#E4405F', news: '#16A34A' };
            const platformLabels = { reddit: 'Reddit', twitter: 'X / Twitter', instagram: 'Instagram', news: 'News' };
            container.innerHTML = posts.slice(0, 20).map(p => {
                const color = platformColors[p.platform] || '#666';
                const timeAgo = getTimeAgo(p.created);
                return `<div style="padding: 0.75rem; border-bottom: 1px solid var(--border-light); display: flex; gap: 0.75rem;">
                    <div style="flex-shrink: 0;">
                        <span style="display: inline-block; background: ${color}; color: white; font-size: 0.6rem; padding: 2px 6px; border-radius: 3px; font-weight: 600;">${platformLabels[p.platform] || p.platform}</span>
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <a href="${p.url}" target="_blank" rel="noopener" style="font-size: 0.85rem; font-weight: 600; color: var(--text); text-decoration: none; display: block; margin-bottom: 0.15rem;">${escapeHtml(p.title || '')}</a>
                        ${p.text ? `<div style="font-size: 0.75rem; color: var(--text-2); margin-bottom: 0.15rem;">${escapeHtml((p.text || '').substring(0, 120))}${(p.text||'').length > 120 ? '...' : ''}</div>` : ''}
                        <div style="font-size: 0.65rem; color: var(--text-3);">${p.author ? 'by ' + escapeHtml(p.author) + ' · ' : ''}${timeAgo}${p.score ? ' · ▲' + p.score : ''}${p.comments ? ' · ' + p.comments + ' comments' : ''}</div>
                    </div>
                </div>`;
            }).join('');
        }

        if (timeEl) timeEl.textContent = 'Updated: ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }

    // Auto-refresh voices live feed every 15 minutes
    let voicesRefreshInterval = null;

    // ── Social Media Feed (Free APIs) ──
    const SOCIAL_CACHE = { reddit: null, lastFetch: 0 };

    // Force-refresh: bust the client cache, also clear the news cache, and
    // re-pull from the server-side feed proxies.
    async function refreshSocialFeed() {
        const btns = document.querySelectorAll('#social-feed-container').length
            ? document.querySelectorAll('button.btn-sm') : [];
        const time = document.getElementById('social-feed-time');
        if (time) time.textContent = 'Refreshing…';
        SOCIAL_CACHE.reddit = null;
        SOCIAL_CACHE.lastFetch = 0;
        try { newsCache.lastFetch = 0; } catch (e) {}
        await loadSocialFeed('all');
        // also refresh the dashboard's "Latest Updates" panel
        try { loadDashboardLiveNews(); } catch (e) {}
    }
    const REDDIT_SUBS = [
        { sub: 'india', query: 'air pollution OR AQI OR smog OR PM2.5' },
        { sub: 'delhi', query: 'pollution OR AQI OR smog OR air quality' },
        { sub: 'indianews', query: 'air pollution OR NCAP OR AQI' }
    ];

    async function fetchRedditPosts(sub, query, limit = 10) {
        try {
            const url = `https://www.reddit.com/r/${sub}/search.json?q=${encodeURIComponent(query)}&sort=new&restrict_sr=on&limit=${limit}&t=month`;
            // The only fetch on this path that had no timeout. Every other call
            // in loadSocialFeed carries one, and this one is aimed at a host that
            // now rate-limits and stalls rather than refusing cleanly — so when
            // Reddit hung, the await never settled, the feed never reached its
            // fallback, and the panel sat on "Loading live posts from Reddit..."
            // for as long as the tab was open.
            const res = await fetch(url, {
                headers: { 'Accept': 'application/json' },
                signal: AbortSignal.timeout(5000),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            return (data.data?.children || []).map(c => ({
                platform: 'reddit',
                sub: sub,
                title: c.data.title,
                author: c.data.author,
                url: `https://reddit.com${c.data.permalink}`,
                score: c.data.score,
                comments: c.data.num_comments,
                created: new Date(c.data.created_utc * 1000),
                text: c.data.selftext?.substring(0, 200) || '',
                thumbnail: c.data.thumbnail && c.data.thumbnail.startsWith('http') ? c.data.thumbnail : null
            }));
        } catch (e) {
            console.warn(`[JanVayu] Reddit r/${sub}:`, e.message);
            return [];
        }
    }

    async function loadSocialFeed(filter = 'all') {
        const container = document.getElementById('social-feed-container');
        if (!container) return;

        // Immediately show curated content, then try to enhance with live data
        let posts = [];
        if (filter === 'all' || filter === 'twitter') posts = posts.concat(getCuratedTwitterPosts());
        if (filter === 'all' || filter === 'instagram') posts = posts.concat(getCuratedInstagramPosts());

        // Show curated content immediately so users see something
        if (posts.length > 0) {
            container.innerHTML = posts.map(p => renderSocialCard(p)).join('') +
                '<div style="color: var(--text-3); font-size: 0.75rem; grid-column: 1/-1; text-align: center; padding: 0.5rem;">Loading live posts from Reddit...</div>';
        } else {
            container.innerHTML = '<div style="color: var(--text-3); font-size: 0.85rem; grid-column: 1/-1; text-align: center; padding: 2rem;">Fetching live posts...</div>';
        }

        const now = Date.now();

        // Fetch Reddit (proxy first, then direct fallback) — in background
        if (filter === 'all' || filter === 'reddit' || filter === 'news') {
            if (!SOCIAL_CACHE.reddit || now - SOCIAL_CACHE.lastFetch > 15 * 60 * 1000) {
                let redditPosts = [];
                // Try proxy
                try {
                    const controller = new AbortController();
                    setTimeout(() => controller.abort(), 5000);
                    const rRes = await fetch('/.netlify/functions/reddit-feed', { signal: controller.signal });
                    const rText = await rRes.text();
                    if (rText.startsWith('{') || rText.startsWith('[')) {
                        const rData = JSON.parse(rText);
                        redditPosts = (rData.posts || []).map(p => ({ ...p, created: new Date(p.created) }));
                    }
                } catch(e) {}
                // If proxy failed, try direct Reddit
                if (redditPosts.length === 0) {
                    try {
                        const results = await Promise.allSettled(REDDIT_SUBS.map(s => fetchRedditPosts(s.sub, s.query)));
                        redditPosts = results.filter(r => r.status === 'fulfilled').flatMap(r => r.value);
                    } catch(e) {}
                }
                // Neither path produced anything. The proxy gets HTTP 429 on
                // every subreddit because Reddit rate-limits datacentre IPs, and
                // the direct browser fetch is tried second precisely because a
                // visitor's residential IP may still be allowed where ours is
                // not. When both fail, show the live searches rather than an
                // empty section — the same treatment X and Instagram get above.
                if (redditPosts.length === 0) {
                    redditPosts = getCuratedRedditPosts();
                }
                SOCIAL_CACHE.reddit = redditPosts;
                SOCIAL_CACHE.lastFetch = now;
            }
            posts = posts.concat(SOCIAL_CACHE.reddit);
        }

        // Try Netlify Functions for Twitter/Instagram/News (with timeout, non-blocking)
        const proxyFetches = [];
        // No call to twitter-feed. That endpoint reads Nitter, whose public
        // instances have gone; measured against production it does not answer
        // at all, so this was a guaranteed four-second wait on every load of
        // the feed in exchange for nothing. The curated X entries below are
        // links to live searches and accounts, which is what X can still
        // honestly offer.
        if (filter === 'all' || filter === 'instagram') {
            proxyFetches.push(
                fetch('/.netlify/functions/instagram-feed', { signal: AbortSignal.timeout(4000) })
                    .then(r => r.text())
                    .then(t => { if (t.startsWith('{')) { const d = JSON.parse(t); return (d.posts||[]).map(p => ({ platform:'instagram', title:p.title||p.content?.substring(0,80), url:p.link, created:new Date(p.date), author:p.author, text:p.content?.substring(0,200)||'' })); } return []; })
                    .catch(() => [])
            );
        }
        if (filter === 'all' || filter === 'youtube') {
            proxyFetches.push(
                fetch('/.netlify/functions/youtube-feed', { signal: AbortSignal.timeout(4000) })
                    .then(r => r.text())
                    // The feed now comes from YouTube's own channel RSS, which
                    // dates a video as `published` (ISO) and describes it as
                    // `text`. The old yt-dlp shape — `upload_date` as YYYYMMDD,
                    // `description` — is still read as a fallback so a cache
                    // written before the change does not lose its dates.
                    .then(t => { if (t.startsWith('{')) { const d = JSON.parse(t); return (d.videos||[]).slice(0,10).map(v => ({ platform:'youtube', title:v.title, url:v.url, created: v.published ? new Date(v.published) : (v.upload_date ? new Date(v.upload_date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3')) : new Date()), author:v.channel, text:(v.text||v.description||'').substring(0,200), thumbnail:v.thumbnail, view_count:v.view_count, duration:v.duration })); } return []; })
                    .catch(() => [])
            );
        }
        if (filter === 'all' || filter === 'news') {
            proxyFetches.push(
                fetch('/.netlify/functions/news-proxy', { signal: AbortSignal.timeout(4000) })
                    .then(r => r.text())
                    .then(t => { if (t.startsWith('{')) { const d = JSON.parse(t); return (d.articles||[]).slice(0,10).map(a => ({ platform:'news', title:a.title, url:a.link, created:new Date(a.date), author:a.source, text:a.snippet||'' })); } return []; })
                    .catch(() => [])
            );
        }

        // Wait for all proxy fetches (max 4s)
        if (proxyFetches.length > 0) {
            const results = await Promise.allSettled(proxyFetches);
            results.forEach(r => { if (r.status === 'fulfilled' && r.value.length > 0) posts = posts.concat(r.value); });
        }

        // Sort by date, deduplicate
        posts.sort((a, b) => (b.created || 0) - (a.created || 0));
        const seen = new Set();
        posts = posts.filter(p => {
            const key = p.title?.substring(0, 50) || p.url;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        // Render final results
        if (posts.length === 0) {
            container.innerHTML = '<div style="color: var(--text-3); font-size: 0.85rem; grid-column: 1/-1; text-align: center; padding: 2rem;">No posts found. APIs may be temporarily unavailable. Try refreshing in a few minutes.</div>';
            return;
        }

        container.innerHTML = posts.slice(0, 30).map(p => renderSocialCard(p)).join('');
        const timeEl = document.getElementById('social-feed-time');
        if (timeEl) timeEl.textContent = 'Updated: ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }

    function renderSocialCard(post) {
        const platformColors = { reddit: '#D13900', twitter: '#0B76B9', instagram: '#DC1F43', youtube: '#E60000', news: '#333333' };
        const platformLabels = { reddit: 'Reddit', twitter: 'X / Twitter', instagram: 'Instagram', youtube: 'YouTube', news: 'News' };
        const color = platformColors[post.platform] || '#666';
        const timeAgo = getTimeAgo(post.created);
        const scoreHtml = post.score ? `<span style="margin-right:0.5rem;">▲ ${post.score}</span>` : '';
        const commentsHtml = post.comments ? `<span>${post.comments} comments</span>` : '';
        const viewsHtml = post.view_count ? `<span style="margin-right:0.5rem;">${post.view_count.toLocaleString()} views</span>` : '';
        const durationHtml = post.duration ? `<span>${Math.floor(post.duration/60)}:${String(post.duration%60).padStart(2,'0')}</span>` : '';
        const thumbnailHtml = (post.platform === 'youtube' && post.thumbnail) ? `<img src="${post.thumbnail}" alt="" style="width:100%;max-height:140px;object-fit:cover;border-radius:4px;margin-bottom:0.5rem;" loading="lazy">` : '';

        return `<div class="card" style="border-left: 3px solid ${color};">
            <div class="card-body" style="padding: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span class="badge" style="background: ${color}; color: white; font-size: 0.65rem;">${platformLabels[post.platform] || post.platform}</span>
                    <span style="font-size: 0.7rem; color: var(--text-3);">${timeAgo}</span>
                </div>
                ${thumbnailHtml}
                ${post.sub ? `<div style="font-size: 0.7rem; color: var(--text-3); margin-bottom: 0.25rem;">r/${post.sub}</div>` : ''}
                <a href="${post.url}" target="_blank" rel="noopener" style="font-size: 0.85rem; font-weight: 600; color: var(--text); text-decoration: none; display: block; margin-bottom: 0.25rem;">${escapeHtml(post.title || '')}</a>
                ${post.text ? `<p style="font-size: 0.75rem; color: var(--text-2); margin: 0.25rem 0;">${escapeHtml(post.text.substring(0, 150))}${post.text.length > 150 ? '...' : ''}</p>` : ''}
                ${post.author ? `<div style="font-size: 0.7rem; color: var(--text-3); margin-top: 0.5rem;">by ${escapeHtml(post.author)} ${scoreHtml}${commentsHtml}${viewsHtml}${durationHtml}</div>` : ''}
            </div>
        </div>`;
    }

    function escapeHtml(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    function getTimeAgo(date) {
        const seconds = Math.floor((Date.now() - date) / 1000);
        if (seconds < 60) return 'just now';
        if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
        if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
        if (seconds < 604800) return Math.floor(seconds / 86400) + 'd ago';
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    }

    // Reddit rate-limits datacentre IPs, so the server-side feed (reddit-feed +
    // scheduled-fetch) returns HTTP 429 on every subreddit and the Blobs cache
    // stays empty. The direct browser fetch above may still work, because a
    // visitor's IP is residential rather than a datacentre one — that is why it
    // is tried first and why this is a fallback rather than a replacement. If it
    // also fails (CORS, or Reddit blocking the visitor too), these links are what
    // the section shows instead of nothing. Same treatment X and Instagram
    // already get: send people to the live search rather than fake a feed.
    function getCuratedRedditPosts() {
        const q = 'air pollution OR AQI OR smog';
        const search = (sub, label, text) => ({
            platform: 'reddit', sub, title: label, text,
            url: `https://www.reddit.com/r/${sub}/search/?q=${encodeURIComponent(q)}&restrict_sr=1&sort=new`,
            created: new Date(), score: null, comments: null, curated: true,
        });
        return [
            search('india', 'Air pollution on r/india', 'Live search, newest first'),
            search('delhi', 'Air pollution on r/delhi', 'Live search, newest first'),
            search('indianews', 'Air pollution on r/indianews', 'Live search, newest first'),
            search('environment', 'India air pollution on r/environment', 'Live search, newest first'),
        ];
    }

    function getCuratedTwitterPosts() {
        return [
            { platform: 'twitter', title: 'Search #DelhiAirPollution on X', url: 'https://x.com/search?q=%23DelhiAirPollution&f=live', created: new Date(), text: 'Live search results for Delhi air pollution discussions on X/Twitter. Click to see the latest posts.' },
            { platform: 'twitter', title: 'Search #DelhiSmog on X', url: 'https://x.com/search?q=%23DelhiSmog&f=live', created: new Date(), text: 'Trending discussions about Delhi smog and air quality crisis.' },
            { platform: 'twitter', title: 'Search #AirPollutionIndia on X', url: 'https://x.com/search?q=%23AirPollutionIndia&f=live', created: new Date(), text: 'Pan-India air pollution discussions, policy debates, and citizen reports.' },
            { platform: 'twitter', title: '@AnumitaRoychowd (CSE)', url: 'https://x.com/AnumitaRoychowd', created: new Date(), text: 'Anumita Roychowdhury of CSE, a leading air quality researcher and policy advocate.' },
            { platform: 'twitter', title: '@SunilDahiya16', url: 'https://x.com/SunilDahiya16', created: new Date(), text: 'Sunil Dahiya, Envirocatalysts (formerly CREA).' }
        ];
    }

    function getCuratedInstagramPosts() {
        return [
            { platform: 'instagram', title: '#DelhiPollution on Instagram', url: 'https://www.instagram.com/explore/tags/delhipollution/', created: new Date(), text: 'Visual stories and citizen reports of Delhi air pollution. Photos from the ground.' },
            { platform: 'instagram', title: '#DelhiSmog on Instagram', url: 'https://www.instagram.com/explore/tags/delhismog/', created: new Date(), text: 'Smog visuals, before/after comparisons, and air quality awareness posts.' },
            { platform: 'instagram', title: '#AirQualityIndia on Instagram', url: 'https://www.instagram.com/explore/tags/airqualityindia/', created: new Date(), text: 'National conversation on air quality: infographics, awareness campaigns.' },
            { platform: 'instagram', title: 'Warrior Moms India', url: 'https://www.instagram.com/warriormoms.in/', created: new Date(), text: 'Mothers fighting for clean air and for children\'s right to breathe.' }
        ];
    }

    // ── Live News Feed ──
    let newsCache = { articles: null, lastFetch: 0 };

    async function loadNewsFilter(filter = 'all') {
        const container = document.getElementById('news-feed-container');
        if (!container) return;
        container.innerHTML = '<div style="color: var(--text-3); font-size: 0.85rem; text-align: center; padding: 2rem;">Fetching news...</div>';

        const now = Date.now();
        if (!newsCache.articles || now - newsCache.lastFetch > 30 * 60 * 1000) {
            // Try Google News via Netlify proxy first, fallback to Reddit
            let proxyArticles = [];
            try {
                const nRes = await fetch('/.netlify/functions/news-proxy');
                if (nRes.ok) {
                    const nData = await nRes.json();
                    proxyArticles = (nData.articles || []).map(a => ({
                        platform: 'news', title: a.title, url: a.link,
                        created: new Date(a.date), author: a.source, text: a.snippet || '',
                        sub: a.category, score: 0, comments: 0
                    }));
                }
            } catch(e) {}
            // Also fetch from Reddit proxy as supplementary
            let redditNews = [];
            try {
                const rRes = await fetch('/.netlify/functions/reddit-feed?filter=all');
                if (rRes.ok) {
                    const rData = await rRes.json();
                    redditNews = (rData.posts || []).map(p => ({
                        ...p, platform: 'news', created: new Date(p.created)
                    }));
                } else { throw new Error('proxy'); }
            } catch(e) {
                // Fallback to direct Reddit
                const allNews = await Promise.all([
                    fetchRedditPosts('india', 'air pollution OR AQI OR smog OR NCAP OR CPCB', 15),
                    fetchRedditPosts('indianews', 'pollution OR air quality OR PM2.5', 10),
                    fetchRedditPosts('environment', 'India air pollution', 5)
                ]);
                redditNews = allNews.flat().map(p => ({ ...p, platform: 'news' }));
            }
            newsCache.articles = [...proxyArticles, ...redditNews];
            newsCache.lastFetch = now;
        }

        let articles = [...newsCache.articles];
        if (filter === 'india') articles = articles.filter(a => /india|indian|mumbai|kolkata|chennai|bangalore|hyderabad|lucknow|patna|national|cpcb/i.test(a.title + a.text));
        else if (filter === 'delhi') articles = articles.filter(a => /delhi|ncr|gurgaon|noida|faridabad|ghaziabad/i.test(a.title + a.text));
        else if (filter === 'policy') articles = articles.filter(a => /ncap|policy|government|cpcb|caqm|grap|regulation|law|court|ngt/i.test(a.title + a.text));
        else if (filter === 'health') articles = articles.filter(a => /health|death|hospital|lung|asthma|cancer|children|disease/i.test(a.title + a.text));

        articles.sort((a, b) => b.created - a.created);

        if (articles.length === 0) {
            container.innerHTML = '<div style="color: var(--text-3); font-size: 0.85rem; text-align: center; padding: 2rem;">No matching articles found.</div>';
            return;
        }

        container.innerHTML = '<div class="grid-1" style="gap: 0.75rem;">' + articles.slice(0, 20).map(a => {
            const timeAgo = getTimeAgo(a.created);
            return `<div class="card" style="border-left: 3px solid var(--green-600);">
                <div class="card-body" style="padding: 0.75rem 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <a href="${a.url}" target="_blank" rel="noopener" style="font-size: 0.85rem; font-weight: 600; color: var(--text); text-decoration: none; flex: 1;">${escapeHtml(a.title)}</a>
                        <span style="font-size: 0.7rem; color: var(--text-3); margin-left: 1rem; white-space: nowrap;">${timeAgo}</span>
                    </div>
                    ${a.text ? `<p style="font-size: 0.75rem; color: var(--text-2); margin: 0.25rem 0 0;">${escapeHtml(a.text.substring(0, 120))}${a.text.length > 120 ? '...' : ''}</p>` : ''}
                    <div style="font-size: 0.7rem; color: var(--text-3); margin-top: 0.25rem;">${a.author ? a.author : (a.sub ? 'r/' + a.sub : 'News')}${a.score ? ' · ▲ ' + a.score : ''}${a.comments ? ' · ' + a.comments + ' comments' : ''}</div>
                </div>
            </div>`;
        }).join('') + '</div>';

        const timeEl = document.getElementById('news-feed-time');
        if (timeEl) timeEl.textContent = 'Updated: ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }

    // ── AQI Alerts ──
    let alertConfig = JSON.parse(localStorage.getItem('janvayu_alerts') || '[]');
    // Alert level in ug/m3 of PM2.5. Alerts saved before 29 October 2026 hold a US-EPA AQI in
    // `threshold`; it is converted so the person keeps the air-quality level they chose.
    function alertPM25(a) {
        if (a.pm25Threshold > 0) return a.pm25Threshold;
        const converted = iaqiToPM25(a.threshold);
        return Number.isFinite(converted) && converted > 0 ? converted : 150;
    }

    function setupAQIAlerts() {
        if (!('Notification' in window)) {
            document.getElementById('alert-status').innerHTML = '<span style="color: var(--red);">Your browser does not support notifications.</span>';
            return;
        }
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                const city = document.getElementById('alert-city').value;
                const pm25Threshold = parseInt(document.getElementById('alert-threshold').value);
                const existing = alertConfig.findIndex(a => a.city === city);
                if (existing >= 0) { alertConfig[existing].pm25Threshold = pm25Threshold; delete alertConfig[existing].threshold; }
                else alertConfig.push({ city, pm25Threshold });
                localStorage.setItem('janvayu_alerts', JSON.stringify(alertConfig));
                document.getElementById('alert-status').innerHTML = `<span style="color: var(--green-600);">Alert set for ${CITIES[city]?.name} when PM2.5 > ${pm25Threshold} µg/m³</span>`;
                renderActiveAlerts();
            } else {
                document.getElementById('alert-status').innerHTML = '<span style="color: var(--red);">Notification permission denied. Please enable in browser settings.</span>';
            }
        });
    }

    // ── Web Push (v26.6.49): real server-sent alerts, delivered even when the
    // site is closed. Public VAPID key is safe to embed; the private key lives
    // only in Netlify env and is used server-side by push-send/push-subscribe.
    const VAPID_PUBLIC_KEY = 'BAI92uOpAQNbycU5FT9-lfVubDG4Gd9K2DCAtVbG_uV-Qk22TWiuf5pjEjecUP5Syuk3CvX6lUCWBJu_URXQxUM';
    function urlBase64ToUint8Array(base64String) {
        const padding = '='.repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
        const raw = atob(base64);
        const out = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
        return out;
    }
    async function getPushSubscription() {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) return null;
        const reg = await navigator.serviceWorker.ready;
        return reg.pushManager.getSubscription();
    }
    function setAlertStatus(html) {
        const el = document.getElementById('alert-status');
        if (el) el.innerHTML = html;
    }
    async function enablePushNotifications() {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
            setAlertStatus('<span style="color:var(--red);">This browser doesn\'t support push notifications.</span>'); return;
        }
        try {
            const perm = await Notification.requestPermission();
            if (perm !== 'granted') { setAlertStatus('<span style="color:var(--red);">Permission denied. Enable notifications in your browser settings.</span>'); return; }
            const reg = await navigator.serviceWorker.ready;
            let sub = await reg.pushManager.getSubscription();
            if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY) });
            const city = document.getElementById('alert-city')?.value || 'delhi';
            const pm25Threshold = parseInt(document.getElementById('alert-threshold')?.value || '90', 10);
            const res = await fetch('/.netlify/functions/push-subscribe', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'subscribe', subscription: sub, city, pm25_threshold: pm25Threshold }),
            });
            const data = await res.json();
            if (data.ok) setAlertStatus(`<span style="color:var(--green-600);">Push on for ${escapeHtml(CITIES[city]?.name || city)} when PM2.5 &gt; ${escapeHtml(pm25Threshold)} &micro;g/m&sup3;. You'll be alerted even when this tab is closed. Try "Send test".</span>`);
            else setAlertStatus('<span style="color:var(--red);">Could not save your subscription. Try again.</span>');
        } catch (e) { setAlertStatus('<span style="color:var(--red);">Push setup failed: ' + escapeHtml(e.message) + '</span>'); }
    }
    async function sendTestPush() {
        try {
            const sub = await getPushSubscription();
            if (!sub) { setAlertStatus('<span style="color:var(--red);">Enable push first, then send a test.</span>'); return; }
            setAlertStatus('<span style="color:var(--text-3);">Sending test&hellip;</span>');
            const res = await fetch('/.netlify/functions/push-subscribe', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'test', subscription: sub }),
            });
            const data = await res.json();
            setAlertStatus(data.ok ? '<span style="color:var(--green-600);">Test sent. Check your notifications.</span>' : '<span style="color:var(--red);">Test failed: ' + escapeHtml(data.error || '') + '</span>');
        } catch (e) { setAlertStatus('<span style="color:var(--red);">Test failed: ' + escapeHtml(e.message) + '</span>'); }
    }
    async function disablePushNotifications() {
        try {
            const sub = await getPushSubscription();
            if (sub) {
                await fetch('/.netlify/functions/push-subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'unsubscribe', subscription: sub }) });
                await sub.unsubscribe();
            }
            setAlertStatus('<span style="color:var(--text-3);">Push notifications turned off.</span>');
        } catch (e) { setAlertStatus('<span style="color:var(--red);">Could not turn off: ' + escapeHtml(e.message) + '</span>'); }
    }
    window.enablePushNotifications = enablePushNotifications;
    window.sendTestPush = sendTestPush;
    window.disablePushNotifications = disablePushNotifications;

    function renderActiveAlerts() {
        const el = document.getElementById('active-alerts');
        if (!el) return;
        if (alertConfig.length === 0) {
            el.innerHTML = '<p style="color: var(--text-3);">No alerts configured.</p>';
            return;
        }
        el.innerHTML = alertConfig.map((a, i) => {
            const data = aqiData[a.city];
            const currentPM25 = data?.pm25 != null ? Math.round(data.pm25) : '?';
            const triggered = data && data.pm25 != null && data.pm25 > alertPM25(a);
            return `<div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid var(--border-light);">
                <div>
                    <strong>${CITIES[a.city]?.name}</strong>: PM2.5 > ${Math.round(alertPM25(a))} &micro;g/m&sup3;
                    <div style="font-size: 0.75rem; color: ${triggered ? 'var(--red)' : 'var(--green-600)'};">Current PM2.5: ${currentPM25} &micro;g/m&sup3; ${triggered ? 'TRIGGERED' : 'OK'}</div>
                </div>
                <button class="btn btn-sm" onclick="removeAlert(${i})" style="font-size: 0.7rem;">Remove</button>
            </div>`;
        }).join('');
    }

    function removeAlert(index) {
        alertConfig.splice(index, 1);
        localStorage.setItem('janvayu_alerts', JSON.stringify(alertConfig));
        renderActiveAlerts();
    }

    // ── Email Subscription ──
    async function subscribeEmail() {
        const email = document.getElementById('subscribe-email')?.value?.trim();
        const statusEl = document.getElementById('subscribe-status');
        if (!email || !email.includes('@')) {
            if (statusEl) statusEl.innerHTML = '<span style="color: var(--red);">Please enter a valid email.</span>';
            return;
        }
        const checkboxes = document.querySelectorAll('#subscribe-cities input[type="checkbox"]:checked');
        const cities = Array.from(checkboxes).map(cb => cb.value);
        if (cities.length === 0) {
            if (statusEl) statusEl.innerHTML = '<span style="color: var(--red);">Select at least one city.</span>';
            return;
        }
        const pm25Threshold = parseInt(document.getElementById('subscribe-threshold')?.value || '90');
        if (statusEl) statusEl.innerHTML = '<span style="color: var(--text-3);">Subscribing...</span>';
        try {
            const res = await fetch('/.netlify/functions/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, cities, pm25_threshold: pm25Threshold }),
            });
            const text = await res.text();
            if (text.startsWith('{')) {
                const data = JSON.parse(text);
                if (data.ok) {
                    statusEl.innerHTML = '<span style="color: var(--green-600);">' + data.message + '</span>';
                } else {
                    statusEl.innerHTML = '<span style="color: var(--red);">' + (data.error || 'Failed') + '</span>';
                }
            } else {
                statusEl.innerHTML = '<span style="color: var(--red);">Service unavailable. Try again later.</span>';
            }
        } catch (e) {
            if (statusEl) statusEl.innerHTML = '<span style="color: var(--red);">Network error. Try again later.</span>';
        }
    }

    async function unsubscribeEmail() {
        const email = document.getElementById('unsubscribe-email')?.value?.trim();
        const statusEl = document.getElementById('unsubscribe-status');
        if (!email || !email.includes('@')) {
            if (statusEl) statusEl.innerHTML = '<span style="color: var(--red);">Please enter your email.</span>';
            return;
        }
        try {
            const res = await fetch('/.netlify/functions/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, action: 'unsubscribe' }),
            });
            const text = await res.text();
            if (text.startsWith('{')) {
                const data = JSON.parse(text);
                if (statusEl) statusEl.innerHTML = '<span style="color: var(--green-600);">' + (data.message || 'Unsubscribed') + '</span>';
            }
        } catch (e) {
            if (statusEl) statusEl.innerHTML = '<span style="color: var(--red);">Network error.</span>';
        }
    }

    function checkAlerts() {
        if (!('Notification' in window) || Notification.permission !== 'granted') return;
        alertConfig.forEach(a => {
            const data = aqiData[a.city];
            if (data && data.pm25 != null && data.pm25 > alertPM25(a)) {
                new Notification(`JanVayu Alert: ${CITIES[a.city]?.name}`, {
                    body: `PM2.5 is ${Math.round(data.pm25)} µg/m³, above your alert level of ${Math.round(alertPM25(a))} µg/m³.`,
                    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🌫</text></svg>',
                    tag: `janvayu-${a.city}`
                });
            }
        });
        renderAlertCityStatus();
    }

    function renderAlertCityStatus() {
        const el = document.getElementById('alert-city-status');
        if (!el) return;
        const cities = ['delhi', 'mumbai', 'kolkata', 'chennai', 'bangalore', 'hyderabad', 'lucknow', 'patna'];
        el.innerHTML = cities.map(c => {
            const data = aqiData[c];
            const aqi = data?.aqi || '?';
            const color = data ? getAQITextColor(data.aqi) : 'var(--text-3)';
            return `<div class="card" style="padding: 0.75rem; text-align: center;">
                <div style="font-size: 0.75rem; font-weight: 600;">${CITIES[c]?.name}</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: ${color};">${aqi}</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">${data ? getAQILabel(data.aqi) : 'No data'}</div>
            </div>`;
        }).join('');
    }

    // ── Should I Go Outside? ──
    function checkGoOutside() {
        const cityKey = document.getElementById('outside-city')?.value;
        if (!cityKey) return;
        const data = aqiData[cityKey];
        const activity = document.getElementById('outside-activity').value;
        const duration = parseInt(document.getElementById('outside-duration').value);
        const health = document.getElementById('outside-health').value;
        const resultEl = document.getElementById('outside-result');
        const detailsEl = document.getElementById('outside-details');

        if (!data) {
            resultEl.innerHTML = '<p style="color: var(--text-3);">No data available for this city yet. Wait for data to load.</p>';
            return;
        }

        const aqi = data.aqi;
        const pm25 = measuredPM25(data);

        // Risk multipliers
        const activityMult = { commute: 1, walk: 1.5, jog: 3, cycle: 2.5, kids: 2, construction: 4 };
        const healthMult = { healthy: 1, child: 2, elderly: 1.8, respiratory: 3, cardiac: 2.5, pregnant: 2 };
        const durationMult = duration / 60;

        const riskScore = (aqi / 50) * (activityMult[activity] || 1) * (healthMult[health] || 1) * durationMult;

        let verdict, color, emoji, advice, maskRec;
        if (riskScore < 2) { verdict = 'YES, safe to go'; color = 'var(--ink-green)'; emoji = ''; advice = 'Air quality is acceptable for your activity.'; maskRec = 'No mask needed.'; }
        else if (riskScore < 5) { verdict = 'CAUTION: limit exposure'; color = 'var(--ink-amber)'; emoji = ''; advice = 'Consider reducing time outdoors or intensity of activity.'; maskRec = 'N95 mask recommended if sensitive.'; }
        else if (riskScore < 10) { verdict = 'NO: avoid if possible'; color = 'var(--ink-orange)'; emoji = ''; advice = 'Postpone outdoor activities. If unavoidable, wear protection.'; maskRec = 'N95 mask essential.'; }
        else { verdict = 'STAY INDOORS'; color = 'var(--ink-red)'; emoji = ''; advice = 'Dangerous air quality. Stay indoors with windows closed.'; maskRec = 'N95/N99 mask essential. Consider air purifier.'; }

        resultEl.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">${emoji}</div>
            <div style="font-size: 1.5rem; font-weight: 700; color: ${color}; margin-bottom: 0.5rem;">${verdict}</div>
            <div style="font-size: 0.9rem; color: var(--text-2); margin-bottom: 1rem;">${advice}</div>
            <div style="font-size: 0.85rem; padding: 0.75rem; background: var(--bg-section); border-radius: var(--radius);">
                <strong>Mask:</strong> ${maskRec}<br>
                <strong>Current AQI:</strong> ${aqi} (${getAQILabel(aqi)})<br>
                <strong>PM2.5:</strong> ${pm25 === null ? 'not reported by this station' : pm25 + ' µg/m³ (' + getWHOMultiple(pm25) + 'x WHO guideline)'}<br>
                <em>Rule-of-thumb score from JanVayu's own multipliers, not a medical threshold.</em>
            </div>`;

        detailsEl.style.display = 'block';
        document.getElementById('outside-breakdown').innerHTML = `
            <div class="grid-4" style="gap: 0.75rem; text-align: center;">
                <div class="card" style="padding: 0.75rem;"><div style="font-size: 0.7rem; color: var(--text-3);">Risk Score</div><div style="font-size: 1.25rem; font-weight: 700; color: ${color};">${riskScore.toFixed(1)}</div></div>
                <div class="card" style="padding: 0.75rem;"><div style="font-size: 0.7rem; color: var(--text-3);">Cigarette Equiv.</div><div style="font-size: 1.25rem; font-weight: 700;">${((pm25 * duration / 60 / 24) / 22).toFixed(1)}</div></div>
                <div class="card" style="padding: 0.75rem;"><div style="font-size: 0.7rem; color: var(--text-3);">WHO Multiple</div><div style="font-size: 1.25rem; font-weight: 700;">${getWHOMultiple(pm25)}x</div></div>
                <div class="card" style="padding: 0.75rem;"><div style="font-size: 0.7rem; color: var(--text-3);">Best Time</div><div style="font-size: 1.25rem; font-weight: 700;">${aqi > 200 ? 'Avoid' : 'Check forecast'}</div></div>
            </div>`;
    }

    // ── School Closure Predictor ──
    // GRAP's stage bands are written on the CPCB AQI scale. WAQI's `aqi` is the
    // US-EPA scale, which reads far lower than CPCB once PM2.5 passes about 90
    // ug/m3 (PM2.5 150: US 200, CPCB 323), so comparing it with the bands showed
    // "Normal" on air that is already in the Stage II range. This converts the
    // PM2.5 concentration with the CPCB breakpoints instead (same table as
    // netlify/functions/lib/calc.mjs, which a test holds equal). PM2.5 alone is a
    // lower bound on the official AQI, which takes the worst pollutant.
    const CPCB_PM25_BANDS = [[0, 30, 0, 50], [31, 60, 51, 100], [61, 90, 101, 200], [91, 120, 201, 300], [121, 250, 301, 400]];
    function pm25ToCpcbAqi(pm25) {
        if (pm25 == null || isNaN(pm25) || pm25 < 0) return null;
        for (const [cLo, cHi, iLo, iHi] of CPCB_PM25_BANDS) {
            if (pm25 <= cHi) return Math.round(Math.max(iLo, iLo + ((pm25 - cLo) / (cHi - cLo)) * (iHi - iLo)));
        }
        return Math.min(500, Math.round(401 + ((pm25 - 250) / 130) * 99));
    }

    function updateSchoolPrediction() {
        // GRAP is invoked on Delhi's AQI, so Delhi leads. Where Delhi has no
        // PM2.5, fall back to the mean of the NCR cities that do.
        const ncrCities = ['delhi', 'gurgaon', 'noida', 'faridabad', 'ghaziabad'];
        const ncrAqis = ncrCities.map(c => pm25ToCpcbAqi(measuredPM25(aqiData[c]))).filter(v => v != null);
        const delhiAqi = pm25ToCpcbAqi(measuredPM25(aqiData['delhi']));
        const avgAQI = delhiAqi != null ? delhiAqi
            : (ncrAqis.length ? ncrAqis.reduce((a, b) => a + b, 0) / ncrAqis.length : 0);
        const basis = delhiAqi != null ? "Delhi's" : 'the NCR average of';

        let stage, stageColor, schoolStatus, schoolColor;
        // Both colours are painted as text, so they are tokens: #F97316 reads
        // 2.80:1 on white, under even the 3:1 large-text bar.
        if (!avgAQI) { stage = 'unknown'; stageColor = 'var(--text-3)'; schoolStatus = 'No live PM2.5 reading yet'; schoolColor = 'var(--text-3)'; }
        else if (avgAQI <= 200) { stage = 'Normal'; stageColor = 'var(--ink-green)'; schoolStatus = 'All schools OPEN'; schoolColor = 'var(--ink-green)'; }
        else if (avgAQI <= 300) { stage = 'Stage I'; stageColor = 'var(--ink-amber)'; schoolStatus = 'Schools OPEN (no school-specific GRAP measure at this stage)'; schoolColor = 'var(--ink-amber)'; }
        else if (avgAQI <= 400) { stage = 'Stage II'; stageColor = 'var(--ink-orange)'; schoolStatus = 'Schools OPEN (no school-specific GRAP measure at this stage)'; schoolColor = 'var(--ink-orange)'; }
        else if (avgAQI <= 450) { stage = 'Stage III'; stageColor = 'var(--ink-red)'; schoolStatus = 'Hybrid classes (physical + online) up to Class V'; schoolColor = 'var(--ink-red)'; }
        else { stage = 'Stage IV'; stageColor = 'var(--ink-violet)'; schoolStatus = 'Hybrid classes up to Class V, and Classes VI-IX and XI in Delhi and other listed NCR districts'; schoolColor = 'var(--ink-violet)'; }

        const grapEl = document.getElementById('grap-status');
        if (grapEl) {
            grapEl.innerHTML = `
                <div style="text-align: center; padding: 1rem;">
                    <div style="font-size: 0.85rem; color: var(--text-3);">${basis} PM2.5 as a CPCB-scale AQI, an estimate</div>
                    <div style="font-size: 2.5rem; font-weight: 700; color: ${stageColor};">${avgAQI ? Math.round(avgAQI) : '?'}</div>
                    <div style="font-size: 1.25rem; font-weight: 700; color: ${stageColor}; margin-top: 0.5rem;">GRAP ${stage}</div>
                </div>`;
        }
        const predEl = document.getElementById('school-prediction');
        if (predEl) {
            predEl.innerHTML = `
                <div style="text-align: center; padding: 1rem;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${schoolColor}; margin-bottom: 0.5rem;">${schoolStatus}</div>
                    <p style="font-size: 0.85rem; color: var(--text-2);">Based on ${basis} PM2.5-derived CPCB-scale AQI of ${Math.round(avgAQI)}. GRAP stages are invoked in advance by CAQM on the IMD/IITM forecast of Delhi's AQI (CAQM GRAP, revised 29 Sep 2026). This page converts live PM2.5 to the CPCB scale and applies the stage bands as an estimate. The official AQI takes the worst pollutant, so the real figure can be higher, and the stage in force is whatever CAQM has ordered.</p>
                </div>`;
        }

        const gridEl = document.getElementById('ncr-school-grid');
        if (gridEl) {
            // CPCB scale, to match the stage above (WAQI's own AQI is US-EPA).
            const cpcbBand = (v) => v <= 50 ? ['Good', 'var(--ink-green)'] : v <= 100 ? ['Satisfactory', 'var(--ink-green)']
                : v <= 200 ? ['Moderate', 'var(--ink-amber)'] : v <= 300 ? ['Poor', 'var(--ink-orange)']
                : v <= 400 ? ['Very poor', 'var(--ink-red)'] : ['Severe', 'var(--ink-violet)'];
            gridEl.innerHTML = ncrCities.map(c => {
                const aqi = pm25ToCpcbAqi(measuredPM25(aqiData[c]));
                const band = aqi == null ? ['No reading', 'var(--text-3)'] : cpcbBand(aqi);
                return `<div class="card" style="padding: 0.75rem; text-align: center;">
                    <div style="font-size: 0.75rem; font-weight: 600;">${CITIES[c]?.name}</div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${band[1]};">${aqi == null ? '?' : aqi}</div>
                    <div style="font-size: 0.65rem; color: var(--text-3);">${band[0]}</div>
                </div>`;
            }).join('');
        }
    }

    // ── Personal Exposure Report ──
    // Annual PM2.5 by city, all from the site's 2024 satellite layer (SatPM2.5
    // V6GL03 district means, data/district-points.json); scripts/check-city-annual.py
    // holds the district each city is read from and fails if a value here
    // drifts from it. One source for every city, because the calculators that
    // read this compare cities. Until October 2026 four of these were IQAir
    // 2025 station means and 29 were "working values" matched to nothing.
    const CITY_ANNUAL_PM25 = {
        delhi: 89.3, gurgaon: 61.2, noida: 69.8, ghaziabad: 71.8, mumbai: 39.7, kolkata: 48.2,
        chennai: 31.5, bangalore: 32.0, hyderabad: 37.8, faridabad: 69.1, lucknow: 56.1, kanpur: 54.6,
        patna: 62.2, jaipur: 48.4, ahmedabad: 42.9, pune: 38.1, chandigarh: 61.1, varanasi: 56.0,
        agra: 53.9, bhopal: 42.4, indore: 42.2, nagpur: 39.4, kochi: 24.4, visakhapatnam: 34.7,
        thiruvananthapuram: 21.5, coimbatore: 24.5, muzaffarpur: 60.6, gaya: 52.7, raipur: 44.6, jodhpur: 37.8,
        guwahati: 43.3, dehradun: 37.4, amritsar: 60.5
    };
    const ANNUAL_PM25_SOURCE = '2024 satellite estimate, district mean';

    async function generateExposureReport() {
        try { await ensureChartJs(); } catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Chart.js'); return; }
        const cityKey = document.getElementById('exposure-city')?.value;
        if (!cityKey) return;
        const age = parseInt(document.getElementById('exposure-age')?.value || 30);
        const outdoorHours = parseFloat(document.getElementById('exposure-hours')?.value || 4);

        const annualPM25 = CITY_ANNUAL_PM25[cityKey] || null;
        const cityName = CITIES[cityKey]?.name || cityKey;
        if (!annualPM25) {
            document.getElementById('exposure-results').style.display = 'block';
            document.getElementById('exposure-stats').innerHTML = '<p style="color: var(--text-3);">No annual PM2.5 figure for ' + escapeHtml(cityName) + ' yet, so there is no report to draw.</p>';
            const interp = document.getElementById('exposure-interpretation');
            if (interp) interp.innerHTML = '';
            return;
        }

        // Monthly PM2.5 pattern: illustrative multipliers on the annual mean, not a published monthly series.
        const isNorth = CITIES[cityKey]?.region === 'north';
        const monthlyMultipliers = isNorth
            ? [1.8, 1.5, 1.0, 0.7, 0.6, 0.5, 0.4, 0.4, 0.6, 1.2, 2.2, 2.0]
            : [1.1, 1.0, 0.9, 0.8, 0.8, 0.7, 0.7, 0.7, 0.8, 1.0, 1.2, 1.2];
        const monthlyPM25 = monthlyMultipliers.map(m => Math.round(annualPM25 * m));

        const daysAbove100 = monthlyPM25.filter(m => m > 100).length * 30;
        const cigaretteEquiv = ((annualPM25 * outdoorHours / 24) / 22 * 365).toFixed(0);
        // AQLI: 0.98 years per 10 µg/m³ of sustained PM2.5 above the WHO guideline (5).
        // AQLI is built on residential, sustained exposure, so outdoor hours do not scale it.
        const lifeYearsLost = ((annualPM25 - 5) * 0.098).toFixed(1);

        document.getElementById('exposure-results').style.display = 'block';
        document.getElementById('exposure-stats').innerHTML = `
            <div class="card" style="padding: 1rem; text-align: center; border-left: 3px solid var(--red);">
                <div style="font-size: 0.7rem; color: var(--text-3);">Annual PM2.5</div>
                <div style="font-size: 1.75rem; font-weight: 700; color: ${getPM25TextColor(annualPM25)};">${annualPM25}</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">${getWHOMultiple(annualPM25)}x WHO</div>
            </div>
            <div class="card" style="padding: 1rem; text-align: center; border-left: 3px solid var(--amber);">
                <div style="font-size: 0.7rem; color: var(--text-3);">Cigarette Equivalent</div>
                <div style="font-size: 1.75rem; font-weight: 700;">${cigaretteEquiv}</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">cigarettes/year</div>
            </div>
            <div class="card" style="padding: 1rem; text-align: center; border-left: 3px solid var(--purple);">
                <div style="font-size: 0.7rem; color: var(--text-3);">Life Years at Risk</div>
                <div style="font-size: 1.75rem; font-weight: 700;">${lifeYearsLost}</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">years of life expectancy</div>
            </div>
            <div class="card" style="padding: 1rem; text-align: center; border-left: 3px solid var(--blue);">
                <div style="font-size: 0.7rem; color: var(--text-3);">Annual mean vs WHO</div>
                <div style="font-size: 1.75rem; font-weight: 700;">${getWHOMultiple(annualPM25)}x</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">the WHO annual guideline of 5 µg/m³</div>
            </div>`;

        document.getElementById('exposure-interpretation').innerHTML = `
            <p><strong>Living in ${escapeHtml(cityName)}</strong>, you breathe air with an annual average PM2.5 of <strong>${annualPM25} µg/m³</strong>, which is <strong>${getWHOMultiple(annualPM25)}x the WHO guideline</strong> of 5 µg/m³.</p>
            <p style="margin-top: 0.75rem;">With ${escapeHtml(outdoorHours)} hours outdoors daily, your annual pollution exposure is equivalent to smoking approximately <strong>${cigaretteEquiv} cigarettes per year</strong> (${(cigaretteEquiv/365).toFixed(1)} per day).</p>
            <p style="margin-top: 0.75rem;">Research suggests this level of exposure reduces life expectancy by approximately <strong>${lifeYearsLost} years</strong> compared to breathing WHO-guideline air.</p>
            <p style="margin-top: 0.75rem; color: var(--text-3); font-size: 0.8rem;"><em>Life-expectancy estimate from the Air Quality Life Index (AQLI 2025); cigarette figure is a Berkeley Earth rule of thumb (outdoor-hours scaling is JanVayu's own choice), not a medical equivalence. Annual PM2.5 is a ${ANNUAL_PM25_SOURCE} (SatPM2.5), usually lower than a city-centre monitor reads. The monthly bars use an illustrative seasonal pattern, not measured monthly data. Individual risk varies with genetics, pre-existing conditions, and indoor air quality.</em></p>`;

        // Chart
        setTimeout(() => {
            const ctx = document.getElementById('exposureChart');
            if (ctx) {
                if (charts.exposure) charts.exposure.destroy();
                const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                charts.exposure = new Chart(ctx, {
                    type: 'bar', data: {
                        labels: months,
                        datasets: [{
                            label: 'PM2.5 (µg/m³), illustrative monthly pattern', data: monthlyPM25,
                            backgroundColor: monthlyPM25.map(v => getPM25Color(v)),
                            borderRadius: 4
                        }, {
                            label: 'WHO Guideline', data: Array(12).fill(5),
                            type: 'line', borderColor: '#22C55E', borderDash: [5,5], fill: false, pointRadius: 0
                        }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, scales: { y: { max: Math.max(...monthlyPM25) + 20 } }, plugins: { legend: { display: true, labels: { font: { size: 10 } } } } }
                });
            }
        }, 200);
    }


    // ── Exposure Diary ──
    const DIARY_ACTIVITIES = {
        sleeping_indoor:  { label: 'Sleeping (indoors)',            multiplier: 0.3  },
        office_ac:        { label: 'Working (office/AC)',           multiplier: 0.3  },
        office_outdoor:   { label: 'Working (outdoor)',             multiplier: 1.0  },
        cooking_solid:    { label: 'Cooking (solid fuel)',          multiplier: 15.0 },
        cooking_lpg:      { label: 'Cooking (LPG/electric)',       multiplier: 0.5  },
        auto_rickshaw:    { label: 'Commuting (auto-rickshaw)',    multiplier: 1.5  },
        car_ac:           { label: 'Commuting (car AC)',           multiplier: 0.4  },
        bus:              { label: 'Commuting (bus)',               multiplier: 0.9  },
        metro:            { label: 'Commuting (metro)',             multiplier: 0.3  },
        cycling:          { label: 'Commuting (cycling)',           multiplier: 2.5  },
        walking:          { label: 'Commuting (walking)',           multiplier: 1.0  },
        motorcycle:       { label: 'Commuting (motorcycle)',       multiplier: 1.4  },
        exercise_outdoor: { label: 'Exercising (outdoor)',         multiplier: 2.5  },
        school:           { label: 'School/College',               multiplier: 0.5  },
        market:           { label: 'Shopping/Market',              multiplier: 1.2  },
        other_indoor:     { label: 'Other (indoors)',              multiplier: 0.3  }
    };

    const DIARY_DEFAULTS = [
        { activity: 'sleeping_indoor', hours: 8 },
        { activity: 'office_ac', hours: 8 },
        { activity: 'auto_rickshaw', hours: 2 },
        { activity: 'walking', hours: 1 },
        { activity: 'cooking_lpg', hours: 1 },
        { activity: 'other_indoor', hours: 4 }
    ];

    const DIARY_COLORS = [
        '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899',
        '#14B8A6', '#F97316', '#6366F1', '#84CC16', '#06B6D4', '#E11D48',
        '#A855F7', '#22D3EE', '#FB923C', '#4ADE80'
    ];

    const DIARY_RECOMMENDATIONS_DB = {
        cooking_solid: [
            { text: 'Switch from chulha/biomass to LPG: in the HAPIN trial, LPG cut kitchen PM2.5 by about 92%.', saving: 14.5 },
            { text: 'If LPG is not available, use an improved cookstove with a chimney to cut smoke exposure.', saving: 8.0 },
            { text: 'Cook outdoors or in a well-ventilated separate kitchen to reduce indoor smoke accumulation.', saving: 5.0 }
        ],
        auto_rickshaw: [
            { text: 'Switch from auto-rickshaw to metro: may cut PM2.5 exposure compared with open-air travel.', saving: 1.2 },
            { text: 'If auto-rickshaw is your only option, use a well-fitting N95 mask during commute.', saving: 0.6 },
            { text: 'Shift commute timing to early morning (before 8 AM) when traffic emissions are lower.', saving: 0.3 }
        ],
        cycling: [
            { text: 'Cycle on less-trafficked routes or greenway paths to reduce direct exhaust exposure.', saving: 0.5 },
            { text: 'Wear a pollution mask (N95/N99) while cycling; a certified N95 filters at least 95% of test particles.', saving: 1.5 },
            { text: 'Shift cycling to early morning (5-7 AM) when vehicular emissions are lowest.', saving: 0.5 }
        ],
        exercise_outdoor: [
            { text: 'Check AQI before exercising outdoors. Consider skipping outdoor workouts on high-AQI days.', saving: 0.8 },
            { text: 'Exercise in parks or green spaces away from roads to reduce exposure.', saving: 0.7 },
            { text: 'Shift outdoor exercise to early morning (5-7 AM) for lower pollution levels.', saving: 0.5 }
        ],
        motorcycle: [
            { text: 'Use a full-face helmet with visor closed to reduce particulate inhalation.', saving: 0.3 },
            { text: 'Switch to metro or car AC for heavily polluted routes.', saving: 1.0 },
            { text: 'Wear a pollution mask under your helmet on high-AQI days.', saving: 0.5 }
        ],
        walking: [
            { text: 'Walk on inner lanes or park paths away from main roads to cut exposure.', saving: 0.3 },
            { text: 'Wear a well-fitting N95 mask while walking in polluted areas.', saving: 0.6 },
            { text: 'Avoid walking during rush hours (8-10 AM, 5-8 PM) when traffic emissions peak.', saving: 0.2 }
        ],
        market: [
            { text: 'Visit markets during off-peak hours to avoid traffic-related pollution spikes.', saving: 0.2 },
            { text: 'Choose indoor malls or shops with AC filtration over open-air markets when AQI is high.', saving: 0.5 },
            { text: 'Wear an N95 mask in crowded outdoor market areas.', saving: 0.4 }
        ],
        bus: [
            { text: 'Choose AC buses over non-AC ones: closed windows with AC filtration reduce exposure.', saving: 0.3 },
            { text: 'Sit away from windows and doors on non-AC buses to reduce direct exhaust intake.', saving: 0.1 },
            { text: 'Switch to metro where available for the lowest commute exposure.', saving: 0.6 }
        ],
        office_outdoor: [
            { text: 'Wear an N95 mask during outdoor work shifts, especially near roads or construction.', saving: 0.6 },
            { text: 'Take indoor breaks every hour to lower cumulative exposure.', saving: 0.2 },
            { text: 'Request employer to provide portable air filtration for outdoor work stations.', saving: 0.3 }
        ]
    };

    function buildDiaryBlockHTML(activity, hours, index) {
        var optionsHTML = Object.entries(DIARY_ACTIVITIES).map(function(pair) {
            return '<option value="' + pair[0] + '"' + (pair[0] === activity ? ' selected' : '') + '>' + pair[1].label + '</option>';
        }).join('');
        return '<div class="diary-block" data-index="' + index + '" style="display:flex;gap:0.5rem;align-items:center;margin-bottom:0.5rem;flex-wrap:wrap;">' +
            '<select class="form-select" onchange="updateDiaryHours()" style="flex:2;min-width:180px;font-size:0.85rem;">' + optionsHTML + '</select>' +
            '<input type="number" class="form-input" value="' + hours + '" min="0.5" max="12" step="0.5" onchange="updateDiaryHours()" style="width:70px;font-size:0.85rem;text-align:center;">' +
            '<span style="font-size:0.75rem;color:var(--text-3);min-width:24px;">hrs</span>' +
            '<button onclick="removeDiaryBlock(' + index + ')" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:1.1rem;padding:2px 6px;" title="Remove">&times;</button>' +
            '</div>';
    }

    function initExposureDiary() {
        var container = document.getElementById('diary-blocks');
        if (!container) return;
        container.innerHTML = '';
        DIARY_DEFAULTS.forEach(function(d, i) {
            container.innerHTML += buildDiaryBlockHTML(d.activity, d.hours, i);
        });
        updateDiaryHours();
        renderDiaryHistory();
    }

    function addDiaryBlock() {
        var container = document.getElementById('diary-blocks');
        if (!container) return;
        var blocks = container.querySelectorAll('.diary-block');
        var nextIndex = blocks.length;
        var div = document.createElement('div');
        div.innerHTML = buildDiaryBlockHTML('other_indoor', 1, nextIndex);
        container.appendChild(div.firstChild);
        updateDiaryHours();
    }

    function removeDiaryBlock(index) {
        var container = document.getElementById('diary-blocks');
        if (!container) return;
        var blocks = container.querySelectorAll('.diary-block');
        if (blocks.length <= 1) return;
        var block = container.querySelector('.diary-block[data-index="' + index + '"]');
        if (block) block.remove();
        container.querySelectorAll('.diary-block').forEach(function(b, i) {
            b.dataset.index = i;
            var btn = b.querySelector('button');
            if (btn) btn.setAttribute('onclick', 'removeDiaryBlock(' + i + ')');
        });
        updateDiaryHours();
    }

    function getDiaryEntries() {
        var container = document.getElementById('diary-blocks');
        if (!container) return [];
        var entries = [];
        container.querySelectorAll('.diary-block').forEach(function(block) {
            var sel = block.querySelector('select');
            var inp = block.querySelector('input');
            if (sel && inp) {
                entries.push({ activity: sel.value, hours: parseFloat(inp.value) || 0 });
            }
        });
        return entries;
    }

    function updateDiaryHours() {
        var entries = getDiaryEntries();
        var total = entries.reduce(function(s, e) { return s + e.hours; }, 0);
        var el = document.getElementById('diary-hours-total');
        if (el) {
            var diff = 24 - total;
            if (Math.abs(diff) < 0.01) {
                el.innerHTML = '<span style="color:var(--green-700);">Total: 24 hrs (complete day)</span>';
            } else if (diff > 0) {
                el.innerHTML = '<span style="color:var(--amber);">Total: ' + total.toFixed(1) + ' hrs (' + diff.toFixed(1) + ' hrs unaccounted)</span>';
            } else {
                el.innerHTML = '<span style="color:var(--red);">Total: ' + total.toFixed(1) + ' hrs (exceeds 24 hrs by ' + Math.abs(diff).toFixed(1) + ')</span>';
            }
        }
    }

    function calculateExposureDiary() {
        var entries = getDiaryEntries();
        var totalHours = entries.reduce(function(s, e) { return s + e.hours; }, 0);

        if (totalHours < 1) {
            alert('Please add at least one activity to your daily routine.');
            return;
        }

        var cityKey = document.getElementById('diary-city') ? document.getElementById('diary-city').value : '';
        if (!cityKey) return;
        var cityName = (CITIES[cityKey] && CITIES[cityKey].name) || cityKey;

        // Get ambient PM2.5: prefer live data, fall back to annual average
        var livePM25 = measuredPM25(aqiData[cityKey]);
        var ambientPM25 = livePM25 || CITY_ANNUAL_PM25[cityKey] || null;
        var dataSource = livePM25 ? 'live' : 'annual average';
        if (!ambientPM25) {
            alert('There is no live PM2.5 reading or annual figure for ' + cityName + ' right now, so the exposure cannot be calculated.');
            return;
        }

        // Calculate per-activity exposure
        var breakdown = entries.map(function(e, i) {
            var act = DIARY_ACTIVITIES[e.activity];
            var effectivePM25 = ambientPM25 * act.multiplier;
            var exposureContrib = e.hours * effectivePM25;
            return {
                activity: e.activity,
                label: act.label,
                hours: e.hours,
                multiplier: act.multiplier,
                effectivePM25: effectivePM25,
                exposureContrib: exposureContrib,
                color: DIARY_COLORS[i % DIARY_COLORS.length]
            };
        });

        // Weighted daily exposure = sum(hours * multiplier * ambient) / totalHours
        var totalExposureHours = breakdown.reduce(function(s, b) { return s + b.exposureContrib; }, 0);
        var weightedPM25 = totalExposureHours / (totalHours || 24);

        // Cigarette equivalence (Berkeley Earth: 22 ug/m3 per day = 1 cigarette)
        var cigsPerDay = weightedPM25 / 22;
        var cigsPerYear = cigsPerDay * 365;

        // Life-expectancy loss (AQLI formula)
        var lifeYearsLost = Math.max(0, (weightedPM25 - 5) / 10 * 0.98);

        // Worst exposure window
        var worstActivity = breakdown.reduce(function(max, b) {
            return b.effectivePM25 > max.effectivePM25 ? b : max;
        }, breakdown[0]);

        // Show results
        var resultsDiv = document.getElementById('diary-results');
        if (resultsDiv) resultsDiv.style.display = 'block';

        // Stats cards — swatch colour for the accent bar, legible variant for the number text
        var pm25Color = getPM25Color(weightedPM25);
        var pm25Text = getPM25TextColor(weightedPM25);
        document.getElementById('diary-stats').innerHTML =
            '<div class="card" style="padding:1rem;text-align:center;border-left:3px solid ' + pm25Color + ';">' +
                '<div style="font-size:0.7rem;color:var(--text-3);">Daily Weighted PM2.5</div>' +
                '<div style="font-size:1.75rem;font-weight:700;color:' + pm25Text + ';">' + weightedPM25.toFixed(1) + '</div>' +
                '<div style="font-size:0.65rem;color:var(--text-3);">µg/m³ (' + getWHOMultiple(weightedPM25) + 'x WHO)</div>' +
            '</div>' +
            '<div class="card" style="padding:1rem;text-align:center;border-left:3px solid var(--amber);">' +
                '<div style="font-size:0.7rem;color:var(--text-3);">Cigarette Equivalent</div>' +
                '<div style="font-size:1.75rem;font-weight:700;">' + cigsPerDay.toFixed(1) + '</div>' +
                '<div style="font-size:0.65rem;color:var(--text-3);">/day (' + cigsPerYear.toFixed(0) + '/year)</div>' +
            '</div>' +
            '<div class="card" style="padding:1rem;text-align:center;border-left:3px solid var(--purple);">' +
                '<div style="font-size:0.7rem;color:var(--text-3);">Life-Expectancy Loss</div>' +
                '<div style="font-size:1.75rem;font-weight:700;">' + lifeYearsLost.toFixed(1) + '</div>' +
                '<div style="font-size:0.65rem;color:var(--text-3);">years (AQLI estimate)</div>' +
            '</div>' +
            '<div class="card" style="padding:1rem;text-align:center;border-left:3px solid var(--red);">' +
                '<div style="font-size:0.7rem;color:var(--text-3);">Worst Exposure</div>' +
                '<div style="font-size:1.1rem;font-weight:700;color:var(--red);">' + escapeHtml(worstActivity.label) + '</div>' +
                '<div style="font-size:0.65rem;color:var(--text-3);">' + worstActivity.effectivePM25.toFixed(0) + ' µg/m³ effective</div>' +
            '</div>';

        // Stacked horizontal bar chart
        var totalContrib = breakdown.reduce(function(s, b) { return s + b.exposureContrib; }, 0);
        var barHTML = '<div style="display:flex;height:32px;border-radius:6px;overflow:hidden;border:1px solid var(--border);">';
        var legendHTML = '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;">';

        var sorted = breakdown.slice().sort(function(a, b) { return b.exposureContrib - a.exposureContrib; });
        sorted.forEach(function(b) {
            var pct = totalContrib > 0 ? (b.exposureContrib / totalContrib * 100) : 0;
            if (pct > 0.5) {
                barHTML += '<div style="width:' + pct.toFixed(1) + '%;background:' + b.color + ';display:flex;align-items:center;justify-content:center;font-size:0.6rem;color:#fff;font-weight:600;min-width:2px;" title="' + escapeHtml(b.label) + ': ' + pct.toFixed(1) + '%">' +
                    (pct > 8 ? pct.toFixed(0) + '%' : '') + '</div>';
            }
            legendHTML += '<span style="display:inline-flex;align-items:center;gap:3px;">' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + b.color + ';"></span>' +
                escapeHtml(b.label) + ' (' + pct.toFixed(1) + '%, ' + b.hours + 'h)</span>';
        });
        barHTML += '</div>';
        legendHTML += '</div>';

        // Details table
        barHTML += '<div style="margin-top:1rem;overflow-x:auto;"><table style="width:100%;font-size:0.78rem;border-collapse:collapse;">' +
            '<tr style="border-bottom:1px solid var(--border);"><th style="text-align:left;padding:4px 6px;">Activity</th><th style="text-align:right;padding:4px 6px;">Hours</th><th style="text-align:right;padding:4px 6px;">Multiplier (illustrative)</th><th style="text-align:right;padding:4px 6px;">Effective PM2.5</th><th style="text-align:right;padding:4px 6px;">% of Exposure</th></tr>';
        sorted.forEach(function(b) {
            var pct = totalContrib > 0 ? (b.exposureContrib / totalContrib * 100) : 0;
            barHTML += '<tr style="border-bottom:1px solid var(--border);">' +
                '<td style="padding:4px 6px;"><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + b.color + ';margin-right:4px;"></span>' + escapeHtml(b.label) + '</td>' +
                '<td style="text-align:right;padding:4px 6px;">' + b.hours + '</td>' +
                '<td style="text-align:right;padding:4px 6px;">' + b.multiplier + 'x</td>' +
                '<td style="text-align:right;padding:4px 6px;color:' + getPM25TextColor(b.effectivePM25) + ';">' + b.effectivePM25.toFixed(0) + '</td>' +
                '<td style="text-align:right;padding:4px 6px;">' + pct.toFixed(1) + '%</td></tr>';
        });
        barHTML += '</table></div>';

        document.getElementById('diary-bar-chart').innerHTML = barHTML;
        document.getElementById('diary-bar-legend').innerHTML = legendHTML;

        // Recommendations
        var recs = generateDiaryRecommendations(sorted, ambientPM25, weightedPM25);
        document.getElementById('diary-recommendations').innerHTML = recs;

        // Data source note
        document.getElementById('diary-recommendations').innerHTML += '<p style="margin-top:1rem;font-size:0.75rem;color:var(--text-3);border-top:1px solid var(--border);padding-top:0.75rem;">' +
            '<strong>' + escapeHtml(cityName) + '</strong> ambient PM2.5: <strong>' + ambientPM25.toFixed(0) + ' µg/m³</strong> (' + escapeHtml(dataSource) + ').<br>' +
            'Cigarette equivalence: Berkeley Earth (22 µg/m³/day). Life-expectancy loss: AQLI methodology. The activity multipliers (how much of the outdoor level reaches you) are illustrative working values, not published figures.' +
            '</p>';

        // WhatsApp share button
        document.getElementById('diary-recommendations').innerHTML += '<div style="text-align: center; margin-top: 1rem;">' +
            '<button onclick="shareExposureDiaryWhatsApp()" style="background: #0f766e; color: white; border: none; border-radius: 8px; padding: 8px 16px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.616l4.584-1.476A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.818-6.296-2.187l-.44-.362-3.26 1.05 1.07-3.188-.394-.46A9.95 9.95 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>' +
            'Share on WhatsApp</button></div>';

        // Save to localStorage
        saveDiaryResult(cityKey, weightedPM25, cigsPerDay, lifeYearsLost, worstActivity.label);
        renderDiaryHistory();

        // Scroll to results
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function generateDiaryRecommendations(sortedBreakdown, ambientPM25, weightedPM25) {
        var html = '';
        var recCount = 0;

        for (var idx = 0; idx < sortedBreakdown.length; idx++) {
            if (recCount >= 3) break;
            var item = sortedBreakdown[idx];
            var recs = DIARY_RECOMMENDATIONS_DB[item.activity];
            if (recs && recs.length > 0) {
                var rec = recs[0];
                var savedPM25 = (rec.saving * ambientPM25 * item.hours / 24).toFixed(1);
                html += '<div style="padding:0.75rem;background:var(--bg-section);border-radius:8px;margin-bottom:0.5rem;border-left:3px solid ' + item.color + ';">' +
                    '<div style="font-weight:600;font-size:0.85rem;margin-bottom:4px;">' + escapeHtml(item.label) + '</div>' +
                    '<p style="margin:0;font-size:0.8rem;">' + rec.text + '</p>' +
                    '<p style="margin:4px 0 0;font-size:0.75rem;color:var(--green-700);">Potential saving: ~' + savedPM25 + ' µg/m³ from daily weighted average</p>' +
                    '</div>';
                recCount++;
            }
        }

        if (recCount === 0) {
            html += '<div style="padding:0.75rem;background:var(--bg-section);border-radius:8px;margin-bottom:0.5rem;">' +
                '<p style="margin:0;font-size:0.85rem;">Your routine is relatively low-exposure. Keep windows closed during high-AQI periods and use an air purifier indoors for additional protection.</p></div>';
            html += '<div style="padding:0.75rem;background:var(--bg-section);border-radius:8px;margin-bottom:0.5rem;">' +
                '<p style="margin:0;font-size:0.85rem;">Check AQI before outdoor activities and consider wearing an N95 mask when PM2.5 exceeds 60 µg/m³.</p></div>';
            html += '<div style="padding:0.75rem;background:var(--bg-section);border-radius:8px;margin-bottom:0.5rem;">' +
                '<p style="margin:0;font-size:0.85rem;">Consider indoor plants and HEPA filtration to further reduce your baseline indoor exposure.</p></div>';
        }

        return html;
    }

    function saveDiaryResult(cityKey, weightedPM25, cigsPerDay, lifeYearsLost, worstActivity) {
        try {
            var key = 'janvayu-diary-history';
            var history = JSON.parse(localStorage.getItem(key) || '[]');
            history.push({
                date: new Date().toISOString().split('T')[0],
                city: (CITIES[cityKey] && CITIES[cityKey].name) || cityKey,
                cityKey: cityKey,
                weightedPM25: Math.round(weightedPM25 * 10) / 10,
                cigsPerDay: Math.round(cigsPerDay * 10) / 10,
                lifeYearsLost: Math.round(lifeYearsLost * 10) / 10,
                worstActivity: worstActivity
            });
            while (history.length > 52) history.shift();
            localStorage.setItem(key, JSON.stringify(history));
        } catch(e) {}
    }

    function renderDiaryHistory() {
        var el = document.getElementById('diary-history');
        if (!el) return;
        try {
            var history = JSON.parse(localStorage.getItem('janvayu-diary-history') || '[]');
            if (history.length === 0) {
                el.innerHTML = '<p style="color:var(--text-3);font-size:0.85rem;">No previous entries. Calculate your exposure to start tracking week-over-week.</p>';
                return;
            }

            var html = '<div style="overflow-x:auto;"><table style="width:100%;font-size:0.8rem;border-collapse:collapse;">' +
                '<tr style="border-bottom:2px solid var(--border);font-weight:600;"><td style="padding:6px;">Date</td><td style="padding:6px;">City</td><td style="padding:6px;text-align:right;">PM2.5</td><td style="padding:6px;text-align:right;">Cigs/Day</td><td style="padding:6px;text-align:right;">Life-Yrs Lost</td><td style="padding:6px;">Worst</td></tr>';

            var reversed = history.slice().reverse();
            reversed.forEach(function(entry, i) {
                var bgColor = i === 0 ? 'var(--bg-section)' : 'transparent';
                html += '<tr style="border-bottom:1px solid var(--border);background:' + bgColor + ';">' +
                    '<td style="padding:6px;">' + escapeHtml(entry.date) + '</td>' +
                    '<td style="padding:6px;">' + escapeHtml(entry.city) + '</td>' +
                    '<td style="padding:6px;text-align:right;color:' + getPM25TextColor(entry.weightedPM25) + ';font-weight:600;">' + escapeHtml(entry.weightedPM25) + '</td>' +
                    '<td style="padding:6px;text-align:right;">' + escapeHtml(entry.cigsPerDay) + '</td>' +
                    '<td style="padding:6px;text-align:right;">' + escapeHtml(entry.lifeYearsLost) + '</td>' +
                    '<td style="padding:6px;font-size:0.75rem;">' + escapeHtml(entry.worstActivity) + '</td></tr>';
            });
            html += '</table></div>';

            if (history.length >= 2) {
                var latest = history[history.length - 1].weightedPM25;
                var previous = history[history.length - 2].weightedPM25;
                var diff = latest - previous;
                var arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→';
                var color = diff > 0 ? 'var(--red)' : diff < 0 ? 'var(--green-700)' : 'var(--text-3)';
                var label = diff > 0 ? 'Exposure increased' : diff < 0 ? 'Exposure decreased' : 'No change';
                html = '<div style="margin-bottom:0.75rem;padding:0.5rem 0.75rem;background:var(--bg-section);border-radius:6px;display:inline-flex;align-items:center;gap:0.5rem;font-size:0.85rem;">' +
                    '<span style="font-size:1.2rem;color:' + color + ';">' + arrow + '</span>' +
                    '<span><strong>' + label + '</strong> since last entry (' + Math.abs(diff).toFixed(1) + ' µg/m³)</span></div>' + html;
            }

            el.innerHTML = html;
        } catch(e) {
            el.innerHTML = '<p style="color:var(--text-3);font-size:0.85rem;">Unable to load history.</p>';
        }
    }

    function clearDiaryHistory() {
        if (!confirm('Clear all saved exposure diary entries?')) return;
        try { localStorage.removeItem('janvayu-diary-history'); } catch(e) {}
        renderDiaryHistory();
    }

    // ── RTI Filing Assistant ──
    const RTI_AUTHORITIES = {
        delhi: { name: 'Delhi Pollution Control Committee', address: '4th Floor, ISBT Building, Kashmere Gate, Delhi-110006', pio: 'Public Information Officer, DPCC' },
        up: { name: 'UP Pollution Control Board', address: 'TC-12V, Vibhuti Khand, Gomti Nagar, Lucknow-226010', pio: 'PIO, UPPCB' },
        haryana: { name: 'Haryana State Pollution Control Board', address: 'C-11, Sector 6, Panchkula-134109', pio: 'PIO, HSPCB' },
        maharashtra: { name: 'Maharashtra Pollution Control Board', address: 'Kalpataru Point, Sion-Trombay Road, Mumbai-400088', pio: 'PIO, MPCB' },
        karnataka: { name: 'Karnataka State Pollution Control Board', address: '49, Parisara Bhavan, Church Street, Bangalore-560001', pio: 'PIO, KSPCB' },
        tamilnadu: { name: 'Tamil Nadu Pollution Control Board', address: '76, Mount Salai, Guindy, Chennai-600032', pio: 'PIO, TNPCB' },
        westbengal: { name: 'West Bengal Pollution Control Board', address: 'Paribesh Bhawan, 10A Block-LA, Sector-III, Salt Lake, Kolkata-700098', pio: 'PIO, WBPCB' },
        rajasthan: { name: 'Rajasthan State Pollution Control Board', address: '4, Institutional Area, Jhalana Dungri, Jaipur-302004', pio: 'PIO, RSPCB' },
        mp: { name: 'MP Pollution Control Board', address: 'Paryavaran Parisar, E-5 Arera Colony, Bhopal-462016', pio: 'PIO, MPPCB' },
        bihar: { name: 'Bihar State Pollution Control Board', address: 'Budh Marg, Patna-800001', pio: 'PIO, BSPCB' },
        punjab: { name: 'Punjab Pollution Control Board', address: 'Vatavaran Bhawan, Nabha Road, Patiala-147001', pio: 'PIO, PPCB' },
        gujarat: { name: 'Gujarat Pollution Control Board', address: 'Paryavaran Bhawan, Sector 10-A, Gandhinagar-382010', pio: 'PIO, GPCB' }
    };

    const RTI_QUESTIONS = {
        'ncap-funds': [
            'Total NCAP funds allocated to this state/city from 2019-20 to 2025-26 (year-wise).',
            'Amount spent under each head (monitoring, road dust, transport, waste management) with the percentage spent.',
            'List of projects approved, their current status, and completion timeline.',
            'Audit reports or utilization certificates submitted to MoEFCC.'
        ],
        'monitoring': [
            'Total number of CAAQMS (Continuous Ambient Air Quality Monitoring Stations) in the state/city.',
            'Number of stations currently operational vs non-operational, with reasons for downtime.',
            'Data completeness percentage for each station in the last 12 months.',
            'Plans for new monitoring stations and their proposed locations and timelines.'
        ],
        'industrial': [
            'List of industries classified as grossly polluting in the last 3 years.',
            'Number of show-cause notices, closure orders, and penalties issued for air pollution violations.',
            'Compliance status of thermal power plants with emission norms.',
            'Status of brick kilns transitioning to zig-zag technology.'
        ],
        'action-plan': [
            'Copy of the city-specific clean air action plan and its current implementation status.',
            'Progress on each action item with measurable outcomes achieved.',
            'Reasons for any delays or targets missed.',
            'Budget allocated vs spent on each action item.'
        ],
        'health-data': [
            'Number of respiratory disease cases reported in government hospitals in the last 5 years.',
            'Any health impact assessment studies conducted related to air pollution.',
            'Data on school closures due to air quality in the last 3 years.',
            'Any advisories issued to the public regarding air quality emergencies.'
        ]
    };

    function updateRTIAuthority() {
        updateRTIPreview();
    }

    function updateRTIPreview() {
        const topic = document.getElementById('rti-topic').value;
        document.getElementById('rti-custom-q').style.display = topic === 'custom' ? 'block' : 'none';
        generateRTI();
    }

    function generateRTI() {
        const name = document.getElementById('rti-name').value || '[YOUR NAME]';
        const address = document.getElementById('rti-address').value || '[YOUR ADDRESS]';
        const state = document.getElementById('rti-state').value;
        const topic = document.getElementById('rti-topic').value;
        const authority = RTI_AUTHORITIES[state] || { name: '[State Pollution Control Board]', address: '[Address]', pio: 'Public Information Officer' };

        let questions;
        if (topic === 'custom') {
            const customQ = document.getElementById('rti-custom-question')?.value || '[Your question]';
            questions = [customQ];
        } else {
            questions = RTI_QUESTIONS[topic] || ['[Questions will appear here]'];
        }

        const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

        document.getElementById('rti-preview').textContent = `APPLICATION UNDER RIGHT TO INFORMATION ACT, 2005

To,
The ${authority.pio},
${authority.name},
${authority.address}

Date: ${today}

Subject: Request for Information under RTI Act, 2005

Sir/Madam,

I, ${name}, resident of ${address}, hereby request the following information under Section 6(1) of the Right to Information Act, 2005:

${questions.map((q, i) => `${i + 1}. ${q}`).join('\n\n')}

I am willing to pay the prescribed fee as applicable. Kindly provide the information within the stipulated 30-day period as mandated under the RTI Act.

If the information sought is held by another public authority, kindly transfer the application under Section 6(3) of the RTI Act.

Thanking you,
${name}
${address}

Fee: Rs. 10/- (via postal order/DD/court fee stamp)

---
Generated via JanVayu (janvayu.in), India's citizen air quality platform`;
    }

    function copyRTIGenerated() {
        const text = document.getElementById('rti-preview').textContent;
        navigator.clipboard.writeText(text).then(() => alert('RTI application copied to clipboard!'));
    }

    // ── Air Purifier Calculator ──
    function calcPurifier() {
        const area = parseInt(document.getElementById('purifier-area')?.value || 200);
        const height = parseInt(document.getElementById('purifier-height')?.value || 10);
        const cityKey = document.getElementById('purifier-city')?.value;
        const targetAQI = parseInt(document.getElementById('purifier-target')?.value || 50);
        const resultEl = document.getElementById('purifier-result');
        if (!resultEl) return;

        const currentAQI = aqiData[cityKey]?.aqi || null;
        const currentPM25 = measuredPM25(aqiData[cityKey]);

        const volumeCuFt = area * height;
        const volumeM3 = volumeCuFt * 0.0283168;
        // With no measured PM2.5 the room is sized for five air changes an
        // hour, the rate used for 100-150 µg/m³, and the result says so.
        const airChangesNeeded = currentPM25 === null ? 5
            : currentPM25 > 150 ? 6 : currentPM25 > 100 ? 5 : currentPM25 > 50 ? 4 : 3;
        const requiredCADR = Math.ceil(volumeM3 * airChangesNeeded / 1); // m³/h
        const requiredCADR_cfm = Math.ceil(requiredCADR * 0.5886);

        let priceRange, models;
        if (requiredCADR_cfm < 150) {
            priceRange = '₹5,000 - ₹12,000';
            models = 'MI Air Purifier 3C, Coway Airmega 150, Honeywell Air Touch V3';
        } else if (requiredCADR_cfm < 300) {
            priceRange = '₹10,000 - ₹25,000';
            models = 'MI Air Purifier 4, Coway Airmega 200, Dyson Pure Cool, Blue Star BS-AP450';
        } else {
            priceRange = '₹20,000 - ₹45,000';
            models = 'Dyson Purifier Big Quiet, Coway Airmega 400, IQAir HealthPro, Blueair Classic 605';
        }

        const filterCostYear = requiredCADR_cfm < 150 ? '₹1,500-3,000' : requiredCADR_cfm < 300 ? '₹2,500-5,000' : '₹4,000-8,000';

        resultEl.innerHTML = `
            <div style="text-align: center; margin-bottom: 1rem;">
                <div style="font-size: 0.85rem; color: var(--text-3);">Required CADR</div>
                <div style="font-size: 2rem; font-weight: 700; color: var(--green-700);">${requiredCADR_cfm} CFM</div>
                <div style="font-size: 0.75rem; color: var(--text-3);">(${requiredCADR} m³/h)</div>
            </div>
            <div style="font-size: 0.85rem; padding: 1rem; background: var(--bg-section); border-radius: var(--radius);">
                <div style="margin-bottom: 0.5rem;"><strong>Room:</strong> ${area} sq ft × ${height} ft = ${volumeCuFt.toLocaleString()} cu ft</div>
                <div style="margin-bottom: 0.5rem;"><strong>Current AQI:</strong> ${currentAQI === null ? 'no live reading' : currentAQI} (PM2.5: ${currentPM25 === null ? 'not reported; sized for 5 air changes an hour' : currentPM25 + ' µg/m³'})</div>
                <div style="margin-bottom: 0.5rem;"><strong>Air changes needed (rule of thumb):</strong> ${airChangesNeeded}x/hour</div>
                <div style="margin-bottom: 0.5rem;"><strong>Price range (indicative, not checked):</strong> ${priceRange}</div>
                <div style="margin-bottom: 0.5rem;"><strong>Filter replacement (indicative):</strong> ~${filterCostYear}/year</div>
                <div><strong>Example models (availability not checked):</strong> ${models}</div>
            </div>
            <div class="alert alert-info mt-2" style="font-size: 0.75rem;">
                Tip: Seal windows and doors for best results. Run purifier 30 minutes before entering room. Replace filters on schedule, because a clogged filter is worse than no purifier.
            </div>
            <div style="text-align: center; margin-top: 1rem;">
                <button onclick="sharePurifierResultWhatsApp()" style="background: #0f766e; color: white; border: none; border-radius: 8px; padding: 8px 16px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.616l4.584-1.476A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.818-6.296-2.187l-.44-.362-3.26 1.05 1.07-3.188-.394-.46A9.95 9.95 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
                    Share on WhatsApp
                </button>
            </div>`;
    }

    // ── Hyperlocal Comparison ──
    async function loadHyperlocal() {
        const cityKey = document.getElementById('hyperlocal-city')?.value;
        if (!cityKey) return;
        const resultsEl = document.getElementById('hyperlocal-results');
        const city = CITIES[cityKey];
        if (!city) return;

        resultsEl.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-3);">Searching for monitoring stations near ' + city.name + '...</div>';

        // Fetch CPCB/WAQI stations + community sensors (Sensor.Community) in parallel
        const [waqiStations, communityStations] = await Promise.all([
            fetchWAQIStations(city),
            fetchCommunityStations(city)
        ]);

        const totalCount = waqiStations.length + communityStations.length;
        if (totalCount === 0) {
            resultsEl.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-3);">No stations found in this area.</div>';
            return;
        }

        const renderStation = (s, source) => {
            const aqi = parseInt(s.aqi) || 0;
            const sourceLabel = source === 'community'
                ? '<span style="background: #7C3AED; color: #fff; font-size: 0.6rem; padding: 1px 6px; border-radius: 3px; margin-left: 4px;">COMMUNITY</span>'
                // #3B82F6 carries white at 3.68:1. The ink is hardcoded white, so
                // the background has to be dark in BOTH themes and a var() that
                // flips would break it; this is the darker blue at 6.70:1. The
                // COMMUNITY badge beside it is #7C3AED, which clears at 5.70:1.
                : '<span style="background: #1D4ED8; color: #fff; font-size: 0.6rem; padding: 1px 6px; border-radius: 3px; margin-left: 4px;">CPCB/WAQI</span>';
            return `<div class="card" style="padding: 1rem; border-left: 3px solid ${getAQIColor(aqi)};">
                <div style="font-size: 0.75rem; font-weight: 600; margin-bottom: 0.25rem;">${s.station?.name || 'Station'} ${sourceLabel}</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: ${getAQITextColor(aqi)};">${aqi || '--'}</div>
                <div style="font-size: 0.65rem; color: var(--text-3);">${getAQILabel(aqi)}${s.pm25 ? ' · PM2.5: ' + s.pm25 + ' µg/m³' : ''}</div>
            </div>`;
        };

        resultsEl.innerHTML = `
            <div class="card mb-2"><div class="card-header"><span class="card-title">${city.name}: ${totalCount} stations (${waqiStations.length} CPCB/WAQI + ${communityStations.length} community)</span></div></div>
            ${communityStations.length > 0 ? `<div class="alert alert-info mb-2"><div><strong>Community sensors</strong> are low-cost monitors run by residents (Sensor.Community / OpenAQ network). Treat as indicative; less calibrated than CPCB stations but fill coverage gaps.</div></div>` : ''}
            <div class="grid-3" style="gap: 0.75rem;">
                ${[...waqiStations, ...communityStations]
                    .sort((a, b) => (parseInt(b.aqi)||0) - (parseInt(a.aqi)||0))
                    .map(s => renderStation(s, s._source)).join('')}
            </div>`;
    }

    async function fetchWAQIStations(city) {
        try {
            const url = `${WAQI_PROXY}?bounds=${(city.lat-0.2).toFixed(4)},${(city.lon-0.2).toFixed(4)},${(city.lat+0.2).toFixed(4)},${(city.lon+0.2).toFixed(4)}`;
            const res = await fetch(url);
            const data = await res.json();
            if (data.status === 'ok' && Array.isArray(data.data)) {
                return data.data.map(s => ({ ...s, _source: 'waqi' }));
            }
        } catch (e) { console.warn('[JanVayu] WAQI bounds fetch failed:', e.message); }
        return [];
    }

    // Sensor.Community public API — global open community PM2.5/PM10 sensor network.
    // Free, CC0 licensed, no auth required. https://api.sensor.community/static/v2/data.json
    async function fetchCommunityStations(city) {
        try {
            const res = await fetch('/.netlify/functions/community-sensors?lat=' + city.lat + '&lon=' + city.lon + '&radius=25');
            if (!res.ok) return [];
            const data = await res.json();
            if (!Array.isArray(data.stations)) return [];
            return data.stations.map(s => ({
                aqi: s.aqi || pm25ToAQI(s.pm25),
                pm25: s.pm25,
                station: { name: s.name || ('Sensor.Community #' + s.id) },
                lat: s.lat, lon: s.lon,
                _source: 'community'
            }));
        } catch (e) { return []; }
    }

    // EPA breakpoint conversion PM2.5 (µg/m³) → AQI.
    function pm25ToAQI(c) {
        if (c == null || isNaN(c)) return null;
        const bp = [
            [0, 12, 0, 50], [12.1, 35.4, 51, 100], [35.5, 55.4, 101, 150],
            [55.5, 150.4, 151, 200], [150.5, 250.4, 201, 300],
            [250.5, 350.4, 301, 400], [350.5, 500.4, 401, 500]
        ];
        for (const [cl, ch, il, ih] of bp) {
            if (c >= cl && c <= ch) return Math.round(((ih - il) / (ch - cl)) * (c - cl) + il);
        }
        return c > 500 ? 500 : null;
    }

    // ── City Rankings panel ──
    let rankingsState = { tab: 'live', cache: { live: null, week: null, month: null } };

    function switchRankingTab(tab) {
        rankingsState.tab = tab;
        document.querySelectorAll('.rankings-tab').forEach(b => {
            const active = b.dataset.rangetab === tab;
            b.classList.toggle('active', active);
            b.style.background = active ? 'var(--accent, #1B6B4A)' : 'transparent';
            b.style.color = active ? '#fff' : 'var(--text-2)';
        });
        renderRankingsTable();
    }

    async function loadRankingsData(tab) {
        if (rankingsState.cache[tab]) return rankingsState.cache[tab];
        if (tab === 'live') {
            const rows = Object.entries(aqiData).filter(([key, d]) => key !== '__nearme' && measuredPM25(d) !== null)
                .map(([key, d]) => ({
                    key, name: CITIES[key]?.name || key,
                    pm25: d.pm25,
                    aqi: d.aqi, delta7: null
                }));
            rankingsState.cache.live = rows;
            return rows;
        }
        try {
            const res = await fetch('/.netlify/functions/rankings?range=' + tab);
            if (res.ok) {
                const json = await res.json();
                if (Array.isArray(json.cities)) {
                    rankingsState.cache[tab] = json.cities;
                    return json.cities;
                }
            }
        } catch (e) { /* fall through */ }
        // Fallback: derive from current live data (no historical signal yet)
        return rankingsState.cache.live || [];
    }

    async function renderRankingsTable() {
        const tbody = document.getElementById('rankings-tbody');
        if (!tbody) return;
        const tab = rankingsState.tab;
        let rows = await loadRankingsData(tab);
        const q = (document.getElementById('rankings-search')?.value || '').toLowerCase().trim();
        const order = document.getElementById('rankings-order')?.value || 'worst';
        if (q) rows = rows.filter(r => (r.name || '').toLowerCase().includes(q));
        rows = [...rows].sort((a, b) => order === 'worst' ? (b.pm25 - a.pm25) : (a.pm25 - b.pm25));
        if (rows.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="color: var(--text-3); padding: 24px; text-align: center;">No cities match.</td></tr>';
            return;
        }
        tbody.innerHTML = rows.map((r, i) => {
            const color = getPM25Color(r.pm25);
            const textColor = getPM25TextColor(r.pm25); // legible on white cells
            const whoX = getWHOMultiple(r.pm25);
            const delta = r.delta7 == null ? 'n/a' : (r.delta7 > 0 ? '<span style="color:var(--red);">+' + r.delta7.toFixed(0) + '%</span>' : '<span style="color:var(--green-600);">' + r.delta7.toFixed(0) + '%</span>');
            return `<tr>
                <td style="text-align: center; font-weight: 600; color: ${i < 3 && order === 'worst' ? 'var(--ink-red)' : 'var(--text-2)'}">${i+1}</td>
                <td style="font-weight: 500;">${r.name}</td>
                <td style="text-align: right;"><span style="display: inline-block; min-width: 52px; padding: 3px 10px; background: ${color}; color: ${onSwatchInk(color)}; border-radius: 6px; font-weight: 600; font-size: 0.82rem;">${r.pm25}</span></td>
                <td style="text-align: right; color: var(--text-2);">${r.aqi || '--'}</td>
                <td style="text-align: right; font-weight: 600; color: ${textColor};">${whoX}×</td>
                <td style="text-align: right;">${delta}</td>
            </tr>`;
        }).join('');
    }

    async function initRankingsPanel() {
        rankingsState.cache.live = null;
        if (Object.keys(aqiData).length === 0) {
            const tbody = document.getElementById('rankings-tbody');
            if (tbody) tbody.innerHTML = '<tr><td colspan="6" style="color: var(--text-3); padding: 24px; text-align: center;">Fetching live data…</td></tr>';
            try { await fetchAllAQI(); } catch(e) {}
            try { renderRanking(); } catch (e) { /* the ranking is not on every page */ }
        }
        renderRankingsTable();
    }

    // ── Year-over-Year (compare panel) ──
    function initYoYPanel() {
        const citySel = document.getElementById('yoy-city');
        const monthSel = document.getElementById('yoy-month');
        if (!citySel || !monthSel) return;
        if (citySel.options.length === 0) {
            INDIAN_CITIES.forEach(k => {
                const opt = document.createElement('option');
                opt.value = k; opt.textContent = CITIES[k]?.name || k;
                citySel.appendChild(opt);
            });
            citySel.value = 'delhi';
        }
        const now = new Date();
        monthSel.value = String(now.getMonth() + 1).padStart(2, '0');
        loadYoYData();
    }

    async function loadYoYData() {
        const city = document.getElementById('yoy-city')?.value;
        const month = document.getElementById('yoy-month')?.value;
        const summaryEl = document.getElementById('yoy-summary');
        if (!city || !month) return;
        if (summaryEl) summaryEl.textContent = 'Loading…';
        let years = [];
        try {
            const res = await fetch(`/.netlify/functions/historical-aqi?city=${encodeURIComponent(city)}&month=${encodeURIComponent(month)}`);
            if (res.ok) {
                const json = await res.json();
                if (Array.isArray(json.years)) years = json.years;
            }
        } catch (e) { /* fall through */ }
        // No fallback when the history does not load. This used to put the
        // current live reading in this year's bar of a chart of monthly
        // averages, which compares an hour with a month.
        renderYoYChart(years);
        if (summaryEl && years.length === 0) {
            summaryEl.textContent = 'Historical data for this city and month could not be loaded.';
        } else if (summaryEl) {
            const valid = years.filter(y => y.pm25 != null);
            if (valid.length >= 2) {
                const first = valid[0].pm25, last = valid[valid.length - 1].pm25;
                const pct = ((last - first) / first * 100).toFixed(1);
                const dir = pct > 0 ? 'worse' : 'better';
                const color = pct > 0 ? 'var(--delta-up)' : 'var(--delta-down)';
                summaryEl.innerHTML = `<strong>${escapeHtml(valid[0].year)} → ${escapeHtml(valid[valid.length-1].year)}:</strong> <span style="color: ${color};">${Math.abs(pct)}% ${dir}</span> for ${escapeHtml(CITIES[city]?.name || city)} in ${escapeHtml(monthName(month))}.`;
            } else {
                summaryEl.textContent = 'Historical data is sparse for this city/month combination.';
            }
        }
    }

    function monthName(m) {
        return ['','January','February','March','April','May','June','July','August','September','October','November','December'][parseInt(m)] || '';
    }

    async function renderYoYChart(years) {
        try { await ensureChartJs(); } catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Chart.js'); return; }
        const ctx = document.getElementById('yoyChart');
        if (!ctx) return;
        if (charts.yoy) { try { charts.yoy.destroy(); } catch(e){} }
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const labels = years.map(y => String(y.year));
        const data = years.map(y => y.pm25);
        charts.yoy = new Chart(ctx, {
            type: 'bar',
            data: { labels, datasets: [{
                label: 'PM2.5 monthly avg (µg/m³)',
                data,
                backgroundColor: data.map(v => v ? getPM25Color(v) : '#9CA3AF'),
                borderRadius: 4
            }]},
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: isDark ? '#334155' : '#E2E8F0' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // ── Hourly 24-hr scrubbable trend chart ──
    let hourlySeries = [];
    async function initHourlyTrendChart() {
        const sel = document.getElementById('hourly-city');
        if (!sel) return;
        if (sel.options.length === 0) {
            INDIAN_CITIES.forEach(k => {
                const opt = document.createElement('option');
                opt.value = k; opt.textContent = CITIES[k]?.name || k;
                sel.appendChild(opt);
            });
            sel.value = 'delhi';
        }
        const cityKey = sel.value;
        const city = CITIES[cityKey];
        if (!city) return;

        // The last 24 hours of PM2.5 from the CAMS model, through Open-Meteo,
        // which the forecast panel already uses. WAQI's feed carries a current
        // reading and a daily forecast, not an hourly history, and until
        // October 2026 this panel filled the gap with a sine wave drawn around
        // the forecast average and showed it hour by hour as readings. A model
        // estimate is not a station reading either, so the panel says which it
        // is; where the request fails it says that, rather than drawing a line.
        let hourly = [];
        try {
            const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&hourly=pm2_5&past_days=1&forecast_days=1&timezone=auto`;
            const res = await fetch(url);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            const times = json.hourly?.time || [], vals = json.hourly?.pm2_5 || [];
            // "Now" in the city's own time, to the hour, in the API's format.
            const local = new Date(Date.now() + (json.utc_offset_seconds || 0) * 1000);
            const nowKey = local.toISOString().slice(0, 13) + ':00';
            const end = times.indexOf(nowKey);
            if (end >= 23) {
                for (let i = end - 23; i <= end; i++) {
                    if (vals[i] != null && isFinite(vals[i])) hourly.push({ time: times[i], pm25: Math.round(vals[i]) });
                }
            }
        } catch (e) { console.warn('[JanVayu] hourly fetch failed:', e.message); }

        const note = document.getElementById('hourly-note');
        if (hourly.length < 24) {
            hourlySeries = [];
            if (charts.hourly) { try { charts.hourly.destroy(); } catch (e) {} charts.hourly = null; }
            const readout = document.getElementById('hourly-readout');
            if (readout) readout.textContent = 'Hourly data for ' + city.name + ' could not be loaded.';
            if (note) note.hidden = true;
            return;
        }
        if (note) note.hidden = false;

        hourlySeries = hourly;
        drawHourlyChart();
        updateHourlyReadout(23);
    }

    async function drawHourlyChart() {
        try { await ensureChartJs(); } catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Chart.js'); return; }
        const ctx = document.getElementById('hourlyChart');
        if (!ctx) return;
        if (charts.hourly) { try { charts.hourly.destroy(); } catch(e){} }
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const labels = hourlySeries.map(p => p.time.slice(11, 16));
        const data = hourlySeries.map(p => p.pm25);
        charts.hourly = new Chart(ctx, {
            type: 'line',
            data: { labels, datasets: [{
                label: 'PM2.5 (µg/m³)',
                data,
                borderColor: '#7C3AED',
                backgroundColor: 'rgba(124,58,237,0.1)',
                fill: true,
                tension: 0.35,
                pointRadius: data.map((_, i) => i === 23 ? 5 : 2),
                pointBackgroundColor: data.map(v => getPM25Color(v))
            }]},
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: isDark ? '#334155' : '#E2E8F0' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    function updateHourlyReadout(idx) {
        const i = parseInt(idx);
        const point = hourlySeries[i];
        const readout = document.getElementById('hourly-readout');
        if (!readout || !point) return;
        const timeStr = point.time.slice(11, 16) + (i === hourlySeries.length - 1 ? ' (latest hour)' : '');
        const color = getPM25TextColor(point.pm25); // text on white readout
        readout.innerHTML = `<strong style="color: ${color};">${point.pm25} µg/m³</strong> modelled at ${timeStr} local time (${getWHOMultiple(point.pm25)}× WHO)`;
    }

    // ── Pollution Calendar ──
    async function renderPollutionCalendar() {
        try { await ensureChartJs(); } catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Chart.js'); return; }
        const grid = document.getElementById('pollution-calendar-grid');
        if (!grid) return;

        // Counted, not averaged: the share of days in each calendar month that
        // CPCB's bulletin rated Poor or worse, Delhi, 2016-2025
        // (scripts/build-delhi-seasonal.py). This replaced twelve typed-in
        // "illustrative" AQI values that put April to June at 90-120.
        const seasonal = await loadDelhiSeasonal();
        if (!seasonal) {
            grid.textContent = 'The monthly bulletin counts could not be loaded.';
            return;
        }
        const sources = [
            'Inversion, heating',
            'Dust, inversion fading',
            'Construction dust',
            'Dust storms (Rajasthan)',
            'Heat, low wind',
            'Pre-monsoon, cleaner',
            'Monsoon washout',
            'Monsoon, cleanest',
            'Post-monsoon transition',
            'Stubble burning begins',
            'Stubble + Diwali + inversion',
            'Inversion peak, heating'
        ];
        const INK = {
            'Good': 'var(--aqi-good)', 'Satisfactory': 'var(--fc-satisfactory)', 'Moderate': 'var(--aqi-moderate)',
            'Poor': 'var(--aqi-poor)', 'Very Poor': 'var(--aqi-very-poor)', 'Severe': 'var(--aqi-hazardous)'
        };
        const modal = (m) => Object.entries(m.by_category).sort((x, y) => y[1] - x[1])[0][0];

        grid.innerHTML = seasonal.months.map((m, i) => {
            const pct = Math.round(m.share_poor_or_worse * 100);
            const cat = modal(m);
            return `
            <div title="${m.poor_or_worse} of ${m.days} days Poor or worse, ${seasonal._meta.years}; most often ${cat}" style="background: var(--bg-section); border: 1px solid var(--border); border-top: 3px solid ${INK[cat]}; padding: 0.5rem; border-radius: var(--radius); text-align: center; font-size: 0.7rem; color: var(--text);">
                <div style="font-weight: 700;">${m.label}</div>
                <div style="font-size: 1.1rem; font-weight: 700; color: ${INK[cat]};">${pct}%</div>
                <div style="font-size: 0.6rem; color: var(--text-2);">${sources[i]}</div>
            </div>`;
        }).join('');
        const cap = document.getElementById('pollution-calendar-caption');
        if (cap) cap.textContent = `Share of days CPCB rated Poor or worse (AQI above 200) in Delhi, by month, ${seasonal._meta.years}. The top edge shows the category Delhi was in most often that month. Causes listed are the usual seasonal drivers.`;

        // Calendar chart
        setTimeout(() => {
            const ctx = document.getElementById('calendarChart');
            if (ctx) {
                if (charts.calendar) charts.calendar.destroy();
                charts.calendar = new Chart(ctx, seasonalShareChart(seasonal));
            }
        }, 200);
    }

    // data/delhi-seasonal.json, fetched once.
    let delhiSeasonalCache = null;
    async function loadDelhiSeasonal() {
        if (delhiSeasonalCache) return delhiSeasonalCache;
        try {
            const res = await fetch('/data/delhi-seasonal.json');
            if (!res.ok) return null;
            delhiSeasonalCache = await res.json();
            return delhiSeasonalCache;
        } catch (e) { return null; }
    }

    // Two bars a month: days Poor or worse, and days Severe, as a share of
    // the days reported in that month across the ten years.
    function seasonalShareChart(seasonal) {
        const pct = (k) => seasonal.months.map(m => Math.round(m[k] / m.days * 1000) / 10);
        return {
            type: 'bar',
            data: {
                labels: seasonal.months.map(m => m.label),
                datasets: [
                    { label: 'Days Poor or worse (%)', data: pct('poor_or_worse'), backgroundColor: '#C2410C' },
                    { label: 'Days Severe (%)', data: pct('severe'), backgroundColor: '#831843' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { tooltip: { callbacks: { label: (c) => `${c.dataset.label}: ${c.parsed.y}% (Delhi, ${seasonal._meta.years})` } } },
                scales: { y: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + '%' } } }
            }
        };
    }

    // ── Migration Comparison (enhanced) ──
    // Client-side source apportionment data (mirrored from backend air-query.mjs)
    // Only Delhi has a split we can trace to a named study (data/apportionment.json:
    // ARAI & TERI 2018, winter dispersion model, ambient PM2.5 shares for Delhi city).
    // The earlier tables for the other cities did not match data/apportionment.json
    // and had no traceable source, so those cities now show "no verified source split".
    const MIGRATION_APPORTIONMENT = {
        delhi: {
            sources: [
                { name: "Transport", pct: 28 },
                { name: "Industry (incl. power)", pct: 30 },
                { name: "Road dust + construction", pct: 17 },
                { name: "Residential biomass", pct: 14 },
                { name: "Other", pct: 11 }
            ],
            citation: "ARAI & TERI 2018 (Dept. of Heavy Industry), winter dispersion model"
        }
    };

    // NCAP non-attainment cities (131 total, these are the ones in our CITIES object).
    // Gurgaon is omitted: it is not in the MoEFCC/CPCB or PIB city lists.
    const NCAP_NONATTAINMENT = new Set([
        'delhi','mumbai','kolkata','chennai','bangalore','hyderabad',
        'noida','faridabad','ghaziabad','lucknow','kanpur',
        'patna','jaipur','ahmedabad','pune','chandigarh','varanasi',
        'agra','bhopal','indore','nagpur','visakhapatnam',
        'muzaffarpur','gaya','raipur','jodhpur','guwahati','dehradun','amritsar'
    ]);

    async function calcMigration() {
        const fromKey = document.getElementById('migrate-from')?.value;
        const toKey = document.getElementById('migrate-to')?.value;
        if (!fromKey || !toKey) return;
        const age = parseInt(document.getElementById('migrate-age')?.value || 30);
        const family = parseInt(document.getElementById('migrate-family')?.value || 4);
        const resultEl = document.getElementById('migration-result');
        const loadingEl = document.getElementById('migration-loading');

        const fromName = escapeHtml(CITIES[fromKey]?.name || fromKey);
        const toName = escapeHtml(CITIES[toKey]?.name || toKey);

        // Show loading
        if (loadingEl) loadingEl.style.display = 'block';
        resultEl.innerHTML = '';

        // Fetch live AQI for both cities in parallel
        let fromLive = null, toLive = null;
        try {
            [fromLive, toLive] = await Promise.all([fetchAQI(fromKey), fetchAQI(toKey)]);
        } catch (e) {
            console.warn('[Migration] Live fetch failed:', e.message);
        }

        if (loadingEl) loadingEl.style.display = 'none';

        // Live values
        const fromLiveAQI = fromLive?.aqi || null;
        const toLiveAQI = toLive?.aqi || null;
        const fromLivePM25 = fromLive?.pm25 || null;
        const toLivePM25 = toLive?.pm25 || null;

        // Annual values: CITY_ANNUAL_PM25, one satellite source for every city
        const fromAnnualPM25 = CITY_ANNUAL_PM25[fromKey] || null;
        const toAnnualPM25 = CITY_ANNUAL_PM25[toKey] || null;

        // The life-expectancy and cigarette figures are annual quantities, so
        // they need an annual mean for both cities. A live reading is one hour
        // at one station and is not substituted, and nor is a default.
        if (!fromAnnualPM25 || !toAnnualPM25) {
            const missing = [!fromAnnualPM25 ? fromName : null, !toAnnualPM25 ? toName : null].filter(Boolean).join(' and ');
            resultEl.innerHTML = '<p style="color: var(--text-3);">No annual PM2.5 figure for ' + missing + ' yet, so the life-expectancy comparison cannot be made. It needs a yearly average, which one live reading is not.</p>';
            return;
        }
        const fromPM25 = fromAnnualPM25;
        const toPM25 = toAnnualPM25;

        // AQLI formula: life-expectancy loss = (PM2.5 - WHO guideline) / 10 * 0.98
        // Simplified: each 10 ug/m3 above WHO guideline of 5 = 0.98 years lost
        const fromLifeLoss = Math.max(0, (fromPM25 - 5)) / 10 * 0.98;
        const toLifeLoss = Math.max(0, (toPM25 - 5)) / 10 * 0.98;
        const lifeGain = fromLifeLoss - toLifeLoss;

        // Cigarette equivalence (Berkeley Earth: 1 cig ~ 22 ug/m3 daily exposure)
        const fromCigs = fromPM25 / 22;
        const toCigs = toPM25 / 22;
        const cigsSavedPerDay = fromCigs - toCigs;
        const cigsSavedPerYear = cigsSavedPerDay * 365;

        const pmReduction = fromPM25 - toPM25;
        const isImprovement = pmReduction > 0;

        // WHO multiples
        const fromWHO = getWHOMultiple(fromPM25);
        const toWHO = getWHOMultiple(toPM25);

        // NCAP target city?
        const fromNCAP = NCAP_NONATTAINMENT.has(fromKey);
        const toNCAP = NCAP_NONATTAINMENT.has(toKey);

        // Apportionment data
        const fromApport = MIGRATION_APPORTIONMENT[fromKey] || null;
        const toApport = MIGRATION_APPORTIONMENT[toKey] || null;

        // Helper to format AQI with color
        function aqiBadge(aqi) {
            if (!aqi) return '<span style="color: var(--text-3);">N/A</span>';
            return `<span style="color: ${getAQITextColor(aqi)}; font-weight: 700;">${aqi}</span> <small style="color: var(--text-3);">(${getAQILabel(aqi)})</small>`;
        }

        function pm25Badge(pm25) {
            if (!pm25) return '<span style="color: var(--text-3);">N/A</span>';
            return `<span style="color: ${getPM25TextColor(pm25)}; font-weight: 700;">${pm25}</span>`;
        }

        // Build the comparison HTML
        let html = '';

        // ── Verdict hero ──
        html += `
        <div class="card mb-3" style="border-left: 4px solid ${isImprovement ? 'var(--green-600)' : 'var(--red)'};">
            <div class="card-body" style="text-align: center; padding: 2rem;">
                <div style="font-size: 2.5rem; font-weight: 800; color: ${isImprovement ? 'var(--green-600)' : 'var(--red)'};">
                    ${isImprovement ? '+' : ''}${lifeGain.toFixed(1)} years
                </div>
                <div style="font-size: 1rem; color: var(--text-2); margin-bottom: 1rem;">
                    ${isImprovement ? 'Life expectancy GAINED per person by moving' : 'Life expectancy would DECREASE by moving'}
                </div>
                <div style="font-size: 0.95rem; color: var(--text-2); max-width: 36rem; margin: 0 auto; line-height: 1.6;">
                    ${isImprovement
                        ? `Moving from <strong>${fromName}</strong> to <strong>${toName}</strong> would add ~<strong>${lifeGain.toFixed(1)} years</strong> of life expectancy based on current air quality (AQLI 2025). Your family of ${family} would collectively gain <strong>${(lifeGain * family).toFixed(1)} life-years</strong>.`
                        : `Moving from <strong>${fromName}</strong> to <strong>${toName}</strong> would reduce life expectancy by ~<strong>${Math.abs(lifeGain).toFixed(1)} years</strong>. Consider cities with lower PM2.5 levels.`}
                </div>
                ${isImprovement ? `
                <div style="display: flex; gap: 2rem; justify-content: center; margin-top: 1.5rem; flex-wrap: wrap;">
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--green-600);">${Math.round(cigsSavedPerYear)}</div>
                        <div style="font-size: 0.75rem; color: var(--text-3);">cigarettes saved/year</div>
                    </div>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--green-600);">${(lifeGain * family).toFixed(1)}</div>
                        <div style="font-size: 0.75rem; color: var(--text-3);">family life-years gained</div>
                    </div>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--green-600);">${Math.abs(pmReduction)}</div>
                        <div style="font-size: 0.75rem; color: var(--text-3);">PM2.5 reduction (ug/m3)</div>
                    </div>
                </div>` : ''}
            </div>
        </div>`;

        // ── Side-by-side comparison table ──
        html += `
        <div class="card mb-3">
            <div class="card-header"><span class="card-title">Side-by-Side Comparison</span></div>
            <div class="card-body" style="padding: 0;">
                <div class="table-wrap">
                <table class="data-table" style="font-size: 0.8125rem; margin: 0;">
                    <thead>
                        <tr>
                            <th style="min-width: 160px;">Metric</th>
                            <th style="text-align: center;">${fromName}</th>
                            <th style="text-align: center;">${toName}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>Live AQI</strong></td>
                            <td style="text-align: center;">${aqiBadge(fromLiveAQI)}</td>
                            <td style="text-align: center;">${aqiBadge(toLiveAQI)}</td>
                        </tr>
                        <tr>
                            <td><strong>Live PM2.5</strong> (ug/m3)</td>
                            <td style="text-align: center;">${pm25Badge(fromLivePM25)}</td>
                            <td style="text-align: center;">${pm25Badge(toLivePM25)}</td>
                        </tr>
                        <tr style="background: var(--bg-section);">
                            <td><strong>Annual PM2.5</strong> (${ANNUAL_PM25_SOURCE})</td>
                            <td style="text-align: center;">${fromAnnualPM25 ? pm25Badge(fromAnnualPM25) + ' ug/m3' : '<span style="color:var(--text-3);">N/A</span>'}</td>
                            <td style="text-align: center;">${toAnnualPM25 ? pm25Badge(toAnnualPM25) + ' ug/m3' : '<span style="color:var(--text-3);">N/A</span>'}</td>
                        </tr>
                        <tr>
                            <td><strong>WHO multiple</strong></td>
                            <td style="text-align: center; font-weight: 700; color: ${getPM25TextColor(fromPM25)};">${fromWHO}x</td>
                            <td style="text-align: center; font-weight: 700; color: ${getPM25TextColor(toPM25)};">${toWHO}x</td>
                        </tr>
                        <tr style="background: var(--bg-section);">
                            <td><strong>Cigarettes/day</strong> equiv.</td>
                            <td style="text-align: center;">${fromCigs.toFixed(1)}/day</td>
                            <td style="text-align: center;">${toCigs.toFixed(1)}/day</td>
                        </tr>
                        <tr>
                            <td><strong>Life-expectancy loss</strong> (AQLI)</td>
                            <td style="text-align: center; color: ${getPM25TextColor(fromPM25)};">${fromLifeLoss.toFixed(1)} years</td>
                            <td style="text-align: center; color: ${getPM25TextColor(toPM25)};">${toLifeLoss.toFixed(1)} years</td>
                        </tr>
                        <tr style="background: var(--bg-section);">
                            <td><strong>NCAP target city?</strong></td>
                            <td style="text-align: center;">${fromNCAP ? '<span style="color: var(--amber); font-weight: 700;">Yes</span>' : '<span style="color: var(--green-600);">No</span>'}</td>
                            <td style="text-align: center;">${toNCAP ? '<span style="color: var(--amber); font-weight: 700;">Yes</span>' : '<span style="color: var(--green-600);">No</span>'}</td>
                        </tr>
                    </tbody>
                </table>
                </div>
            </div>
        </div>`;

        // ── Source apportionment comparison ──
        {
            html += `
            <div class="card mb-3">
                <div class="card-header"><span class="card-title">Pollution Source Breakdown</span></div>
                <div class="card-body">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">`;

            // Source bars helper
            function renderSourceBars(apport, cityName) {
                if (!apport) return `<div><h4 style="font-size: 0.875rem; margin-bottom: 0.75rem;">${cityName}</h4><p style="font-size: 0.8rem; color: var(--text-3);">No verified source split for this city.</p></div>`;
                const barColors = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#6366F1'];
                let barsHtml = `<div><h4 style="font-size: 0.875rem; margin-bottom: 0.75rem;">${cityName}</h4>`;
                apport.sources.forEach((s, i) => {
                    const color = barColors[i % barColors.length];
                    barsHtml += `
                        <div style="margin-bottom: 0.5rem;">
                            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 2px;">
                                <span>${s.name}</span><span style="font-weight: 700;">${s.pct}%</span>
                            </div>
                            <div style="height: 8px; background: var(--border-light); border-radius: 4px; overflow: hidden;">
                                <div style="height: 100%; width: ${s.pct}%; background: ${color}; border-radius: 4px;"></div>
                            </div>
                        </div>`;
                });
                barsHtml += `<div style="font-size: 0.65rem; color: var(--text-3); margin-top: 0.5rem;">Source: ${apport.citation}</div></div>`;
                return barsHtml;
            }

            html += renderSourceBars(fromApport, fromName);
            html += renderSourceBars(toApport, toName);

            html += `
                    </div>
                </div>
            </div>`;
        }

        // ── Caveat ──
        html += `
        <div class="alert alert-info" style="font-size: 0.8rem;">
            <strong>Methodology notes:</strong> Life-expectancy calculations use the AQLI 2025 formula (each 10 ug/m3 above WHO guideline of 5 ug/m3 = 0.98 years lost). Cigarette equivalence uses Berkeley Earth (1 cigarette ~ 22 ug/m3 daily exposure). Annual PM2.5: 2024 satellite estimates (SatPM2.5 V6GL03), the mean of each city's district, one source for every city so they compare like with like. A district mean includes its rural parts and runs below a city-centre monitor. Live AQI from WAQI (single nearest station; a snapshot, not an annual average). Source apportionment: Delhi from ARAI &amp; TERI 2018 (winter dispersion model); other cities show no verified source split.<br>
            <strong>Caveat:</strong> Live values are today's snapshot. The health calculations use annual averages, which give a steadier comparison. Actual benefit depends on duration of residence, indoor air quality, and individual health factors.
        </div>
        <div style="text-align: center; margin-top: 1rem;">
            <button onclick="shareMigrationResultWhatsApp()" style="background: #0f766e; color: white; border: none; border-radius: 8px; padding: 8px 16px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.616l4.584-1.476A11.96 11.96 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.37 0-4.567-.818-6.296-2.187l-.44-.362-3.26 1.05 1.07-3.188-.394-.46A9.95 9.95 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>
                Share on WhatsApp
            </button>
        </div>`;

        resultEl.innerHTML = html;
    }

    // ── Accountability Scorecards ──
    // Funds released and utilised (Rs crore) from PIB, 21 Dec 2023, Annexure I (FY2019-20 to
    // Nov 2023) for all cities except Delhi, which is ResGov's Delhi brief (23 Dec 2025).
    // The earlier target, achieved, station and "allocated" figures had no traceable source
    // and were removed, so no grade is given.
    const NCAP_DATA = {
        delhi: { fundsReleased: 81.36, fundsUtilized: 14.1, asOf: 'Dec 2025 (ResGov)' },
        mumbai: { fundsReleased: 938.59, fundsUtilized: 680.32, asOf: 'Nov 2023 (PIB)' },
        lucknow: { fundsReleased: 385.83, fundsUtilized: 199.5, asOf: 'Nov 2023 (PIB)' },
        patna: { fundsReleased: 298.57, fundsUtilized: 157.72, asOf: 'Nov 2023 (PIB)' },
        kolkata: { fundsReleased: 687.25, fundsUtilized: 636.18, asOf: 'Nov 2023 (PIB)' },
        chennai: { fundsReleased: 367, fundsUtilized: 367.51, asOf: 'Nov 2023 (PIB)' },
        bangalore: { fundsReleased: 541.1, fundsUtilized: 5.47, asOf: 'Nov 2023 (PIB, as published)' },
        hyderabad: { fundsReleased: 454.3, fundsUtilized: 365.6, asOf: 'Nov 2023 (PIB)' }
    };

    function generateScorecard() {
        const cityKey = document.getElementById('scorecard-city')?.value;
        if (!cityKey) return;
        // Extended cities aren't eagerly loaded — fetch live AQI on demand, then re-render.
        if (!aqiData[cityKey] && CITIES[cityKey] && !CITIES[cityKey]._fetching) {
            CITIES[cityKey]._fetching = true;
            fetchAQI(cityKey).then(v => { CITIES[cityKey]._fetching = false; if (v) { aqiData[cityKey] = v; if (document.getElementById('scorecard-city')?.value === cityKey) generateScorecard(); } }).catch(() => { CITIES[cityKey]._fetching = false; });
        }
        const ncap = NCAP_DATA[cityKey];
        const cityName = CITIES[cityKey]?.name || cityKey;
        const data = aqiData[cityKey];
        const aqi = data?.aqi || '?';
        const pm25 = CITY_ANNUAL_PM25[cityKey] || '?';

        document.getElementById('scorecard-display').style.display = 'block';

        const fundUtil = ncap ? Math.round(ncap.fundsUtilized / ncap.fundsReleased * 100) : '?';
        // Grades are withdrawn until target and achievement figures have a published source.
        const grade = 'n/a';
        const gradeColor = 'var(--text-3)';

        document.getElementById('scorecard-content').innerHTML = `
            <div style="text-align: center; padding: 1rem 0; border-bottom: 2px solid var(--border);">
                <div style="font-size: 0.75rem; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em;">JanVayu Accountability Scorecard</div>
                <div style="font-size: 1.75rem; font-weight: 700; margin: 0.5rem 0;">${escapeHtml(cityName)}</div>
                <div style="font-size: 4rem; font-weight: 700; color: ${gradeColor};">${grade}</div>
                <div style="font-size: 0.85rem; color: var(--text-2);">Grade withdrawn: no published city targets or results to grade against</div>
            </div>
            ${ncap ? `
            <div class="grid-4 mt-3" style="gap: 1rem; text-align: center;">
                <div><div style="font-size: 0.7rem; color: var(--text-3);">Funds released</div><div style="font-size: 1.25rem; font-weight: 700;">₹${ncap.fundsReleased} Cr</div></div>
                <div><div style="font-size: 0.7rem; color: var(--text-3);">Funds spent</div><div style="font-size: 1.25rem; font-weight: 700;">₹${ncap.fundsUtilized} Cr</div></div>
                <div><div style="font-size: 0.7rem; color: var(--text-3);">Share of funds spent</div><div style="font-size: 1.25rem; font-weight: 700;">${fundUtil}%</div></div>
                <div><div style="font-size: 0.7rem; color: var(--text-3);">As of</div><div style="font-size: 0.9rem; font-weight: 700;">${ncap.asOf}</div></div>
            </div>
            <div style="margin-top: 1rem; font-size: 0.8rem; color: var(--text-2); text-align: center;">
                Current AQI: ${escapeHtml(aqi)} | Annual PM2.5: ${escapeHtml(pm25)} µg/m³ (${ANNUAL_PM25_SOURCE}) (${getWHOMultiple(pm25)}x WHO) | Funds: ₹${ncap.fundsUtilized}/${ncap.fundsReleased} Cr spent of released
            </div>` : '<p style="color: var(--text-3); text-align: center; margin-top: 1rem;">NCAP data not available for this city.</p>'}
            <div style="margin-top: 1rem; font-size: 0.65rem; color: var(--text-3); text-align: center;">Generated by JanVayu (janvayu.in) · Data: PIB (21 Dec 2023), ResGov Delhi brief (Dec 2025) · ${new Date().toLocaleDateString('en-IN')}</div>`;
    }

    // Map a scorecard city to the RTI form's state option (best-effort; left
    // blank when unknown so we never prefill a wrong state — data honesty).
    const RTI_CITY_STATE = {
        delhi: 'delhi', newdelhi: 'delhi',
        gurgaon: 'haryana', gurugram: 'haryana', faridabad: 'haryana',
        noida: 'up', ghaziabad: 'up', meerut: 'up', kanpur: 'up', lucknow: 'up', varanasi: 'up', agra: 'up', prayagraj: 'up', allahabad: 'up',
        mumbai: 'maharashtra', pune: 'maharashtra', nagpur: 'maharashtra', nashik: 'maharashtra',
        bangalore: 'karnataka', bengaluru: 'karnataka',
        chennai: 'tamilnadu', coimbatore: 'tamilnadu', madurai: 'tamilnadu',
        kolkata: 'westbengal', howrah: 'westbengal', asansol: 'westbengal', durgapur: 'westbengal',
        jaipur: 'rajasthan', jodhpur: 'rajasthan', kota: 'rajasthan',
        bhopal: 'mp', indore: 'mp', gwalior: 'mp',
        patna: 'bihar', gaya: 'bihar', muzaffarpur: 'bihar',
        ludhiana: 'punjab', amritsar: 'punjab', jalandhar: 'punjab', patiala: 'punjab', bathinda: 'punjab',
        ahmedabad: 'gujarat', surat: 'gujarat', vadodara: 'gujarat'
    };

    // One-click: open the RTI Assistant pre-filled to ask this city's pollution
    // board about Clean Air Action Plan implementation (the relevant question
    // when a scorecard shows a missed NCAP target).
    function openRTIForScorecard() {
        const cityKey = document.getElementById('scorecard-city')?.value;
        const state = RTI_CITY_STATE[cityKey] || '';
        showPanel('rti-assistant');
        setTimeout(() => {
            try {
                const st = document.getElementById('rti-state');
                const tp = document.getElementById('rti-topic');
                if (st && state) { st.value = state; if (typeof updateRTIAuthority === 'function') updateRTIAuthority(); }
                if (tp) { tp.value = 'action-plan'; if (typeof updateRTIPreview === 'function') updateRTIPreview(); }
                const cq = document.getElementById('rti-custom-q'); if (cq) cq.style.display = 'none';
                if (typeof generateRTI === 'function') generateRTI();
            } catch (e) { console.warn('openRTIForScorecard:', e); }
        }, 400);
    }
    window.openRTIForScorecard = openRTIForScorecard;

    function shareScorecard(platform) {
        const cityKey = document.getElementById('scorecard-city')?.value;
        const cityName = CITIES[cityKey]?.name || '';
        const text = `${cityName} Air Quality Scorecard from JanVayu. Check how your city is performing on clean air targets:`;
        const url = window.location.origin + '#scorecards';
        if (platform === 'twitter') window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        else if (platform === 'copy') { navigator.clipboard.writeText(text + ' ' + url); alert('Link copied!'); }
    }

    function downloadScorecard() {
        alert('Screenshot the scorecard above to share as an image. Use your browser\'s built-in screenshot tool or Ctrl+Shift+S.');
    }

    // ── Data Archive ──
    function initArchiveData() {
        // Accumulate data points in localStorage
        const key = 'janvayu_archive';
        const stored = JSON.parse(localStorage.getItem(key) || '[]');
        const snapshot = {
            timestamp: new Date().toISOString(),
            cities: {}
        };
        Object.entries(aqiData).forEach(([city, data]) => {
            snapshot.cities[city] = { aqi: data.aqi, pm25: data.pm25, pm10: data.pm10 };
        });
        if (Object.keys(snapshot.cities).length > 0) {
            stored.push(snapshot);
            // Keep max 1000 snapshots (~7 days at 10-min intervals)
            if (stored.length > 1000) stored.splice(0, stored.length - 1000);
            localStorage.setItem(key, JSON.stringify(stored));
        }
        updateArchiveStats();
    }

    function updateArchiveStats() {
        const el = document.getElementById('archive-stats');
        if (!el) return;
        const stored = JSON.parse(localStorage.getItem('janvayu_archive') || '[]');
        if (stored.length === 0) {
            el.innerHTML = '<p style="color: var(--text-3); font-size: 0.85rem;">No accumulated data yet. Keep this tab open to collect data points.</p>';
            return;
        }
        const oldest = new Date(stored[0].timestamp);
        const newest = new Date(stored[stored.length - 1].timestamp);
        el.innerHTML = `
            <div style="font-size: 0.85rem;">
                <div><strong>${stored.length}</strong> snapshots collected</div>
                <div>From: ${oldest.toLocaleString('en-IN')}</div>
                <div>To: ${newest.toLocaleString('en-IN')}</div>
                <div>Cities covered: ${Object.keys(stored[stored.length-1].cities || {}).length}</div>
            </div>`;
    }

    function downloadArchive() {
        const format = document.getElementById('archive-format')?.value || 'csv';
        const selectedCities = Array.from(document.getElementById('archive-cities')?.selectedOptions || []).map(o => o.value);
        const citiesToExport = selectedCities.length > 0 ? selectedCities : Object.keys(aqiData);

        const data = {};
        citiesToExport.forEach(c => {
            if (aqiData[c]) {
                data[c] = {
                    ...aqiData[c],
                    city_name: CITIES[c]?.name,
                    region: CITIES[c]?.region,
                    who_multiple: aqiData[c].pm25 ? getWHOMultiple(aqiData[c].pm25) : null,
                    aqi_category: aqiData[c].aqi ? getAQILabel(aqiData[c].aqi) : null
                };
            }
        });

        let blob, url;
        if (format === 'json') {
            blob = new Blob([JSON.stringify({ timestamp: new Date().toISOString(), source: 'JanVayu / WAQI', cities: data }, null, 2)], { type: 'application/json' });
            url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href = url; a.download = `janvayu-archive-${new Date().toISOString().split('T')[0]}.json`; a.click();
            URL.revokeObjectURL(url);
        } else {
            let csv = 'City,Region,AQI,AQI_Category,PM2.5,PM10,WHO_Multiple,Station,Timestamp\n';
            Object.entries(data).forEach(([key, d]) => {
                csv += `"${d.city_name || key}","${d.region || ''}",${d.aqi || ''},${d.aqi_category || ''},${d.pm25 || ''},${d.pm10 || ''},${d.who_multiple || ''},"${d.station || ''}","${d.time || ''}"\n`;
            });
            blob = new Blob([csv], { type: 'text/csv' });
            url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href = url; a.download = `janvayu-archive-${new Date().toISOString().split('T')[0]}.csv`; a.click();
            URL.revokeObjectURL(url);
        }
    }

    function downloadAccumulatedData() {
        const stored = JSON.parse(localStorage.getItem('janvayu_archive') || '[]');
        if (stored.length === 0) { alert('No accumulated data yet.'); return; }
        let csv = 'Timestamp,City,AQI,PM2.5,PM10\n';
        stored.forEach(snap => {
            Object.entries(snap.cities).forEach(([city, d]) => {
                csv += `"${snap.timestamp}","${CITIES[city]?.name || city}",${d.aqi || ''},${d.pm25 || ''},${d.pm10 || ''}\n`;
            });
        });
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `janvayu-timeseries-${new Date().toISOString().split('T')[0]}.csv`; a.click();
        URL.revokeObjectURL(url);
    }

    function clearAccumulatedData() {
        if (confirm('Clear all accumulated data? This cannot be undone.')) {
            localStorage.removeItem('janvayu_archive');
            updateArchiveStats();
        }
    }

    // ── Correlation Explorer ──
    // Every column except pm25 (which is read from CITY_ANNUAL_PM25) is an illustrative
    // working value with no published source; the chart labels say so.
    const CITY_CORR_DATA = {
        delhi: { pm25: 100, aqi: 280, population: 20, deaths: 54000, life_years: 3.5, economic_cost: 5.8, hospital: 95 },
        mumbai: { pm25: 42, aqi: 120, population: 21, deaths: 18000, life_years: 1.5, economic_cost: 3.2, hospital: 45 },
        kolkata: { pm25: 84, aqi: 180, population: 15, deaths: 28000, life_years: 2.8, economic_cost: 4.5, hospital: 72 },
        chennai: { pm25: 31, aqi: 85, population: 11, deaths: 7000, life_years: 1.0, economic_cost: 1.8, hospital: 30 },
        bangalore: { pm25: 48, aqi: 110, population: 13, deaths: 12000, life_years: 1.6, economic_cost: 2.5, hospital: 40 },
        hyderabad: { pm25: 55, aqi: 130, population: 10, deaths: 11000, life_years: 1.8, economic_cost: 2.8, hospital: 48 },
        lucknow: { pm25: 88, aqi: 220, population: 3.5, deaths: 8500, life_years: 3.0, economic_cost: 4.8, hospital: 78 },
        patna: { pm25: 96, aqi: 260, population: 2.5, deaths: 6800, life_years: 3.2, economic_cost: 5.2, hospital: 85 },
        jaipur: { pm25: 72, aqi: 170, population: 4, deaths: 7200, life_years: 2.4, economic_cost: 3.8, hospital: 58 },
        ahmedabad: { pm25: 58, aqi: 140, population: 8, deaths: 10500, life_years: 2.0, economic_cost: 3.0, hospital: 50 }
    };

    async function updateCorrelation() {
        try { await ensureChartJs(); } catch (e) { renderLibraryFallback('#panel-container .panel.active', 'Chart.js'); return; }
        const xAxis = document.getElementById('corr-x')?.value || 'pm25';
        const yAxis = document.getElementById('corr-y')?.value || 'deaths';

        const labels = { pm25: 'Annual PM2.5 (µg/m³; 2024 satellite estimate, district mean)', aqi: 'Average AQI (illustrative)', population: 'Population (M, illustrative)', deaths: 'Deaths/Year (illustrative, not a published figure)', life_years: 'Life Years Lost (illustrative)', economic_cost: 'Economic Cost (% GDP, illustrative)', hospital: 'Hospital Admissions Index (illustrative)' };

        // PM2.5 uses the same annual values as the rest of the page (CITY_ANNUAL_PM25).
        const val = (key, d, axis) => axis === 'pm25' ? (CITY_ANNUAL_PM25[key] ?? d.pm25) : d[axis];
        const points = Object.entries(CITY_CORR_DATA).map(([key, d]) => ({
            x: val(key, d, xAxis), y: val(key, d, yAxis), label: CITIES[key]?.name || key
        }));

        setTimeout(() => {
            const ctx = document.getElementById('correlationChart');
            if (!ctx) return;
            if (charts.correlation) charts.correlation.destroy();
            charts.correlation = new Chart(ctx, {
                type: 'scatter',
                data: {
                    datasets: [{
                        label: `${labels[yAxis]} vs ${labels[xAxis]}`,
                        data: points,
                        backgroundColor: points.map(p => getAQIColor(p.x * (xAxis === 'pm25' ? 2 : 1))),
                        pointRadius: 8, pointHoverRadius: 12
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    scales: { x: { title: { display: true, text: labels[xAxis] } }, y: { title: { display: true, text: labels[yAxis] } } },
                    plugins: {
                        tooltip: {
                            callbacks: { label: (ctx) => `${ctx.raw.label}: ${labels[xAxis]}=${ctx.raw.x}, ${labels[yAxis]}=${ctx.raw.y}` }
                        },
                        legend: { display: false }
                    }
                }
            });
        }, 200);
    }

    // ── Populate city dropdowns for new features ──
    // Strip stray markdown so Ask JanVayu answers always render clean, even if
    // the model slips in **bold**, ### headings, `code` or | table | pipes.
    function cleanChatText(s) {
        if (!s) return '';
        return String(s)
            .replace(/\r/g, '')
            .replace(/#{1,6}[ \t]+/g, '')                    // ### headings -> plain (inline too)
            .replace(/\*\*(.+?)\*\*/g, '$1')                 // **bold**
            .replace(/__(.+?)__/g, '$1')                     // __bold__
            .replace(/`{1,3}([^`]+)`{1,3}/g, '$1')           // `code`
            .replace(/^[ \t]*\|(.+)\|[ \t]*$/gm, m => m.replace(/\s*\|\s*/g, '  ').trim()) // | table | rows
            .replace(/^[ \t]*[-*][ \t]+/gm, '- ')            // normalise bullets
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }
    window.cleanChatText = cleanChatText;

    // Append the extended (lazy-fetched) cities to the selectors that ship with
    // a hardcoded core list (hero, comparison, alerts), so users can pick any of
    // the 100+ cities. Idempotent via a data flag. The fully-dynamic selectors
    // (handled by populateCityDropdowns + the forecast panel) already list all.
    function populateExtendedCitySelectors() {
        const extEntries = Object.keys(CITIES)
            .filter(k => CITIES[k].ext)
            .map(k => [k, CITIES[k].name])
            .sort((a, b) => a[1].localeCompare(b[1]));
        if (!extEntries.length) return;
        ['hero-city-select', 'compare-city1', 'compare-city2', 'compare-city3', 'alert-city'].forEach(id => {
            const sel = document.getElementById(id);
            if (!sel || sel.dataset.extAdded) return;
            const existing = new Set(Array.from(sel.querySelectorAll('option')).map(o => o.value));
            let container = sel;
            if (sel.querySelector('optgroup')) {
                const og = document.createElement('optgroup');
                og.label = 'More cities (A–Z)';
                sel.appendChild(og);
                container = og;
            }
            extEntries.forEach(([k, name]) => {
                if (existing.has(k)) return;
                const opt = document.createElement('option');
                opt.value = k; opt.textContent = name;
                container.appendChild(opt);
            });
            sel.dataset.extAdded = '1';
        });
    }
    window.populateExtendedCitySelectors = populateExtendedCitySelectors;

    function populateCityDropdowns() {
        const dropdowns = ['outside-city', 'exposure-city', 'diary-city', 'purifier-city', 'hyperlocal-city', 'migrate-from', 'migrate-to', 'scorecard-city'];
        const defaults = { 'migrate-to': 'bangalore' }; // Different default for migration destination
        dropdowns.forEach(id => {
            const el = document.getElementById(id);
            if (!el || el.options.length > 1) return;
            const defaultCity = defaults[id] || 'delhi';
            const indianCities = Object.entries(CITIES).filter(([k, v]) => v.region !== 'intl');
            indianCities.forEach(([key, city]) => {
                const opt = document.createElement('option');
                opt.value = key; opt.textContent = city.name;
                if (key === defaultCity) opt.selected = true;
                el.appendChild(opt);
            });
        });
        // Archive multi-select
        const archiveEl = document.getElementById('archive-cities');
        if (archiveEl && archiveEl.options.length === 0) {
            Object.entries(CITIES).filter(([k, v]) => v.region !== 'intl').forEach(([key, city]) => {
                const opt = document.createElement('option');
                opt.value = key; opt.textContent = city.name; opt.selected = true;
                archiveEl.appendChild(opt);
            });
        }
    }

    // ── Panel init hooks ──
    const originalLoadPanel = loadPanel;
    loadPanel = function(panelId) {
        Promise.resolve(originalLoadPanel(panelId)).then(function() {
        setTimeout(() => {
            populateCityDropdowns();
            populateExtendedCitySelectors();
            if (panelId === 'social-feed') loadSocialFeed();
            if (panelId === 'aqi-story') { if (typeof renderEditorialStory === 'function') setTimeout(renderEditorialStory, 100); }
            if (panelId === 'live-news') loadNewsFilter();
            if (panelId === 'voices') {
                loadVoicesLive();
                if (voicesRefreshInterval) clearInterval(voicesRefreshInterval);
                voicesRefreshInterval = setInterval(() => loadVoicesLive(), 15 * 60 * 1000);
            }
            if (panelId === 'testimony') { ensureTestimonies().then(() => { try { initTestimonyToolbar(); renderTestimonies(window.__testimonyLang || 'all'); } catch(e) { console.warn(e); } }); }
            if (panelId === 'aqi-alerts') { renderActiveAlerts(); renderAlertCityStatus(); }
            if (panelId === 'go-outside') checkGoOutside();
            if (panelId === 'school-closure') updateSchoolPrediction();
            if (panelId === 'exposure-report') generateExposureReport();
            if (panelId === 'exposure-diary') initExposureDiary();
            if (panelId === 'rti-assistant') generateRTI();
            if (panelId === 'purifier-calc') calcPurifier();
            if (panelId === 'hyperlocal') loadHyperlocal();
            if (panelId === 'pollution-calendar') renderPollutionCalendar();
            if (panelId === 'migration-calc') calcMigration();
            if (panelId === 'scorecards') generateScorecard();
            if (panelId === 'data-archive') updateArchiveStats();
            if (panelId === 'correlations') updateCorrelation();
        }, 200);
        });
    };

    // ── Floating Search & Feedback Widget ──
    const SECTION_INDEX = [
        { id: 'dashboard', title: 'Dashboard', desc: 'Live AQI, PM2.5, city comparison overview', keywords: 'home overview live aqi pm25 summary' },
        { id: 'health', title: 'Health Impact', desc: 'Deaths, disease burden, health risk calculator', keywords: 'health deaths mortality disease burden copd asthma cancer gemm who' },
        { id: 'economic', title: 'Economic Cost', desc: 'GDP loss, productivity, healthcare spending', keywords: 'economic cost gdp money billion dollars productivity lancet world bank' },
        { id: 'children', title: "Children's Health", desc: 'Lung development, school closures, stunting', keywords: 'children kids school stunting lung development pediatric' },
        { id: 'gender', title: "Women's Health", desc: 'Indoor cooking, maternal health, occupational exposure, gender data gap', keywords: 'women gender female maternal pregnancy cooking chulha biomass indoor ujjwala lpg caregiver health' },
        { id: 'beyond-lungs', title: 'Beyond the Lungs', desc: 'PM2.5 harm to kidneys, heart, brain, metabolism & pregnancy', keywords: 'kidney renal egfr heart cardiovascular stroke brain cognition dementia diabetes metabolic pregnancy preterm birth weight mental health whole body systemic pm2.5 organ' },
        { id: 'indoor', title: 'Indoor Air Quality', desc: 'Household pollution, cooking fuel, chulha', keywords: 'indoor household cooking chulha solid fuel lpg ujjwala women' },
        { id: 'occupational', title: 'Occupational Exposure', desc: 'Outdoor & informal workers most exposed: vendors, traffic police, gig riders', keywords: 'occupational work worker street vendor traffic police gig delivery rider construction waste picker sanitation informal outdoor environmental justice equity peak expiratory flow respiratory exposure inequality' },
        { id: 'trends', title: 'Historical Trends', desc: 'Timeline 1981 to present, key milestones', keywords: 'history timeline trends historical air act 1981 ncap' },
        { id: 'compare', title: 'City Comparison', desc: 'Metro AQI rankings, live data table', keywords: 'city cities comparison metro delhi mumbai kolkata bangalore chennai' },
        { id: 'map', title: 'Live Map', desc: 'Interactive station markers, real-time', keywords: 'map live stations markers leaflet geographic' },
        { id: 'forecast', title: 'Air Quality Forecast', desc: 'Predictive models, seasonal patterns', keywords: 'forecast prediction weather seasonal imd winter' },
        { id: 'fire-tracker', title: 'Farm Fire Tracker', desc: 'Live stubble-burning fires (NASA FIRMS) in the NW-India belt', keywords: 'fire stubble burning farm crop residue parali punjab haryana ncr firms nasa satellite viirs smoke winter season source' },
        { id: 'policy', title: 'Policy Tracker', desc: 'NCAP targets vs reality, GRAP, CAQM', keywords: 'policy ncap grap caqm government regulation target effectiveness' },
        { id: 'budget', title: 'Budget Tracker', desc: 'NCAP funds, how much was spent, spending', keywords: 'budget money funding ncap finance commission spending utilisation' },
        { id: 'accountability', title: 'Political Accountability', desc: 'MoEFCC, state compliance, RTI', keywords: 'political accountability moefcc minister state compliance rti parliament' },
        { id: 'corporate', title: 'Industrial Sources', desc: 'Factory emissions, corporate responsibility', keywords: 'industry industrial factory corporate emissions thermal power plant brick kiln' },
        { id: 'mission-tracker', title: 'Clean Air Mission Tracker', desc: 'Government promises vs outcomes', keywords: 'mission tracker promise outcome target achievement' },
        { id: 'city-policy', title: 'City Policy Tracker', desc: 'City-wise NCAP targets, expenditure, government actions', keywords: 'city policy tracker ncap target expenditure spending action government accountability budget utilisation delhi mumbai patna lucknow' },
        { id: 'progress', title: 'Clean Air Wins', desc: 'Positive progress, e-buses, city improvements', keywords: 'progress wins good news positive ebus electric bus varanasi success' },
        { id: 'actions', title: 'Take Action', desc: 'What you can do, advocacy guides', keywords: 'action advocacy citizen guide protest campaign demand' },
        { id: 'citizen-action', title: 'Citizen Plan', desc: 'Personal action planning tools', keywords: 'citizen plan personal steps protection mask purifier' },
        { id: 'legal', title: 'Legal Framework', desc: 'Supreme Court orders, Article 21, NGT', keywords: 'legal law court supreme ngt article 21 right clean air constitution' },
        { id: 'voices', title: 'Citizen Voices', desc: 'Social media, viral posts, public discourse', keywords: 'voices social media twitter reddit viral meme citizen opinion' },
        { id: 'testimony', title: 'Citizen Testimony', desc: 'On-the-ground testimonies in many Indian languages on how bad the air is', keywords: 'testimony testimonial voice ground report personal story hindi tamil bengali marathi telugu kannada gujarati punjabi malayalam odia urdu assamese english multilingual breathe asthma smog city resident first person' },
        { id: 'migration', title: 'Migration & Displacement', desc: 'Climate migration, pollution refugees', keywords: 'migration displacement climate refugee leaving delhi' },
        { id: 'tools', title: 'Tools & Calculators', desc: 'Personal exposure, health risk, comparison', keywords: 'tools calculator exposure risk cigarette equivalent' },
        { id: 'ask-janvayu', title: 'Ask JanVayu (AI)', desc: 'Ask questions about air quality in plain language', keywords: 'ask ai llama question natural language hindi query' },
        { id: 'accountability-brief', title: 'Accountability Brief (AI)', desc: 'Ward-level briefs for councillors and journalists', keywords: 'brief accountability ward councillor journalist ai llama report' },
        { id: 'resources', title: 'Reading List', desc: 'Reports, studies, expert organizations', keywords: 'resources library reading list research report study paper crea cse iqair lancet' },
        { id: 'downloads', title: 'Downloads', desc: 'PDFs, legal docs, data exports', keywords: 'download pdf export data document template rti' },
        { id: 'social-feed', title: 'Social Media Feed', desc: 'Live posts from Reddit, YouTube and Indian news; X and Instagram as links out', keywords: 'social media twitter x reddit instagram youtube feed live posts' },
        { id: 'aqi-story', title: 'The Air We Breathe', desc: 'Editorial story with text flowing around live AQI data', keywords: 'editorial story pretext text layout narrative air quality crisis deaths NCAP' },
        { id: 'live-news', title: 'Live News', desc: 'Auto-updating air quality news from multiple sources', keywords: 'news live updates articles headlines breaking' },
        { id: 'aqi-alerts', title: 'AQI Alerts', desc: 'Browser push notifications for dangerous AQI levels', keywords: 'alerts notifications push warning threshold' },
        { id: 'go-outside', title: 'Should I Go Outside?', desc: 'Real-time outdoor activity recommendation', keywords: 'outside go safe outdoor activity recommendation mask' },
        { id: 'school-closure', title: 'School Closures', desc: 'GRAP-based school closure predictor for NCR', keywords: 'school closure grap ncr children education online' },
        { id: 'exposure-report', title: 'Exposure Report', desc: 'Personal annual air pollution exposure analysis', keywords: 'exposure report personal annual cigarette life expectancy' },
        { id: 'exposure-diary', title: 'Exposure Diary', desc: 'Log your daily routine and get a personalized PM2.5 exposure report', keywords: 'exposure diary daily routine commute cooking sleeping activity personalized cigarette life expectancy reduction tips' },
        { id: 'rti-assistant', title: 'RTI Assistant', desc: 'Generate ready-to-file RTI applications', keywords: 'rti right information filing application pollution board' },
        { id: 'purifier-calc', title: 'Purifier Calculator', desc: 'Find the right air purifier for your room', keywords: 'purifier calculator cadr room filter air cleaner' },
        { id: 'hyperlocal', title: 'My Neighbourhood', desc: 'Station-level air quality within your city', keywords: 'hyperlocal station neighborhood local area monitoring' },
        { id: 'pollution-calendar', title: 'Pollution Calendar', desc: 'Seasonal pollution sources and patterns', keywords: 'calendar seasonal stubble burning diwali monsoon winter inversion' },
        { id: 'apportionment', title: 'Where PM2.5 Comes From', desc: 'Source apportionment ring for 12 cities: transport, industry, biomass, dust', keywords: 'apportionment source ring share transport industry biomass dust construction where comes from pm25 pie' },
        { id: 'airshed', title: 'Your Airshed or Your Town', desc: 'District vs state medians, and 43 years of PM2.5 for 783 districts', keywords: 'airshed district state median region history 1980 2022 longpmind trend deweather weather normalised' },
        { id: 'reduction', title: 'What Would It Take', desc: 'Cut each source and see whether a city reaches India\u2019s 40 limit or the WHO guideline of 5', keywords: 'reduction calculator what would it take cut sources naaqs 40 who 5 target scenario slider transport industry how much' },
        { id: 'lifetime', title: 'The Air You Were Born Into', desc: 'Your district\u2019s PM2.5 from your birth year to now, and the years it broke the limit', keywords: 'lifetime birth year born air history district life expectancy aqli years lost 1980 2022 personal exposure' },
        { id: 'migration-calc', title: 'Migration Comparison', desc: 'Side-by-side city comparison for relocation: live AQI, health impact, source apportionment', keywords: 'migration comparison calculator relocate move city health benefit compare side by side apportionment source pollution' },
        { id: 'scorecards', title: 'City Scorecards', desc: 'City accountability report cards', keywords: 'scorecard accountability grade report card ncap target' },
        { id: 'data-archive', title: 'Data Archive', desc: 'Download historical air quality datasets', keywords: 'data archive download historical dataset csv json research' },
        { id: 'correlations', title: 'Pollution Correlations', desc: 'Explore pollution vs health/economic data', keywords: 'correlation scatter plot health deaths economic relationship' },
        { id: 'aqi-explainer', title: 'Understanding AQI', desc: 'What AQI means, its pollutants, CPCB vs EPA scales', keywords: 'aqi explainer composite index pollutant pm25 pm10 no2 so2 ozone co naaqs who epa cpcb sub-index criteria dominant' },
        { id: 'source-selector', title: 'Data Source Selector', desc: 'Choose which data sources to include when viewing AQI', keywords: 'source selector data cpcb waqi aqicn iqair sensor community trust reliability calibration monitor station transparency' },
        { id: 'glossary', title: 'Glossary', desc: 'Air quality terms and acronyms explained', keywords: 'glossary terms definitions acronym explanation pm25 aqi grap ncap who meaning' }
    ];

    // Search / Ask JanVayu / Feedback widget — triggered from the section-nav
    // (the floating button was removed because it blocked content).
    function openWidget(tab) {
        const modal = document.getElementById('widgetModal');
        if (!modal) return;
        if (tab && typeof switchWidgetTab === 'function') switchWidgetTab(tab);
        modal.classList.add('open');
        if (tab === 'search') setTimeout(() => { const s = document.getElementById('widgetSearchInput'); if (s) s.focus(); }, 120);
    }
    function closeWidget() {
        const modal = document.getElementById('widgetModal');
        if (modal) modal.classList.remove('open');
    }
    function toggleWidget() {
        const modal = document.getElementById('widgetModal');
        if (!modal) return;
        if (modal.classList.contains('open')) closeWidget();
        else openWidget('search');
    }
    window.openWidget = openWidget;
    window.closeWidget = closeWidget;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('widgetModal');
            if (modal && modal.classList.contains('open')) toggleWidget();
        }
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const modal = document.getElementById('widgetModal');
            if (!modal.classList.contains('open')) { toggleWidget(); switchWidgetTab('search'); }
            else { document.getElementById('widgetSearchInput').focus(); }
        }
    });

    function switchWidgetTab(tab) {
        const tabs = ['search', 'askai', 'feedback'];
        document.querySelectorAll('.widget-tab').forEach((t, i) => {
            t.classList.toggle('active', tab === tabs[i]);
        });
        tabs.forEach(t => {
            const panel = document.getElementById('widget' + t.charAt(0).toUpperCase() + t.slice(1));
            if (panel) panel.classList.toggle('active', tab === t);
        });
        if (tab === 'search') setTimeout(() => document.getElementById('widgetSearchInput').focus(), 50);
        if (tab === 'askai') setTimeout(() => document.getElementById('widgetAiQuestion').focus(), 50);
    }

    async function widgetAskAI() {
        const city = document.getElementById('widgetAiCity').value;
        const question = document.getElementById('widgetAiQuestion').value.trim();
        const responseEl = document.getElementById('widgetAiResponse');
        const metaEl = document.getElementById('widgetAiMeta');
        const btn = document.getElementById('widgetAiBtn');
        if (!question) { responseEl.textContent = 'Please type a question.'; return; }
        btn.disabled = true; btn.textContent = '...';
        responseEl.textContent = 'Thinking...'; responseEl.classList.add('loading');
        metaEl.textContent = '';
        try {
            const res = await fetch('/.netlify/functions/air-query', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, city }),
            });
            const data = await res.json();
            responseEl.classList.remove('loading');
            responseEl.textContent = cleanChatText(data.answer) || 'No response received.';
            if (data.dataUsed) {
                metaEl.textContent = data.dataUsed.city + ', AQI: ' + data.dataUsed.aqi + ', PM2.5: ' + (data.dataUsed.pm25 ?? 'N/A') + ' µg/m³';
            }
        } catch (e) {
            responseEl.classList.remove('loading');
            responseEl.textContent = 'Something went wrong. Please try again.';
        } finally {
            btn.disabled = false; btn.textContent = 'Ask';
        }
    }

    function handleWidgetSearch(query) {
        const results = document.getElementById('widgetResults');
        const defaultView = document.getElementById('widgetDefault');
        if (!query.trim()) {
            defaultView.style.display = 'block';
            results.querySelectorAll('.widget-result-item').forEach(r => r.remove());
            return;
        }
        defaultView.style.display = 'none';
        const q = query.toLowerCase();
        const matches = SECTION_INDEX.filter(s =>
            s.title.toLowerCase().includes(q) ||
            s.desc.toLowerCase().includes(q) ||
            s.keywords.includes(q)
        );
        results.querySelectorAll('.widget-result-item').forEach(r => r.remove());
        if (matches.length === 0) {
            const noRes = document.createElement('div');
            noRes.className = 'widget-no-results widget-result-item';
            noRes.textContent = 'No matching sections found. Try different keywords.';
            results.appendChild(noRes);
        } else {
            matches.forEach(m => {
                const btn = document.createElement('button');
                btn.className = 'widget-result widget-result-item';
                btn.innerHTML = '<div class="widget-result-title">' + m.title + '</div><div class="widget-result-desc">' + m.desc + '</div>';
                btn.onclick = () => widgetNav(m.id);
                results.appendChild(btn);
            });
        }
    }

    function widgetNav(panelId) {
        showPanel(panelId);
        toggleWidget();
        document.getElementById('widgetSearchInput').value = '';
        document.getElementById('widgetDefault').style.display = 'block';
        document.querySelectorAll('.widget-result-item').forEach(r => r.remove());
    }

    async function submitFeedback() {
        const type = document.getElementById('feedbackType').value;
        const msg = document.getElementById('feedbackMsg').value;
        const email = document.getElementById('feedbackEmail').value;
        const city = document.getElementById('feedbackCity').value;
        if (!msg.trim()) { document.getElementById('feedbackMsg').focus(); return; }
        const btn = document.querySelector('#feedbackForm .widget-submit-btn');
        const label = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
        try {
            const res = await fetch('/.netlify/functions/workshop-submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 'form-name': 'feedback', type, message: msg, email, city, language: currentLang })
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            document.getElementById('feedbackForm').style.display = 'none';
            document.getElementById('feedbackSuccess').style.display = 'block';
        } catch (e) {
            alert('Could not send your feedback just now. Please email contribute@janvayu.in instead.');
        }
        if (btn) { btn.disabled = false; btn.textContent = label; }
    }

    function resetFeedback() {
        document.getElementById('feedbackMsg').value = '';
        document.getElementById('feedbackEmail').value = '';
        document.getElementById('feedbackCity').value = '';
        document.getElementById('feedbackForm').style.display = 'flex';
        document.getElementById('feedbackSuccess').style.display = 'none';
    }


    // ══════════════════════════════════════════
    // ── AI FEATURES (Groq / Llama Integration) ─────
    // ══════════════════════════════════════════

    // ── Feature 1: Ask JanVayu ──
    // v26.6.19 — tap a chip on the Ask JanVayu panel to load that question
    // into the input field. The user can then submit, edit it first, or
    // submit immediately by hitting the button (we do NOT auto-submit on
    // chip tap — the user may want to swap the city or language first).
    function loadAskChip(text) {
        const input = document.getElementById('ask-question');
        if (input) { input.value = text; input.focus(); }
    }
    window.loadAskChip = loadAskChip;

    async function submitAirQuery() {
        const city = document.getElementById('ask-city')?.value;
        const lang = document.getElementById('ask-lang')?.value || 'en';
        const question = document.getElementById('ask-question')?.value?.trim();
        const responseEl = document.getElementById('ask-response');
        const dataEl = document.getElementById('ask-data-used');
        const btn = document.getElementById('ask-submit');

        if (!question) { responseEl.textContent = 'Please enter a question.'; return; }

        btn.disabled = true; btn.textContent = 'Asking...';
        responseEl.textContent = ''; responseEl.classList.add('loading');
        dataEl.style.display = 'none';

        try {
            if (!navigator.onLine) throw new Error('offline');
            const res = await fetch('/.netlify/functions/air-query', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question, city, lang }),
            });
            const data = await res.json();
            responseEl.classList.remove('loading');
            responseEl.textContent = cleanChatText(data.answer) || 'No response received.';
            if (data.dataUsed) {
                dataEl.style.display = 'block';
                dataEl.innerHTML = `<strong>Data used:</strong> ${data.dataUsed.city}, AQI: ${data.dataUsed.aqi}, PM2.5: ${data.dataUsed.pm25 ?? 'N/A'} µg/m³, Station: ${data.dataUsed.station}, Updated: ${data.dataUsed.time}`;
            }
        } catch (e) {
            responseEl.classList.remove('loading');
            if (e.message === 'offline') {
                responseEl.textContent = 'You appear to be offline. Some features require an internet connection.';
            } else {
                responseEl.textContent = 'Something went wrong. Please try again.';
            }
        } finally {
            btn.disabled = false; btn.textContent = 'Ask JanVayu';
        }
    }

    // ── Feature 2: AI Health Advisory ──
    async function submitHealthAdvisory() {
        const city = document.getElementById('advisory-city')?.value;
        const age = parseInt(document.getElementById('advisory-age')?.value) || 30;
        const hours = parseInt(document.getElementById('advisory-hours')?.value) || 0;
        const conditionEls = document.querySelectorAll('#advisory-conditions input[type="checkbox"]:checked');
        const conditions = Array.from(conditionEls).map(el => el.value).filter(v => v);
        const btn = document.getElementById('advisory-submit');
        const card = document.getElementById('advisory-card');
        const placeholder = document.getElementById('advisory-placeholder');
        const textEl = document.getElementById('advisory-text');
        const badgeEl = document.getElementById('advisory-risk-badge');
        const metaEl = document.getElementById('advisory-meta');

        // Handle "None" checkbox logic
        if (conditions.includes('none') && conditions.length > 1) {
            conditions.splice(conditions.indexOf('none'), 1);
        }
        if (conditions.length === 0) conditions.push('none');

        btn.disabled = true; btn.textContent = 'Getting advisory...';
        card.style.display = 'none';
        placeholder.style.display = 'block';
        placeholder.textContent = ''; placeholder.classList.add('loading');

        try {
            if (!navigator.onLine) throw new Error('offline');
            const res = await fetch('/.netlify/functions/health-advisory', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ city, age, conditions, hoursOutdoor: hours }),
            });
            const data = await res.json();
            placeholder.classList.remove('loading');
            placeholder.style.display = 'none';
            card.style.display = 'block';
            card.className = 'advisory-card risk-' + (data.riskLevel || 'moderate');
            badgeEl.className = 'risk-badge risk-' + (data.riskLevel || 'moderate');
            badgeEl.textContent = (data.riskLevel || 'moderate').toUpperCase() + ' RISK';
            textEl.textContent = data.advisory || 'No advisory received.';
            if (data.pm25 != null) {
                metaEl.textContent = `PM2.5: ${data.pm25} µg/m³ | AQI: ${data.aqiRaw} | ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
            }
        } catch (e) {
            placeholder.classList.remove('loading');
            if (e.message === 'offline') {
                placeholder.textContent = 'You appear to be offline. Some features require an internet connection.';
            } else {
                placeholder.textContent = 'Something went wrong. Please try again.';
            }
        } finally {
            btn.disabled = false; btn.textContent = 'Get Advisory';
        }
    }

    // ── Feature 3: Accountability Brief ──
    let lastBriefText = '';
    let lastBriefArea = '';

    async function submitAccountabilityBrief() {
        const city = document.getElementById('brief-city')?.value;
        const area = document.getElementById('brief-area')?.value?.trim();
        const period = document.getElementById('brief-period')?.value;
        const outputEl = document.getElementById('brief-output');
        const anomalyEl = document.getElementById('brief-anomaly-banner');
        const actionsEl = document.getElementById('brief-actions');
        const btn = document.getElementById('brief-submit');

        if (!area) { outputEl.textContent = 'Please enter an area or ward name.'; return; }

        btn.disabled = true; btn.textContent = 'Generating...';
        outputEl.textContent = ''; outputEl.classList.add('loading');
        anomalyEl.style.display = 'none';
        actionsEl.style.display = 'none';

        try {
            if (!navigator.onLine) throw new Error('offline');
            const res = await fetch('/.netlify/functions/accountability-brief', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ city, area, period }),
            });
            const data = await res.json();
            outputEl.classList.remove('loading');
            outputEl.textContent = data.brief || 'No brief generated.';
            lastBriefText = data.brief || '';
            lastBriefArea = area;
            actionsEl.style.display = 'flex';

            if (data.anomalyDetected) {
                const ratio = data.pm25 && data.baseline ? (data.pm25 / data.baseline).toFixed(1) : '?';
                anomalyEl.style.display = 'block';
                anomalyEl.innerHTML = `Anomalous reading: PM2.5 is ${ratio}x above seasonal baseline (${data.baseline} µg/m³)`;
            }
        } catch (e) {
            outputEl.classList.remove('loading');
            if (e.message === 'offline') {
                outputEl.textContent = 'You appear to be offline. Some features require an internet connection.';
            } else {
                outputEl.textContent = 'Something went wrong. Please try again.';
            }
        } finally {
            btn.disabled = false; btn.textContent = 'Generate Brief';
        }
    }

    function downloadBrief() {
        if (!lastBriefText) return;
        const date = new Date().toISOString().split('T')[0];
        const safeArea = lastBriefArea.replace(/[^a-zA-Z0-9-_ ]/g, '').replace(/\s+/g, '-').toLowerCase();
        const filename = `janvayu-brief-${safeArea}-${date}.txt`;
        const blob = new Blob([lastBriefText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename; a.click();
        URL.revokeObjectURL(url);
    }

    function copyBrief() {
        if (!lastBriefText) return;
        navigator.clipboard.writeText(lastBriefText).then(() => {
            const btn = document.querySelector('#brief-actions .btn:last-child');
            if (btn) { btn.textContent = 'Copied!'; setTimeout(() => { btn.innerHTML = '<span class="si si-sm si-copy"></span> Copy Brief'; }, 2000); }
        });
    }

    // ── Feature 4: Anomaly Detection ──
    let anomalyDismissed = false;

    async function checkAnomalies() {
        if (anomalyDismissed) return;
        try {
            const res = await fetch('/.netlify/functions/anomaly-check');
            const data = await res.json();
            const container = document.getElementById('anomalyBannerContainer');
            const textEl = document.getElementById('anomalyBannerText');
            if (!container || !textEl) return;

            if (data.spikes && data.spikes.length > 0) {
                const worst = data.spikes.reduce((a, b) => (a.ratio > b.ratio ? a : b));
                let html = `<strong>Unusual PM2.5 spike in ${worst.city}: ${worst.pm25} µg/m³</strong>: ${worst.explanation}`;
                if (data.spikes.length > 1) {
                    const others = data.spikes.filter(s => s.city !== worst.city);
                    html += ` <button class="anomaly-expand-link" onclick="expandAnomalies()">+${others.length} more ${others.length === 1 ? 'city' : 'cities'}</button>`;
                    html += `<div id="anomalyExpanded" style="display:none; margin-top: 8px;">`;
                    others.forEach(s => {
                        html += `<div style="margin-top: 4px;"><strong>${s.city}: ${s.pm25} µg/m³</strong>: ${s.explanation}</div>`;
                    });
                    html += `</div>`;
                }
                textEl.innerHTML = html;
                container.classList.add('visible');
            } else {
                container.classList.remove('visible');
            }
        } catch (e) {
            console.log('Anomaly check failed:', e.message);
        }
    }

    function expandAnomalies() {
        const el = document.getElementById('anomalyExpanded');
        if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
    }

    function dismissAnomalyBanner() {
        anomalyDismissed = true;
        const container = document.getElementById('anomalyBannerContainer');
        if (container) container.classList.remove('visible');
    }

    // Run anomaly check on load and every 30 minutes
    checkAnomalies();
    setInterval(checkAnomalies, 30 * 60 * 1000);

    // ── Demo Day Mode ──
    (function initDemoMode() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('demo') !== 'true') return;

        // Show demo badge
        const badge = document.getElementById('demoBadge');
        if (badge) badge.classList.add('visible');

        // Wait for panels to be available, then pre-populate on panel load
        const origLoadPanel = loadPanel;
        loadPanel = function(panelId) {
            origLoadPanel(panelId);
            setTimeout(() => applyDemoDefaults(panelId), 200);
        };
    })();

    function applyDemoDefaults(panelId) {
        if (panelId === 'ask-janvayu') {
            const q = document.getElementById('ask-question');
            const c = document.getElementById('ask-city');
            if (q) q.value = 'Is it safe for my 8-year-old to go to school today in Delhi?';
            if (c) c.value = 'delhi';
        }
        if (panelId === 'health') {
            const age = document.getElementById('advisory-age');
            const city = document.getElementById('advisory-city');
            const hours = document.getElementById('advisory-hours');
            const hoursVal = document.getElementById('advisory-hours-val');
            if (age) age.value = 8;
            if (city) city.value = 'delhi';
            if (hours) { hours.value = 3; if (hoursVal) hoursVal.textContent = '3'; }
            // Uncheck all, check "none"
            document.querySelectorAll('#advisory-conditions input').forEach(cb => { cb.checked = cb.value === 'none'; });
        }
        if (panelId === 'accountability-brief') {
            const city = document.getElementById('brief-city');
            const area = document.getElementById('brief-area');
            const period = document.getElementById('brief-period');
            if (city) city.value = 'delhi';
            if (area) area.value = 'Anand Vihar';
            if (period) period.value = 'today';
        }
    }

    // ── City Policy Tracker ──
    const CITY_POLICY_DATA = {
        delhi: {
            name: 'Delhi',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'CAQM invoked GRAP Stage I in May 2026',
            currentPM25: 82.2,
            status: 'not-met',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 14 crore spent, about 17% of the funds available (ResGov Delhi brief, 23 Dec 2025). Rs 81 crore released of Rs 113 crore approved. Target status is not assessed here.',
            expenditure: [
                { year: '2021-22', allocated: 19.00, utilised: null },
                { year: '2022-23', allocated: 25.00, utilised: null },
                { year: '2023-24', allocated: 10.00, utilised: null },
                { year: '2024-25', allocated: 39.00, utilised: null },
                { year: '2025-26', allocated: 20.00, utilised: null }
            ],
            totalReleased: 81.36,
            totalUtilised: 14.1,
            utilisationPct: 17,
            fundsAsOf: 'Dec 2025'
        },
        mumbai: {
            name: 'Mumbai',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'BEST plans 8,000 e-buses in operation in 2027 (Sustainable Bus)',
            currentPM25: null,
            status: 'met',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 680.32 crore of Rs 938.59 crore released was spent, about 72% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 938.59,
            totalUtilised: 680.32,
            utilisationPct: 72,
            fundsAsOf: 'Nov 2023'
        },
        patna: {
            name: 'Patna',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'No verified city-specific target on record here',
            currentPM25: null,
            status: 'on-track',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 157.72 crore of Rs 298.57 crore released was spent, about 53% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 298.57,
            totalUtilised: 157.72,
            utilisationPct: 53,
            fundsAsOf: 'Nov 2023'
        },
        lucknow: {
            name: 'Lucknow',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'No verified city-specific target on record here',
            currentPM25: null,
            status: 'on-track',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 199.5 crore of Rs 385.83 crore released was spent, about 52% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 385.83,
            totalUtilised: 199.5,
            utilisationPct: 52,
            fundsAsOf: 'Nov 2023'
        },
        noida: {
            name: 'Noida',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'Part of NCR, subject to CAQM GRAP enforcement',
            currentPM25: 80.5,
            status: 'on-track',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 30 crore of Rs 56 crore released was spent, about 54% (ResGov Noida brief, 4 Jan 2026). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 56.0,
            totalUtilised: 30.0,
            utilisationPct: 54,
            fundsAsOf: 'Jan 2026'
        },
        ghaziabad: {
            name: 'Ghaziabad',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'Part of NCR, subject to CAQM GRAP enforcement',
            currentPM25: 89.2,
            status: 'met',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 97.08 crore of Rs 136.25 crore released was spent, about 71% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 136.25,
            totalUtilised: 97.08,
            utilisationPct: 71,
            fundsAsOf: 'Nov 2023'
        },
        varanasi: {
            name: 'Varanasi',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'No verified city-specific target on record here',
            currentPM25: null,
            status: 'on-track',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 83.49 crore of Rs 229.17 crore released was spent, about 36% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 229.17,
            totalUtilised: 83.49,
            utilisationPct: 36,
            fundsAsOf: 'Nov 2023'
        },
        kolkata: {
            name: 'Kolkata',
            ncapTarget: 'Up to 40% PM10 reduction (or PM10 of 60 µg/m³) by 2025-26 (CREA 2026; PIB)',
            cityTarget: 'No verified city-specific target on record here',
            currentPM25: null,
            status: 'met',
            statusLabel: 'Fund spending only',
            statusNote: 'Rs 636.18 crore of Rs 687.25 crore released was spent, about 93% (PIB, 21 Dec 2023, FY2019-20 to Nov 2023). Target status is not assessed here.',
            expenditure: [

            ],
            totalReleased: 687.25,
            totalUtilised: 636.18,
            utilisationPct: 93,
            fundsAsOf: 'Nov 2023'
        }
    };

    function initCityPolicyTracker() {
        const sel = document.getElementById('cityPolicySelector');
        if (!sel) return;
        sel.addEventListener('change', function() { renderCityPolicyData(this.value); });
        renderCityPolicyData(sel.value);
        loadCityPolicyFeedback();
    }

    function renderCityPolicyData(cityKey) {
        const d = CITY_POLICY_DATA[cityKey];
        if (!d) return;

        // Render target area
        const targetArea = document.getElementById('cityPolicyTargetArea');
        if (targetArea) {
            const statusColor = d.status === 'met' ? 'var(--ink-green)' : d.status === 'on-track' ? 'var(--ink-amber)' : 'var(--ink-red)';
            const statusBadge = d.status === 'met' ? 'badge-success' : d.status === 'on-track' ? 'badge-warning' : 'badge-danger';
            const whoMultiple = d.currentPM25 != null ? (d.currentPM25 / 5).toFixed(0) : null;
            targetArea.innerHTML =
                '<div class="grid-2" style="gap: 1rem; margin-bottom: 1rem;">' +
                    '<div class="info-box" style="border-left: 3px solid #3B82F6;">' +
                        '<h4 style="font-size: 0.875rem; color: var(--blue);">Announced Targets</h4>' +
                        '<p style="margin-top: 0.5rem;"><strong>NCAP national target:</strong> ' + d.ncapTarget + '</p>' +
                        '<p><strong>City-specific:</strong> ' + d.cityTarget + '</p>' +
                        '<p style="margin-top: 0.5rem;"><strong>Annual PM2.5 (IQAir 2025):</strong> ' + (d.currentPM25 != null ? d.currentPM25 + ' &micro;g/m&sup3; (' + whoMultiple + '&times; WHO guideline)' : 'no verified figure on this page') + '</p>' +
                    '</div>' +
                    '<div class="info-box" style="border-left: 3px solid ' + statusColor + ';">' +
                        '<h4 style="font-size: 0.875rem; color: ' + statusColor + ';">Fund spending status</h4>' +
                        '<div style="margin-top: 0.5rem;"><span class="badge ' + statusBadge + '" style="font-size: 1rem; padding: 0.25rem 0.75rem;">' + d.statusLabel + '</span></div>' +
                        '<p style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-2);">' + d.statusNote + '</p>' +
                        '<div style="margin-top: 0.75rem; padding: 0.5rem; background: var(--bg); border-radius: 4px; font-size: 0.8125rem;">' +
                            '<strong>Total released:</strong> ₹' + d.totalReleased.toFixed(0) + ' Cr (to ' + d.fundsAsOf + ') &nbsp;|&nbsp; ' +
                            '<strong>Total spent:</strong> ₹' + d.totalUtilised.toFixed(0) + ' Cr &nbsp;|&nbsp; ' +
                            '<strong>Share spent:</strong> <span style="color: ' + statusColor + '; font-weight: 700;">' + d.utilisationPct + '%</span>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }

        // Render expenditure table
        const tbody = document.getElementById('cityPolicyExpBody');
        if (tbody) {
            if (!d.expenditure.length) {
                tbody.innerHTML = '<tr><td colspan="4">No verified year-by-year series for this city. Totals above are from PIB (21 Dec 2023) and ResGov.</td></tr>';
            } else tbody.innerHTML = d.expenditure.map(function(row) {
                const alloc = row.allocated !== null ? row.allocated.toFixed(2) : 'n/a';
                const util = row.utilised !== null ? row.utilised.toFixed(2) : 'n/a';
                let pct = 'n/a';
                let pctBadge = '';
                if (row.allocated !== null && row.utilised !== null && row.allocated > 0) {
                    const p = Math.round((row.utilised / row.allocated) * 100);
                    const bc = p >= 60 ? 'badge-success' : p >= 30 ? 'badge-warning' : 'badge-danger';
                    pct = '<span class="badge ' + bc + '">' + p + '%</span>';
                }
                return '<tr><td>' + row.year + '</td><td>' + alloc + '</td><td>' + util + '</td><td>' + pct + '</td></tr>';
            }).join('');
        }
    }

    // ── City Policy Feedback (localStorage) ──
    const CP_FEEDBACK_KEY = 'janvayu-city-policy-feedback';

    function submitCityPolicyFeedback() {
        const input = document.getElementById('cpFeedbackInput');
        const citySelect = document.getElementById('cpFeedbackCity');
        if (!input || !input.value.trim()) return;

        const feedback = JSON.parse(localStorage.getItem(CP_FEEDBACK_KEY) || '[]');
        feedback.unshift({
            city: citySelect ? citySelect.value : 'Unknown',
            text: input.value.trim().substring(0, 500),
            date: new Date().toISOString().split('T')[0]
        });
        // Keep last 50
        if (feedback.length > 50) feedback.length = 50;
        localStorage.setItem(CP_FEEDBACK_KEY, JSON.stringify(feedback));
        input.value = '';
        loadCityPolicyFeedback();
    }

    function loadCityPolicyFeedback() {
        const list = document.getElementById('cpFeedbackList');
        const empty = document.getElementById('cpFeedbackEmpty');
        if (!list) return;

        const feedback = JSON.parse(localStorage.getItem(CP_FEEDBACK_KEY) || '[]');
        if (feedback.length === 0) {
            list.innerHTML = '';
            if (empty) empty.style.display = '';
            return;
        }
        if (empty) empty.style.display = 'none';
        list.innerHTML = feedback.map(function(f) {
            return '<div style="padding: 0.75rem; margin-bottom: 0.5rem; background: var(--bg); border-radius: 6px; border-left: 3px solid var(--accent);">' +
                '<div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">' +
                    '<span style="font-weight: 600; font-size: 0.8125rem; color: var(--accent);">' + (f.city || 'Unknown') + '</span>' +
                    '<span style="font-size: 0.75rem; color: var(--text-3);">' + (f.date || '') + '</span>' +
                '</div>' +
                '<p style="font-size: 0.875rem; color: var(--text-2); margin: 0;">' + f.text.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</p>' +
            '</div>';
        }).join('');
    }



// ── CPCB's own daily bulletin, per city per year (Accountability panel) ──
// data/aqi-bulletins.json shipped in v26.6.195 as data with no surface, which
// is the same state station-observed.json sat in for nine days. This draws it.
//
// Two things it refuses to show, both deliberate and both explained on the
// page rather than in a footnote: no annual MEAN AQI, because an index that
// reports only the worst of several pollutants cannot be averaged over a year; and
// no trend across years, because the stations behind each city grew from a
// median of one to six and the instrument changed under the series.
window.initBulletins = (function () {
    var cache = null;
    function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

    // Category -> the band token already defined for both themes.
    var BAND = {
        'Good': 'var(--aqi-good)', 'Satisfactory': 'var(--fc-satisfactory)',
        'Moderate': 'var(--aqi-moderate)', 'Poor': 'var(--aqi-poor)',
        'Very Poor': 'var(--aqi-very-poor)', 'Severe': 'var(--aqi-hazardous)'
    };

    function draw() {
        var host = document.getElementById('bulletin-body');
        var citySel = document.getElementById('bulletin-city');
        var yearSel = document.getElementById('bulletin-year');
        if (!host || !cache) return;
        var city = citySel.value, year = yearSel.value;
        var rec = (cache.cities[city] || {})[year];
        if (!rec) {
            host.innerHTML = '<p style="font-size:0.9rem;color:var(--text-3);">' + esc(city) +
                ' did not report enough days in ' + esc(year) + ' to describe a year. ' +
                'A city needs at least 180 reported days here.</p>';
            return;
        }
        var cats = cache._meta.categories;
        var bars = cats.map(function (c) {
            var n = rec.by_category[c] || 0;
            if (!n) return '';
            return '<span title="' + esc(c) + ': ' + n + ' days" style="display:block;height:100%;width:' +
                (n / rec.days * 100).toFixed(2) + '%;background:' + BAND[c] + ';"></span>';
        }).join('');
        var rows = cats.map(function (c) {
            var n = rec.by_category[c] || 0;
            return '<tr><td style="padding:0.25rem 0.75rem 0.25rem 0;white-space:nowrap;">' +
                '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' +
                BAND[c] + ';margin-right:6px;"></span>' + esc(c) + '</td>' +
                '<td style="padding:0.25rem 0;text-align:right;font-variant-numeric:tabular-nums;">' + n + '</td>' +
                '<td style="padding:0.25rem 0 0.25rem 0.75rem;text-align:right;color:var(--text-3);font-variant-numeric:tabular-nums;">' +
                (n / rec.days * 100).toFixed(0) + '%</td></tr>';
        }).join('');

        var thinNote = rec.thin
            ? '<div class="alert alert-warning" style="margin-top:0.9rem;font-size:0.85rem;">' +
              '<strong>This figure came from a median of ' + rec.median_stations +
              ' station' + (rec.median_stations === 1 ? '' : 's') + '.</strong> ' +
              'An AQI built from one or two monitors is a reading from one place with a city’s name on it. ' +
              'It is not wrong, but it cannot describe a city, and it should not be compared against a city with thirty. ' +
              'That is a reasonable thing to put in an RTI to your municipal corporation.</div>'
            : '<p style="font-size:0.82rem;color:var(--text-3);margin-top:0.6rem;">Built from a median of ' +
              rec.median_stations + ' reporting stations.</p>';

        var nat = cache.national[year] || {};
        // A partial year has to say so where the number is, not in a footnote.
        // Its category counts are counts, so setting 2026's against a full
        // year's is the same error that put "136 Poor-or-worse days in 2015,
        // 157 in 2024" into a changelog as though it showed no change.
        var partial = nat.partial
            ? '<div class="alert alert-warning" style="margin:0.5rem 0 0.9rem;font-size:0.85rem;">' +
              '<strong>' + esc(year) + ' is a part year.</strong> CPCB bulletins here run ' +
              esc(nat.first_day || '') + ' to ' + esc(nat.last_day || '') + ', about ' +
              Math.round((nat.coverage || 0) * 100) + '% of the calendar. These are counts of days, ' +
              'so do not set them against a full year without converting both to shares.</div>'
            : '';
        host.innerHTML =
            '<div style="display:flex;align-items:baseline;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.5rem;">' +
              '<span class="number-callout" style="color:var(--aqi-poor);">' + rec.poor_or_worse + '</span>' +
              '<span style="font-size:0.95rem;color:var(--text-2);">days rated <strong>Poor or worse</strong> out of ' +
              rec.days + ' reported' + (rec.severe ? ', including <strong>' + rec.severe + '</strong> rated Severe' : '') +
              ' (' + Math.round(rec.poor_or_worse / rec.days * 100) + '% of reported days)</span>' +
            '</div>' + partial +
            '<span style="display:flex;height:0.85rem;border-radius:3px;overflow:hidden;background:var(--border);margin:0.6rem 0 0.9rem;">' +
              bars + '</span>' +
            '<table style="width:100%;max-width:26rem;border-collapse:collapse;font-size:0.88rem;">' +
              '<caption class="sr-only">Days in each official AQI category for ' + esc(city) + ' in ' + esc(year) + '</caption>' +
              '<tbody>' + rows + '</tbody></table>' +
            thinNote +
            '<details class="apportion-method" style="margin-top:0.9rem;">' +
            '<summary>Why there is no average, and no trend line</summary><div class="apportion-method-body">' +
            '<p><strong>No annual mean AQI.</strong> ' + esc(cache._meta.no_annual_mean) + '</p>' +
            '<p><strong>No trend across years.</strong> ' + esc(cache._meta.no_trend) + '</p>' +
            '<p><strong>Nationally in ' + esc(year) + ':</strong> ' + (nat.cities || 0) + ' cities reported a usable year, and ' +
              (nat.thin_cities || 0) + ' of them did so on a median of fewer than three stations.</p>' +
            '<p><strong>Source.</strong> ' + esc(cache._meta.source) + '</p>' +
            '</div></details>';
    }

    function render(d) {
        var citySel = document.getElementById('bulletin-city');
        var yearSel = document.getElementById('bulletin-year');
        if (!citySel || !yearSel) return;
        cache = d;
        var cities = Object.keys(d.cities).sort();
        var years = Object.keys(d.national).sort().reverse();
        if (!citySel.options.length) {
            citySel.innerHTML = cities.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
            citySel.value = cities.indexOf('Delhi') !== -1 ? 'Delhi' : cities[0];
            citySel.addEventListener('change', draw);
        }
        if (!yearSel.options.length) {
            yearSel.innerHTML = years.map(function (y) {
                var n = d.national[y] || {};
                return '<option value="' + esc(y) + '">' + esc(y) +
                       (n.partial ? ' (part year)' : '') + '</option>';
            }).join('');
            yearSel.addEventListener('change', draw);
        }
        var basis = document.getElementById('bulletin-basis');
        if (basis) basis.textContent = d._meta.cities + ' cities · ' + d._meta.window +
            ' · CPCB daily bulletin';
        draw();
    }

    return function initBulletins() {
        if (!document.getElementById('bulletin-body')) return;
        if (cache) { render(cache); return; }
        fetch('/data/aqi-bulletins.json').then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        }).then(render).catch(function (e) {
            console.warn('Bulletin data load failed:', e);
            var h = document.getElementById('bulletin-body');
            if (h) h.innerHTML = '<p style="color:var(--text-3);font-size:0.9rem;">The bulletin figures could not load.</p>';
        });
    };
})();

// ── Instruments vs the modelled layer (Data Source Selector panel) ──
// data/station-observed.json shipped in v26.6.184 with no surface at all: the
// comparison that justifies leading with a satellite layer existed only as a
// file in the repo. This draws it. Deliberately says neither number corrects
// the other — a station is a point, the satellite figure is a district mean,
// so the measured value sitting above it is expected by construction and is
// not evidence that the satellite reads low.
window.initStationCheck = (function () {
    var cache = null;
    function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

    function scatter(paired, w, h) {
        // Observed on y, satellite on x, with the 1:1 line. Points off the line
        // are the interesting ones, so the line is drawn, not implied.
        var pad = { l: 46, r: 12, t: 12, b: 36 };
        var all = [];
        paired.forEach(function (s) { all.push(s.obs, s.sat); });
        var max = Math.ceil(Math.max.apply(null, all) / 20) * 20;
        var x = function (v) { return pad.l + v / max * (w - pad.l - pad.r); };
        var y = function (v) { return h - pad.b - v / max * (h - pad.t - pad.b); };
        var ticks = [];
        for (var t = 0; t <= max; t += 40) ticks.push(t);

        var grid = ticks.map(function (t) {
            return '<line x1="' + x(t) + '" y1="' + pad.t + '" x2="' + x(t) + '" y2="' + (h - pad.b) + '" stroke="var(--border)" stroke-width="1"/>' +
                   '<line x1="' + pad.l + '" y1="' + y(t) + '" x2="' + (w - pad.r) + '" y2="' + y(t) + '" stroke="var(--border)" stroke-width="1"/>' +
                   '<text x="' + x(t) + '" y="' + (h - pad.b + 15) + '" text-anchor="middle" font-size="10" fill="var(--text-3)">' + t + '</text>' +
                   '<text x="' + (pad.l - 7) + '" y="' + (y(t) + 3.5) + '" text-anchor="end" font-size="10" fill="var(--text-3)">' + t + '</text>';
        }).join('');

        var dots = paired.map(function (s) {
            var over = s.obs - s.sat;
            var col = Math.abs(over) < 10 ? 'var(--green-700)' : (over > 0 ? 'var(--delta-up)' : 'var(--delta-down)');
            return '<circle cx="' + x(s.sat).toFixed(1) + '" cy="' + y(s.obs).toFixed(1) + '" r="3" fill="' + col +
                   '" fill-opacity="0.55"><title>' + esc(s.name) + ': measured ' + s.obs +
                   ', satellite ' + s.sat + ' µg/m³</title></circle>';
        }).join('');

        // height must be a length or omitted; "auto" is invalid and Chromium
        // logs it. The aspect ratio comes from the viewBox, so leaving height
        // off and letting CSS size it is the correct form.
        return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="height:auto;display:block;" role="img" ' +
            'aria-label="Each of the ' + paired.length + ' monitoring stations plotted with its 2024 measured annual PM2.5 against the satellite annual figure for its district. The points cluster along the one-to-one line, which is drawn, and sit slightly above it on average because a station is a single point while the satellite figure averages a whole district.">' +
            grid +
            '<line x1="' + x(0) + '" y1="' + y(0) + '" x2="' + x(max) + '" y2="' + y(max) + '" stroke="var(--text-3)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
            '<text x="' + (x(max * 0.62) + 6) + '" y="' + (y(max * 0.62) + 15) + '" font-size="10" fill="var(--text-3)">where they agree exactly</text>' +
            dots +
            '<text x="' + ((pad.l + w - pad.r) / 2) + '" y="' + (h - 4) + '" text-anchor="middle" font-size="11" fill="var(--text-2)">Satellite annual mean for the district (µg/m³)</text>' +
            '<text x="12" y="' + ((pad.t + h - pad.b) / 2) + '" text-anchor="middle" font-size="11" fill="var(--text-2)" transform="rotate(-90 12 ' + ((pad.t + h - pad.b) / 2) + ')">Measured at the station (µg/m³)</text>' +
            '</svg>';
    }

    function render(d) {
        var host = document.getElementById('station-check-body');
        if (!host) return;
        var m = d._meta, c = m.counts, a = m.agreement;
        var st = d.stations || [];
        var paired = st.filter(function (s) { return typeof s.sat === 'number'; });
        var states = {}, cities = {};
        st.forEach(function (s) { states[s.state] = 1; cities[s.city] = 1; });

        var stat = function (n, l, unit) {
            // The unit is deliberately outside the uppercasing. .stat-label sets
            // text-transform: uppercase, and CSS maps U+00B5 MICRO SIGN to Greek
            // capital Mu, so "µg/m³" inside the label renders as "ΜG/M³" and
            // reads as milligrams — a thousand-fold error in the unit of the
            // number beside it.
            return '<div class="stat-strip-item"><div class="number-callout">' + n +
                   '</div><div class="stat-label">' + l +
                   (unit ? '<span style="text-transform:none;">, ' + unit + '</span>' : '') +
                   '</div></div>';
        };

        var byGap = paired.slice().sort(function (p, q) { return (p.obs - p.sat) - (q.obs - q.sat); });
        var row = function (s) {
            var g = s.obs - s.sat;
            return '<tr><td style="padding:0.3rem 0.75rem 0.3rem 0;">' + esc(s.name) + '</td>' +
                '<td style="padding:0.3rem 0.75rem 0.3rem 0; color:var(--text-3); white-space:nowrap;">' + esc(s.state) + '</td>' +
                '<td style="padding:0.3rem 0.75rem 0.3rem 0; text-align:right; font-variant-numeric:tabular-nums;">' + s.obs.toFixed(1) + '</td>' +
                '<td style="padding:0.3rem 0.75rem 0.3rem 0; text-align:right; font-variant-numeric:tabular-nums;">' + s.sat.toFixed(1) + '</td>' +
                '<td style="padding:0.3rem 0; text-align:right; font-variant-numeric:tabular-nums; color:' +
                  (g > 0 ? 'var(--delta-up)' : 'var(--delta-down)') + ';">' + (g > 0 ? '+' : '') + g.toFixed(1) + '</td></tr>';
        };
        var head = '<tr style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.04em; color:var(--text-3);">' +
            '<th scope="col" style="text-align:left; padding-bottom:0.35rem;">Station</th>' +
            '<th scope="col" style="text-align:left; padding-bottom:0.35rem;">State</th>' +
            '<th scope="col" style="text-align:right; padding-bottom:0.35rem;">Measured</th>' +
            '<th scope="col" style="text-align:right; padding-bottom:0.35rem;">Satellite</th>' +
            '<th scope="col" style="text-align:right; padding-bottom:0.35rem;">Difference</th></tr>';

        host.innerHTML =
            '<div class="stat-strip" style="margin-bottom:1rem;">' +
              stat(a.r.toFixed(2), 'Correlation between the two') +
              stat(a.observed_mean.toFixed(1), 'Measured mean', '\u00b5g/m\u00b3') +
              stat(a.satellite_mean.toFixed(1), 'Satellite mean, same districts', '\u00b5g/m\u00b3') +
              stat(paired.length, 'Stations compared') +
            '</div>' +
            scatter(paired, 640, 400) +
            '<p style="font-size:0.9rem; line-height:1.65; color:var(--text-2); margin-top:0.9rem;">' +
            'Across the ' + paired.length + ' stations that pair with a district, the measured annual mean is <strong>' +
            a.observed_mean.toFixed(1) + '</strong> &micro;g/m&sup3; against <strong>' + a.satellite_mean.toFixed(1) +
            '</strong> from the satellite layer, correlating at <strong>' + a.r.toFixed(3) + '</strong> with a root-mean-square difference of ' +
            a.rmse.toFixed(1) + '. The measured figure sits about ' + a.mean_difference.toFixed(1) +
            ' &micro;g/m&sup3; higher, which is the direction it should: monitors are placed where people and traffic are, and the satellite value averages that together with the countryside in the same district.</p>' +
            '<p style="font-size:0.82rem; color:var(--text-3); margin-top:0.5rem;">' +
            esc(c.stations_reporting) + ' stations reported in ' + esc(m.year) + ' &middot; ' +
            esc(c.passed_completeness) + ' passed the completeness rule &middot; ' +
            esc(paired.length) + ' paired with a district &middot; ' +
            Object.keys(cities).length + ' cities in ' + Object.keys(states).length + ' states and UTs</p>' +
            '<details class="apportion-method" style="margin-top:0.9rem;">' +
            '<summary>The stations furthest from the satellite figure, in both directions</summary>' +
            '<div class="apportion-method-body">' +
            '<p style="font-size:0.85rem;">A large gap is not an error in either number. A station beside a highway or an industrial cluster should read above its district average, and one in a district whose towns are dirtier than its own surroundings should read below.</p>' +
            '<table style="width:100%; border-collapse:collapse; font-size:0.83rem; margin-top:0.6rem;">' +
            '<caption class="sr-only">The ten stations reading furthest above, and ten furthest below, the satellite annual figure for their district</caption>' +
            '<thead>' + head + '</thead><tbody>' +
            byGap.slice(-10).reverse().map(row).join('') +
            '<tr><td colspan="5" style="padding:0.45rem 0; color:var(--text-3); font-size:0.78rem;">&hellip; ' +
              (paired.length - 20) + ' stations in between &hellip;</td></tr>' +
            byGap.slice(0, 10).map(row).join('') +
            '</tbody></table></div></details>' +
            '<details class="apportion-method" style="margin-top:0.6rem;">' +
            '<summary>How a station qualifies, and why this is 2024</summary>' +
            '<div class="apportion-method-body">' +
            '<p><strong>The completeness rule.</strong> ' + esc(m.completeness_rule) + '. Of ' + esc(c.stations_reporting) +
              ' stations reporting, ' + esc(c.failed_completeness) + ' failed it and ' + esc(c.no_coordinates) +
              ' had no usable coordinates. Nearly half the network cannot produce a defensible annual mean, and that count is kept rather than engineered away by loosening the filter.</p>' +
            '<p><strong>The annual mean is the mean of the twelve monthly means</strong>, not hour-weighted, so a station with a well-covered winter and a thin monsoon is not flattered by its own coverage.</p>' +
            '<p><strong>Why 2024 and not something more recent.</strong> The source archive advertises coverage to March 2026, and that is carried by two US Embassy monitors. The CPCB feed into it effectively stops on 1 September 2025, with a gap across January to March 2025. Applying this same completeness rule to 2025 leaves <strong>one station out of 334</strong>. 2024 is the most recent year that supports a national annual layer.</p>' +
            '<p><strong>Joined to the nearest district centroid, capped at 50 km.</strong> ' +
              (st.length - paired.length) + ' station(s) had no district within that distance and are plotted nowhere.</p>' +
            '<p><strong>What this is not.</strong> ' + esc(m.caveat) + '</p>' +
            '<p><strong>Source.</strong> ' + esc(m.source) + '. Networks: ' + esc(m.source_networks) +
              '. Compared with ' + esc(m.compared_with) + '.</p>' +
            '</div></details>';
    }

    return function initStationCheck() {
        if (!document.getElementById('station-check-body')) return;
        if (cache) { render(cache); return; }
        fetch('/data/station-observed.json').then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        }).then(function (d) { cache = d; render(d); }).catch(function (e) {
            console.warn('Station comparison load failed:', e);
            var host = document.getElementById('station-check-body');
            if (host) host.innerHTML = '<p style="color:var(--text-3); font-size:0.9rem;">The station comparison could not load.</p>';
        });
    };
})();

// ── Workshops: bookable-sessions calendar (rendered from /data/workshops.json) ──
// `sessions` = standing offers (booked on request via the walkthrough form);
// `upcoming` = specific public dates the team adds to the JSON. No fixed dates
// are invented here — an empty `upcoming` shows an honest book-on-request note.
window.initWorkshops = (function () {
    var cache = null;
    function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    function render(data) {
        var menu = document.getElementById('workshops-sessions');
        var up = document.getElementById('workshops-upcoming');
        var sessions = (data && data.sessions) || [];
        var byId = {}; sessions.forEach(function(s){ byId[s.id] = s; });
        if (menu) {
            menu.innerHTML = sessions.map(function(s){
                return '<div class="card" style="display:flex;flex-direction:column;">' +
                  '<div class="card-body" style="display:flex;flex-direction:column;gap:8px;flex:1;">' +
                    '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;">' +
                      '<strong style="font-size:0.98rem;color:var(--ink);">' + esc(s.title) + '</strong>' +
                      '<span style="font-size:0.68rem;color:var(--text-3);white-space:nowrap;">' + esc(s.duration) + '</span>' +
                    '</div>' +
                    '<span style="font-size:0.72rem;color:var(--accent);font-weight:600;">' + esc(s.mode) + '</span>' +
                    '<p style="font-size:0.83rem;color:var(--text-2);line-height:1.5;margin:0;flex:1;">' + esc(s.blurb) + '</p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:2px;">' +
                      '<button type="button" class="btn btn-sm" onclick="bookWorkshopSession(\'' + esc(s.id) + '\')">Request this session</button>' +
                      // The same session as a Markdown file, for anyone who would
                      // rather run it themselves than wait for us to schedule it.
                      (s.deck ? '<a href="' + esc(s.deck) + '" download style="font-size:0.75rem;color:var(--accent);font-weight:600;text-decoration:underline;">Run it yourself (.md)</a>' : '') +
                    '</div>' +
                  '</div></div>';
            }).join('');
        }
        if (up) {
            var upcoming = (data && data.upcoming) || [];
            if (!upcoming.length) {
                up.innerHTML = '<div class="alert alert-info" style="margin:0;font-size:0.85rem;">No public group sessions are scheduled right now. Every session below is <strong>booked on request</strong>, and we schedule around the slots you give us. Want to hear when a public session is dated? <a href="mailto:contribute@janvayu.in?subject=Notify%20me%20about%20JanVayu%20workshops">Email us</a> and we\'ll add you.</div>';
            } else {
                up.innerHTML = '<div class="dash-section" style="margin:0 0 0.6rem;"><span class="dash-section-eyebrow">Scheduled &middot; open to book</span></div>' +
                  '<div class="grid-2" style="gap:0.8rem;">' + upcoming.map(function(u){
                    var s = byId[u.session] || {};
                    return '<div class="card" style="border-left:3px solid var(--accent);"><div class="card-body" style="display:flex;flex-direction:column;gap:5px;">' +
                      '<strong style="font-size:0.95rem;color:var(--ink);">' + esc(s.title || u.session) + '</strong>' +
                      '<span style="font-size:0.82rem;color:var(--text-2);"><span class="si si-calendar" style="margin-right:5px;"></span>' + esc(u.date) + (u.time ? ' &middot; ' + esc(u.time) : '') + '</span>' +
                      (u.seatsNote ? '<span style="font-size:0.72rem;color:var(--text-3);">' + esc(u.seatsNote) + '</span>' : '') +
                      '<button type="button" class="btn btn-sm btn-primary" onclick="bookWorkshopSession(\'' + esc(u.session) + '\')" style="align-self:flex-start;margin-top:3px;">Book a seat</button>' +
                    '</div></div>';
                  }).join('') + '</div>';
            }
        }
    }
    return function initWorkshops() {
        if (cache) { render(cache); return; }
        fetch('/data/workshops.json').then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
            if (!d) return; cache = d; render(d);
        }).catch(function(){ /* workshops.json unavailable — the request forms below still work */ });
    };
})();

window.bookWorkshopSession = function (id) {
    var sel = document.getElementById('walkthrough-session-select');
    if (sel && id) { sel.value = id; }
    var form = document.getElementById('walkthrough-form');
    if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var focusEl = sel || form.querySelector('input[name="name"]');
        if (focusEl) setTimeout(function(){ try { focusEl.focus({ preventScroll: true }); } catch(e){} }, 400);
    }
};
