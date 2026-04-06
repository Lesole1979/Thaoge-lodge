import https from 'https';

https.get('https://thaogesafaris.com/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const matches = data.match(/<img[^>]+src="([^">]+)"[^>]*>/g);
    if (matches) {
      console.log(matches.join('\n'));
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
