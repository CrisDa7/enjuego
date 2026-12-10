import errno
import os
import pty
import re
import select
import subprocess
import sys
import time
import tty
import uuid

image, network, postgres = sys.argv[1:]

PASSWORD = "Zq9PrivateMarker-Terminal-Fixture-2026"

CLI = "/app/dist/modules/identity/bootstrap/bootstrap.cli.js"


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def database(sql):
    result = subprocess.run(
        [
            "docker", "exec", postgres,
            "sh", "-eu", "-c",
            'export PGPASSWORD="$POSTGRES_PASSWORD"; '
            'exec psql -X -w -v ON_ERROR_STOP=1 '
            '-U enjuego_test -d enjuego_test -Atc "$1"',
            "check", sql,
        ],
        capture_output=True,
        text=True,
        timeout=20,
    )

    require(result.returncode == 0, "Database verification failed")

    return result.stdout.strip()


def counts():
    return database("""
        SELECT concat_ws('|',
            (SELECT count(*) FROM users),
            (SELECT count(*) FROM roles),
            (SELECT count(*) FROM role_assignments),
            (SELECT count(*) FROM bootstrap_state),
            (SELECT count(*) FROM audit_logs)
        )
    """)


class Terminal:

    def __init__(self, args=()):
        self.name = f"enjuego-cli-test-{uuid.uuid4().hex}"
        self.master, slave = pty.openpty()
        self.transcript = b""
        self.cursor = 0
        self.eof = False

        tty.setraw(slave)

        try:
            self.process = subprocess.Popen(
                [
                    "docker", "run", "--rm", "-it",
                    "--name", self.name,
                    "--pull", "never",
                    "--network", network,
                    "--cap-drop", "ALL",
                    "--security-opt", "no-new-privileges",
                    "-e", "NODE_ENV=test",
                    "-e", "APP_ENV=test",
                    "-e", "ENJUEGO_TEST_DB_PASSWORD",
                    "--entrypoint", "/bin/sh",
                    image,
                    "-eu", "-c",
                    'export DATABASE_URL="postgresql://'
                    'enjuego_test:${ENJUEGO_TEST_DB_PASSWORD}'
                    '@postgres-test:5432/enjuego_test"; '
                    'exec node "$@"',
                    "bootstrap", CLI, *args,
                ],
                stdin=slave,
                stdout=slave,
                stderr=slave,
                close_fds=True,
            )
        finally:
            os.close(slave)

    def read(self):
        if self.eof:
            return

        ready, _, _ = select.select(
            [self.master], [], [], 0.2
        )

        if ready:
            try:
                chunk = os.read(self.master, 65536)

                if chunk:
                    self.transcript += chunk
                else:
                    self.eof = True

            except OSError as error:
                if error.errno != errno.EIO:
                    raise

                self.eof = True

    def prompt(self, label):
        expected = label.encode()
        deadline = time.monotonic() + 25

        while time.monotonic() < deadline:
            position = self.transcript.find(
                expected, self.cursor
            )

            if position >= 0:
                self.cursor = position + len(expected)
                return

            if self.eof:
                break

            self.read()

        raise RuntimeError(
            f"Expected terminal prompt missing: {label}"
        )

    def send(self, value):
        os.write(self.master, value)

    def answer(self, label, value):
        self.prompt(label)
        self.send(value.encode() + b"\r")

    def identity(self, email="CLI-BOOTSTRAP@EXAMPLE.TEST"):
        self.answer("Nombre: ", "Test")
        self.answer("Apellido: ", "Administrator")
        self.answer("Correo: ", email)

    def credentials(self):
        self.identity()

        self.answer("Contraseña: ", PASSWORD)

        self.answer(
            "Confirmar contraseña: ", PASSWORD
        )

    def finish(self, expected_code, expected_message):
        deadline = time.monotonic() + 25

        while not self.eof:
            require(
                time.monotonic() < deadline,
                "Terminal execution timed out",
            )

            self.read()

        code = self.process.wait(timeout=5)

        require(
            code == expected_code,
            f"Unexpected CLI exit code: {code}",
        )

        require(
            expected_message.encode() in self.transcript,
            "Expected CLI result missing",
        )

        clean = re.sub(
            rb"\x1b\[[0-?]*[ -/]*[@-~]",
            b"",
            self.transcript,
        )

        require(
            b"Zq9PrivateMarker" not in clean
            and PASSWORD.encode() not in self.transcript,
            "Password echo detected",
        )

    def close(self):
        if self.process.poll() is None:
            self.process.terminate()

            try:
                self.process.wait(timeout=3)
            except subprocess.TimeoutExpired:
                self.process.kill()
                self.process.wait(timeout=3)

        os.close(self.master)

        subprocess.run(
            ["docker", "rm", "-f", self.name],
            capture_output=True,
            timeout=15,
        )

        remaining = subprocess.run(
            ["docker", "container", "inspect", self.name],
            capture_output=True,
            timeout=15,
        )

        require(
            remaining.returncode != 0,
            "Temporary CLI container was not removed",
        )


