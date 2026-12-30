import type { DiagramLayer } from "@/types";

export type ArchitectureTopic = {
  id: string;
  title: string;
  summary: string;
  fits: string;
  tradeOff: string;
} & (
  | { kind: "layers"; layers: DiagramLayer[] }
  | { kind: "flow"; steps: { from: string; to: string; text: string }[] }
);

/** General engineering knowledge, not descriptions of systems built for a client. */
export const architectureTopics: ArchitectureTopic[] = [
  {
    id: "three-tier",
    title: "Three-tier",
    summary:
      "Presentation, business logic and data live in separate tiers, and each tier only talks to the one next to it.",
    fits: "Most business applications, where rules should live in one place whatever the interface.",
    tradeOff:
      "Every request crosses each tier, so simple reads carry some extra work.",
    kind: "layers",
    layers: [
      {
        label: "Presentation",
        layer: "frontend",
        nodes: ["Web app", "Admin dashboard"],
        connection: "HTTP requests",
      },
      {
        label: "Application",
        layer: "backend",
        nodes: ["Validation", "Business rules", "Permissions"],
        connection: "queries",
      },
      { label: "Data", layer: "data", nodes: ["Relational database"] },
    ],
  },
  {
    id: "client-server",
    title: "Client-server",
    summary:
      "Clients own the experience and the server owns shared state. The server never trusts what a client sends.",
    fits: "Products with several clients, such as web and mobile, that share the same data.",
    tradeOff:
      "Clients depend on the network, so loading, failure and stale data all need a design.",
    kind: "layers",
    layers: [
      {
        label: "Clients",
        layer: "frontend",
        nodes: ["Browser", "Mobile app"],
        connection: "HTTPS and WebSocket",
      },
      {
        label: "Server",
        layer: "backend",
        nodes: ["API", "Real-time gateway"],
        connection: "reads and writes",
      },
      { label: "Shared state", layer: "data", nodes: ["Database"] },
    ],
  },
  {
    id: "rest-api",
    title: "REST API",
    summary:
      "A request passes through small, single-purpose steps, so handlers contain business logic and little else.",
    fits: "Resource-oriented APIs that several teams or clients consume.",
    tradeOff:
      "Screens that combine many resources may need extra endpoints to avoid many round trips.",
    kind: "layers",
    layers: [
      {
        label: "Entry",
        layer: "security",
        nodes: ["Rate limit", "Authentication", "Role check"],
        connection: "allowed request",
      },
      {
        label: "Contract",
        layer: "backend",
        nodes: ["Input validation", "Controller"],
        connection: "typed input",
      },
      {
        label: "Domain",
        layer: "backend",
        nodes: ["Service"],
        connection: "data access",
      },
      {
        label: "Persistence",
        layer: "data",
        nodes: ["Repository", "Database"],
      },
    ],
  },
  {
    id: "modular-monolith",
    title: "Modular monolith",
    summary:
      "One deployment, divided into modules that own their data and expose a small public interface to each other.",
    fits: "Growing products that need clear boundaries without running a distributed system.",
    tradeOff:
      "Boundaries hold only while the team enforces them, and all modules scale together.",
    kind: "layers",
    layers: [
      {
        label: "Entry",
        layer: "frontend",
        nodes: ["HTTP API", "Scheduled jobs"],
        connection: "calls a module",
      },
      {
        label: "Modules",
        layer: "backend",
        nodes: ["Users", "Billing", "Catalog"],
        connection: "own tables only",
      },
      {
        label: "Data",
        layer: "data",
        nodes: ["users_*", "billing_*", "catalog_*"],
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    summary:
      "Writes go to one primary database. Replicas and a cache take over reads that can tolerate a short delay.",
    fits: "Applications that read far more often than they write.",
    tradeOff:
      "Replicas lag slightly, so a user may need to read their own change from the primary.",
    kind: "layers",
    layers: [
      {
        label: "Application",
        layer: "backend",
        nodes: ["Transactions", "Connection pool"],
        connection: "writes, and reads that must be current",
      },
      {
        label: "Primary",
        layer: "data",
        nodes: ["Tables", "Indexes", "Constraints"],
        connection: "replicates to",
      },
      { label: "Read side", layer: "data", nodes: ["Read replica", "Cache"] },
    ],
  },
  {
    id: "auth-flow",
    title: "Authentication flow",
    summary:
      "A short-lived access token limits the damage of a leak, and a rotating refresh token keeps people signed in.",
    fits: "APIs used by separate web and mobile clients.",
    tradeOff:
      "Access tokens stay valid until they expire. Server-side sessions are simpler to revoke.",
    kind: "flow",
    steps: [
      {
        from: "Browser",
        to: "API",
        text: "Send email and password over HTTPS.",
      },
      {
        from: "API",
        to: "Database",
        text: "Load the user and compare the password hash.",
      },
      {
        from: "API",
        to: "Browser",
        text: "Return a short-lived access token, and set the refresh token in an HttpOnly cookie.",
      },
      {
        from: "Browser",
        to: "API",
        text: "Call the API with the access token. The API checks the signature, expiry and role.",
      },
      {
        from: "Browser",
        to: "API",
        text: "When the access token expires, exchange the refresh token for a new pair.",
      },
      {
        from: "API",
        to: "Database",
        text: "Mark the old refresh token as used, so a stolen copy can be detected.",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud application",
    summary:
      "Stateless containers sit behind a load balancer. Files, data and slow work move to services built for them.",
    fits: "Applications with uneven traffic that should scale without manual work.",
    tradeOff: "More moving parts to monitor, secure and pay for.",
    kind: "layers",
    layers: [
      {
        label: "Edge",
        layer: "cloud",
        nodes: ["CDN", "Load balancer"],
        connection: "routes to",
      },
      {
        label: "Compute",
        layer: "backend",
        nodes: ["API containers", "Background workers"],
        connection: "stores and queues",
      },
      {
        label: "Services",
        layer: "data",
        nodes: ["Managed database", "Object storage", "Queue"],
      },
    ],
  },
];
