#!/usr/bin/env bash
# One-time setup for a fresh self-hosted Flagsmith (see flagsmith/docker-compose.yml).
# Creates a local admin user, an organisation, the project, three environments
# (Development, Staging, Production) and an Admin API key for the Flagsmith CLI.
#
# Everything it creates is written to flagsmith/.env.local (git-ignored). Load it with:
#   set -a; source flagsmith/.env.local; set +a
#
# Usage: scripts/flagsmith-bootstrap.sh [project-name]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/flagsmith/.env.local"
PORT="${FLAGSMITH_PORT:-8070}"
API="http://localhost:$PORT"
PROJECT="${1:-CreatARC}"
EMAIL="${FLAGSMITH_ADMIN_EMAIL:-admin@flagbranches.test}"

json() { python3 -I -c "import sys,json; d=json.load(sys.stdin); print(eval(sys.argv[1], {'d': d}))" "$1"; }
post() { # path body [auth-header]
  curl -sf -X POST "$API$1" -H 'Content-Type: application/json' ${3:+-H "$3"} -d "$2"
}

if [[ -f $OUT ]]; then
  echo "already bootstrapped: $OUT exists (delete it and the Docker volume to start over)"
  exit 0
fi

curl -sf "$API/health" >/dev/null || { echo "Flagsmith is not reachable at $API; start it with docker compose first" >&2; exit 1; }

PASSWORD="$(python3 -I -c 'import secrets,string; a=string.ascii_letters+string.digits; print("Fb-"+"".join(secrets.choice(a) for _ in range(24))+"!9")')"

echo "1/5 admin user"
post /api/v1/auth/users/ "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\",\"re_password\":\"$PASSWORD\",\"first_name\":\"Local\",\"last_name\":\"Admin\"}" >/dev/null
TOKEN="$(post /api/v1/auth/login/ "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}" | json "d['key']")"
AUTH="Authorization: Token $TOKEN"

echo "2/5 organisation"
ORG_ID="$(post /api/v1/organisations/ '{"name":"Flag Branches"}' "$AUTH" | json "d['id']")"

echo "3/5 project $PROJECT"
PROJECT_ID="$(post /api/v1/projects/ "{\"name\":\"$PROJECT\",\"organisation\":$ORG_ID}" "$AUTH" | json "d['id']")"

echo "4/5 environments"
declare_env() { post /api/v1/environments/ "{\"name\":\"$1\",\"project\":$PROJECT_ID}" "$AUTH" | json "d['api_key']"; }
DEV_KEY="$(declare_env Development)"
STAGING_KEY="$(declare_env Staging)"
PROD_KEY="$(declare_env Production)"

echo "5/5 Admin API key for the CLI"
ADMIN_KEY="$(post "/api/v1/organisations/$ORG_ID/master-api-keys/" '{"name":"flagsmith-cli","is_admin":true}' "$AUTH" | json "d['key']")"

umask 077
cat >"$OUT" <<EOF
# Local self-hosted Flagsmith. Test credentials for this machine only. Never commit.
FLAGSMITH_API_URL=$API
FLAGSMITH_SDK_API_URL=$API
FLAGSMITH_API_KEY_localhost_$PORT=$ADMIN_KEY
FLAGSMITH_ORGANISATION=$ORG_ID
FLAGSMITH_PROJECT=$PROJECT_ID
FLAGSMITH_ADMIN_EMAIL=$EMAIL
FLAGSMITH_ADMIN_PASSWORD=$PASSWORD
FLAGSMITH_DEV_KEY=$DEV_KEY
FLAGSMITH_STAGING_KEY=$STAGING_KEY
FLAGSMITH_PROD_KEY=$PROD_KEY
EOF
echo "done: dashboard $API (sign in with the email and password in flagsmith/.env.local)"
