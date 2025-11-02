import { useParams, useNavigate } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { ProductModel, Scene3D } from '../components/Product3D'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const product = products.find((p) => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Product Not Found</h1>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
        >
          Back to Products
        </button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
      >
        {/* 3D Model View */}
        <div className="relative h-[500px] bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg overflow-hidden border border-gray-700">
          <Canvas>
            <Scene3D controls={true} cameraPosition={[0, 0, 4]}>
              <ProductModel
                type={product.modelType}
                color={product.color}
                rotate={true}
                scale={product.scale || 1}
              />
            </Scene3D>
          </Canvas>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-cyan-400 mb-6">${product.price}</p>
            <p className="text-gray-300 text-lg leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-gray-400">Category: </span>
              <span className="text-white capitalize">{product.category}</span>
            </div>
            <div>
              <span className="text-gray-400">Model Type: </span>
              <span className="text-white capitalize">{product.modelType}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="flex-1 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all"
            >
              Add to Cart
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/products')}
              className="flex-1 px-8 py-4 bg-gray-700 text-white rounded-lg text-lg font-semibold hover:bg-gray-600 transition-all"
            >
              Continue Shopping
            </motion.button>
          </div>

          <div className="pt-6 border-t border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-4">Features</h3>
            <ul className="space-y-2 text-gray-300">
              <li>✓ 3D Interactive Model</li>
              <li>✓ Premium Quality Materials</li>
              <li>✓ Free Shipping Available</li>
              <li>✓ 30-Day Money Back Guarantee</li>
              <li>✓ Secure Payment Options</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ProductDetail
