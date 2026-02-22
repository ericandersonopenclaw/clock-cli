#!/usr/bin/env node
/**
 * clock - Show current time
 * Usage: clock [timezone]
 */

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`clock 🦞 - Show current time

Usage: clock [timezone]

Examples:
  clock
  clock UTC
  clock America/New_York
  clock Japan
`);
  process.exit(0);
}

const tz = args[0] || Intl.DateTimeFormat().resolvedOptions().timeZone;
try {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
  console.log(`\n🕐 ${tz}`);
  console.log(fmt.format(now));
} catch (e) {
  console.log('Invalid timezone');
}
