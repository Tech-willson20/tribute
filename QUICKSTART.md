<!-- Quick Start Guide - Save as quickstart.html or read as text -->

# Quick Start Guide - In 5 Minutes

## Step 1: Open the Website
1. Double-click `index.html` 
2. Website opens in your browser
3. You see sample content (James Thompson)

## Step 2: Make Key Changes (5 Minutes)

### Open in Text Editor
- Right-click `index.html`
- Select "Open with" → Notepad (Windows) or TextEdit (Mac)

### Find and Replace These Lines (Around line 36-43)
**FIND:**
```
<h1 class="hero-name">James Edward Thompson</h1>
<p class="hero-dates">January 15, 1952 — March 10, 2024</p>
<p class="hero-tagline">"Forever in our hearts"</p>
```

**REPLACE WITH:**
```
<h1 class="hero-name">Your Father's Name</h1>
<p class="hero-dates">Birth Date — Death Date</p>
<p class="hero-tagline">"Your meaningful phrase"</p>
```

### Save the file (Ctrl+S or Cmd+S)
### Refresh browser (F5) to see changes

---

## Step 3: Change the Hero Photo

**Find (around line 44):**
```html
<img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d..." 
```

**Replace with your photo URL:**
```html
<img src="https://imgur.com/abc123.jpg"
```

**Where to get a photo URL:**
1. Upload photo to https://imgur.com (free)
2. Right-click image → "Copy image link"
3. Paste link between quotes

**Save and refresh!**

---

## Step 4: Update Biography (1-2 Minutes)

**Find section starting with "Early Years" (around line 99)**

**Replace the paragraph** - make it about your father

Example template:
```
Born in [CITY] in [YEAR], [NAME] was known for [QUALITY].
Growing up, he loved [INTERESTS]. [His/Her] family was everything.
```

**Same for other sections:**
- Family Life
- Career and Achievements  
- Values and Passions

---

## Step 5: Add Family Photos to Gallery

**Open `script.js` in text editor**

**Find this section (around line 2):**
```javascript
const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo...',
        caption: 'Family trip to Colorado, 2018'
    },
```

**Replace image URLs and captions:**
```javascript
const galleryImages = [
    {
        src: 'https://imgur.com/YOUR_PHOTO_1.jpg',
        caption: 'Dad at the lake, 2019'
    },
    {
        src: 'https://imgur.com/YOUR_PHOTO_2.jpg',
        caption: 'Family reunion, 2018'
    },
];
```

**Get photo URLs** (use Imgur):
1. Go to https://imgur.com
2. Upload family photo
3. Right-click → "Copy image link"
4. Paste between the quotes

**Save and refresh!**

---

## Step 6: Add Tributes from Family

**Open `script.js`**

**Find tributes section (around line 27):**
```javascript
const tributes = [
    {
        name: 'Michael Thompson',
        relationship: 'Son',
        text: 'Dad, your wisdom...'
    },
```

**Add your family's tributes:**
```javascript
const tributes = [
    {
        name: 'Your Name',
        relationship: 'Your relationship (Son/Daughter/Wife)',
        text: 'Write a few sentences about the father. Share a memory or what he meant to you.'
    },
    {
        name: 'Family Member 2',
        relationship: 'Their relationship',
        text: 'Their tribute message...'
    },
];
```

**Save and refresh!**

---

## Step 7: Share Online

### Easy Option: Netlify Drop
1. Go to https://app.netlify.com/drop
2. Drag all 4 files onto the page:
   - index.html
   - styles.css
   - script.js
   - README.md
3. Get a free live link
4. Share with family

### Another Option: GitHub Pages
1. Create free account at https://github.com
2. Create new repository called `memorial`
3. Upload the 4 files
4. Go to Settings → Pages → Enable
5. Get live link (example: yourname.github.io/memorial)

---

## What You Now Have

✅ **Professional memorial website**
✅ **Fully responsive** (works on phone, tablet, desktop)
✅ **Photo gallery** with lightbox
✅ **Family tributes** section
✅ **Personal stories** section
✅ **Live online** for family to visit
✅ **No coding experience needed**

---

## Common Edits Reference

| What to Change | Where to Find It | How to Change |
|---|---|---|
| Father's name | index.html, line 37 | Replace name |
| Birth/death dates | index.html, line 38-39 | Replace dates |
| Hero photo | index.html, line 44 | Replace image URL |
| Biography text | index.html, lines 99-115 | Edit paragraphs |
| Gallery photos | script.js, lines 2-25 | Replace image URLs |
| Photo captions | script.js, lines 2-25 | Edit caption text |
| Family tributes | script.js, lines 27-55 | Add/edit tributes |
| Memory stories | script.js, lines 57-83 | Add/edit stories |
| Colors | styles.css, lines 6-13 | Change hex colors |
| Email address | index.html, line 341 | Replace email |

---

## Troubleshooting

**Photos not showing?**
- Verify the image URL is correct
- Try a different image

**Website looks broken?**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache

**Can't find the text to edit?**
- Use Ctrl+F (or Cmd+F) to search for specific words
- Open the file in VS Code (free download) for easier editing

**Want to undo changes?**
- Don't save the file and reload in browser
- Or download fresh copies and try again

---

## Next Steps

1. **Customize everything** using this guide
2. **Add more photos** (as many as you like)
3. **Collect tributes** from family and friends
4. **Deploy online** (Netlify Drop is easiest)
5. **Share link** with family via email or social media
6. **Keep it updated** - add new memories and tributes over time

---

## Helpful Resources

- **Upload photos**: https://imgur.com (free)
- **Deploy website**: https://app.netlify.com/drop
- **Create account**: https://github.com
- **Edit online**: https://codepen.io
- **Get help**: https://stackoverflow.com

---

## That's It! 🎉

You now have a beautiful tribute website. 

**Questions?** Check `README.md` or `CUSTOMIZATION.md`

**Ready?** Start editing and share the love! 💙
