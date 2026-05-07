# Customization Reference Guide

This file contains detailed instructions for updating the website with personal information.

## 1. HERO SECTION - Main Image & Text

### Location: `index.html`, lines 36-43

**Current:**
```html
<h1 class="hero-name">James Edward Thompson</h1>
<p class="hero-dates">January 15, 1952 — March 10, 2024</p>
<p class="hero-tagline">"Forever in our hearts"</p>
<img src="https://images.unsplash.com/..." alt="Tribute" class="hero-image">
```

**To Change:**
1. Replace name with father's full name
2. Update birth date (format: Month Day, Year)
3. Update passing date (same format)
4. Change tagline to a meaningful quote or phrase
5. Replace image URL with your own photo

**Example:**
```html
<h1 class="hero-name">Robert Michael Johnson</h1>
<p class="hero-dates">June 22, 1945 — November 8, 2023</p>
<p class="hero-tagline">"A gentle soul, forever loved"</p>
<img src="your-photo-url.jpg" alt="Robert Michael Johnson">
```

---

## 2. BIOGRAPHY SECTION - Life Story

### Location: `index.html`, lines 96-130

Update each section with personal details:

### Early Years
```html
<h3>Early Years</h3>
<p>
    Born in [CITY/REGION] in [YEAR], [NAME] grew up as [POSITION IN FAMILY: youngest/oldest/middle].
    [His/Her] childhood was marked by [ACTIVITIES, INTERESTS, FAMILY DYNAMICS].
</p>
```

**Example:**
```html
<p>
    Born in Portland, Oregon in 1945, Robert grew up as the middle child in a military family.
    His childhood was marked by frequent moves, close family bonds, and a deep love for sports.
</p>
```

### Family Life
```html
<h3>Family Life</h3>
<p>
    [He/She] married [SPOUSE NAME] in [YEAR]. Together they built a beautiful life,
    raising [NUMBER] children [NAMES]. [NAME] was known for [KEY FAMILY QUALITIES].
</p>
```

**Example:**
```html
<p>
    He married Susan Marie in 1967. Together they built a beautiful life, raising two sons
    and a daughter—Michael, James, and Sarah. Robert was known for his unwavering dedication
    to Sunday family dinners and never-missed baseball games.
</p>
```

### Career and Achievements
```html
<h3>Career and Achievements</h3>
<p>
    For [YEARS] years, [NAME] worked as [PROFESSION], [DESCRIPTION OF WORK].
    [His/Her] colleagues remembered [him/her] as [QUALITIES].
    In [YEAR], [he/she] received [AWARD/RECOGNITION].
</p>
```

**Example:**
```html
<p>
    For 38 years, Robert worked as a high school principal, shaping the lives of thousands of students.
    His colleagues remembered him as an inspiring leader who put students first.
    In 2015, he received the Distinguished Educator Award from the State Board of Education.
</p>
```

### Values and Passions
```html
<h3>Values and Passions</h3>
<p>
    [A/An] [INTERESTS], [NAME] loved [HOBBIES]. But above all, [he/she] valued [CORE VALUES].
    [He/She] volunteered [VOLUNTEER ACTIVITIES] for [YEARS].
    [His/Her] [CHARACTERISTIC QUALITY] left an indelible mark on everyone who knew [him/her].
</p>
```

**Example:**
```html
<p>
    An avid golfer and book collector, Robert loved reading mysteries and traveling with Susan.
    But above all, he valued education, family, and integrity. He volunteered as a literacy
    tutor at the local library for 20 years, quietly helping adults learn to read.
    His infectious laugh and wise counsel left an indelible mark on everyone who knew him.
</p>
```

---

## 3. TIMELINE - Life Milestones

### Location: `index.html`, lines 133-160

**Current Structure:**
```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">1952</span>
        <p>Born in Springfield</p>
    </div>
</div>
```

**To Customize:**
Replace each item with actual milestones:

