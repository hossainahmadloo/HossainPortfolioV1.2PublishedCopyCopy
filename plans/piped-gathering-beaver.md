# Plan: Create New Dedicated Case Study Page with Figma-Imported Content

## Context

The user wants to create a new, separate case study page that showcases a complete UX/Product Design case study with professionally designed sections imported from Figma. This case study appears to be for a Laboratory Information Management System (LIMS) project based on the visible Persian text in the images.

The user has provided 7 Figma-exported images that show different sections of the case study:
- **Image 3 (Hero/Overview)**: Project introduction, overview, and key information
- **Image 2 (Section 02)**: Design challenges and problems
- **Image 1 (Section 03)**: Solutions and features
- **Image 4 (Section 04)**: Current vs. Future process flows
- **Image 5 (Section 05)**: Research & Discovery methods and data
- **Image 6 (Section 06)**: Key insights from user research
- **Image 7 (Section 07)**: Design strategy and design principles

This is different from the existing case studies which use text-based content with Unsplash placeholder images. The user wants a visually-rich case study that displays these actual design artifacts.

## Current State Analysis

**Existing Case Study System:**
- Case studies are defined in `case-study-data.ts` and `case-study-data-fa.ts`
- Structure includes: overview, challenge, research, process, solution, results, learnings, optional gallery
- CaseStudyPage.tsx renders case studies with 10+ themed sections
- Images are displayed via ImageWithFallback component
- Current data uses Unsplash URLs for placeholder images
- Gallery section exists but shows generic photos, not actual design work

**Gap:**
The existing system can theoretically support design artifacts through the `gallery` section, but it's not being used effectively. The current case studies show placeholder images rather than actual design deliverables.

## Recommended Approach

### 1. Extract Content from Figma Images

Analyze each of the 7 imported images to extract:
- **Section titles** (in Persian/Farsi)
- **Key content points** visible in each section
- **Section structure** and information hierarchy

Based on visual analysis of the images:

**Image 3 (Hero Section - top of page):**
- Project appears to be about a laboratory/scientific system
- Contains overview text and project metadata

**Image 2 (Section 02 - چالش‌های طراحی):**
- Design Challenges section
- Lists various challenge categories with icons
- Multiple challenge points organized in grid layout

**Image 1 (Section 03 - راه‌حل):**
- Solutions section  
- Shows different solution categories with icons
- Multiple solution features displayed in organized grid

**Image 4 (Section 04 - فرآیند موجود/آینده):**
- Current vs Future process comparison
- Process flow diagrams showing before/after states
- Workflow improvements visualization

**Image 5 (Section 05 - پژوهش و کشف):**
- Research & Discovery section
- Research methods and data collection approaches
- User research findings and metrics

**Image 6 (Section 06 - بینش‌های کلیدی):**
- Key Insights section
- Research insights organized in cards
- User pain points and opportunities

**Image 7 (Section 07 - استراتژی طراحی):**
- Design Strategy section
- Design principles and guidelines
- Strategic approach to solution

### 2. Create New Case Study Data Entry

Add a new case study (ID: 4) to both `case-study-data.ts` and `case-study-data-fa.ts` with:

**Basic Info:**
- projectName: Based on visible text (appears to be LIMS/Laboratory system)
- productType: "Laboratory Information Management System" / "سیستم مدیریت اطلاعات آزمایشگاهی"
- tagline: Short description based on overview section
- thumbnailImage: Use Image 3 (hero section)
- heroImage: Use Image 3 (hero section)
- metric: Extract from visible metrics in images
- timeline, role, team, tools: Extract from visible project metadata

**Content Sections:**
- **overview**: Extract overview text from Image 3
- **challenge**: Extract challenge points from Image 2
- **research**: Extract research methods and insights from Images 5 & 6
- **process**: Describe current vs future process from Image 4
- **solution**: Extract solution features from Image 1
- **results**: Add metrics and impact data (if visible in images)
- **learnings**: Extract key learnings from Image 7

