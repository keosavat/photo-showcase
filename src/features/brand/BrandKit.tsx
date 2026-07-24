import React, { useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ColorPicker } from '@/components/shared/ColorPicker';
import { Upload, Loader2 } from 'lucide-react';
import { useModule } from '@/store/moduleContext';
import { uploadToImgBB, fileToDataUrl } from '@/utils/uploadImage';
import type { BrandProfile, BrandSettings } from '@/types';

export const BrandKit: React.FC = () => {
  const { brand, setBrand, onSaveBrand, imgbbApiKey } = useModule();
  const [profile, setProfile] = useState<BrandProfile>(brand.profile);
  const [settings, setSettings] = useState<BrandSettings>(brand.settings);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ text: string; error?: boolean } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const setField = (k: keyof BrandProfile, v: string) => setProfile((p) => ({ ...p, [k]: v }));

  const handleLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const { url } = await uploadToImgBB(file, imgbbApiKey);
      setField('logoUrl', url);
      setMsg({ text: 'ອັບໂຫຼດໂລໂກ້ສຳເລັດ / Logo uploaded' });
    } catch (err) {
      // Fallback (no ImgBB key / upload failed): show the logo locally via a data URL.
      try {
        const dataUrl = await fileToDataUrl(file);
        setField('logoUrl', dataUrl);
        setMsg({ text: 'ໃຊ້ຮູບແບບ local (ຕັ້ງ VITE_IMGBB_KEY ເພື່ອບັນທຶກຖາວອນ) / shown locally' });
      } catch {
        setMsg({ text: '⚠️ ' + (err instanceof Error ? err.message : String(err)), error: true });
      }
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSave = async () => {
    const next = { profile, settings };
    setSaving(true);
    setMsg(null);
    try {
      await onSaveBrand?.(next);
      setBrand(next);
      setMsg({ text: '✅ ບັນທຶກແບຣນສຳເລັດ / Brand saved' });
    } catch (err) {
      setMsg({ text: '⚠️ ' + (err instanceof Error ? err.message : String(err)), error: true });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-4xl font-display font-bold text-foreground">ແບຣນຄິດ (Brand Kit)</h1>
        <p className="text-muted-foreground mt-2">ຈັດການຂໍ້ມູນແບຣນ, ໂລໂກ້ ແລະ ສີຫຼັກສຳລັບແມ່ແບບຂອງທ່ານ.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>ຂໍ້ມູນຮ້ານຄ້າ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label>ຊື່ຮ້ານຄ້າ (Store Name)</Label>
              <Input value={profile.storeName ?? ''} onChange={(e) => setField('storeName', e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>ບໍລິການ (Services)</Label>
              <Input
                value={profile.services ?? ''}
                onChange={(e) => setField('services', e.target.value)}
                placeholder="ຮັບແຕ່ງຮູບຕິດບັດທຸກປະເພດ"
              />
            </div>
            <div className="space-y-1.5">
              <Label>ສະຖານທີ່ (Address)</Label>
              <Input value={profile.address ?? ''} onChange={(e) => setField('address', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>ເບີໂທ (Phone)</Label>
                <Input value={profile.phone ?? ''} onChange={(e) => setField('phone', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>WhatsApp</Label>
                <Input value={profile.whatsapp ?? ''} onChange={(e) => setField('whatsapp', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Facebook</Label>
                <Input value={profile.facebook ?? ''} onChange={(e) => setField('facebook', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>TikTok</Label>
                <Input value={profile.tiktok ?? ''} onChange={(e) => setField('tiktok', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Line</Label>
                <Input value={profile.line ?? ''} onChange={(e) => setField('line', e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>ໂລໂກ້ (Logo)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-lg bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden">
                {profile.logoUrl ? (
                  <img src={profile.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-muted-foreground">No logo</span>
                )}
              </div>
              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogo}
                />
                <Button
                  variant="outline"
                  className="gap-2"
                  disabled={uploading}
                  onClick={() => fileRef.current?.click()}
                >
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  {uploading ? 'ກຳລັງອັບ…' : 'ອັບໂຫຼດໂລໂກ້ໃໝ່'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>ສີຫຼັກ (Brand Colors)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ColorPicker
                label="ສີຫຼັກ (Primary Color)"
                value={settings.primaryColor}
                onChange={(c) => setSettings((s) => ({ ...s, primaryColor: c }))}
              />
              <ColorPicker
                label="ສີສຳຮອງ (Secondary Color)"
                value={settings.secondaryColor}
                onChange={(c) => setSettings((s) => ({ ...s, secondaryColor: c }))}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end items-center gap-4">
        {msg && (
          <span className={msg.error ? 'text-sm text-red-500' : 'text-sm text-emerald-500'}>{msg.text}</span>
        )}
        <Button size="lg" onClick={handleSave} disabled={saving}>
          {saving ? 'ກຳລັງບັນທຶກ…' : 'ບັນທຶກການຕັ້ງຄ່າ'}
        </Button>
      </div>
    </div>
  );
};
