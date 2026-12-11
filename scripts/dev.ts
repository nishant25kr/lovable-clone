import { spawn } from "node:child_process"

const root = new URL("..", import.meta.url).pathname

const database = spawn("docker", ["compose", "up", "-d", "--remove-orphans", "db"], {
  cwd: root,
  stdio: "inherit",
})

const processes: ReturnType<typeof spawn>[] = []

const startServers = () => {
  processes.push(
  spawn("bun", ["--watch", "src/index.ts"], {
    cwd: `${root}/backend`,
    stdio: "inherit",
  }),
  spawn("bun", ["--watch", "index.ts"], {
    cwd: `${root}/agent-runner/orchestrator`,
    stdio: "inherit",
  }),
  spawn("bun", ["--watch", "index.ts"], {
    cwd: `${root}/agent-runner/worker`,
    stdio: "inherit",
  }),
  spawn("bun", ["run", "dev", "--", "--host", "127.0.0.1", "--strictPort", "--bypass-lock"], {
    cwd: `${root}/frontend`,
    stdio: "inherit",
  }),
  )

  for (const child of processes) {
    child.on("exit", (code, signal) => {
      if (!signal) {
        console.log(`A development process exited with code ${code}`)
      }
    })
  }
}

database.on("exit", (code) => {
  if (code !== 0) {
    console.error(`Database startup exited with code ${code}`)
    process.exit(code ?? 1)
  }
  startServers()
})

const stop = (signal: NodeJS.Signals) => {
  for (const process of processes) {
    process.kill(signal)
  }
  database.kill(signal)
  process.exit(0)
}

process.once("SIGINT", () => stop("SIGINT"))
process.once("SIGTERM", () => stop("SIGTERM"))

