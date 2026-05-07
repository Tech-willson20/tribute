// ============================================
// SAMPLE DATA
// ============================================

const galleryImages = [
    {
        src: 'img/img1.jpeg',
        caption: 'Family gathering'
    },
    {
        src: 'img/img2.jpeg',
        caption: 'Cherished moments'
    },
    {
        src: 'img/img3.jpeg',
        caption: 'Memories of Elvis'
    },
    {
        src: 'img/img4.jpeg',
        caption: 'Life moments'
    },
    {
        src: 'img/img5.jpeg',
        caption: 'Traditional celebration'
    },
    {
        src: 'img/img6.jpeg',
        caption: 'Professional portrait'
    },
    {
        src: 'img/img7.jpeg',
        caption: 'Family occasion'
    },
    {
        src: 'img/img8.jpeg',
        caption: 'Outdoor gathering'
    },
    {
        src: 'img/img9.jpeg',
        caption: 'Memorable times'
    }
];

const tributes = [
    {
        name: 'William Akwasi Afoakwa',
        relationship: 'Eldest Son',
        text: 'Dad, your wisdom and kindness shaped who I am. I\'ll treasure the countless hours we spent talking together, your laughter, and the way you always knew what to say when life got difficult. You taught me that being a man means being compassionate, honest, truthful and always putting family first. Thank you for being my hero, my mentor and my inspiration.'
    },
    {
        name: 'Micky Afoakwa',
        relationship: 'Second Son',
        text: 'Dad, you showed me what it means to live with integrity and purpose. Your steady presence, your unwavering support, and your quiet wisdom guided me through every stage of my life. You never lectured, but instead led by example—showing us daily how to work hard, help others, and love deeply. I carry your values with me every day. Your legacy lives on in all of us.'
    },
    {
        name: 'Doris Afoakwa',
        relationship: 'First Daughter',
        text: 'Dad, you were my first friend and my greatest mentor. The way you led with integrity and loved unconditionally taught me everything about being a good person. You never made me feel small or unimportant—you always listened to my dreams and supported my goals. Your strength wasn\'t just physical; it was the strength of your character, your moral compass that always pointed true. I will miss you every single day.'
    },
    {
        name: 'Richard Yaw Afoakwa',
        relationship: 'Last Born',
        text: 'I\'ll never forget those moments with you, your laughter, and the pride in your eyes when you looked at us. You showed us how to live a meaningful life—not by what you said, but by what you did. Every day, going to work with integrity. Every moment, giving your time to help others. Every gathering, making sure we were all together as a family. Rest well, Dad. You\'ve earned it. We love you.'
    },
    {
        name: 'Emma Afoakwa',
        relationship: 'Wife',
        text: 'My beloved Elvis, our journey together has been the greatest blessing of my life. Every moment with you was a gift. Your love, your strength, your devotion to our family, and the way you lived each day with purpose and integrity have shaped who I am. Thank you for being the love of my life, the father of our children, and the example of what a good man truly is. Until we meet again.'
    }
];

const memories = [
    {
        title: 'Friday Night Family Games',
        date: 'Every Friday',
        content: 'Friday nights were sacred in the Afoakwa home. Elvis would gather William, Micky, Doris, and Rich around the table for games, laughter, and friendly competition. No phones, no distractions—just family. Those moments of connection and joy became the heartbeat of their home, creating memories that would last a lifetime. He taught them that the greatest wealth was time spent together.'
    },
    {
        title: 'The Value of Truth',
        date: 'Throughout his life',
        content: 'Elvis lived by an unwavering commitment to truth. He taught his children that honesty, no matter how difficult, was the foundation of a good life. He never lied, never compromised his principles, and never tolerated dishonesty. His integrity was his legacy—a moral compass that always pointed true, showing his children the power of living authentically and truthfully.'
    },
    {
        title: 'Love for His Wife Emma',
        date: 'Since 2000',
        content: 'Elvis\'s love for his wife Emma was profound and steadfast. For over 25 years of marriage, he showed her devotion through daily acts of kindness and unwavering support. He was her partner, her protector, and her greatest admirer. Their love was the foundation upon which the entire family was built, a testament to commitment and genuine partnership. His children learned what true love looks like by watching their parents together.'
    },
    {
        title: 'Love for His Siblings',
        date: 'Lifelong',
        content: 'Elvis cherished his relationships with his brothers and sisters, born from their close-knit family in Denkyira Akropong. He remained connected to them throughout his life, celebrating their victories and supporting them through challenges. His loyalty to his siblings demonstrated the importance of family bonds that last forever. He taught his children that siblings are lifelong companions and friends.'
    },
    {
        title: 'Love and Gratitude for His Mother',
        date: 'Throughout his life',
        content: 'Elvis honored his mother with deep love and gratitude. She had raised him and his siblings with strength and wisdom, and he never forgot the sacrifices she made. He showed reverence for her legacy, visiting her, caring for her, and passing down the values she had instilled in him to his own children. His love for his mother was a reflection of the man she helped shape—compassionate, principled, and devoted to family.'
    },
    {
        title: 'Bravery in the Face of Adversity',
        date: 'Throughout his life',
        content: 'Elvis faced life\'s challenges with remarkable courage and strength. Whether navigating difficult personal decisions or standing up for what was right, he never backed down from doing the hard thing. His bravery wasn\'t about fearlessness—it was about facing his fears and moving forward anyway. He taught his children that true courage means standing firm in your convictions, even when the path is difficult. His brave spirit inspired those around him to be stronger and more resilient.'
    },
    {
        title: 'Truthfulness and Authenticity',
        date: 'His Character',
        content: 'Truthfulness was the cornerstone of Elvis\'s character. He believed that speaking the truth, no matter how uncomfortable, was a mark of respect and integrity. He never embellished stories for personal gain, never twisted facts to avoid responsibility, and never compromised honesty for convenience. His word was his bond. His children learned that authenticity is more valuable than any lie that might make life easier. His commitment to truthfulness meant people could always trust him completely—there was no hidden agenda, no ulterior motive, just genuine, honest character.'
    }
];

