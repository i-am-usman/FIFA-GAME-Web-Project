# FIFA 23 - EA SPORTS Website Project

A modern, responsive website showcasing FIFA 23 game features, Ultimate Team heroes, and purchasing options. Built with clean, maintainable code following best practices.

## 📁 Project Structure

```
fifa-project/
├── index.html              # Main landing page (entry point)
├── css/                    # Stylesheets directory
│   ├── main.css           # Main page styles
│   ├── login.css          # Login page styles
│   └── buypage.css        # Buy page styles
├── js/                     # JavaScript files
│   ├── main.js            # Main page functionality
│   └── login.js           # Login page functionality
├── pages/                  # HTML pages
│   ├── login.html         # User authentication page
│   ├── buy.html           # Game purchase page
│   └── details.html       # Ultimate Team heroes details
├── assets/                 # Static assets
│   ├── icons/             # Image icons and graphics
│   ├── videos/            # Background and promotional videos
│   └── images/            # Additional images
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs as static HTML files

### Installation

1. **Clone or Download** the project to your local machine

2. **Open the project:**
   - Double-click `index.html` to open in your default browser
   - OR right-click `index.html` → Open with → Your preferred browser

3. **For local development server (optional):**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   ```
   Then navigate to `http://localhost:8000`

## 📄 Pages Overview

### 1. **Home Page** (`index.html`)
- Hero section with Women's World Cup feature
- FUT Heroes showcase
- Game modes gallery
- HyperMotion technology section
- Ultimate Team features
- Stadium authenticity
- Footer with navigation and social links

### 2. **Login Page** (`pages/login.html`)
- Video background with sound toggle
- Email/ID and password inputs
- Password visibility toggle
- Responsive design
- Links to main page after authentication

### 3. **Buy Page** (`pages/buy.html`)
- Game editions comparison
- Video trailer showcase
- Pricing information
- Platform availability
- System requirements
- Key features overview
- Social media integration

### 4. **Details Page** (`pages/details.html`)
- Ultimate Team Heroes profiles
- Player card displays
- Hero biographies
- Animated scroll effects

## 🎨 Features

### Design Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-triggered animations using Intersection Observer
- **Video Backgrounds**: Immersive video backgrounds on login page
- **Interactive Elements**: Hover effects, transitions, and button interactions

### Technical Features
- **Modular CSS**: Separated stylesheets for each page
- **External JavaScript**: Clean separation of concerns
- **Semantic HTML**: Proper HTML5 structure
- **Accessibility**: ARIA labels and semantic tags
- **Performance**: Optimized assets and lazy loading

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox, animations, and media queries
- **JavaScript (ES6+)**: Interactive functionality
- **Google Fonts**: Typography (Bebas Neue, New Amsterdam)
- **External APIs**: YouTube embeds, EA Sports content

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ Internet Explorer 11 (limited support)

## 🎯 Key Components

### Navigation
- Fixed header with responsive menu
- Mobile slide-out navigation
- Quick access to all major sections

### Hero Sections
- Full-width banner images
- Overlay text with call-to-action buttons
- Auto-playing background videos

### Content Sections
- Grid layouts for game modes
- Card-based layouts for features
- Responsive image galleries

### Footer
- Multi-column layout
- Social media links
- Language selector
- Legal and privacy links

## 🔧 Customization

### Changing Colors
Edit the CSS files in the `css/` directory:
```css
/* In css/main.css */
:root {
    --primary-color: #BC9E5F;
    --secondary-color: #000000;
    --accent-color: #00adee;
}
```

### Adding New Pages
1. Create new HTML file in `pages/` directory
2. Link appropriate CSS file: `<link rel="stylesheet" href="../css/your-style.css">`
3. Add navigation links in header sections

### Modifying Content
- Images: Replace URLs in HTML or add to `assets/` directory
- Text: Edit directly in HTML files
- Styles: Modify CSS files in `css/` directory

## 📊 File Sizes

- **HTML Files**: ~5-15 KB each
- **CSS Files**: ~8-12 KB each  
- **JS Files**: ~1-2 KB each
- **Total Project Size**: ~20 MB (including video assets)

## 🐛 Known Issues

- Marquee tag is deprecated but used for visual effect (can be replaced with CSS animation)
- Some images are externally hosted (EA Sports CDN)
- Video files are large and may affect loading time

## 🔄 Updates & Maintenance

### To Update Content:
1. Edit HTML files for text changes
2. Update CSS for styling changes  
3. Replace image URLs or files in assets folder
4. Test across different browsers and devices

### Regular Maintenance:
- Check external image URLs periodically
- Update copyright year in footer
- Review and update system requirements
- Test video playback on different browsers

## 📞 Support & Contact

For issues or questions:
- Check browser console for errors
- Verify file paths are correct
- Ensure all assets are properly linked

## 📝 License

This is an educational/portfolio project. All FIFA and EA Sports trademarks and content belong to Electronic Arts Inc.

## 🎓 Learning Resources

This project demonstrates:
- HTML5 semantic structure
- CSS3 modern layouts (Flexbox, Grid)
- JavaScript DOM manipulation
- Responsive web design principles
- Component-based architecture
- Web accessibility basics

## 🚀 Future Enhancements

Potential improvements:
- [ ] Add shopping cart functionality
- [ ] Implement user authentication system
- [ ] Add database integration
- [ ] Create admin panel for content management
- [ ] Optimize images and videos
- [ ] Add progressive web app (PWA) features
- [ ] Implement lazy loading for images
- [ ] Add unit tests for JavaScript functions

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Created By**: FIFA Project Team
