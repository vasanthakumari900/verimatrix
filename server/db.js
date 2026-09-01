// VeriMatrix AI - Database & Repository Adapter
// Delegates to the clean repository abstraction layer.
import { credentialRepository } from './repository/credentialRepository.js';

export const db = credentialRepository;
export default db;
