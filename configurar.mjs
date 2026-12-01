import { randomBytes } from 'node:crypto';
import { existsSync, writeFileSync } from 'node:fs';
if (existsSync('.env')) {
  console.log('Ya existe .env. No se modificó.');
} else {
  const password = randomBytes(15).toString('hex');
  const env = `JWT_SECRET=${randomBytes(48).toString('hex')}\nADMIN_EMAIL=admin@tecnostore.test\nADMIN_PASSWORD=${password}\nSEED_PRODUCTS=true\n`;
  writeFileSync('.env', env, { mode: 0o600 });
  console.log('Archivo .env creado.');
  console.log('Administrador: admin@tecnostore.test');
  console.log('Contraseña: ' + password);
}
