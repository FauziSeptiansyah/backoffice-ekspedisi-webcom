import { Upload } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { galleryItems } from '@/data/gallery'

export default function Gallery() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{galleryItems.length} foto tersimpan</p>
        <Button size="sm">
          <Upload className="h-4 w-4" /> Unggah Foto
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
            <div className="p-3">
              <p className="truncate text-sm font-medium text-slate-700">{item.title}</p>
              <Badge tone="slate" className="mt-2">{item.category}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
