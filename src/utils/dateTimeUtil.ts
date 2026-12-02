export function getDateTime(): string {

  const now = new Date(); //2026-12-02T02:01:00.000Z

  const date = now.toISOString().split('T')[0]; //2026-12-02
  const time = now.toTimeString().split(' ')[0].replace(/:/g, '-'); //02-01-00

  return `${date}_${time}`;
}