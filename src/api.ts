import { createLarderClient } from '@larder/api-client';

export const api = createLarderClient({ baseUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:5080' });
