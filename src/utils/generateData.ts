export const generateData = (count = 10000) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@mail.com`,
    department: ['HR', 'IT', 'Sales'][i % 3],
    salary: Math.floor(Math.random() * 100000),
    quantity: Math.floor(Math.random() * 100),
  }));
};