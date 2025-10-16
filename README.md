# ShopVerse - Complete E-commerce React App

A comprehensive e-commerce application built with React, featuring all modern e-commerce functionalities with a clean white UI design.

## 🚀 Features

### Core Features
- **Home Page** with hero carousel, featured products, and categories
- **Product Listing** with search, filters, sorting, and pagination
- **Product Details** with image gallery, reviews, and related products
- **Shopping Cart** with quantity management and coupon system
- **Multi-step Checkout** with billing/shipping forms and payment simulation
- **Payment Success** page with order confirmation

### Intermediate Features
- **User Authentication** (mock login/signup with localStorage)
- **Wishlist/Favorites** functionality
- **Product Search & Filters** by category, price, and rating
- **Responsive Design** for desktop, tablet, and mobile
- **Dark/Light Mode Toggle** with localStorage persistence

### Advanced Features
- **Admin Dashboard** for product and order management
- **Order History** for users
- **Product Reviews** system
- **Coupon/Discount System** (SAVE10, WELCOME20, SUMMER15)
- **Animations & Transitions** with custom CSS
- **Progressive Web App** (PWA) ready
- **LocalStorage Persistence** for cart, wishlist, and user data

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **React Router DOM** - Navigation and routing
- **Tailwind CSS** - Styling and responsive design
- **Context API** - State management
- **LocalStorage** - Data persistence
- **Framer Motion** - Animations (optional)

## 📦 Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🎯 Demo Credentials

### Regular User
- **Email:** user@example.com
- **Password:** password

### Admin User
- **Email:** admin@example.com
- **Password:** password

## 🛒 Available Coupon Codes

- **SAVE10** - 10% off your order
- **WELCOME20** - 20% off for new customers
- **SUMMER15** - 15% summer discount

## 📱 Key Components

### Context Providers
- `ThemeContext` - Dark/Light mode management
- `CartContext` - Shopping cart functionality
- `AuthContext` - User authentication
- `WishlistContext` - Wishlist management

### Main Pages
- `Home` - Landing page with hero and featured products
- `ProductListing` - Product catalog with filters
- `ProductDetails` - Individual product page
- `Cart` - Shopping cart management
- `Checkout` - Multi-step checkout process
- `PaymentSuccess` - Order confirmation
- `Login/Register` - Authentication pages
- `Wishlist` - Saved products
- `OrderHistory` - User's past orders
- `AdminDashboard` - Admin panel for management

### Reusable Components
- `Header` - Navigation with cart/wishlist counters
- `ProductCard` - Product display component
- `Toast` - Notification system

## 🎨 Design Features

- **Clean White UI** with dark mode support
- **Smooth Animations** for better UX
- **Responsive Grid Layouts**
- **Interactive Elements** with hover effects
- **Loading States** and error handling
- **Accessibility** considerations

## 📊 Admin Features

- **Product Management** - Add, edit, delete products
- **Order Management** - Update order status
- **Analytics Dashboard** - Sales and inventory overview
- **User Management** - View customer orders

## 🔧 Customization

### Adding New Products
Use the Admin Dashboard or modify `src/data/products.js`

### Adding New Categories
Update the categories array in `src/data/products.js`

### Modifying Styles
Edit Tailwind classes or add custom CSS in `src/App.css`

### Adding New Features
Extend the existing context providers or create new ones

## 📱 PWA Features

- **Installable** on desktop and mobile
- **Offline Ready** (basic caching)
- **App-like Experience**

## 🚀 Deployment

The app is ready for deployment to:
- **Netlify**
- **Vercel**
- **GitHub Pages**
- **AWS S3 + CloudFront**

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using React and Tailwind CSS**
