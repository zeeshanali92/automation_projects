export const credentials = {
  admin: {
    username: process.env.ADMIN_USERNAME || 'Admin',
    password: process.env.ADMIN_PASSWORD || 'admin123',
  },
  user: {
    username: process.env.USER_USERNAME || 'user',
    password: process.env.USER_PASSWORD || 'userpass',
  },
};

export const urls = {
  baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
};
