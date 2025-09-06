import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const categories = [
  'Electronics',
  'Clothing',
  'Home & Garden',
  'Books',
  'Sports',
  'Toys',
  'Furniture',
  'Other'
];

interface CategoryFilterProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
}

export const CategoryFilter = ({ selectedCategories, onCategoryChange }: CategoryFilterProps) => {
  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const clearFilters = () => {
    onCategoryChange([]);
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Categories</h3>
        {selectedCategories.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {categories.map((category) => (
          <div
            key={category}
            className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-accent ${
              selectedCategories.includes(category) 
                ? 'bg-primary/10 border border-primary/20' 
                : 'hover:bg-muted'
            }`}
            onClick={() => toggleCategory(category)}
          >
            <span className={`text-sm ${
              selectedCategories.includes(category) 
                ? 'text-primary font-medium' 
                : 'text-foreground'
            }`}>
              {category}
            </span>
            {selectedCategories.includes(category) && (
              <Badge variant="default" className="bg-primary text-primary-foreground">
                ✓
              </Badge>
            )}
          </div>
        ))}
      </div>

      {selectedCategories.length > 0 && (
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground mb-2">Selected:</p>
          <div className="flex flex-wrap gap-1">
            {selectedCategories.map((category) => (
              <Badge 
                key={category} 
                variant="secondary"
                className="text-xs cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                onClick={() => toggleCategory(category)}
              >
                {category}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};