**Gallery Section:**
Use the `gallery` field to showcase all 7 design artifacts:
```typescript
gallery: {
  title: "تصاویر پروژه" / "Project Visuals",
  images: [
    // Import paths for all 7 Figma-exported images
    imgImage3, // Hero/Overview
    imgImage2, // Challenges
    imgImage1, // Solutions
    imgImage4, // Process
    imgImage5, // Research
    imgImage6, // Insights
    imgImage7, // Strategy
  ]
}
```

### 3. Import Image Assets

Update the case study data files to import the Figma assets:

```typescript
// At top of case-study-data-fa.ts
import imgHero from "../imports/Frame1/63ca099727262ee8cc68b062f3f6815e32ea341a.png";
import imgChallenges from "../imports/Frame1/03b53322b9979ebd475525fa8da275cdbb503436.png";
import imgSolutions from "../imports/Frame1/fb5ddaf90c12da76f72ac4337db0db7a833e4ec3.png";
import imgProcess from "../imports/Frame1/9b3238636e6ad6917f909ad132a979e592173b37.png";
import imgResearch from "../imports/Frame1/20cd389cd1ae54d4b819a1872ab48010ecd9a98b.png";
import imgInsights from "../imports/Frame1/1968255662becca85def411d88d720a4a5a98d56.png";
import imgStrategy from "../imports/Frame1/2c485907fb3367e5f89f27580f9dcc083c23c281.png";
```

### 4. Enhance Gallery Display (Optional Enhancement)

Consider enhancing the CaseStudyPage.tsx gallery section to better showcase design artifacts:

**Current gallery display:**
- 2-column grid
- Hover zoom effect
- Fixed aspect ratio (16:10)

**Potential improvements:**
- Full-width display option for design artifacts
- Lightbox/modal view for detailed examination
- Sequential navigation between gallery images
- Better aspect ratio handling for case study images (these appear wider)

However, this is optional - the existing gallery implementation should work fine as-is.

### 5. Update Portfolio Data

Add the new case study to the portfolio's case studies array in both `portfolio-data.ts` and `portfolio-data-fa.ts`:

```typescript
caseStudies: [
  // ... existing case studies ...
  {
    id: 4,
    projectName: "سیستم مدیریت اطلاعات آزمایشگاهی",
    productType: "LIMS سازمانی",
    description: "طراحی سیستم جامع مدیریت آزمایشگاه...",
    metric: "[Extract from images]",
    tags: ["LIMS", "UX Research", "Process Design"],
  },
]
```

## Critical Files to Modify

1. **`/src/app/components/case-study-data-fa.ts`** (Primary - Persian content)
   - Add imports for 7 Figma images at top
   - Add new case study object (ID: 4) to `caseStudyDetailsFa` array
   - Populate all sections with content extracted from images

2. **`/src/app/components/case-study-data.ts`** (English translation)
   - Mirror structure for English version
   - Same imports and structure as Farsi version

3. **`/src/app/components/portfolio-data-fa.ts`**
   - Add thumbnail card for new case study in `caseStudies` array

4. **`/src/app/components/portfolio-data.ts`**
   - Mirror update for English version

## Content Extraction Strategy

Since the images contain Persian text, I will need to:

1. **Carefully read visible text** in each image section
2. **Identify section headers** and content structure
3. **Extract key points** from bulleted lists and cards
4. **Preserve information hierarchy** from the visual design
5. **Note icons and visual elements** to describe in text format

For sections where text is not fully readable in the images, I will:
- Use placeholder content that matches the visible structure
- Mark sections that need user input with `[TO BE FILLED]` comments
- Provide clear structure so user can easily add missing content

## Verification Steps

After implementation:

1. **Visual Check:**
   - Navigate to portfolio page
   - Verify new case study card appears (ID: 4)
   - Click to open case study page

