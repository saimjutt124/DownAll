const LANG_KEY = "downall-lang";

const TRANSLATIONS = {
  en: {
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.howItWorks": "How it Works",
    "nav.blog": "Blog",
    "nav.faq": "FAQ",
    "nav.tools": "Tools",
    "nav.login": "Login",
    "nav.getStarted": "Get Started",
    "nav.igVideo": "Instagram Video Downloader",
    "nav.igReel": "Instagram Reel Downloader",
    "nav.snapVideo": "Snapchat Video Downloader",
    "nav.ytMp3": "YouTube to MP3",
    "nav.igMp3": "Instagram to MP3",

    "hero.badge": "All-in-One Social Media Downloader",
    "hero.titlePrefix": "Download Instagram, Snapchat & ",
    "hero.titleAccent": "YouTube Videos",
    "hero.subtitle": "Download your favorite videos and audio in seconds. Fast, simple, and free.",
    "hero.placeholder": "Paste Instagram / Snapchat / YouTube Link Here",
    "hero.paste": "Paste",
    "hero.download": "Download",
    "hero.convert": "Convert",
    "hero.processing": "Processing...",
    "hero.trySample": "Try a sample format:",
    "hero.qualityLabel": "Preferred quality:",
    "hero.qualityAuto": "Auto",

    "trust.free": "100% Free",
    "trust.noLogin": "No Login Required",
    "trust.easy": "Easy to Use",

    "tools.eyebrow": "Dedicated Tools",
    "tools.title": "Popular Downloading Tools",
    "tools.subtitle": "Choose your favorite tool and download content easily.",
    "tools.igVideo.title": "Instagram Video Downloader",
    "tools.igVideo.desc": "Download Instagram videos easily.",
    "tools.igReel.title": "Instagram Reel Downloader",
    "tools.igReel.desc": "Download Instagram Reels in a few clicks.",
    "tools.snap.title": "Snapchat Video Downloader",
    "tools.snap.desc": "Download Snapchat videos easily.",
    "tools.ytMp3.title": "YouTube to MP3",
    "tools.ytMp3.desc": "Convert supported YouTube content into MP3 audio.",
    "tools.igMp3.title": "Instagram to MP3",
    "tools.igMp3.desc": "Extract audio from supported Instagram videos.",
    "tools.downloadNow": "Download Now",
    "tools.convertNow": "Convert Now",
    "tools.openTool": "Open Tool",

    "how.eyebrow": "Simple 3-Step Process",
    "how.title": "How to Use",
    "how.subtitle": "Save supported videos and audio directly from your browser in three straightforward steps.",
    "how.step1.title": "Step 1: Copy Link",
    "how.step1.desc": "Copy the URL of the video you want to download.",
    "how.step2.title": "Step 2: Paste Link",
    "how.step2.desc": "Paste the copied video URL into the downloader input box.",
    "how.step3.title": "Step 3: Download",
    "how.step3.desc": "Preview available media and download it using the supported options.",

    "why.eyebrow": "Built for Speed & Clarity",
    "why.title": "Why Choose DownAll?",
    "why.subtitle": "A clean, focused toolkit built to work smoothly across every screen size.",
    "why.easy.title": "Easy to Use",
    "why.easy.desc": "No confusing popups or cluttered menus—just paste a link and review your format options cleanly.",
    "why.fast.title": "Fast Processing",
    "why.fast.desc": "Lightweight frontend architecture with instant URL validation and responsive API resolution.",
    "why.mobile.title": "Mobile Friendly",
    "why.mobile.desc": "Designed mobile-first so pasting links and saving media feels effortless on phones and tablets.",
    "why.free.title": "Free to Use",
    "why.free.desc": "Access all five downloading and audio conversion tools with zero subscription fees.",
    "why.noReg.title": "No Registration Required",
    "why.noReg.desc": "Use our web tools right away without creating an account or handing over social logins.",
    "why.multi.title": "Multiple Downloading Tools",
    "why.multi.desc": "Instagram videos, Instagram Reels, Snapchat videos, YouTube to MP3, and Instagram to MP3 in one place.",

    "faq.eyebrow": "Common Questions",
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Everything you need to know about using DownAll safely and effectively.",
    "faq.q1": "How can I download Instagram videos?",
    "faq.a1": "Open the public Instagram video post you want to save, copy its URL from the share menu or browser bar, and paste it into the DownAll URL box or our Instagram Video Downloader page. Click Download to retrieve available formats from the connected media service.",
    "faq.q2": "Is this downloader free?",
    "faq.a2": "Yes. All tools on DownAll are 100% free to access with no mandatory registration or software purchase.",
    "faq.q3": "Do I need to install an application?",
    "faq.a3": "No application or browser extension is required. Everything works directly inside your web browser on Windows, macOS, Linux, iOS, and Android.",
    "faq.q4": "Can I download Instagram Reels?",
    "faq.a4": "Yes. Tap Share on a public Instagram Reel, select Copy Link, paste it into our Instagram Reel Downloader, and click Download to check available formats.",
    "faq.q5": "Can I download Snapchat videos?",
    "faq.a5": "Yes. Public Snapchat Spotlight links and shared public Snapchat video URLs can be submitted in the Snapchat Video Downloader. Private snaps or content behind authentication are never accessed.",
    "faq.q6": "Can I convert supported Instagram videos to MP3?",
    "faq.a6": "Yes. Use our Instagram to MP3 tool to paste a public Instagram video or Reel link and retrieve MP3 audio options when a supported audio backend is connected.",
    "faq.q7": "Does the downloader work on mobile?",
    "faq.a7": "Yes. DownAll features a mobile-first responsive layout with one-tap clipboard paste support so you can easily submit links from iOS and Android browsers.",
    "faq.q8": "Why is my video link not working?",
    "faq.a8": "A link may fail if the post is private, deleted, region-restricted, copied incompletely, or from an unsupported platform. Make sure the full https:// URL points to public media and matches the selected tool.",
    "faq.q9": "Can I download private videos?",
    "faq.a9": "No. DownAll respects platform authentication, user privacy, and access restrictions, so private, friend-only, or login-gated videos cannot be downloaded.",
    "faq.a10": "No. DownAll does not require sign-up or store your social media credentials. Submitted URLs are only processed to check and resolve public media options.",
    "faq.q10": "Is my personal information stored?",

    "footer.desc": "DownAll is a fast, modern all-in-one social media downloader interface designed to help you save and convert supported Instagram, Snapchat, and YouTube media responsibly.",
    "footer.useful": "Useful Links",
    "footer.tools": "Our Tools",
    "footer.social": "Social Media",
    "footer.about": "About Us",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.contact": "Contact Us",
    "footer.copy": "© 2026 DownAll. All rights reserved.",
    "footer.note": "DownAll is an independent web utility and is not affiliated with Instagram, Meta, Snapchat, TikTok, or YouTube. Please respect copyright laws and platform terms.",

    "err.invalidTitle": "Invalid or unsupported URL",
    "err.empty": "Please paste a valid social media link before clicking Download.",
    "err.malformed": "That does not look like a complete URL. Make sure it starts with https://.",
    "err.protocol": "Only standard http:// or https:// web links are supported.",
    "err.unsupportedDomain": "Unsupported domain. DownAll currently supports public Instagram, Snapchat, and YouTube URLs.",
    "err.igPath": "Please enter a direct Instagram post, Reel, or video URL (such as /reel/... or /p/...). Profile and login pages cannot be downloaded.",
    "err.snapPath": "Please enter a valid public Snapchat Spotlight, Story, or share URL.",
    "err.ytPath": "Please enter a direct YouTube video or Shorts URL containing a valid video ID.",
    "err.wrongToolIg": "This looks like an Instagram link, not a Snapchat URL.",
    "err.wrongToolIgAudio": "This is an Instagram link. To extract audio from Instagram videos, use the Instagram to MP3 tool.",
    "err.wrongToolIgPost": "This appears to be a standard Instagram post (/p/ or /tv/) rather than a Reel.",
    "err.wrongToolSnap": "This is a Snapchat link. Switch to the Snapchat Video Downloader to process it.",
    "err.wrongToolYt": "This is a YouTube link. Use the YouTube to MP3 converter to process supported YouTube audio.",
    "err.clipboardUnsupported": "Clipboard access unavailable",
    "err.clipboardUnsupportedDesc": "Your browser does not allow automatic clipboard reading here. Click the input box and press Ctrl+V (or Cmd+V on Mac) to paste your link.",
    "err.clipboardEmpty": "Clipboard is empty",
    "err.clipboardEmptyDesc": "Copy an Instagram, Snapchat, or YouTube link first, then click Paste again.",
    "err.clipboardDenied": "Clipboard permission needed",
    "err.clipboardDeniedDesc": "Please allow clipboard access when prompted, or paste the URL manually using Ctrl+V / Cmd+V.",
    "err.processTitle": "Unable to process link",
    "err.timeout": "The request timed out while contacting the media service. Please try again.",
    "res.readyBadge": "Ready to Download",
    "res.configBadge": "Backend Integration Required",
    "res.verified": "Valid URL Verified",
    "res.noDownloadTitle": "No media file was downloaded",
    "res.noDownloadBody": "DownAll verified your URL, but a licensed media extraction API is not connected in this environment. Configure MEDIA_PROVIDER_ENDPOINT and MEDIA_PROVIDER_API_KEY in api/resolve.js to enable real downloads."
  },
  ur: {
    "nav.home": "ہوم",
    "nav.features": "خصوصیات",
    "nav.howItWorks": "طریقہ کار",
    "nav.blog": "بلاگ",
    "nav.faq": "سوالات",
    "nav.tools": "ٹولز",
    "nav.login": "لاگ ان",
    "nav.getStarted": "شروع کریں",
    "nav.igVideo": "انسٹاگرام ویڈیو ڈاؤنلوڈر",
    "nav.igReel": "انسٹاگرام ریل ڈاؤنلوڈر",
    "nav.snapVideo": "سنیپ چیٹ ویڈیو ڈاؤنلوڈر",
    "nav.ytMp3": "یوٹیوب سے MP3",
    "nav.igMp3": "انسٹاگرام سے MP3",

    "hero.badge": "آل ان ون سوشل میڈیا ڈاؤنلوڈر",
    "hero.titlePrefix": "انسٹاگرام، سنیپ چیٹ اور ",
    "hero.titleAccent": "یوٹیوب ویڈیوز ڈاؤنلوڈ کریں",
    "hero.subtitle": "اپنی پسندیدہ ویڈیوز اور آڈیو سیکنڈوں میں ڈاؤنلوڈ کریں۔ تیز، آسان اور مفت۔",
    "hero.placeholder": "یہاں Instagram / Snapchat / YouTube لنک پیسٹ کریں",
    "hero.paste": "پیسٹ",
    "hero.download": "ڈاؤنلوڈ",
    "hero.convert": "تبدیل کریں",
    "hero.processing": "پروسیسنگ ہو رہی ہے...",
    "hero.trySample": "نمونہ لنک آزمائیں:",
    "hero.qualityLabel": "معیار منتخب کریں:",
    "hero.qualityAuto": "آٹو",

    "trust.free": "100% مفت",
    "trust.noLogin": "لاگ ان کی ضرورت نہیں",
    "trust.easy": "استعمال میں آسان",

    "tools.eyebrow": "مخصوص ٹولز",
    "tools.title": "مقبول ڈاؤنلوڈنگ ٹولز",
    "tools.subtitle": "اپنا پسندیدہ ٹول منتخب کریں اور آسانی سے مواد ڈاؤنلوڈ کریں۔",
    "tools.igVideo.title": "انسٹاگرام ویڈیو ڈاؤنلوڈر",
    "tools.igVideo.desc": "انسٹاگرام ویڈیوز آسانی سے ڈاؤنلوڈ کریں۔",
    "tools.igReel.title": "انسٹاگرام ریل ڈاؤنلوڈر",
    "tools.igReel.desc": "چند کلکس میں انسٹاگرام ریلز ڈاؤنلوڈ کریں۔",
    "tools.snap.title": "سنیپ چیٹ ویڈیو ڈاؤنلوڈر",
    "tools.snap.desc": "سنیپ چیٹ ویڈیوز آسانی سے ڈاؤنلوڈ کریں۔",
    "tools.ytMp3.title": "یوٹیوب سے MP3",
    "tools.ytMp3.desc": "تائید شدہ یوٹیوب ویڈیوز کو MP3 آڈیو میں تبدیل کریں۔",
    "tools.igMp3.title": "انسٹاگرام سے MP3",
    "tools.igMp3.desc": "تائید شدہ انسٹاگرام ویڈیوز سے آڈیو نکالیں۔",
    "tools.downloadNow": "ابھی ڈاؤنلوڈ کریں",
    "tools.convertNow": "ابھی تبدیل کریں",
    "tools.openTool": "ٹول کھولیں",

    "how.eyebrow": "آسان 3 مرحلے",
    "how.title": "استعمال کا طریقہ",
    "how.subtitle": "اپنے براؤزر سے تین آسان مرحلوں میں ویڈیوز اور آڈیو محفوظ کریں۔",
    "how.step1.title": "مرحلہ 1: لنک کاپی کریں",
    "how.step1.desc": "جس ویڈیو کو ڈاؤنلوڈ کرنا چاہتے ہیں اس کا URL کاپی کریں۔",
    "how.step2.title": "مرحلہ 2: لنک پیسٹ کریں",
    "how.step2.desc": "کاپی کیا گیا ویڈیو URL ڈاؤنلوڈر ان پٹ باکس میں پیسٹ کریں۔",
    "how.step3.title": "مرحلہ 3: ڈاؤنلوڈ کریں",
    "how.step3.desc": "دستیاب میڈیا کا پیش نظارہ دیکھیں اور تائید شدہ آپشنز سے ڈاؤنلوڈ کریں۔",

    "why.eyebrow": "تیز اور صاف تجربہ",
    "why.title": "DownAll کیوں منتخب کریں؟",
    "why.subtitle": "ہر اسکرین سائز پر ہموار کام کرنے کے لیے بنایا گیا صاف ٹول کٹ۔",
    "why.easy.title": "استعمال میں آسان",
    "why.easy.desc": "بغیر الجھن یا پاپ اپس کے—بس لنک پیسٹ کریں اور دستیاب فارمیٹس دیکھیں۔",
    "why.fast.title": "تیز پروسیسنگ",
    "why.fast.desc": "فوری URL تصدیق اور تیز رفتار API ریسپانس۔",
    "why.mobile.title": "موبائل فرینڈلی",
    "why.mobile.desc": "فون اور ٹیبلیٹ پر آسان استعمال کے لیے موبائل فرسٹ ڈیزائن۔",
    "why.free.title": "استعمال میں مفت",
    "why.free.desc": "بغیر کسی سبسکرپشن فیس کے پانچوں ٹولز استعمال کریں۔",
    "why.noReg.title": "رجسٹریشن کی ضرورت نہیں",
    "why.noReg.desc": "بغیر اکاؤنٹ بنائے یا سوشل لاگ ان دیے فوری استعمال کریں۔",
    "why.multi.title": "متعدد ڈاؤنلوڈنگ ٹولز",
    "why.multi.desc": "انسٹاگرام ویڈیوز، ریلز، سنیپ چیٹ، یوٹیوب سے MP3، اور انسٹاگرام سے MP3 ایک جگہ۔",

    "faq.eyebrow": "عام سوالات",
    "faq.title": "اکثر پوچھے گئے سوالات",
    "faq.subtitle": "DownAll کو محفوظ اور مؤثر طریقے سے استعمال کرنے کے بارے میں تمام معلومات۔",
    "faq.q1": "میں انسٹاگرام ویڈیوز کیسے ڈاؤنلوڈ کر سکتا ہوں؟",
    "faq.a1": "پبلک انسٹاگرام ویڈیو پوسٹ کا لنک کاپی کریں، اسے DownAll ان پٹ باکس یا انسٹاگرام ویڈیو ڈاؤنلوڈر صفحے میں پیسٹ کریں، اور دستیاب فارمیٹس دیکھنے کے لیے ڈاؤنلوڈ پر کلک کریں۔",
    "faq.q2": "کیا یہ ڈاؤنلوڈر مفت ہے؟",
    "faq.a2": "جی ہاں۔ DownAll کے تمام ٹولز بغیر کسی رجسٹریشن یا فیس کے 100% مفت ہیں۔",
    "faq.q3": "کیا مجھے کوئی ایپ انسٹال کرنے کی ضرورت ہے؟",
    "faq.a3": "نہیں، کسی ایپ یا ایکسٹینشن کی ضرورت نہیں ہے۔ یہ براہ راست آپ کے موبائل یا ڈیسک ٹاپ براؤزر میں کام کرتا ہے۔",
    "faq.q4": "کیا میں انسٹاگرام ریلز ڈاؤنلوڈ کر سکتا ہوں؟",
    "faq.a4": "جی ہاں۔ کسی پبلک انسٹاگرام ریل پر شیئر بٹن دبا کر Copy Link منتخب کریں اور انسٹاگرام ریل ڈاؤنلوڈر میں پیسٹ کریں۔",
    "faq.q5": "کیا میں سنیپ چیٹ ویڈیوز ڈاؤنلوڈ کر سکتا ہوں؟",
    "faq.a5": "جی ہاں۔ پبلک سنیپ چیٹ اسپاٹ لائٹ اور شیئر کیے گئے پبلک لنکس سنیپ چیٹ ویڈیو ڈاؤنلوڈر میں کام کرتے ہیں۔ نجی مواد تک رسائی نہیں کی جاتی۔",
    "faq.q6": "کیا میں انسٹاگرام ویڈیوز کو MP3 میں تبدیل کر سکتا ہوں؟",
    "faq.a6": "جی ہاں۔ تائید شدہ پبلک انسٹاگرام ویڈیو یا ریل سے آڈیو نکالنے کے لیے ہمارا Instagram to MP3 ٹول استعمال کریں۔",
    "faq.q7": "کیا یہ ڈاؤنلوڈر موبائل پر کام کرتا ہے؟",
    "faq.a7": "جی ہاں۔ DownAll موبائل فرسٹ ڈیزائن پر بنا ہے اور iOS و Android براؤزرز پر بہترین کام کرتا ہے۔",
    "faq.q8": "میرا ویڈیو لنک کام کیوں نہیں کر رہا؟",
    "faq.a8": "اگر ویڈیو پرائیویٹ ہو، ڈیلیٹ ہو چکی ہو، یا لنک نامکمل یا غیر تائید شدہ ویب سائٹ کا ہو تو لنک کام نہیں کرے گا۔ یقینی بنائیں کہ مکمل https:// لنک پبلک میڈیا کا ہے۔",
    "faq.q9": "کیا میں پرائیویٹ ویڈیوز ڈاؤنلوڈ کر سکتا ہوں؟",
    "faq.a9": "نہیں۔ DownAll پلیٹ فارم کی پرائیویسی اور لاگ ان پابندیوں کا احترام کرتا ہے، اس لیے پرائیویٹ ویڈیوز ڈاؤنلوڈ نہیں کی جا سکتیں۔",
    "faq.q10": "کیا میری ذاتی معلومات محفوظ کی جاتی ہیں؟",
    "faq.a10": "نہیں۔ DownAll نہ اکاؤنٹ مانگتا ہے اور نہ ہی آپ کے سوشل میڈیا پاس ورڈز محفوظ کرتا ہے۔",

    "footer.desc": "DownAll ایک تیز اور جدید آل ان ون سوشل میڈیا ڈاؤنلوڈر انٹرفیس ہے جو تائید شدہ Instagram، Snapchat اور YouTube میڈیا کو ذمہ داری سے محفوظ کرنے میں مدد دیتا ہے۔",
    "footer.useful": "مفید لنکس",
    "footer.tools": "ہمارے ٹولز",
    "footer.social": "سوشل میڈیا",
    "footer.about": "ہمارے بارے میں",
    "footer.privacy": "پرائیویسی پالیسی",
    "footer.terms": "سروس کی شرائط",
    "footer.contact": "رابطہ کریں",
    "footer.copy": "© 2026 DownAll۔ جملہ حقوق محفوظ ہیں۔",
    "footer.note": "DownAll ایک آزاد ویب ٹول ہے اور Instagram، Meta، Snapchat، TikTok یا YouTube سے منسلک نہیں ہے۔ براہ کرم کاپی رائٹ قوانین کا احترام کریں۔",

    "err.invalidTitle": "غلط یا غیر تائید شدہ URL",
    "err.empty": "ڈاؤنلوڈ پر کلک کرنے سے پہلے براہ کرم درست سوشل میڈیا لنک پیسٹ کریں۔",
    "err.malformed": "یہ مکمل URL نہیں لگتا۔ یقینی بنائیں کہ لنک https:// سے شروع ہوتا ہے۔",
    "err.protocol": "صرف معیاری http:// یا https:// ویب لنکس قابل قبول ہیں۔",
    "err.unsupportedDomain": "غیر تائید شدہ ڈومین۔ DownAll فی الحال صرف پبلک Instagram، Snapchat اور YouTube لنکس کو سپورٹ کرتا ہے۔",
    "err.igPath": "براہ کرم براہ راست Instagram پوسٹ، Reel یا ویڈیو URL درج کریں (جیسے /reel/... یا /p/...)۔ پروفائل صفحات ڈاؤنلوڈ نہیں ہو سکتے۔",
    "err.snapPath": "براہ کرم درست پبلک Snapchat Spotlight یا شیئر URL درج کریں۔",
    "err.ytPath": "براہ کرم درست ویڈیو ID والا YouTube ویڈیو یا Shorts لنک درج کریں۔",
    "err.wrongToolIg": "یہ Instagram کا لنک لگتا ہے، Snapchat کا نہیں۔",
    "err.wrongToolIgAudio": "یہ Instagram لنک ہے۔ آڈیو نکالنے کے لیے Instagram to MP3 ٹول استعمال کریں۔",
    "err.wrongToolIgPost": "یہ Reel کے بجائے ایک عام Instagram پوسٹ (/p/ یا /tv/) لگتی ہے۔",
    "err.wrongToolSnap": "یہ Snapchat لنک ہے۔ اسے پروسیس کرنے کے لیے Snapchat Video Downloader پر جائیں۔",
    "err.wrongToolYt": "یہ YouTube لنک ہے۔ آڈیو کے لیے YouTube to MP3 کنورٹر استعمال کریں۔",
    "err.clipboardUnsupported": "کلپ بورڈ دستیاب نہیں",
    "err.clipboardUnsupportedDesc": "آپ کا براؤزر خودکار کلپ بورڈ پڑھنے کی اجازت نہیں دے رہا۔ باکس میں کلک کر کے Ctrl+V یا Cmd+V سے پیسٹ کریں۔",
    "err.clipboardEmpty": "کلپ بورڈ خالی ہے",
    "err.clipboardEmptyDesc": "پہلے Instagram، Snapchat یا YouTube لنک کاپی کریں، پھر دوبارہ پیسٹ پر کلک کریں۔",
    "err.clipboardDenied": "کلپ بورڈ کی اجازت درکار ہے",
    "err.clipboardDeniedDesc": "براہ کرم کلپ بورڈ تک رسائی کی اجازت دیں یا Ctrl+V / Cmd+V سے لنک پیسٹ کریں۔",
    "err.processTitle": "لنک پروسیس نہیں ہو سکا",
    "err.timeout": "میڈیا سروس سے رابطے میں وقت زیادہ لگ گیا۔ براہ کرم دوبارہ کوشش کریں۔",
    "res.readyBadge": "ڈاؤنلوڈ کے لیے تیار",
    "res.configBadge": "بیک اینڈ انٹیگریشن درکار ہے",
    "res.verified": "درست URL کی تصدیق ہو گئی",
    "res.noDownloadTitle": "کوئی میڈیا فائل ڈاؤنلوڈ نہیں ہوئی",
    "res.noDownloadBody": "DownAll نے آپ کے URL کی تصدیق کر لی ہے، لیکن اس ماحول میں لائسنس یافتہ میڈیا API منسلک نہیں ہے۔ اصل ڈاؤنلوڈز کے لیے api/resolve.js میں MEDIA_PROVIDER_ENDPOINT اور MEDIA_PROVIDER_API_KEY ترتیب دیں۔"
  }
};

let currentLang = "en";

export function getSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ur" || saved === "en") return saved;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

export function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}

export function getCurrentLang() {
  return currentLang;
}

export function applyLanguage(lang) {
  currentLang = lang === "ur" ? "ur" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ur" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (!key) return;
    const val = t(key);
    if (val) el.setAttribute("placeholder", val);
  });

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.textContent = currentLang === "ur" ? "EN" : "اردو";
    btn.setAttribute("aria-label", currentLang === "ur" ? "Switch language to English" : "زبان اردو میں تبدیل کریں");
  });
}

export function initI18n() {
  applyLanguage(getSavedLang());

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = currentLang === "ur" ? "en" : "ur";
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch {
        // Ignore storage errors
      }
      applyLanguage(next);
    });
  });
}
