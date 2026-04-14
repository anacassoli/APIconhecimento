const express = require('express');
  require('dotenv').config(); 

  const app = express();

  const PORT = process.env.PORT || 3000;

  app.use(express.json());
  const topicosRoutes = require('./src/routes/topicosRoutes');
  const questoesRoutes = require('./src/routes/questoesRoutes');

  app.use('/topicos', topicosRoutes);
  app.use('/questoes', questoesRoutes);
  app.get('/', (req, res) => {
    res.json({
      mensagem: 'API de Geografia com PostgreSQL - Bem-vindo!',
      versao: '1.0',
      banco: 'PostgreSQL',
      status: 'Online'
    });
  });

  app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 Servidor de Geografia Rodando!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco de Dados: PostgreSQL`);
    console.log(`🏗️  Arquitetura: MVC (Model-View-Controller)`);
    console.log('='.repeat(50));
    console.log('📋 Rotas principais disponíveis:');
    console.log(`   Tópicos:  http://localhost:${PORT}/topicos`);
    console.log(`   Questões: http://localhost:${PORT}/questoes`);
    console.log('--- Rotas Especiais ---');
    console.log(`   View:       http://localhost:${PORT}/questoes/detalhes`);
    console.log(`   Plantas:      http://localhost:${PORT}/questoes/buscar/plantas`);
    console.log('='.repeat(50));
  });

  module.exports = app;