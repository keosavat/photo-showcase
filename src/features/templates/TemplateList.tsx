import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart } from 'lucide-react';
import { useModule } from '@/store/moduleContext';
import type { Template } from '@/types';

// Re-export for backward compatibility with any existing imports.
export type { Template };

export const TemplateList: React.FC = () => {
  const { templates, categories } = useModule();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const allCategories = ['All', ...categories];
  const filteredTemplates =
    activeCategory === 'All' ? templates : templates.filter((t) => t.category === activeCategory);

  if (!templates.length) {
    return (
      <div className="py-10 text-center text-muted-foreground">
        ຍັງບໍ່ມີແມ່ແບບ / No templates available.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {allCategories.map((cat) => (
          <Badge
            key={cat}
            variant={activeCategory === cat ? 'default' : 'secondary'}
            className="cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <Card
            key={template.id}
            className="group relative overflow-hidden rounded-xl border-border/50 bg-surface cursor-pointer hover:shadow-float hover:-translate-y-1 transition-all duration-300"
          >
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40">
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground truncate">{template.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{template.category}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
