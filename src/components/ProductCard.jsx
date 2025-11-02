import { Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { ProductModel, Scene3D } from './Product3D'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700 hover:border-cyan-500 transition-all duration-300 group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative h-64 bg-gradient-to-br from-gray-900 to-gray-800">
          <Canvas>
            <Scene3D controls={true} cameraPosition={[0, 0, 3]}>
              <ProductModel
                type={product.modelType}
                color={product.color}
                rotate={true}
                scale={product.scale || 1}
              />
            </Scene3D>
          </Canvas>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="p-4">
          <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-cyan-400">${product.price}</span>
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all font-medium"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
