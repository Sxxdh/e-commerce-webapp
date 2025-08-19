# StyleHub - Modern E-Commerce Platform

A comprehensive, full-stack e-commerce platform for clothing brands featuring a stunning dark purple theme, smooth animations, user authentication, product management, payment integration, and a robust backend database system.

## 🌟 Features

### Frontend Features
- **Dark Purple Theme**: Elegant dark purple color scheme with gradient effects
- **Responsive Design**: Fully responsive across all devices and screen sizes
- **Smooth Animations**: Extensive CSS animations and transitions
- **Interactive UI**: Hover effects, loading animations, and micro-interactions
- **Product Management**: Dynamic product display with filtering and search
- **Shopping Cart**: Real-time cart management with quantity controls
- **User Authentication**: Login/Register system with JWT tokens
- **Wishlist**: Save favorite products for later
- **Checkout Process**: Multi-step checkout with payment integration

### Backend Features
- **Node.js & Express**: Robust server-side framework
- **MongoDB Database**: Scalable NoSQL database for all data
- **JWT Authentication**: Secure user authentication system
- **Stripe Payment Integration**: Secure payment processing
- **Product Management API**: CRUD operations for products
- **Order Management**: Complete order lifecycle management
- **Activity Logging**: Track all user activities and system events
- **Admin Dashboard**: Analytics and management tools
- **Security Features**: Password hashing, rate limiting, CORS

### Database Schema
- **Users**: User accounts with authentication
- **Products**: Product catalog with categories
- **Orders**: Order management and tracking
- **Activities**: System activity logging

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/stylehub-ecommerce.git
   cd stylehub-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/stylehub_ecommerce
   JWT_SECRET=your-super-secret-jwt-key
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
ecommerce-platform/
├── index.html              # Main HTML file
├── styles.css              # CSS styles and animations
├── script.js               # Frontend JavaScript
├── server.js               # Backend server (Node.js/Express)
├── package.json            # Dependencies and scripts
├── README.md              # Project documentation
└── .env                   # Environment variables (create this)
```

## 🎨 Design Features

### Color Palette
- **Primary Purple**: `#8b5cf6` (Violet-500)
- **Secondary Purple**: `#a855f7` (Violet-600)
- **Background Dark**: `#1a0b2e` (Deep Purple)
- **Background Light**: `#2d1b4e` (Medium Purple)
- **Accent**: `#c4b5fd` (Violet-200)

### Animations
- **Loading Screen**: Spinning loader with fade effects
- **Hover Effects**: Scale, translate, and glow animations
- **Page Transitions**: Smooth scroll and fade animations
- **Cart Interactions**: Slide-in sidebar with smooth transitions
- **Product Cards**: Hover lift effects with shadow animations
- **Countdown Timer**: Real-time sale countdown animation

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get specific product
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get specific order

### Payments
- `POST /api/payment/create-payment-intent` - Create Stripe payment intent

### Analytics (Admin)
- `GET /api/admin/analytics` - Get dashboard analytics
- `GET /api/admin/activities` - Get activity logs

## 💳 Payment Integration

The platform integrates with Stripe for secure payment processing:

1. **Setup Stripe Account**: Create a Stripe account and get API keys
2. **Configure Keys**: Add your Stripe keys to the `.env` file
3. **Test Payments**: Use Stripe test cards for development
4. **Production**: Switch to live keys for production

### Test Card Numbers
- **Visa**: 4242 4242 4242 4242
- **Mastercard**: 5555 5555 5555 4444
- **Declined**: 4000 0000 0000 0002

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  price: Number,
  originalPrice: Number,
  image: String,
  rating: Number,
  reviews: Number,
  isNew: Boolean,
  isSale: Boolean,
  discount: Number,
  description: String,
  sizes: [String],
  colors: [String],
  stock: Number,
  createdAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: Number,
  shipping: Number,
  tax: Number,
  grandTotal: Number,
  status: String,
  shippingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  paymentMethod: String,
  paymentStatus: String,
  createdAt: Date
}
```

### Activities Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  action: String,
  details: Mixed,
  timestamp: Date
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Tokens**: Secure authentication with token expiration
- **CORS Protection**: Cross-origin resource sharing configuration
- **Rate Limiting**: Prevent abuse with request rate limiting
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Protection**: MongoDB prevents injection attacks

## 📱 Responsive Design

The platform is fully responsive with breakpoints:
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🎯 Performance Optimizations

- **Image Optimization**: Compressed product images
- **CSS Minification**: Optimized stylesheets
- **JavaScript Bundling**: Efficient script loading
- **Database Indexing**: Optimized MongoDB queries
- **Caching**: Browser and server-side caching
- **CDN Ready**: Static assets optimized for CDN

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. **Set up environment variables**
2. **Install dependencies**: `npm install --production`
3. **Start server**: `npm start`
4. **Use PM2 for process management**:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "stylehub"
   ```

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Product browsing and filtering
- [ ] Shopping cart functionality
- [ ] Checkout process
- [ ] Payment integration
- [ ] Admin product management
- [ ] Responsive design on all devices
- [ ] Animation performance

## 📊 Analytics & Monitoring

The platform includes comprehensive analytics:
- **User Activity Tracking**: Monitor user interactions
- **Sales Analytics**: Revenue and order tracking
- **Product Performance**: Best-selling items
- **System Health**: Error logging and monitoring

## 🔧 Customization

### Adding New Categories
1. Update the category filter in `index.html`
2. Add category-specific styling in `styles.css`
3. Update the product schema if needed

### Modifying Theme Colors
Update CSS variables in `styles.css`:
```css
:root {
  --primary-color: #8b5cf6;
  --secondary-color: #a855f7;
  --background-dark: #1a0b2e;
  --background-light: #2d1b4e;
}
```

### Adding New Animations
Create new keyframes in `styles.css`:
```css
@keyframes yourAnimation {
  0% { /* initial state */ }
  100% { /* final state */ }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Contact: support@stylehub.com
- Documentation: [Wiki](https://github.com/your-username/stylehub-ecommerce/wiki)

## 🙏 Acknowledgments

- **Font Awesome**: Icons
- **Google Fonts**: Typography
- **Stripe**: Payment processing
- **MongoDB**: Database
- **Express.js**: Web framework

---

**StyleHub** - Where Fashion Meets Technology ✨ 