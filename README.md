# 3D E-Commerce Website

A modern, responsive e-commerce website featuring stunning 3D animations and interactive product models built with React, Three.js, and Stripe payment integration.

## Features

- 🎨 **3D Animated Products** - Interactive 3D models that users can rotate and explore
- 🛒 **Shopping Cart** - Full cart functionality with quantity management
- 💳 **Payment Integration** - Stripe payment processing (demo mode)
- 📱 **Fully Responsive** - Works beautifully on all devices
- ✨ **Smooth Animations** - Framer Motion for engaging UI animations
- 🎯 **Product Catalog** - Browse through multiple product categories
- 🔍 **Search & Filter** - Find products quickly with search functionality

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Three.js / React Three Fiber** - 3D graphics
- **React Router** - Navigation
- **Stripe** - Payment processing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional for demo):
```
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key_here
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   └── Product3D.jsx
├── context/         # React Context
│   └── CartContext.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   └── Checkout.jsx
├── data/            # Static data
│   └── products.js
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Features in Detail

### 3D Product Models
- Interactive 3D models that rotate and animate
- Multiple model types (Box, Sphere, Torus, Cylinder)
- Customizable colors and sizes
- Orbit controls for user interaction

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent storage (localStorage)
- Real-time price calculation

### Payment
- Stripe Elements integration
- Secure payment processing
- Order summary
- Payment confirmation

## Customization

### Adding Products
Edit `src/data/products.js` to add more products:

```javascript
{
  id: 13,
  name: 'New Product',
  description: 'Product description',
  price: 199.99,
  modelType: 'box', // box, sphere, torus, or cylinder
  color: '#0ea5e9',
  scale: 0.8,
  category: 'electronics',
}
```

### 3D Models
Customize 3D models in `src/components/Product3D.jsx`:
- Add new model types
- Adjust animations
- Change lighting and environment

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## License

MIT License - feel free to use this project for your own purposes!

## Notes

- The Stripe integration is in demo mode. For production, you'll need to:
  1. Set up a Stripe account
  2. Create a backend API to handle payment intents
  3. Add your Stripe publishable key to `.env`
  4. Implement proper payment processing

- The 3D models are procedurally generated shapes. To use custom 3D models (GLB/GLTF files), you can use the `useGLTF` hook from `@react-three/drei`.
