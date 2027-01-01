#!/usr/bin/env bash
# v8.E: daily 2027 date watch for local cron. Writes only the review queue
# (data/popups/candidates/) and data/date-watch/last-run.json; publishes nothing.
# Install on the host:  crontab -e  →
#   30 6 * * * /home/vijo/work/projects/sites/montereybayevents.com/scripts/date-watch/cron.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
{
  echo "=== $(date -Iseconds)"
  node_modules/.bin/jiti scripts/date-watch/watch.mjs
  echo "exit $?"
} >> data/date-watch/cron.log 2>&1
