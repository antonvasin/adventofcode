import { readFileSync } from 'node:fs';

const input = readFileSync('input-1.txt', { encoding: 'utf-8' }).trim().split('\n').map(Number);
const count: Record<number, number> = {};
const ids: Record<number, Set<number>> = {};
for (let id of input) {
  count[id] ??= 0;
  ids[count[id]] ??= new Set();
  ids[count[id]]?.delete(id);
  count[id]++;
  ids[count[id]] ??= new Set();
  ids[count[id]]?.add(id);
}
const res = Object.keys(ids)
  .sort()
  .reverse()
  .slice(0, 3)
  .map(Number)
  .flatMap((count) => Array.from(ids[count]!.values()))
  .slice(0, 3)
  .reduce((acc, id) => (acc *= id), 1);

console.log(res);