// ============================================
// NAVIGATION
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ============================================
// GALLERY
// ============================================

let currentImageIndex = 0;

function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    galleryImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image.src}" alt="${image.caption}" loading="lazy">
            <div class="gallery-item-overlay">
                <div class="gallery-item-overlay-icon">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
            <div class="gallery-caption">${image.caption}</div>
        `;
        
        item.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(item);
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

function updateLightbox() {
    const image = galleryImages[currentImageIndex];
    document.querySelector('.lightbox-image').src = image.src;
    document.querySelector('.lightbox-image').alt = image.caption;
    document.querySelector('.lightbox-caption').textContent = image.caption;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightbox();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
}

// Lightbox event listeners
const lightbox = document.getElementById('lightbox');
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev').addEventListener('click', prevImage);
document.querySelector('.lightbox-next').addEventListener('click', nextImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'Escape') closeLightbox();
});

// ============================================
// TRIBUTES
// ============================================

function loadTributes() {
    const tributesGrid = document.getElementById('tributesGrid');
    
    tributes.forEach(tribute => {
        const card = document.createElement('div');
        card.className = 'tribute-card fade-in';
        card.innerHTML = `
            <div class="tribute-author">${tribute.name}</div>
            <div class="tribute-relationship">${tribute.relationship}</div>
            <div class="tribute-text">"${tribute.text}"</div>
        `;
        tributesGrid.appendChild(card);
    });
}

// ============================================
// MEMORIES
// ============================================

function loadMemories() {
    const memoriesGrid = document.getElementById('memoriesGrid');
    
    memories.forEach(memory => {
        const card = document.createElement('div');
        card.className = 'memory-card fade-in';
        card.innerHTML = `
            <div class="memory-header">
                <h3 class="memory-title">${memory.title}</h3>
                <div class="memory-date">${memory.date}</div>
            </div>
            <div class="memory-body">
                <p class="memory-text">${memory.content}</p>
            </div>
        `;
        memoriesGrid.appendChild(card);
    });
}

// ============================================
// TRIBUTE FORM
// ============================================

const tributeForm = document.getElementById('tributeForm');
const formMessage = document.getElementById('formMessage');

tributeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(tributeForm);
    const newTribute = {
        name: tributeForm.children[0].value,
        relationship: tributeForm.children[1].value,
        text: tributeForm.children[2].value
    };
    
    // In a real application, you would send this to a server
    // For now, we'll add it to the page and show a success message
    
    const card = document.createElement('div');
    card.className = 'tribute-card fade-in';
    card.innerHTML = `
        <div class="tribute-author">${newTribute.name}</div>
        <div class="tribute-relationship">${newTribute.relationship}</div>
        <div class="tribute-text">"${newTribute.text}"</div>
    `;
    
    document.getElementById('tributesGrid').insertBefore(
        card,
        document.getElementById('tributesGrid').firstChild
    );
    
    // Show success message
    formMessage.textContent = 'Thank you for sharing your memory. It has been added to the tributes.';
    formMessage.classList.add('success');
    
    // Reset form
    tributeForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.classList.remove('success');
    }, 5000);
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach(el => observer.observe(el));
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down - optional: hide navbar
        // navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    loadTributes();
    loadMemories();
    initScrollAnimations();
});

// ============================================
// LAZY LOADING FOR IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// UTILITY: Print Memorial Information
// ============================================

function printTribute() {
    window.print();
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#gallery';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
document.body.insertBefore(skipLink, document.body.firstChild);

// Focus management for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});
