import { Card, CardHeader, CardBody, Button, Input } from '@/components/ui'

export default function Settings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader title="Profil Bisnis" description="Informasi ini ditampilkan di website utama" />
        <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Nama Brand</label>
            <Input defaultValue="Nusa Ekspedisi" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Nomor WhatsApp</label>
            <Input defaultValue="6281234567890" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Email</label>
            <Input defaultValue="halo@nusaekspedisi.id" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Jam Operasional</label>
            <Input defaultValue="Setiap hari, 07.00 - 21.00 WIB" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Alamat</label>
            <Input defaultValue="Jl. Margonda Raya No. 123, Depok, Jawa Barat" />
          </div>
        </CardBody>
        <div className="flex justify-end border-t border-slate-100 px-5 py-4">
          <Button size="sm">Simpan Perubahan</Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Akun & Keamanan" description="Kelola akses admin backoffice" />
        <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Nama Admin</label>
            <Input defaultValue="Fauzi Admin" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600">Kata Sandi Baru</label>
            <Input type="password" placeholder="••••••••" />
          </div>
        </CardBody>
        <div className="flex justify-end border-t border-slate-100 px-5 py-4">
          <Button variant="secondary" size="sm">Perbarui Kata Sandi</Button>
        </div>
      </Card>
    </div>
  )
}
