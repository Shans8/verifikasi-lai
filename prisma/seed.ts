import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10)
  
  const admin = await prisma.admin.upsert({
  where: { username: process.env.ADMIN_USERNAME || 'admin' },
  update: {
    password: hashedPassword,
    email: process.env.ADMIN_EMAIL || 'admin@gmail.com',
  },
  create: {
    username: process.env.ADMIN_USERNAME || 'admin',
    email: process.env.ADMIN_EMAIL || 'admin@gmail.com',
    password: hashedPassword,
  },
})

  console.log('Admin user created:', { username: admin.username, email: admin.email })

  // Create sample LAI record
  const sampleLai = await prisma.laiRecord.upsert({
    where: { code: 'dd53243f-a972-4aca-ad9e-7930f568783d' },
    update: {},
    create: {
      code: 'dd53243f-a972-4aca-ad9e-7930f568783d',
      namaKap: 'Danny Sughanda, Drs.',
      namaKlien: 'PT. ANUGRAH NIAGATAMA PERKASA',
      periodeStart: '01/01/2023',
      periodeEnd: '31/12/2023',
      noLai: '00975/2.0342/AU.2/05/0993-1/1/XII/2024',
      tglLai: '09/12/2024',
      apPenanggungJawab: 'DRS DANNY SUGHANDA SP',
      opini: 'WTP',
      totalAset: 'IDR 46.785.378.216',
      labaRugiBersih: 'IDR 3.693.556.442',
    },
  })

  console.log('Sample LAI record created:', { code: sampleLai.code, client: sampleLai.namaKlien })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