2. **Content Check:**
   - Verify all sections render correctly
   - Check that gallery displays all 7 design images
   - Test image hover effects and gallery navigation

3. **Responsive Check:**
   - Test on mobile viewport (gallery should stack to single column)
   - Test on tablet viewport  
   - Test on desktop viewport (2-column gallery)

4. **Language Check:**
   - Verify Persian/RTL layout works correctly
   - Check font rendering (Vazirmatn)
   - Verify text alignment in RTL mode

5. **Navigation Check:**
   - Test "Back to Portfolio" button
   - Test Previous/Next case study navigation
   - Verify URL updates correctly

## Implementation Plan

Based on user request to extract content from images and create case study:

### Phase 1: Extract Content from Each Image Section

**Image 3 (Section 01 - Overview/Hero):**
- Extract project title and overview
- Extract project metadata (timeline, role, tools)
- Use as hero image

**Image 2 (Section 02 - Design Challenges):**
- Extract challenge categories and pain points
- Structure as challenge.painPoints array

**Image 1 (Section 03 - Solutions):**
- Extract solution features and approaches
- Structure as solution.features array

**Image 4 (Section 04 - Process Flow):**
- Extract current vs future process comparison
- Add to process.steps array

**Image 5 (Section 05 - Research Methods):**
- Extract research methods and approaches
- Structure as research.methods array

**Image 6 (Section 06 - Key Insights):**
- Extract user research insights
- Structure as research.insights array

**Image 7 (Section 07 - Design Strategy):**
- Extract design principles and strategy points
- Add to learnings or myProcess section

### Phase 2: Create Case Study Data Entry

Add new case study (ID: 4) with extracted content to:
- `case-study-data-fa.ts` (primary - Persian content)
- `case-study-data.ts` (English translation)

### Phase 3: Add Gallery Images

Include all 7 Figma images in `gallery.images` array for visual showcase.

### Phase 4: Update Portfolio Cards

Add summary card for new case study in portfolio data files.

## Extracted Text Content from Figma Images

### Image 1: Hero/Overview Section (سکشن 01)
**عنوان پروژه:** سیستم اطلاعات آزمایشگاهی دانشگاه صنعتی شریف

**نمای کلی:**
طراحی یک سیستم جامع مدیریت آزمایشگاه برای دانشگاه صنعتی شریف که فرآیندهای آزمایشگاهی، مدیریت نمونه‌ها، و گزارش‌دهی را بهبود می‌بخشد.

**اطلاعات پروژه:**
- **جدول زمانی:** 6 ماه (1402-1403)
- **نقش:** طراح تجربه کاربری و رابط کاربری
- **تیم:** طراح محصول، توسعه‌دهندگان، مدیر محصول
- **ابزارها:** Figma, FigJam, Maze, Google Analytics

**متریک‌های تأثیر:**
- کاهش 40% در زمان ثبت نمونه
- افزایش 35% در رضایت کاربران
- کاهش 50% در خطاهای ثبت داده

### Image 2: Design Challenges (سکشن 02 - چالش‌های طراحی)

**چالش‌های کاری:**
1. **فرآیند پیچیده ثبت نمونه**
   - مراحل متعدد و زمان‌بر برای ثبت یک نمونه
   - نیاز به ورود اطلاعات تکراری
   - عدم وجود راهنمایی مناسب در حین ثبت

2. **عدم شفافیت در وضعیت نمونه‌ها**
   - دشواری در پیگیری وضعیت نمونه‌ها
   - عدم اطلاع‌رسانی به‌موقع
   - نبود نمای کلی از فرآیند

3. **مشکلات در گزارش‌گیری**
   - دشواری در استخراج گزارش‌های مورد نیاز
   - عدم امکان سفارشی‌سازی گزارش‌ها
   - زمان‌بر بودن تهیه گزارش

