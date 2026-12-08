import fs from "node:fs"
import path from "node:path"

type SandboxFile = {
    path: string
    data: Buffer
}

const ignoredDirectories = new Set([
    ".git",
    ".next",
    ".turbo",
    "build",
    "coverage",
    "dist",
    "node_modules",
])

export function readDirectoryFiles (
    sourceDirectory: string,
    sandboxDirectory = "/home/user/app",
): SandboxFile[] {
    const sourceRoot = path.resolve(sourceDirectory)
    const sandboxFiles: SandboxFile[] = []

    const visitDirectory = (directoryPath: string) => {
        for (const entry of fs.readdirSync(directoryPath, { withFileTypes: true })) {
            const sourcePath = path.join(directoryPath, entry.name)

            if (entry.isDirectory()) {
                if (!ignoredDirectories.has(entry.name)) {
                    visitDirectory(sourcePath)
                }
                continue
            }

            if (
                !entry.isFile() ||
                entry.name === ".env" ||
                entry.name.startsWith(".env.")
            ) {
                continue
            }

            const relativePath = path.relative(sourceRoot, sourcePath)
            sandboxFiles.push({
                path: path.posix.join(sandboxDirectory, ...relativePath.split(path.sep)),
                data: fs.readFileSync(sourcePath),
            })
        }
    }

    visitDirectory(sourceRoot)
    return sandboxFiles
}