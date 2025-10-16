const express = require('express');
const app = express();
const accountRoutes = require('./routes/account');

app.use(express.json());
app.use('/api', accountRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