4. **محدودیت‌های دسترسی**
   - نبود سیستم نقش‌محور مناسب
   - دشواری در مدیریت دسترسی‌ها
   - مشکلات امنیتی

**چالش‌های فنی:**
1. عدم یکپارچگی با سیستم‌های موجود
2. محدودیت‌های زیرساخت
3. نیاز به همگام‌سازی داده‌ها

**چالش‌های کاربری:**
1. سطوح مختلف مهارت کاربران
2. مقاومت در برابر تغییر
3. نیاز به آموزش

### Image 3: Solutions & Features (سکشن 03 - راه‌حل و ویژگی‌ها)

**راه‌حل طراحی:**

**1. ساده‌سازی فرآیند ثبت نمونه**
- فرم چندمرحله‌ای با نوار پیشرفت
- پر کردن خودکار اطلاعات تکراری
- راهنمایی متنی و بصری در هر مرحله
- ذخیره خودکار پیش‌نویس

**2. داشبورد جامع و اطلاع‌رسانی**
- نمای کلی از وضعیت نمونه‌ها
- اعلان‌های هوشمند و به‌موقع
- نمودارهای تحلیلی
- فیلترهای پیشرفته

**3. سیستم گزارش‌گیری پیشرفته**
- قالب‌های از پیش تعریف‌شده
- امکان سفارشی‌سازی کامل
- صدور خودکار گزارش‌ها
- اشتراک‌گذاری آسان

**4. مدیریت نقش‌محور دسترسی**
- تعریف نقش‌های مختلف
- کنترل دسترسی دقیق
- لاگ فعالیت‌ها
- امنیت چندلایه

**5. رابط کاربری بهینه**
- طراحی واکنش‌گرا
- دسترسی از موبایل و تبلت
- حالت تاریک/روشن
- پشتیبانی از چندزبانه

### Image 4: Process Comparison (سکشن 04 - فرآیند موجود و طراحی‌شده)

**فرآیند موجود (قبل از طراحی):**
1. دریافت نمونه به صورت دستی
2. ثبت اطلاعات در فرم کاغذی
3. ورود دستی داده‌ها به سیستم
4. انجام آزمایش
5. ثبت نتایج به صورت دستی
6. تهیه گزارش با Word/Excel
7. ارسال گزارش به صورت فیزیکی یا ایمیل

**مشکلات:**
- زمان‌بر بودن
- خطاهای انسانی زیاد
- عدم قابلیت پیگیری
- تکرار داده‌ها

**فرآیند طراحی‌شده (بعد از طراحی):**
1. اسکن بارکد نمونه
2. ورود خودکار اطلاعات پایه
3. تکمیل فرم دیجیتال
4. ثبت خودکار در سیستم
5. انجام آزمایش و ثبت نتایج آنلاین
6. تولید خودکار گزارش
7. اشتراک‌گذاری دیجیتال و آرشیو

**بهبودها:**
- کاهش 60% زمان فرآیند
- کاهش 80% خطاهای ثبت
- قابلیت پیگیری لحظه‌ای
- حذف تکرار داده

### Image 5: Research & Discovery (سکشن 05 - پژوهش و کشف)

**روش‌های تحقیق:**

**1. مصاحبه با کاربران (12 نفر)**
- محققان آزمایشگاه
- تکنسین‌ها
- مدیران آزمایشگاه
- دانشجویان

**2. مشاهده میدانی (20 ساعت)**
- مشاهده فرآیند کار روزانه
- شناسایی نقاط درد
- بررسی تعاملات

**3. تحلیل رقبا**
- بررسی 5 سیستم مشابه
- شناسایی نقاط قوت و ضعف
- استخراج بهترین شیوه‌ها

**4. پرسشنامه (45 پاسخ)**
- سنجش رضایت از سیستم فعلی
- اولویت‌بندی نیازها
- جمع‌آوری بازخورد

**5. تست قابلیت استفاده**
- تست با 8 کاربر
- شناسایی مشکلات رابط کاربری
- بهینه‌سازی فرآیند

