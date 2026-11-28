import React from 'react';
import { 
  Globe, 
  Smartphone, 
  Bot, 
  Blocks, 
  Cpu, 
  MessageSquareCheck,
  FolderTree,
  PackageCheck,
  ShoppingCart,
  CreditCard,
  Share2,
  Zap,
  ClockAlert,
  BarChart3,
  Atom,
  Code2,
  Flame,
  Server,
  Terminal,
  Coffee,
  Diamond,
  CheckCircle2,
  LucideProps
} from 'lucide-react';

interface IconRendererProps extends LucideProps {
  name: string;
}

export const IconRenderer: React.FC<IconRendererProps> = ({ name, ...props }) => {
  switch (name) {
    case 'Globe':
      return <Globe {...props} />;
    case 'Smartphone':
      return <Smartphone {...props} />;
    case 'Bot':
      return <Bot {...props} />;
    case 'Blocks':
      return <Blocks {...props} />;
    case 'Cpu':
      return <Cpu {...props} />;
    case 'MessageSquareCheck':
      return <MessageSquareCheck {...props} />;
    case 'FolderTree':
      return <FolderTree {...props} />;
    case 'PackageCheck':
      return <PackageCheck {...props} />;
    case 'ShoppingCart':
      return <ShoppingCart {...props} />;
    case 'CreditCard':
      return <CreditCard {...props} />;
    case 'Share2':
      return <Share2 {...props} />;
    case 'Zap':
      return <Zap {...props} />;
    case 'ClockAlert':
      return <ClockAlert {...props} />;
    case 'BarChart3':
      return <BarChart3 {...props} />;
    case 'Atom':
      return <Atom {...props} />;
    case 'Code2':
      return <Code2 {...props} />;
    case 'Flame':
      return <Flame {...props} />;
    case 'Server':
      return <Server {...props} />;
    case 'Terminal':
      return <Terminal {...props} />;
    case 'Coffee':
      return <Coffee {...props} />;
    case 'Diamond':
      return <Diamond {...props} />;
    case 'CheckCircle2':
      return <CheckCircle2 {...props} />;
    default:
      return <Cpu {...props} />;
  }
};

