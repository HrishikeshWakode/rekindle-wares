import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '@/hooks/useProducts';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      navigate('/auth');
      return;
    }

    setIsAddingToCart(true);
    await addToCart(product.id);
    setIsAddingToCart(false);
  };

  const handleViewProduct = () => {
    navigate(`/product/${product.id}`);
  };

  const categoryColors: Record<string, string> = {
    'Electronics': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    'Clothing': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
    'Home & Garden': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
    'Books': 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400',
    'Sports': 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
    'Toys': 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400',
    'Furniture': 'bg-brown-100 text-brown-800 dark:bg-brown-900/20 dark:text-brown-400',
    'Other': 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
  };

  return (
    <Card className="group cursor-pointer hover:shadow-card hover:scale-[1.02] transition-all duration-300 border-border/50 overflow-hidden">
      <div className="relative" onClick={handleViewProduct}>
        <div className="aspect-square bg-muted flex items-center justify-center relative overflow-hidden">
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/placeholder.svg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <Badge 
            className={`absolute top-2 left-2 ${categoryColors[product.category] || categoryColors['Other']}`}
            variant="secondary"
          >
            {product.category}
          </Badge>

          {/* Price Badge */}
          <div className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm rounded-lg px-2 py-1">
            <span className="text-lg font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <CardContent className="p-4" onClick={handleViewProduct}>
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          {product.seller && (
            <p className="text-xs text-muted-foreground">
              by {product.seller.username}
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={handleViewProduct}
        >
          <Eye className="h-4 w-4 mr-2" />
          View
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-gradient-to-r from-primary to-primary-glow hover:shadow-eco transition-all duration-300"
          onClick={handleAddToCart}
          disabled={isAddingToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isAddingToCart ? 'Adding...' : 'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  );
};