// Vercel Function: every /api/* request is rewritten here (see vercel.json).
import { handleApiRequest } from '../server/handler.js';

export const GET = (request) => handleApiRequest(request);
export const POST = (request) => handleApiRequest(request);
