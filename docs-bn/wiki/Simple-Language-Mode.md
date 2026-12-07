# সহজ ভাষার মোড
জ্যানভায়ুতে জটিল প্রযুক্তিগত বিষয়বস্তু রয়েছে (PM2.5 ঘনত্ব, GEMM মৃত্যুর মডেল, নীতির সংক্ষিপ্ত রূপ)। সহজ ভাষার মোড এই বিষয়বস্তুগুলোকে এমন সহজ, পরিভাষা-মুক্ত ভাষায় পুনর্লিখন করে যা যে কেউ বুঝতে পারে।
---
## এটি কীভাবে কাজ করে
1. **টগল**: পৃষ্ঠার উপরের বারে সিম্পল-এ ক্লিক করুন (ফোনে মেনুর ভেতরে), অথবা গ্লসারি প্যানেলের টগল ব্যবহার করুন
2. **অদলবদল** — `data-simple` অ্যাট্রিবিউট থাকা সমস্ত উপাদানের বিষয়বস্তু সাধারণ ভাষার সংস্করণ দিয়ে প্রতিস্থাপিত হয়
3. **স্থায়ী রাখা** — অবস্থা `sessionStorage`-এ সংরক্ষিত হয়, পৃষ্ঠা রিলোড করার সময় পুনরুদ্ধার করা হয়
4. **ভিজ্যুয়াল নির্দেশক** — সরলীকৃত পাঠ্যের পাশে একটি সবুজ "Simple language" ব্যাজ দেখা যায়
5. **প্রত্যাবর্তনযোগ্য** — প্রযুক্তিগত ভাষা পুনরুদ্ধার করতে আবার ক্লিক করুন
---
## প্রযুক্তিগত বাস্তবায়ন
### HTML অ্যাট্রিবিউট
একটি `data-simple` অ্যাট্রিবিউট যোগ করে যেকোনো উপাদানকে সহজ-মোড-সচেতন করা যেতে পারে:
```html
<p data-simple="নোংরা বাতাস প্রতি বছর ভারতের প্রচুর অর্থ ব্যয় করে।">
    ভারতে বায়ু দূষণের কারণে অকাল মৃত্যুর আর্থিক মূল্য 2023 সালে প্রায় $517 বিলিয়ন ছিল (GDP-এর 13.5%)।
</p>
```
### JavaScript
```javascript
let simpleMode = sessionStorage.getItem('janvayu-simple-mode') === 'true';
function toggleSimpleMode() {
    simpleMode = !simpleMode;
    sessionStorage.setItem('janvayu-simple-mode', simpleMode);
    applySimpleMode();
}
function applySimpleMode() {
    document.body.classList.toggle('simple-language', simpleMode);
    document.querySelectorAll('[data-simple]').forEach(el => {
        if (simpleMode) {
            if (!el.dataset.technical) el.dataset.technical = el.innerHTML;
            el.innerHTML = el.dataset.simple;
        } else {
            if (el.dataset.technical) el.innerHTML = el.dataset.technical;
        }
    });
}
```
---
## কভারেজ
- প্যানেল পরিচিতি অনুচ্ছেদ
- 20টি গ্লসারি সংজ্ঞা (প্রযুক্তিগত / সহজ)
- মূল অন্তর্দৃষ্টি বাক্স, সতর্কতা বাক্স, পুল-কোয়েট
- বাজেট, নীতি, স্বাস্থ্য, শিশু, ইনডোর, আইনি, অ্যাকশন প্যানেল
### সহজ পাঠ্য যোগ করা
1. `index.html`-এ উপাদানটি খুঁজুন
2. `data-simple="এখানে আপনার সাধারণ ভাষার সংস্করণ"` যোগ করুন
3. বিশেষ অক্ষরের জন্য HTML এনটিটি ব্যবহার করুন: `&lt;strong&gt;`, `&amp;`
4. 12 বছর বয়সীর কথা মাথায় রেখে লিখুন: ছোট বাক্য, কোনো সংক্ষিপ্ত রূপ নয়, বাস্তব উদাহরণ
5. একই অর্থ বজায় রাখুন — ভাষা সরল করুন, বিষয়বস্তু নয়
### নির্দেশিকা
| কারিগরি | সহজ |
|-----------|--------|
| PM2.5 concentration of 60 ug/m3 | pollution level of 60 (the WHO yearly guideline is 5; India's yearly limit is 40) |
| GEMM mortality model | একটি সূত্র যা অনুমান করে দূষণের কারণে কতজন মানুষের মৃত্যু হয় |
| source apportionment studies | দূষণের কারণ কী, তা নিয়ে গবেষণা |
| cost-effectiveness analysis | খরচ করা টাকা ঠিকমতো কাজে লেগেছে কি না, তা যাচাই করা |
