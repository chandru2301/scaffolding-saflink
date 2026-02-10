# Contact Page Configuration Notes

## 📧 Backend Email API Configuration

### Where the API is Called

The contact form submission is handled in:
- **Service**: `src/app/shared/services/contact.service.ts`
- **Method**: `submitContactForm()`
- **Current API Endpoint**: `/api/contact` (line 20)

### How to Configure the Backend Endpoint

1. **Update the API URL** in `contact.service.ts`:
   ```typescript
   private apiUrl = '/api/contact'; // Change this to your actual backend endpoint
   ```

2. **Expected Request Format**:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "phone": "+65 1234 5678",  // Optional
     "message": "Your message here"
   }
   ```

3. **Expected Response Format**:
   ```json
   {
     "success": true,
     "message": "Email sent successfully"
   }
   ```

4. **Error Response Format**:
   ```json
   {
     "success": false,
     "message": "Error message here"
   }
   ```

### Backend Implementation Notes

- The backend should handle sending the email to the configured recipient address
- **DO NOT** hardcode email credentials in the frontend
- The backend endpoint should validate the form data before sending
- Consider implementing rate limiting to prevent spam

---

## 📱 WhatsApp Number Configuration

### Where to Configure

The WhatsApp number is configured in:
- **File**: `src/app/pages/contact/contact.component.ts`
- **Property**: `whatsappNumber` (line 32)

### Current Configuration

```typescript
whatsappNumber = '+6564649020'; // Format: +65XXXXXXXX (no spaces, dashes, or parentheses)
```

### How to Change

1. Update the `whatsappNumber` property in `contact.component.ts`
2. The number should be in international format: `+[country code][number]`
3. Example formats:
   - Singapore: `+6564649020`
   - Malaysia: `+60123456789`
   - India: `+919876543210`

### WhatsApp URL Generation

The `getWhatsAppUrl()` method automatically formats the number for WhatsApp:
- Removes spaces, dashes, and parentheses
- Creates URL: `https://wa.me/[clean-number]`

---

## 📍 Address Configuration

### Where to Configure

The address is configured in:
- **File**: `src/app/pages/contact/contact.component.ts`
- **Property**: `singaporeAddress` (line 36)

### Current Configuration

```typescript
singaporeAddress = 'Singapore';
```

### How to Change

1. Update the `singaporeAddress` property in `contact.component.ts`
2. This address appears in:
   - The map section subtitle
   - The map hover overlay
   - The map iframe `data-address` attribute

### Google Maps Embed

The map uses a Google Maps embed iframe. To update the map location:

1. **Get Embed Code from Google Maps**:
   - Go to Google Maps
   - Search for your location
   - Click "Share" → "Embed a map"
   - Copy the iframe code

2. **Update in HTML**:
   - File: `src/app/pages/contact/contact.component.html`
   - Find the `<iframe>` tag in the `.map-container` section (around line 200)
   - Replace the `src` attribute with your embed URL

3. **Update Coordinates** (if using custom map):
   - The embed URL contains coordinates
   - Format: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d[lat]!2d[lng]!...`

---

## 🎨 SVG Illustration

### Where to Replace

The SVG illustration is in:
- **File**: `src/app/pages/contact/contact.component.html`
- **Section**: `.contact-illustration` (around line 60)

### How to Swap the SVG

1. **Option 1: Replace the entire SVG**:
   - Replace the `<svg>` element content with your custom SVG
   - Ensure it uses the existing CSS variables for colors:
     - `var(--color-primary-blue)`
     - `var(--color-primary-orange)`
     - `var(--color-primary-blue-light)`

2. **Option 2: Use an Image**:
   - Replace the `<svg>` with an `<img>` tag:
   ```html
   <img src="/assets/images/contact-illustration.svg" alt="Contact illustration" />
   ```

3. **Maintain Responsiveness**:
   - The SVG should be responsive (use `viewBox` and `width="100%"`)
   - Max width is constrained by CSS: `max-width: 400px`

---

## 🔧 Additional Configuration Options

### Contact Information

You can also update:
- `contactEmail`: Email address displayed in contact info
- `contactPhone`: Phone number displayed in contact info
- `officeHours`: Office hours text

All are in `contact.component.ts` (lines 33-35).

---

## ✅ Testing Checklist

- [ ] Backend API endpoint is configured and working
- [ ] WhatsApp number opens correct chat
- [ ] Map displays correct location
- [ ] Form validation works correctly
- [ ] Success/error messages display properly
- [ ] Responsive design works on mobile/tablet
- [ ] All links (email, phone) work correctly

---

## 📝 Notes

- The contact form uses Angular Reactive Forms with validation
- Form data is sent via HTTP POST to the backend
- The backend is responsible for sending the actual email
- All styling follows the existing design system (colors, fonts, spacing)
- The page is fully responsive and accessible

