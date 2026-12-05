export const fleet = [
  { id: 'B-1023-TX', type: 'Truk Box Besar', driver: 'Herman Saputra', status: 'jalan', location: 'Tol Cipularang KM 90' },
  { id: 'B-8841-KY', type: 'Truk Engkel', driver: 'Yusuf Hidayat', status: 'jalan', location: 'Jl. Margonda, Depok' },
  { id: 'B-2210-QA', type: 'CDD', driver: 'Ahmad Fauzan', status: 'standby', location: 'Gudang Depok' },
  { id: 'B-7734-LM', type: 'Truk Box Besar', driver: 'Rudi Cahyono', status: 'servis', location: 'Bengkel Mitra Jaya' },
  { id: 'B-4402-VD', type: 'Pickup', driver: 'Doni Prasetyo', status: 'jalan', location: 'Jl. Raya Bogor' },
  { id: 'B-9915-EF', type: 'CDD', driver: 'Andi Firmansyah', status: 'standby', location: 'Gudang Depok' },
]

export const fleetStatus = {
  jalan: { label: 'Di Jalan', tone: 'blue' },
  standby: { label: 'Standby', tone: 'green' },
  servis: { label: 'Servis', tone: 'amber' },
}
