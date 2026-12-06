# Antigravity Video Render (`isla360/video-render`)

مستودع مخصّص بالكامل لرندر الفيديوهات على خوادم **GitHub Actions** مجاناً (بدون الضغط على الهاتف)، يدعم ثلاثة محركات في مكان واحد:

- **HyperFrames** (`HTML / CSS / GSAP` → `MP4`)
- **Remotion** (`React / TypeScript` → `MP4`)
- **FFmpeg** (مونتاج وتحويل مباشر عبر سكربت `render.sh`)

> [!WARNING]
> **تنبيه خصوصية مهم:** هذا المستودع **عام (`Public`)** للحصول على رندر مجاني بدون حد دقائق. **لا ترفع هنا أبداً** مفاتيح API، بيانات سرية، أو فيديوهات/صور شخصية خاصة.

---

## كيف يعمل؟

### 1. عبر تعديل `render-job.json` والدفع (`push`)
عدّل `render-job.json` وحدّد المشروع والمحرك ثم ادفع التغييرات إلى `main`، وسيبدأ الرندر تلقائياً وتجد ملف `.mp4` في **Releases** و**Artifacts**.

```json
{
  "engine": "hyperframes",
  "project": "projects/demo-hyperframes",
  "entry": "index.html",
  "composition": "Main",
  "output_name": "demo-hyperframes",
  "fps": 30,
  "quality": "high",
  "ffmpeg_script": "render.sh",
  "publish_release": true
}
```

### 2. عبر التشغيل اليدوي (`workflow_dispatch`)
من تبويب **Actions → Render Video → Run workflow** أو عبر `gh workflow run`:

```bash
# رندر تجريبي باستخدام Remotion
gh workflow run render-video.yml -R isla360/video-render \
  -f engine=remotion \
  -f project=projects/demo-remotion \
  -f entry=src/index.ts \
  -f composition=Main \
  -f output_name=demo-remotion

# رندر تجريبي باستخدام FFmpeg
gh workflow run render-video.yml -R isla360/video-render \
  -f engine=ffmpeg \
  -f project=projects/demo-ffmpeg \
  -f output_name=demo-ffmpeg
```

---

## الخصوصية والأمان
- يتم تمرير المتغيرات التالية عالمياً داخل Workflow لتعطيل أي إحصائيات:
  - `HYPERFRAMES_NO_TELEMETRY=1`
  - `DO_NOT_TRACK=1`
  - `REMOTION_DISABLE_TELEMETRY=1`
- تتوافر خطوط `Noto Sans Arabic` و`Noto Color Emoji` مدمجةً لضمان ظهور النصوص العربية والإيموجي بشكل سليم.
