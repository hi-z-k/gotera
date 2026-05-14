/**
 * Pusher / Supabase Realtime — wire credentials when enabling live inventory.
 */
export function realtimeConfigured(): boolean {
  return Boolean(process.env.PUSHER_KEY && process.env.PUSHER_CLUSTER);
}