def run_case(label, operation, args=()):
    terminal = Terminal(args)

    try:
        operation(terminal)
    finally:
        terminal.close()

    print(f"PASS: {label}", flush=True)


EMPTY = "0|0|0|0|0"

require(counts() == EMPTY, "Test database is not empty")


def arguments_case(terminal):
    terminal.finish(
        1,
        "No se admiten argumentos de inicialización.",
    )


run_case(
    "CP-CLI-E01 rejects arguments",
    arguments_case,
    ("fixture-argument",),
)

require(counts() == EMPTY, "Arguments caused persistence")


def cancel_case(terminal):
    terminal.credentials()

    terminal.answer(
        "¿Confirmar creación? (si/no): ", "no"
    )

    terminal.finish(0, "Inicialización cancelada.")


run_case(
    "CP-CLI-E02 cancellation without password echo",
    cancel_case,
)

require(counts() == EMPTY, "Cancellation caused persistence")


def interrupt_case(terminal):
    terminal.identity()
    terminal.prompt("Contraseña: ")
    terminal.send(PASSWORD.encode())
    terminal.send(b"\x03")

    terminal.finish(130, "Inicialización cancelada.")


run_case(
    "CP-CLI-E03 Ctrl+C during private input",
    interrupt_case,
)

require(counts() == EMPTY, "Interruption caused persistence")


def success_case(terminal):
    terminal.credentials()

    terminal.answer(
        "¿Confirmar creación? (si/no): ", "si"
    )

    terminal.finish(
        0,
        "SUPER_ADMIN creado correctamente.",
    )


run_case(
    "CP-CLI-E04 creates the initial administrator",
    success_case,
)

require(
    counts() == "1|2|1|1|1",
    "Unexpected persisted records",
)

valid = database("""
    SELECT count(*)
    FROM users u
    JOIN role_assignments a ON a.user_id = u.id
    JOIN roles r ON r.id = a.role_id
    JOIN bootstrap_state b ON b.super_admin_id = u.id
    JOIN audit_logs l ON l.resource_id = u.id
    WHERE u.email = 'cli-bootstrap@example.test'
      AND u.status = 'ACTIVE'
      AND u.email_verified_at IS NULL
      AND u.password_hash LIKE '$argon2id$v=19$m=65536,t=3,p=1$%'
      AND r.code = 'SUPER_ADMIN'
      AND r.is_system_role
      AND r.is_active
      AND a.scope = 'GLOBAL'
      AND a.status = 'ACTIVE'
      AND a.organization_id IS NULL
      AND a.assigned_by_id IS NULL
      AND b.id = 1
      AND l.actor_user_id IS NULL
      AND l.organization_id IS NULL
      AND l.action = 'INITIAL_SUPER_ADMIN_CREATED'
      AND l.reason = 'SYSTEM_BOOTSTRAP'
      AND l.request_id IS NOT NULL
      AND l.new_data = jsonb_build_object(
        'role', 'SUPER_ADMIN',
        'scope', 'GLOBAL',
        'assignmentId', a.id
      )
""")

require(valid == "1", "Administrator integrity verification failed")


def snapshot():
    return database("""
        SELECT md5(concat_ws('|',
          (SELECT jsonb_agg(to_jsonb(t) ORDER BY id)::text FROM users t),
          (SELECT jsonb_agg(to_jsonb(t) ORDER BY id)::text FROM roles t),
          (SELECT jsonb_agg(to_jsonb(t) ORDER BY id)::text FROM role_assignments t),
          (SELECT jsonb_agg(to_jsonb(t) ORDER BY id)::text FROM bootstrap_state t),
          (SELECT jsonb_agg(to_jsonb(t) ORDER BY id)::text FROM audit_logs t)
        ))
    """)


before = snapshot()


def repeat_case(terminal):
    terminal.credentials()

    terminal.answer(
        "¿Confirmar creación? (si/no): ", "si"
    )

    terminal.finish(
        1,
        "La plataforma ya fue inicializada.",
    )


run_case(
    "CP-CLI-E05 rejects repeated initialization",
    repeat_case,
)

require(
    before == snapshot(),
    "Repeated initialization modified existing records",
)

print("PASS: all five real terminal tests", flush=True)
