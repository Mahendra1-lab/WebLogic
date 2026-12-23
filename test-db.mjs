import 'dotenv/config';
import pg from 'pg';
import fs from 'fs';

const { Client } = pg;

const client = new Client({
    connectionString: process.env.DIRECT_URL,
    ssl: {
        ca: fs.readFileSync('./prod-ca-2021.crt', 'utf8'),
        rejectUnauthorized: true,
    },
});

try {
    await client.connect();
    console.log('✅ Connected!');
    const res = await client.query('SELECT NOW()');
    console.log('Server time:', res.rows[0]);
    await client.end();
} catch (err) {
    console.error('❌ Failed:', err.message);
    console.error('Error code:', err.code);
}