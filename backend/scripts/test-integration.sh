#!/usr/bin/env bash

set -euo pipefail

umask 077

BACKEND="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"

BACKEND_IMAGE="${ENJUEGO_TEST_BACKEND_IMAGE:-enjuego-backend:0.1.0-dev}"

POSTGRES_IMAGE="${ENJUEGO_TEST_POSTGRES_IMAGE:-enjuego-postgres:16-dev}"

echo "===== VALIDATING REQUIREMENTS ====="

command -v docker >/dev/null
command -v node >/dev/null

docker info >/dev/null

BACKEND_IMAGE="$(docker image inspect \
    --format '{{.Id}}' "$BACKEND_IMAGE")"

POSTGRES_IMAGE="$(docker image inspect \
    --format '{{.Id}}' "$POSTGRES_IMAGE")"

test -f "$BACKEND/node_modules/vitest/vitest.mjs"

WORK_ROOT="${ENJUEGO_TEST_WORK_ROOT:-$HOME/backups}"

mkdir -p -- "$WORK_ROOT"

WORK_ROOT="$(realpath -- "$WORK_ROOT")"

WORK="$(mktemp -d "$WORK_ROOT/enjuego-integration.XXXXXXXX")"

NETWORK_ID=""

cleanup() {
    local result=$?
    local failed=0
    local cidfile
    local cid

    trap - EXIT
    set +e

    echo "===== CLEANING TEMPORARY RESOURCES ====="

    for cidfile in "$WORK/runner.cid" "$WORK/postgres.cid"
    do
        if test -s "$cidfile"
        then
            cid="$(cat "$cidfile")"
            docker rm -fv "$cid" || failed=1
        fi
    done

    if test -n "$NETWORK_ID"
    then
        docker network rm "$NETWORK_ID" || failed=1
    fi

    unset ENJUEGO_TEST_DB_PASSWORD POSTGRES_PASSWORD

    if test "$failed" -eq 0
    then
        rm -rf -- "$WORK" || failed=1
    fi

    if test "$failed" -ne 0
    then
        echo "ERROR: temporary resource cleanup failed"
        echo "Review: $WORK"
        result=1
    else
        echo "PASS: temporary resources removed"
    fi

    exit "$result"
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

echo "===== PREPARING ISOLATED LABORATORY ====="

mkdir -p "$WORK/backend/test"

cp -a "$BACKEND/src" "$WORK/backend/"
cp -a "$BACKEND/prisma" "$WORK/backend/"
cp -a "$BACKEND/node_modules" "$WORK/backend/"

cp -a "$BACKEND/test/integration" \
    "$WORK/backend/test/"

cp "$BACKEND/package.json" \
    "$BACKEND/package-lock.json" \
    "$BACKEND/prisma.config.ts" \
    "$BACKEND/tsconfig.json" \
    "$BACKEND/vitest.config.integration.ts" \
    "$WORK/backend/"

test ! -e "$WORK/backend/.env"

echo "===== GENERATING PRISMA CLIENT ====="

(
    cd "$WORK/backend"

    export NODE_ENV=test
    export APP_ENV=test

    export DATABASE_URL='postgresql://test:test@127.0.0.1:1/enjuego_test'

    ./node_modules/.bin/prisma generate
)

echo "===== GENERATING TEMPORARY CREDENTIALS ====="

export ENJUEGO_TEST_DB_PASSWORD="$(node -e \
    'console.log(require("node:crypto").randomBytes(32).toString("hex"))')"

export POSTGRES_PASSWORD="$ENJUEGO_TEST_DB_PASSWORD"

echo "===== CREATING PRIVATE NETWORK ====="

NETWORK_ID="$(docker network create \
    --internal \
    "$(basename "$WORK")")"

test "$(docker network inspect \
    --format '{{.Internal}}' "$NETWORK_ID")" = "true"

echo "===== STARTING TEMPORARY POSTGRESQL ====="

docker run -d \
    --pull never \
    --cidfile "$WORK/postgres.cid" \
    --network "$NETWORK_ID" \
    --network-alias postgres-test \
    --tmpfs /var/lib/postgresql/data:rw,size=512m \
    -e POSTGRES_USER=enjuego_test \
    -e POSTGRES_DB=enjuego_test \
    -e POSTGRES_PASSWORD \
    "$POSTGRES_IMAGE"

POSTGRES_CID="$(cat "$WORK/postgres.cid")"

READY=0

for attempt in $(seq 1 60)
do
    if docker exec "$POSTGRES_CID" \
        pg_isready \
        -h 127.0.0.1 \
        -U enjuego_test \
        -d enjuego_test >/dev/null 2>&1
    then
        READY=1
        break
    fi

    sleep 1
done

if test "$READY" -ne 1
then
    echo "ERROR: PostgreSQL did not become ready"
    exit 1
fi

test -z "$(docker port "$POSTGRES_CID")"

echo "PASS: PostgreSQL ready without published ports"

echo "===== RUNNING DATABASE INTEGRATION TESTS ====="

docker run \
    --pull never \
    --cidfile "$WORK/runner.cid" \
    --network "$NETWORK_ID" \
    --user "$(id -u):$(id -g)" \
    --cap-drop ALL \
    --security-opt no-new-privileges \
    --mount "type=bind,source=$WORK/backend,target=/lab" \
    --workdir /lab \
    -e ENJUEGO_TEST_DB_PASSWORD \
    -e NODE_ENV=test \
    -e APP_ENV=test \
    -e HOME=/tmp \
    --entrypoint /bin/sh \
    "$BACKEND_IMAGE" \
    -eu -c '
        export DATABASE_URL="postgresql://enjuego_test:${ENJUEGO_TEST_DB_PASSWORD}@postgres-test:5432/enjuego_test"

        echo "===== APPLYING DATABASE MIGRATIONS ====="

        ./node_modules/.bin/prisma migrate deploy

        echo "===== VERIFYING MIGRATION REEXECUTION ====="

        ./node_modules/.bin/prisma migrate deploy

        echo "===== RUNNING INTEGRATION TESTS ====="

        exec node node_modules/vitest/vitest.mjs \
            run \
            --config vitest.config.integration.ts
    '

echo "===== DATABASE INTEGRATION TESTS PASSED ====="

echo "===== RUNNING REAL BOOTSTRAP CLI TESTS ====="

python3 "$BACKEND/scripts/test-bootstrap-cli.py" \
    "$BACKEND_IMAGE" \
    "$NETWORK_ID" \
    "$POSTGRES_CID"

echo "===== BOOTSTRAP CLI TESTS PASSED ====="
