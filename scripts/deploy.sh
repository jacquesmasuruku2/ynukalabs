#!/usr/bin/env bash
# Deploys and restarts Ynuka Labs. Run "scripts/deploy.sh help" for the commands.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE="$ROOT/Ynuka Site"
SITE_URL="${SITE_URL:-https://ynukalabs.com}"
ADMIN_URL="${ADMIN_URL:-https://admin.ynukalabs.com}"

usage() {
  cat <<'TXT'
Usage: scripts/deploy.sh <command> [--dry-run] [--yes]

  site      Test, build and upload the public website
  admin     Upload the admin panel, build it on the server and restart it
  restart   Restart the admin panel without deploying anything
  all       Deploy the admin panel, then the website
  check     Check that the live website and API respond

  --dry-run   Show what would be uploaded, without changing the server
  --yes       Do not ask for confirmation
TXT
}

say() { printf '\n==> %s\n' "$*"; }
die() { printf 'Error: %s\n' "$*" >&2; exit 1; }

COMMAND="${1:-help}"
[ $# -gt 0 ] && shift
DRY_RUN=""
YES=""
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --yes) YES=1 ;;
    *) usage; die "unknown option: $arg" ;;
  esac
done

confirm() {
  if [ -n "$YES$DRY_RUN" ]; then return; fi
  printf '%s [y/N] ' "$1"
  read -r answer || answer=""
  case "$answer" in y | Y | yes) ;; *) die "cancelled" ;; esac
}

check_path() {
  [[ "$2" =~ ^/[A-Za-z0-9._-]+(/[A-Za-z0-9._-]+)+$ ]] || die "$1 must be a full path such as /home/user/site (now: '$2')"
}

connect() {
  # shellcheck disable=SC1091
  if [ -f "$ROOT/.env.deploy" ]; then . "$ROOT/.env.deploy"; fi
  if [ -z "${SSH_HOST:-}" ] || [ -z "${SSH_USER:-}" ]; then
    die "SSH_HOST and SSH_USER are missing. Copy scripts/deploy.env.example to .env.deploy and fill it in."
  fi
  # One shared connection, closed at the end
  SOCKETS="$(mktemp -d /tmp/ynuka.XXXXXX)"
  SSH_COMMAND="ssh -p ${SSH_PORT:-22} -o ControlMaster=auto -o ControlPersist=60 -o ControlPath=$SOCKETS/s"
  trap '$SSH_COMMAND -O exit "$SSH_USER@$SSH_HOST" >/dev/null 2>&1 || true; rm -rf "$SOCKETS"' EXIT
}

remote() { $SSH_COMMAND "$SSH_USER@$SSH_HOST" "$1"; }

upload() { # upload <local folder>/ <remote folder>/ [rsync options]
  local from="$1" to="$2"
  shift 2
  if [ -n "$DRY_RUN" ]; then set -- --dry-run "$@"; fi
  rsync -rltzvO -e "$SSH_COMMAND" "$@" "$from" "$SSH_USER@$SSH_HOST:$to"
}

describe() {
  say "Version: $(git -C "$ROOT" log -1 --format='%h %s')"
  if [ -n "$(git -C "$ROOT" status --porcelain)" ]; then
    echo "Warning: some local changes are not committed and will be deployed too."
  fi
}

deploy_site() {
  check_path SITE_DIR "${SITE_DIR:-}"
  remote "test -f '$SITE_DIR/index.html'" || die "no index.html in $SITE_DIR on the server: check SITE_DIR"

  say "Testing and building the website"
  (cd "$SITE" && npm ci && npm test && npm run build)
  for file in index.html .htaccess luma-proxy.php share.php; do
    [ -f "$SITE/dist/$file" ] || die "dist/$file is missing"
  done

  confirm "Upload the website to $SSH_HOST:$SITE_DIR?"
  # Code and images first, pages last: visitors never get a page whose files are missing.
  # Nothing is deleted on the server: php/ and its configuration live there.
  say "Uploading files"
  upload "$SITE/dist/" "$SITE_DIR/" --exclude='/*.html' --exclude='/.htaccess'
  say "Uploading pages"
  upload "$SITE/dist/" "$SITE_DIR/"
}

deploy_admin() {
  check_path ADMIN_DIR "${ADMIN_DIR:-}"
  remote "test -f '$ADMIN_DIR/package.json' && test -f '$ADMIN_DIR/.env'" ||
    die "no package.json and .env in $ADMIN_DIR on the server: check ADMIN_DIR"

  confirm "Deploy the admin panel to $SSH_HOST:$ADMIN_DIR? This also applies database migrations."
  say "Uploading the admin panel"
  upload "$ROOT/admin-panel/" "$ADMIN_DIR/" \
    --exclude='/node_modules' --exclude='/.next' --exclude='/tmp' --exclude='.env*' --exclude='.htaccess'
  # Removed pages must disappear from the build too
  upload "$ROOT/admin-panel/src/" "$ADMIN_DIR/src/" --delete
  if [ -n "$DRY_RUN" ]; then return; fi

  say "Building on the server"
  remote "cd '$ADMIN_DIR' || exit 1
${ADMIN_NODE_SETUP:-:}
rm -rf .next.previous
if [ -d .next ]; then cp -a .next .next.previous; fi
if ! bash deploy.sh; then
  if [ -d .next.previous ]; then rm -rf .next; mv .next.previous .next; fi
  echo 'Build failed: the previous build was put back.' >&2
  exit 1
fi
rm -rf .next.previous"
}

restart_admin() {
  check_path ADMIN_DIR "${ADMIN_DIR:-}"
  remote "test -f '$ADMIN_DIR/package.json'" || die "no package.json in $ADMIN_DIR on the server: check ADMIN_DIR"
  if [ -n "$DRY_RUN" ]; then echo "Would restart $ADMIN_DIR"; return; fi
  say "Restarting the admin panel"
  remote "mkdir -p '$ADMIN_DIR/tmp' && touch '$ADMIN_DIR/tmp/restart.txt'"
}

check() {
  local failed=0 expected url status
  say "Checking the live website"
  while read -r expected url; do
    status="$(curl -s -o /dev/null -m 30 -w '%{http_code}' "$url" || true)"
    if [ "$status" = "$expected" ]; then
      echo "ok    $status  $url"
    else
      echo "FAIL  $status instead of $expected  $url"
      failed=1
    fi
  done <<URLS
200 $SITE_URL/
200 $SITE_URL/about
200 $SITE_URL/projects
200 $SITE_URL/confidentialite
200 $SITE_URL/sitemap.xml
404 $SITE_URL/assets/missing.js
200 $ADMIN_URL/login
200 $ADMIN_URL/api/articles?limit=1
URLS
  if [ "$failed" = 1 ]; then
    echo "Open the failed addresses in a browser: Cloudflare sometimes blocks automatic checks." >&2
    return 1
  fi
}

finish() {
  if [ -n "$DRY_RUN" ]; then say "Dry run: the server was not changed"; else sleep "${CHECK_DELAY:-10}"; check; fi
}

case "$COMMAND" in
  site) connect; describe; deploy_site; finish ;;
  admin) connect; describe; deploy_admin; finish ;;
  restart) connect; restart_admin; finish ;;
  all) connect; describe; deploy_admin; deploy_site; finish ;;
  check) check ;;
  help | -h | --help) usage ;;
  *) usage; die "unknown command: $COMMAND" ;;
esac
