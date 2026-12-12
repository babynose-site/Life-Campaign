ساختار آماده انتشار سایت کمپین LIFE در Cloudflare Pages

1) محتوای این پوشه را در ریشه Repository گیت‌هاب آپلود کنید.
2) در Cloudflare Pages:
   - Framework preset: None
   - Build command: خالی (یا exit 0 در صورت اجباری بودن)
   - Build output directory: .
3) پس از Deploy، آدرس اصلی سایت به صفحه اصلی هدایت می‌شود.

مسیر صفحات:
- /home/LifeHomepage.html
- /students/StudentsRegistration.html
- /physicians/PhysiciansRegistration.html
- /contact/ContactUs.html

توجه: فرم‌ها در این خروجی فقط اعتبارسنجی سمت مرورگر دارند و اطلاعات را جایی ذخیره یا ارسال نمی‌کنند. برای دریافت واقعی ثبت‌نام‌ها باید به سرویس بک‌اند یا فرم‌ساز متصل شوند.
