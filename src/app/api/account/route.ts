import { api, requireUser } from '@/lib/services';
export function GET() {
  return api(() => requireUser());
}
