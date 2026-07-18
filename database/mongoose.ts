import mongoose from "mongoose";
import { Resolver } from "node:dns/promises";

const MONGODB_URL = process.env.MONGODB_URL;

// Public DNS resolvers used ONLY to resolve the Atlas SRV/TXT records. On some
// Windows/IPv6 setups, Node's bundled resolver (c-ares) falls back to a
// localhost/link-local server where nothing answers, and the MongoDB driver's
// private Resolver instance ignores `dns.setServers`, so SRV lookups fail with
// `querySrv ECONNREFUSED`. Overridable via the DNS_SERVERS env var.
const DNS_SERVERS = process.env.DNS_SERVERS
    ?.split(",")
    .map((s) => s.trim())
    .filter(Boolean) ?? ["1.1.1.1", "1.0.0.1", "8.8.8.8"];

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

/**
 * Convert a `mongodb+srv://` URI into a standard `mongodb://` multi-host URI by
 * resolving the SRV/TXT records with a resolver we control. The resulting URI
 * lets the driver connect using `dns.lookup` (the OS resolver) for the shard
 * hosts, sidestepping the broken SRV path entirely.
 */
async function resolveSrvUri(srvUri: string): Promise<string> {
  const url = new URL(srvUri);
  const host = url.hostname;

  const resolver = new Resolver();
  resolver.setServers(DNS_SERVERS);

  const [srvRecords, txtRecords] = await Promise.all([
    resolver.resolveSrv(`_mongodb._tcp.${host}`),
    resolver.resolveTxt(host).catch(() => [] as string[][]),
  ]);

  if (!srvRecords.length) {
    throw new Error(`No SRV records found for ${host}`);
  }

  const hosts = srvRecords.map((r) => `${r.name}:${r.port}`).join(",");

  // TXT records carry default connection options (authSource, replicaSet, ...).
  const txtOptions = txtRecords.map((chunks) => chunks.join("")).join("&");
  const params = new URLSearchParams(txtOptions);

  // Preserve any options from the original SRV URI (retryWrites, w, appName...).
  for (const [key, value] of new URLSearchParams(url.search)) {
    params.set(key, value);
  }

  // `mongodb+srv://` implies TLS.
  if (!params.has("tls") && !params.has("ssl")) params.set("tls", "true");
  if (!params.has("authSource")) params.set("authSource", "admin");

  const credentials = url.username
    ? `${url.username}${url.password ? `:${url.password}` : ""}@`
    : "";
  const db = url.pathname && url.pathname !== "/" ? url.pathname : "/";

  return `mongodb://${credentials}${hosts}${db}?${params.toString()}`;
}

export async function connectToDatabase() {
  if (!MONGODB_URL) {
    throw new Error("MONGODB_URL must be set");
  }

  if (!global.mongooseCache) {
    global.mongooseCache = { conn: null, promise: null };
  }

  const cached = global.mongooseCache;

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = (async () => {
      const uri = MONGODB_URL.startsWith("mongodb+srv://")
        ? await resolveSrvUri(MONGODB_URL)
        : MONGODB_URL;

      return mongoose.connect(uri, { bufferCommands: false });
    })();
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Reset so the next request can retry instead of reusing a rejected promise.
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