```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">1945</span>
        <p>Born in Portland, Oregon</p>
    </div>
</div>
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">1967</span>
        <p>Married Susan Marie</p>
    </div>
</div>
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">1968-1975</span>
        <p>Three children born</p>
    </div>
</div>
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">1980</span>
        <p>Became Principal at Lincoln High School</p>
    </div>
</div>
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">2015</span>
        <p>Distinguished Educator Award</p>
    </div>
</div>
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">2023</span>
        <p>Passed peacefully at 78</p>
    </div>
</div>
```

---

## 4. GALLERY IMAGES - Family Photos

### Location: `script.js`, lines 2-25

**Current Structure:**
```javascript
const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo-url',
        caption: 'Description'
    },
];
```

**To Add Your Photos:**

Replace image URLs with direct links to your photos:

```javascript
const galleryImages = [
    {
        src: 'https://drive.google.com/uc?export=view&id=FILE_ID',
        caption: 'Family vacation in Hawaii, 2019'
    },
    {
        src: 'https://dropbox-link-to-image.jpg',
        caption: 'Retirement party, 2015'
    },
    {
        src: 'https://imgur.com/image-code.jpg',
        caption: 'With the grandchildren, 2022'
    },
];
```

**Where to Host Photos:**
- **Free**: Google Drive, Dropbox, Imgur, Imgur
- **Paid**: AWS S3, Cloudinary, Image hosting services
- **Simple**: Upload to same folder as HTML file

**How to Get Direct Links:**
- Google Drive: Right-click → Share → Change to "Anyone with link" → Copy share link
- Dropbox: Right-click → Share → Create link
- Imgur: Upload → Get share link

---

## 5. TRIBUTES - Family Messages

### Location: `script.js`, lines 27-55

**Current Structure:**
```javascript
const tributes = [
    {
        name: 'Michael Thompson',
        relationship: 'Son',
        text: 'Tribute message...'
    },
];
```

**To Add Tributes:**

```javascript
const tributes = [
    {
        name: 'David Chen',
        relationship: 'Son',
        text: 'Dad, your strength and quiet wisdom guided me through life. I will forever remember our early morning talks and your unconditional love. Thank you for showing me how to be a good man.'
    },
    {
        name: 'Rebecca Thompson',
        relationship: 'Wife of 45 years',
        text: 'My dearest Robert, you were my rock, my partner, my everything. Every moment with you was a gift. Your love sustained me through the best and hardest times. Until we meet again, my love.'
    },
    {
        name: 'Jennifer Ortiz',
        relationship: 'Daughter',
        text: 'Dad, you taught me that true strength comes from kindness and integrity. You were my hero, my cheerleader, my safe place. I carry your values and your love with me always.'
    },
    {
        name: 'Marcus Johnson',
        relationship: 'Friend & Former Colleague',
        text: 'Working with Robert for 25 years was an honor. He was not just a principal—he was a visionary who transformed lives. His legacy lives on in every student he touched and every teacher he mentored.'
    },
];
```

**Tips for Tributes:**
- Mix family (wife, children, grandchildren) with friends
- Vary length (1-3 sentences each)
- Include personal anecdotes
- Use first names if preferred, full names for formality

---

## 6. MEMORIES & STORIES - Personal Narratives

### Location: `script.js`, lines 57-83

**Current Structure:**
```javascript
const memories = [
    {
        title: 'The Bridge Project',
        date: '1998',
        content: 'Full story content...'
    },
];
```

**To Add Memories:**

