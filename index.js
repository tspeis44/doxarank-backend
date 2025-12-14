const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simple audit endpoint
app.post('/audit', (req, res) => {
  const { url, keywords, serviceAreas } = req.body;
  console.log('Audit request:', { url, keywords, serviceAreas });

  // Placeholder response until we add real logic
  res.json({
    message: 'Audit received',
    url,
    keywords,
    serviceAreas,
    score: 75 // fake score for now
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));