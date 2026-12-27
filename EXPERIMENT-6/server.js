import express from 'express';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = 3000;
const projectDirectory = dirname(fileURLToPath(import.meta.url));
const publicDirectory = join(projectDirectory, 'public');

async function serveHtml(fileName, response) {
  try {
    const html = await readFile(join(publicDirectory, fileName), 'utf8');
    response.status(200).type('html').send(html);
  } catch (error) {
    console.error(`Unable to read ${fileName}:`, error);
    response.status(500).type('text/plain').send('Unable to load page.');
  }
}

app.get('/', (request, response) => serveHtml('index.html', response));
app.get('/about', (request, response) => serveHtml('about.html', response));
app.get('/contact', (request, response) => serveHtml('contact.html', response));

app.use((request, response) => {
  response.status(404).type('text/plain').send('Page not found');
});

app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});
