import {listNativeGames, type NativeGamesHost} from './core';

declare const host: NativeGamesHost;

export async function handle(action: string, input: Record<string, string> = {}) {
  return listNativeGames(host, action, input);
}
