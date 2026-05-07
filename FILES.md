# File Structure & Documentation

## Website Files

```
elvis/
├── index.html           [Main website - open this in browser]
├── styles.css           [All styling and responsive design]
├── script.js            [Interactivity and functionality]
├── README.md            [Full documentation and features]
├── QUICKSTART.md        [5-minute setup guide]
├── CUSTOMIZATION.md     [Detailed customization reference]
└── FILES.md             [This file]
```

---

## File Descriptions

### 📄 index.html (Main Website File)
**Size:** ~12 KB  
**Purpose:** The main website structure  

**What it contains:**
- Hero section with photo and dates
- Navigation menu
- Biography with timeline
- Photo gallery
- Tributes section with form
- Memory/stories section
- Footer

**Key sections to customize:**
- Lines 36-43: Hero name, dates, tagline
- Lines 44: Hero image
- Lines 96-130: Biography content
- Lines 133-160: Timeline milestones

**To edit:**
1. Open in text editor (Notepad, VS Code, etc.)
2. Find the section you want to change
3. Make your changes
4. Save (Ctrl+S)
5. Refresh browser

---

### 🎨 styles.css (Styling & Design)
**Size:** ~25 KB  
**Purpose:** All visual styling and responsive design  

**What it contains:**
- Color variables and theme
- Typography and fonts
- Responsive breakpoints
- Animations and transitions
- Mobile-first responsive design
- Accessibility features

**Key sections:**
- Lines 1-13: Color scheme (edit for different look)
- Lines 600-650: Responsive design (media queries)
- Lines 650+: Mobile optimization

