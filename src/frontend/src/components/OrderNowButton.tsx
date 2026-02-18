import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../siteConfig';

interface OrderNowButtonProps {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export default function OrderNowButton({ 
  variant = 'default', 
  size = 'lg',
  className = '' 
}: OrderNowButtonProps) {
  const handleOrderClick = () => {
    window.open(getWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <Button 
      onClick={handleOrderClick}
      variant={variant}
      size={size}
      className={className}
    >
      <MessageCircle className="mr-2 h-5 w-5" />
      Order Now
    </Button>
  );
}
