const express = require('express');

async function bootstrap() {
  try {
    const app = express();
    const port = 3001;

    // Basic middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ 
        status: 'ok', 
        service: 'Data Processor Service',
        timestamp: new Date().toISOString() 
      });
    });

    // API info endpoint
    app.get('/api', (req, res) => {
      res.json({
        title: 'Data Hub Data Processor',
        description: 'Data processing and management service',
        version: '1.0',
        endpoints: [
          'GET /health - Health check',
          'GET /api - API information'
        ]
      });
    });

    // Start server
    app.listen(port, () => {
      console.log(`Data Processor Service is running on port ${port}`);
      console.log(`Health check: http://localhost:${port}/health`);
      console.log(`API info: http://localhost:${port}/api`);
    });

  } catch (error) {
    console.error('Error starting service:', error.message);
  }
}

bootstrap();