**To customize:**
1. Open in text editor
2. Edit color values (hex codes like #6b8e99)
3. Adjust spacing or fonts
4. Save and refresh

**Color variables to customize:**
```css
--primary-color: #6b8e99;      /* Main color - buttons, accents */
--accent-color: #d4a574;       /* Secondary color - highlights */
--text-dark: #2c3e50;          /* Main text color */
--text-light: #6c757d;         /* Secondary text color */
```

---

### ⚙️ script.js (Interactivity & Features)
**Size:** ~15 KB  
**Purpose:** All JavaScript functionality  

**What it handles:**
- Mobile hamburger menu
- Photo gallery and lightbox
- Image navigation (arrows, keyboard)
- Tribute form submission
- Animations on scroll
- Smooth scrolling navigation
- Keyboard accessibility

**Key data sections:**
- Lines 2-25: Gallery images
- Lines 27-55: Family tributes
- Lines 57-83: Memory stories

**To customize:**
1. Add/remove images from `galleryImages` array
2. Add/remove tributes from `tributes` array
3. Add/remove memories from `memories` array
4. Each item follows a simple structure:
   ```javascript
   {
       name: 'Person Name',           // Required
       relationship: 'Their role',    // Required
       text: 'Their message/story'    // Required
   }
   ```

**Never change:**
- Function names
- Event listeners
- Initialization code (bottom section)

---

### 📖 README.md (Full Documentation)
**Size:** ~8 KB  
**Purpose:** Complete feature guide and usage instructions  

**Contains:**
- Feature overview
- Getting started instructions
- Customization guide
- Deployment options
- Image guidelines
- Accessibility features
- Performance tips
- Troubleshooting

**Read this for:** Understanding all features and deployment options

---

### ⚡ QUICKSTART.md (5-Minute Setup)
**Size:** ~3 KB  
**Purpose:** Quick reference for immediate customization  

**Contains:**
- Step-by-step quick setup
- Common edits reference table
- Image upload instructions
- Simple troubleshooting

**Read this for:** Getting started fast

---

### 🔧 CUSTOMIZATION.md (Detailed Reference)
**Size:** ~7 KB  
**Purpose:** Detailed code examples for each section  

**Contains:**
- Hero section changes with examples
- Biography customization templates
- Timeline milestone examples
- Gallery image instructions
- Tribute examples
- Memory story examples
- Color scheme options

**Read this for:** Step-by-step customization with examples

---

### 📋 FILES.md (This File)
**Purpose:** Overview of all files and their purposes  

---

## Quick Edit Guide

### To Change Text Content
1. Open `index.html` in text editor
2. Find the text you want to change
3. Replace it
4. Save (Ctrl+S)
5. Refresh browser (F5)

### To Change Photos
1. Get a photo URL (upload to imgur.com, dropbox, etc.)
2. Open `index.html` or `script.js`
3. Find the `src="..."` or URL field
4. Replace with new URL
5. Save and refresh

### To Add Tributes
1. Open `script.js`
2. Find `const tributes = [...]` section
3. Add new tribute object:
   ```javascript
   {
       name: 'Family Member',
       relationship: 'Son/Daughter/etc',
       text: 'Their tribute message'
   },
   ```
4. Save and refresh

### To Change Colors
1. Open `styles.css`
2. Find `:root { ... }` section at top
3. Change hex color values
4. Save and refresh

---

## File Editing Tips

### Use a Good Text Editor
**Free Options:**
- VS Code (best, includes preview)
- Sublime Text
- Atom
- Notepad++ (Windows)
- TextMate (Mac)

**NOT Recommended:**
- Microsoft Word (adds formatting)
- Pages or Google Docs (adds formatting)
- Regular Notepad (limited features)

### Backup Your Files
Before major changes:
1. Copy all files to a backup folder
2. Make changes to originals
3. If something breaks, copy backup back

### Test Changes
After editing:
1. Save the file
2. Refresh browser (F5)
3. Check on mobile size too

---

## Important Notes

### Files Must Be in Same Folder
```
index.html needs to be with:
├── styles.css     ← Same folder
├── script.js      ← Same folder
└── README.md      ← Documentation only
```

If you move files to different folders, update the links in `index.html`:
```html
<!-- Currently: -->
<link rel="stylesheet" href="styles.css">
<script src="script.js"></script>

<!-- If styles.css in folder 'css': -->
<link rel="stylesheet" href="css/styles.css">

<!-- If script.js in folder 'js': -->
<script src="js/script.js"></script>
```

### Character Encoding
All files use UTF-8 encoding (standard for web).  
If using old text editor, save as UTF-8.

### Line Endings
Use LF (Unix) line endings for best compatibility:
- Windows: Use VS Code, configure to LF
- Mac: Default is LF
- Linux: Default is LF

---

## Deployment File Checklist

When uploading to web hosting, include:
- ✅ index.html
- ✅ styles.css
- ✅ script.js

Optional:
- README.md (for documentation)
- QUICKSTART.md (for quick reference)
- CUSTOMIZATION.md (for detailed guide)
- FILES.md (this file, for reference)

---

## Troubleshooting by File

### Website looks broken?
Check:
- [ ] `styles.css` exists and is in same folder
- [ ] `script.js` exists and is in same folder
- [ ] No typos in file references
- [ ] Hard refresh (Ctrl+Shift+R)

### Images not showing?
Check:
- [ ] Image URL in `index.html` or `script.js` is correct
- [ ] Image URL is publicly accessible
- [ ] Image file exists at that URL
- [ ] No spaces in URL

### Tributes form not working?
Check:
- [ ] `script.js` is loaded
- [ ] No JavaScript errors in console
- [ ] Form IDs match in `index.html` and `script.js`

### Mobile menu not showing?
Check:
- [ ] `script.js` is loaded
- [ ] CSS for hamburger menu in `styles.css`
- [ ] JavaScript hamburger code in `script.js`

---

## Version Control (Optional)

To track changes with Git:
```bash
git init
git add .
git commit -m "Initial tribute website"
```

This helps if you want to:
- See what changed
- Revert changes
- Share on GitHub

---

## Performance Notes

### Current Sizes
- index.html: ~12 KB
- styles.css: ~25 KB
- script.js: ~15 KB
- **Total: ~52 KB** (before images)

### Image Optimization
Optimize images before adding:
- Use compression (TinyPNG, Squoosh)
- Resize to needed dimensions
- Keep under 200KB per image

### Loading Time
- No external dependencies (except Font Awesome icons)
- Fast load: ~1-2 seconds on average connection
- Lazy loading for images

---

## Accessibility

The website includes:
- Semantic HTML5
- ARIA labels
- Keyboard navigation
- Focus indicators
- High contrast support
- Mobile responsive
- Reduced motion support

Nothing to configure—it's built in!

---

## Browser Support

Works on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ❌ Internet Explorer (too old)

---

## License & Attribution

Free to use and modify for personal memorial purposes.

Font Awesome icons included (free license).

---

## Questions?

1. Check `README.md` for full documentation
2. Check `QUICKSTART.md` for 5-minute setup
3. Check `CUSTOMIZATION.md` for detailed examples
4. Search online for specific HTML/CSS/JavaScript questions

---

**Last Updated:** 2024
**Version:** 1.0
**Status:** Complete and Production-Ready
