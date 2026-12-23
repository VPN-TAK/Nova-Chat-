# Nova Chat (نسخه ۰.۱)
۱. در BotFather ربات بسازید؛ توکن و یوزرنیم (بدون @) را بردارید.
۲. فایل‌ها را در یک مخزن GitHub آپلود کنید (بدون .env).
۳. در Railway: New Project > Deploy from GitHub، سپس سرویس PostgreSQL اضافه کنید.
۴. متغیرهای .env.example را تنظیم کنید. DATABASE_URL=${{Postgres.DATABASE_URL}} ؛ برای دو Secret رشته تصادفی ۳۲+ نویسه‌ای (فقط حرف و عدد).
۵. در Settings > Networking دامنه بسازید و در PUBLIC_URL بگذارید (بدون / آخر).
۶. مالک: با آیدی تلگرام OWNER_TG_ID ثبت‌نام کنید و یک بار ربات را Start کنید.
