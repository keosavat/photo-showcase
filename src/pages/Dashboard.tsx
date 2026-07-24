import React from 'react';
import { TemplateList } from '@/features/templates/TemplateList';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-display font-bold text-foreground">ຄົ້ນຫາແມ່ແບບ</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          ເລືອກແມ່ແບບລະດັບພຣີມຽມເພື່ອເລີ່ມຕົ້ນການອອກແບບຂອງທ່ານ.
        </p>
      </div>

      <div className="bg-gradient-to-r from-primary-navy/10 to-accent-royal/10 dark:from-primary-champagne/10 dark:to-accent-gold/10 rounded-2xl p-8 border border-border/50">
         <h2 className="text-2xl font-semibold mb-2">ຄໍເລັກຊັນແນະນຳ</h2>
         <p className="text-muted-foreground mb-6">ສຳຫຼວດຊຸດແມ່ແບບອົງກອນລະດັບຫຼູຫຼາ.</p>
         <TemplateList />
      </div>
    </div>
  );
};
