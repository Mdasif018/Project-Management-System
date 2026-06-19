const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const hashedPassword = await bcrypt.hash('password123', 12);

  const user = await prisma.user.create({
    data: {
      fullName: 'Asif Demo User',
      email: 'demo@example.com',
      password: hashedPassword,
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create projects
  const projects = await Promise.all([
    prisma.project.create({
      data: {
        name: 'E-Commerce Platform',
        description: 'Building a full-stack e-commerce platform with payment integration, product catalog, and user authentication.',
        status: 'IN_PROGRESS',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-06-30'),
        userId: user.id,
      },
    }),
    prisma.project.create({
      data: {
        name: 'Portfolio Website',
        description: 'Personal portfolio website showcasing projects, skills, and blog posts. Built with Next.js and Tailwind CSS.',
        status: 'COMPLETED',
        startDate: new Date('2024-02-01'),
        endDate: new Date('2024-03-15'),
        userId: user.id,
      },
    }),
    prisma.project.create({
      data: {
        name: 'Mobile Banking App',
        description: 'Cross-platform mobile application for banking services including transfers, bill payments, and account management.',
        status: 'NOT_STARTED',
        startDate: new Date('2024-07-01'),
        endDate: new Date('2024-12-31'),
        userId: user.id,
      },
    }),
    prisma.project.create({
      data: {
        name: 'AI Chatbot Integration',
        description: 'Integrating an AI-powered chatbot into the customer support system using OpenAI API and WebSocket connections.',
        status: 'IN_PROGRESS',
        startDate: new Date('2024-03-01'),
        endDate: new Date('2024-08-30'),
        userId: user.id,
      },
    }),
    prisma.project.create({
      data: {
        name: 'Inventory Management System',
        description: 'Enterprise inventory tracking system with barcode scanning, real-time stock tracking, and automated reorder alerts.',
        status: 'NOT_STARTED',
        startDate: new Date('2024-09-01'),
        endDate: null,
        userId: user.id,
      },
    }),
  ]);

  console.log(`✅ Created ${projects.length} projects`);

  // Create tasks for each project
  const taskData = [
    // E-Commerce Platform tasks
    { name: 'Design database schema', description: 'Create ERD and Prisma schema for products, orders, users, and payments.', priority: 'HIGH', status: 'COMPLETED', dueDate: new Date('2024-02-01'), projectId: projects[0].id },
    { name: 'Implement user authentication', description: 'JWT-based auth with registration, login, and password reset.', priority: 'HIGH', status: 'COMPLETED', dueDate: new Date('2024-02-15'), projectId: projects[0].id },
    { name: 'Build product catalog API', description: 'CRUD endpoints for products with image upload and category management.', priority: 'HIGH', status: 'IN_PROGRESS', dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), projectId: projects[0].id },
    { name: 'Shopping cart implementation', description: 'Add to cart, remove, update quantity, persist cart for logged-in users.', priority: 'MEDIUM', status: 'PENDING', dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), projectId: projects[0].id },
    { name: 'Payment gateway integration', description: 'Integrate Stripe for secure payment processing.', priority: 'HIGH', status: 'PENDING', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), projectId: projects[0].id },
    { name: 'Order management system', description: 'Order tracking, status updates, and email notifications.', priority: 'MEDIUM', status: 'PENDING', dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), projectId: projects[0].id },

    // Portfolio Website tasks
    { name: 'Design homepage layout', description: 'Hero section, about, skills, and featured projects sections.', priority: 'HIGH', status: 'COMPLETED', dueDate: new Date('2024-02-15'), projectId: projects[1].id },
    { name: 'Implement dark mode', description: 'Theme toggle with CSS custom properties and localStorage.', priority: 'LOW', status: 'COMPLETED', dueDate: new Date('2024-02-20'), projectId: projects[1].id },
    { name: 'Add blog section', description: 'MDX-powered blog with syntax highlighting and table of contents.', priority: 'MEDIUM', status: 'COMPLETED', dueDate: new Date('2024-03-01'), projectId: projects[1].id },
    { name: 'SEO optimization', description: 'Meta tags, sitemap, Open Graph images, and structured data.', priority: 'MEDIUM', status: 'COMPLETED', dueDate: new Date('2024-03-10'), projectId: projects[1].id },

    // Mobile Banking App tasks
    { name: 'Requirements gathering', description: 'Collect requirements from stakeholders and create user stories.', priority: 'HIGH', status: 'PENDING', dueDate: new Date('2024-07-15'), projectId: projects[2].id },
    { name: 'UI/UX design mockups', description: 'Figma mockups for all screens with design system.', priority: 'HIGH', status: 'PENDING', dueDate: new Date('2024-08-01'), projectId: projects[2].id },
    { name: 'Set up React Native project', description: 'Initialize project with TypeScript, navigation, and state management.', priority: 'MEDIUM', status: 'PENDING', dueDate: new Date('2024-08-15'), projectId: projects[2].id },

    // AI Chatbot tasks
    { name: 'Research OpenAI API', description: 'Evaluate GPT models and fine-tuning options for customer support.', priority: 'HIGH', status: 'COMPLETED', dueDate: new Date('2024-03-15'), projectId: projects[3].id },
    { name: 'Design conversation flows', description: 'Map out common customer queries and bot response patterns.', priority: 'HIGH', status: 'IN_PROGRESS', dueDate: new Date('2024-04-01'), projectId: projects[3].id },
    { name: 'WebSocket server setup', description: 'Real-time bidirectional communication for chat interface.', priority: 'MEDIUM', status: 'PENDING', dueDate: new Date('2024-05-01'), projectId: projects[3].id },
    { name: 'Train custom model', description: 'Fine-tune model on company FAQ and support ticket data.', priority: 'HIGH', status: 'PENDING', dueDate: new Date('2024-06-01'), projectId: projects[3].id },

    // Inventory Management tasks
    { name: 'Stakeholder interviews', description: 'Interview warehouse managers and logistics team for requirements.', priority: 'HIGH', status: 'PENDING', dueDate: new Date('2024-09-15'), projectId: projects[4].id },
    { name: 'Database design', description: 'Design schema for products, warehouses, stock movements, and alerts.', priority: 'HIGH', status: 'PENDING', dueDate: new Date('2024-10-01'), projectId: projects[4].id },
  ];

  const tasks = await Promise.all(
    taskData.map((task) =>
      prisma.task.create({
        data: { ...task, userId: user.id },
      })
    )
  );

  console.log(`✅ Created ${tasks.length} tasks`);
  console.log('\n🎉 Seeding complete!');
  console.log('\n📧 Demo credentials:');
  console.log('   Email: demo@example.com');
  console.log('   Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
