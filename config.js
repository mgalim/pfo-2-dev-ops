const config = {
  PORT: process.env.PORT,
  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_NAME: process.env.DB_NAME,
  DB_PORT: process.env.DB_PORT,
};

for (const [key, value] of Object.entries(config)) {
  if (!value) {
    throw new Error(`Falta la variable de entorno: ${key}`);
  }
}

module.exports = config;
