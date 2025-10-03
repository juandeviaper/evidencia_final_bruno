const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const timestamp = Date.now();
  const correo = `auto.aspirante.${timestamp}@example.com`;

  const aspirante = await prisma.aspirante.create({
    data: {
      nombre: 'Bruno',
      apellido: 'Automático',
      correo,
      telefono: '3001234567',
      estado: 'Activo',
      curriculum: 'cv_bruno.pdf',
      isActive: true,
      usuarioId: 1
    }
  });

  console.log('Created aspirante:', aspirante);
}

main()
  .catch((e) => {
    console.error('Error seeding aspirante:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
