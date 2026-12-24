export type RunnerId = "html" | "js" | "python" | "react" | "sql";
export type FileKind = "html" | "jsx" | "css" | "js" | "py" | "sql";
export type Files = Partial<Record<FileKind, string>>;
export type LogLevel = "log" | "info" | "warn" | "error";
export type LogEntry = { level: LogLevel; text: string };
export type CallResult = { ok: true; value: unknown } | { ok: false; error: string };
export type RunResult = { logs: LogEntry[]; timedOut: boolean; values?: CallResult[] };

export const MAX_LOGS = 500;