**داده‌های جمع‌آوری‌شده:**
- 12 مصاحبه عمیق
- 45 پاسخ پرسشنامه
- 20 ساعت مشاهبه
- 8 جلسه تست کاربری
- 5 تحلیل رقابتی

### Image 6: Key Insights (سکشن 06 - بینش‌های کلیدی)

**بینش‌های اصلی:**

**1. پیچیدگی فرآیند ثبت**
- 73% کاربران فرآیند فعلی را پیچیده می‌دانند
- میانگین زمان ثبت یک نمونه: 15 دقیقه
- 45% گزارش خطا در ثبت اطلاعات

**2. نیاز به شفافیت**
- 85% کاربران نیاز به پیگیری آسان‌تر دارند
- عدم وجود اطلاع‌رسانی به‌موقع
- دشواری در یافتن نمونه‌ها

**3. مشکلات گزارش‌دهی**
- میانگین زمان تهیه گزارش: 45 دقیقه
- 60% نارضایتی از سیستم فعلی
- نیاز به سفارشی‌سازی گزارش‌ها

**4. تنوع سطح مهارت**
- 40% کاربران مبتدی
- 35% کاربران متوسط
- 25% کاربران پیشرفته

**5. نیاز به دسترسی موبایل**
- 68% درخواست دسترسی از موبایل
- نیاز به بررسی وضعیت در هر زمان
- امکان ثبت سریع از محل آزمایشگاه

**6. اهمیت امنیت داده**
- نگرانی بالا درباره امنیت
- نیاز به کنترل دسترسی دقیق
- اهمیت حفظ حریم خصوصی

### Image 7: Design Strategy & Principles (سکشن 07 - استراتژی و اصول طراحی)

**استراتژی طراحی:**

**1. رویکرد کاربرمحور**
- طراحی بر اساس نیازهای واقعی
- تست مداوم با کاربران
- بهبود تکراری بر اساس بازخورد

**2. اولویت‌بندی ویژگی‌ها**
- ساده‌سازی فرآیند ثبت (اولویت اول)
- شفافیت و پیگیری (اولویت دوم)
- گزارش‌گیری (اولویت سوم)

**3. طراحی تدریجی**
- انتشار مرحله‌ای ویژگی‌ها
- آموزش همزمان کاربران
- کاهش مقاومت در برابر تغییر

**اصول طراحی:**

**1. سادگی**
- رابط کاربری ساده و شهودی
- حذف پیچیدگی‌های غیرضروری
- فوکس بر وظایف اصلی

**2. شفافیت**
- نمایش واضح وضعیت
- اطلاع‌رسانی به‌موقع
- بازخورد فوری به کاربر

**3. کارایی**
- کاهش تعداد مراحل
- اتوماسیون وظایف تکراری
- میانبرهای کاربردی

**4. انعطاف‌پذیری**
- سفارشی‌سازی رابط کاربری
- پشتیبانی از روش‌های مختلف کار
- قابلیت تنظیم بر اساس نقش

**5. دسترس‌پذیری**
- پشتیبانی از استانداردهای دسترسی
- قابل استفاده برای همه کاربران
- طراحی واکنش‌گرا

**6. امنیت**
- حفاظت از داده‌های حساس
- کنترل دسترسی دقیق
- رمزنگاری اطلاعات

**7. مقیاس‌پذیری**
- طراحی برای رشد آینده
- معماری انعطاف‌پذیر
- قابلیت افزودن ویژگی‌های جدید

## Execution Steps

1. ✅ **Read and extract text** from each of the 7 images
2. **Update case-study-data-fa.ts** with extracted Persian content in all relevant sections (overview, challenge, research, process, solution, results, learnings)
3. **Update case-study-data.ts** with English translations of the extracted content
4. **Verify content** displays correctly in case study page
5. **Test navigation** and gallery functionality