```javascript
const memories = [
    {
        title: 'The Teaching Philosophy',
        date: '1980-2010',
        content: 'Robert believed that every student could succeed. He spent countless hours in his office with struggling students, never giving up on them. Many former students wrote to say he changed their lives. His office walls were covered with photos and thank-you notes from students he\'d helped over 30 years.'
    },
    {
        title: 'Saturday Morning Golf',
        date: 'Every Saturday for 40 years',
        content: 'Without fail, Robert woke at dawn on Saturdays to play golf with his best friends. Rain or shine, these four men were on the course. They talked about life, shared their worries, and celebrated together. Golf wasn\'t the game—friendship was. After his diagnosis, they still went, even when he could only ride in the cart.'
    },
    {
        title: 'The Handwritten Letters',
        date: '2020-2023',
        content: 'When Robert could no longer teach, he took up letter writing. He wrote to former students, friends, and family—pages and pages of thoughtful reflection. His grandchildren treasure these letters. In each one, he shared a lesson, a memory, or simply his love. His final letter was to Susan, left to be read after he was gone.'
    },
    {
        title: 'Traveling the World',
        date: '2010-2022',
        content: 'After retirement, Robert and Susan traveled to 23 countries. They weren\'t luxury tourists—they stayed with locals, ate street food, and got genuinely lost. Robert photographed everything and kept detailed journals. Susan says the joy and curiosity he brought to exploring the world reminded her why she fell in love with him. His albums are works of art.'
    },
];
```

**Memory Story Guidelines:**
- 2-4 memories (can add more)
- Include dates or time periods
- Focus on character-revealing moments
- Mix achievements with personal moments
- Use vivid, specific details
- Tell stories that showcase values and personality

---

## 7. FOOTER - Contact & Messages

### Location: `index.html`, lines 331-360

**Update Email:**
```html
<p>
    <a href="mailto:youremail@example.com">Send a message</a><br>
    <a href="#tributes">Add a tribute</a>
</p>
```

**Update Closing Message:**
```html
<p>&copy; 2024 [CLOSING MESSAGE - e.g., "Always remembered, never forgotten"]</p>
```

**Update Social Links (optional):**
```html
<div class="social-links">
    <a href="https://facebook.com/yourpage" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
    <a href="https://instagram.com/yourpage" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
</div>
```

---

## 8. COLOR SCHEME - Customizing Appearance

### Location: `styles.css`, lines 1-13

**Current Colors:**
```css
--primary-color: #6b8e99;      /* Soft blue */
--secondary-color: #a8b8c8;    /* Light blue */
--accent-color: #d4a574;       /* Warm tan */
--text-dark: #2c3e50;          /* Dark blue-grey */
--text-light: #6c757d;         /* Medium grey */
```

**Alternative Color Schemes:**

**Warm & Earthy:**
```css
--primary-color: #8b7355;      /* Brown */
--accent-color: #d4a574;       /* Tan */
--secondary-color: #a89968;    /* Beige */
```

**Cool & Serene:**
```css
--primary-color: #4a7c7e;      /* Teal */
--accent-color: #7eb3b3;       /* Light teal */
--secondary-color: #5a8c8e;    /* Medium teal */
```

**Elegant & Refined:**
```css
--primary-color: #3d3d3d;      /* Dark grey */
--accent-color: #c4a26e;       /* Gold */
--secondary-color: #6b6b6b;    /* Medium grey */
```

---

## Quick Edit Checklist

- [ ] Update hero name, dates, tagline
- [ ] Change hero image URL
- [ ] Update biography sections (Early Years, Family, Career, Values)
- [ ] Customize timeline with actual milestones
- [ ] Add family photos to gallery
- [ ] Add tributes from family and friends
- [ ] Write 2-4 personal memory stories
- [ ] Update footer email address
- [ ] Change closing message
- [ ] (Optional) Customize color scheme
- [ ] Test on mobile and desktop
- [ ] Publish to web hosting

---

## Getting Help

For technical questions:
1. Check the README.md file
2. Review comments in HTML/CSS/JavaScript
3. Search for solutions on Stack Overflow
4. Consult MDN Web Docs

For creative content:
1. Write from the heart
2. Use specific details and anecdotes
3. Include the person's values and passions
4. Ask family members to contribute

---

**Remember**: This website is a living tribute. Update it over time as you remember more stories or receive new tributes from loved ones.
