import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { ProductModel, Scene3D } from '../components/Product3D'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { motion } from 'framer-motion'

const Home = () => {
  const featuredProducts = products.slice(0, 6)

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Scene */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas>
            <Scene3D controls={false}>
              <ProductModel type="box" color="#0ea5e9" position={[-2, 0, 0]} />
              <ProductModel type="sphere" color="#10b981" position={[0, 0, 0]} />
              <ProductModel type="torus" color="#f59e0b" position={[2, 0, 0]} />
              <ProductModel type="cylinder" color="#8b5cf6" position={[-1, 1.5, 0]} />
              <ProductModel type="box" color="#ec4899" position={[1, -1.5, 0]} />
            </Scene3D>
          </Canvas>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold text-white mb-4"
          >
            Welcome to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              3D Store
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Experience products in stunning 3D
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/products"
              className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all transform hover:scale-105"
            >
              Explore Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-12"
        >
          Featured Products
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
