export const NATIVE_GAMES_SERVICE = 'macnativegames' as const;

export interface NativeGamesHost {
  library(service: typeof NATIVE_GAMES_SERVICE, input?: Record<string, string>): Promise<{items: unknown[]; next?: string}>;
}

export async function listNativeGames(
  host: NativeGamesHost,
  action: string,
  input: Record<string, string> = {}
) {
  if (action !== 'browse' && action !== 'search') {
    throw Error('Unsupported MacNativeGames action');
  }
  const query = typeof input.query === 'string' ? input.query.trim().slice(0, 200) : '';
  const page = typeof input.page === 'string' && /^[0-9]{1,6}$/.test(input.page) ? input.page : '0';
  return host.library(NATIVE_GAMES_SERVICE, {query, page});
}
