# AI Coding Instructions for Passionis Marketing

## Project Overview
A modern marketing website for Passionis with RTL (right-to-left) Arabic support and dark mode functionality. Single-page HTML/CSS/JavaScript application with responsive design and comprehensive contact/email capabilities for lead generation.

## Architecture & Key Patterns

### Structure
- **Single HTML file** (\index.html\) with embedded CSS and JavaScript
- **No build system**  direct browser execution
- **No dependencies**  uses CDN for fonts (Google Fonts, Font Awesome) and basic vanilla JavaScript
- **Bilingual Support**: Full Arabic/English UI with language toggle via localStorage

### Design System
- **CSS Variables** in \:root\ and \[data-theme="dark"]\ for theming (light/dark mode):
  - \--bg\, \--text\, \--muted\, \--border\, \--shadow\, \--brand\ (#ff751f - orange)
- **RTL Support**: \<html lang="ar" dir="rtl">\ with flexbox layouts using \lex-direction: row-reverse\ where appropriate
- **Responsive**: Mobile-first approach with media queries (breakpoints around 768px)

### Key Features
- **Dark Mode Toggle**: Managed by \[data-theme="dark"]\ attribute on HTML element, persisted via localStorage
- **Language Toggle**: \.nav-en\ / \.nav-ar\ classes control visibility per language, stored in localStorage as \currentLang\
- **Tajawal Font**: Arabic-optimized typeface from Google Fonts for all text
- **Header Navigation**: Fixed positioning with RTL-aware menu, smooth scroll to sections
- **Contact/Email System**: Multiple contact methods (form, email, WhatsApp, phone)
- **Interactive Elements**: Font Awesome icons for visual polish

## Contact & Email System (NEW)

### Email Integration Points
The website now supports multiple contact methods with a focus on email:

1. **Contact Form** (\#contact-form\)
   - Fields: name, email, phone (optional), service dropdown, message
   - Form validation via HTML5 \equired\ attributes
   - Bilingual labels (English/Arabic)
   - Service categories: Social Media, Website, Google Ads, Video, Design, Other

2. **Direct Email Links**
   - CTA Section: Red "Email" button with icon  \mailto:1passionis.1@gmail.com\
   - Footer: "Send Email" / "أرسل بريد" with envelope-open icon
   - Pre-filled subject/body for better UX

3. **Additional Contact Methods**
   - WhatsApp: \https://wa.me/201016022870\
   - Phone: \	el:+201016022870\
   - All with smooth hover animations and icons

### Form Submission Handler
Form submissions include: name, email, phone, service, message, timestamp, language.

**To Enable Real Email:**
1. Sign up at https://formspree.io
2. Create a form and get your endpoint ID
3. Replace \YOUR_FORM_ID\ in the form handler JavaScript
4. Emails will be sent to your configured address

## Development Workflow

### Local Development
- Open \index.html\ directly in browser (no server needed)
- Use browser DevTools for CSS/DOM inspection and JavaScript debugging
- Check **Responsive Design Mode** (F12  toggle device toolbar) for mobile testing
- Test language switching: Click language toggle button (English / العربية)
- Test dark mode: Click moon/sun icon
- Test form: Fill and submit contact form (shows alert until Formspree configured)

### Common Tasks
- **Update email address**: Search \1passionis.1@gmail.com\ - update in CTA, footer, and form handler
- **Add form field**: Add \<div class="form-group">\ in form, update handler JavaScript
- **Change CTA color**: Modify hex color in button style (currently #EA4335 for email)
- **Test form**: Use browser console to inspect form data

## Project Conventions

### CSS Patterns
- **Flexbox preferred** for RTL compatibility
- **Responsive values**: \max-width: 1200px\ with \margin: 0 auto\
- **Color consistency**: Use CSS variables (\ar(--brand)\, \ar(--text)\)
- **Transitions**: Smooth 0.35s ease standard throughout
- **Form focus**: \ox-shadow: 0 0 0 3px rgba(255, 117, 31, 0.1)\

### HTML Conventions
- Arabic/English: \<html lang="ar" dir="rtl">\ for Arabic
- Bilingual pattern:
  \\\html
  <h2 class="nav-en">Contact Us</h2>
  <h2 class="nav-ar">تواصل معنا</h2>
  \\\
- Form fields always include \equired\ attribute where mandatory
- Email links use \mailto:\ with pre-filled parameters

### JavaScript Patterns
- **No frameworks**  vanilla JavaScript only
- **Language handling**: Toggle \.nav-en\/\.nav-ar\ based on \currentLang\
- **Event listeners**: Use \querySelector\, \ddEventListener\
- **Theme**: Toggle \[data-theme="dark"]\ on HTML element

## Integration Points
- **Google Fonts**: Tajawal via CDN
- **Font Awesome**: v6.0.0 from cdnjs
- **Formspree** (optional): Email form submission service
- **Schema.org**: Organization JSON-LD in head

## Deployment
- No build needed  commit \index.html\ as-is
- Host on static server (GitHub Pages, Netlify, etc.)
- For email: Configure Formspree endpoint ID or deploy backend service
