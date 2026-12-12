import fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const readContacts = async () => {
  const content = await fs.readFile(PATH_DB, 'utf-8');
  const contacts = JSON.parse(content);

  return contacts;
};
