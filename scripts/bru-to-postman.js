const fs = require('fs');
const path = require('path');

function parseBru(content) {
  // very small parser for the simple .bru format seen in the repo
  const result = {};
  const sectionRegex = /([a-zA-Z0-9_ ]+)\s*\{([\s\S]*?)\}/g;
  let m;
  while ((m = sectionRegex.exec(content)) !== null) {
    const section = m[1].trim();
    const body = m[2].trim();
    const lines = body.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const obj = {};
    for (const line of lines) {
      // try key: value or single token (for url lines)
      const kv = line.match(/^([a-zA-Z0-9_]+)\s*:\s*(.*)$/);
      if (kv) {
        obj[kv[1].trim()] = kv[2].trim();
      } else {
        // fallback: split by spaces into key value
        const parts = line.split(/\s+/);
        if (parts.length >= 2) {
          obj[parts[0]] = parts.slice(1).join(' ');
        }
      }
    }
    result[section] = obj;
  }
  return result;
}

function buildPostmanCollection(items, name = 'bru-collection') {
  return {
    info: {
      name,
      schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
    },
    item: items
  };
}

// Build items preserving folder structure: directories become folders (items with `item` array)
function buildItems(dir) {
  const res = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a,b)=> a.name.localeCompare(b.name));
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      const children = buildItems(full);
      if (children.length > 0) {
        res.push({ name: e.name, item: children });
      }
    } else if (e.isFile() && path.extname(e.name).toLowerCase() === '.bru') {
      res.push(convertFile(full));
    }
  }
  return res;
}

function convertFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const parsed = parseBru(content);
  // name from meta.name
  const name = (parsed.meta && parsed.meta.name) || path.basename(filePath);
  // detect method (post/get/patch/delete) - take first HTTP section
  let method = 'GET';
  let sectionKey = null;
  for (const key of Object.keys(parsed)) {
    const k = key.toLowerCase();
    if (['get','post','put','patch','delete','head','options'].includes(k)) {
      method = k.toUpperCase();
      sectionKey = key;
      break;
    }
  }
  const requestSection = sectionKey ? parsed[sectionKey] : {};
  const url = requestSection.url || requestSection.path || '';
  let body = '';
  if (requestSection.body && requestSection.body.toLowerCase() !== 'none') {
    body = requestSection.body;
  }
  const postmanItem = {
    name,
    request: {
      method,
      header: [],
      body: body ? { mode: 'raw', raw: body } : {},
      url: {
        raw: url,
        host: url ? [url] : []
      }
    }
  };
  return postmanItem;
}

function main() {
  const inputDir = process.argv[2] || path.join(__dirname, '..', 'cardealer_3147252');
  const outFile = process.argv[3] || path.join(process.cwd(), 'postman_collection_from_bru.json');
  if (!fs.existsSync(inputDir)) {
    console.error('Input dir not found:', inputDir);
    process.exit(1);
  }
  const items = buildItems(inputDir);
  if (items.length === 0) {
    console.error('No .bru files found under', inputDir);
    process.exit(1);
  }
  const col = buildPostmanCollection(items, path.basename(inputDir));
  fs.writeFileSync(outFile, JSON.stringify(col, null, 2), 'utf8');
  console.log('Wrote Postman collection to', outFile);
}

if (require.main === module) main();
