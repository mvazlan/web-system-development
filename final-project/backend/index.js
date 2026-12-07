import app from './app.js';

if (!process.env.SECRET || process.env.SECRET.length < 32) {
  console.error('Configura SECRET con al menos 32 caracteres en backend/.env.');
  process.exit(1);
}

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => {
  console.log(`Backend funcionando en http://localhost:${PORT}`);
});
