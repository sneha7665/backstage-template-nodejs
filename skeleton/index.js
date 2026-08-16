const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ 
    service: '${{ values.name }}',
    status: 'running'
  });
});

app.listen(port, () => {
  console.log('${{ values.name }} running on port ' + port);
});