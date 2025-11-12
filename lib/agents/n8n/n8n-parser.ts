export interface N8NWorkflow {
  name: string;
  nodes: N8NNode[];
  // normalized flat map: connections[fromNodeId] -> N8NConnection[]
  connections: Record<string, N8NConnection[]>;
  // keep original raw export so you can debug or re-use it if needed
  rawConnections?: Record<string, Record<string, N8NConnection[][]>>;
  settings?: Record<string, unknown>;
  description?: string;
}

export interface N8NNode {
  id: string;
  name: string;
  type: string;
  typeVersion?: number;
  position?: [number, number];
  parameters?: Record<string, unknown>;
  credentials?: Record<string, unknown>;
}

export interface N8NConnection {
  node: string;
  type: string;
  index?: number;
}

export function parseN8NWorkflow(json: string): N8NWorkflow | null {
  try {
    const data = JSON.parse(json);

    if (!data.nodes || !Array.isArray(data.nodes)) {
      console.warn("Workflow missing nodes array");
      return null;
    }

    function flattenConnections(input: unknown): N8NConnection[] {
      const out: N8NConnection[] = [];
      const walk = (v: unknown) => {
        if (Array.isArray(v)) {
          v.forEach(walk);
          return;
        }
        if (v && typeof v === "object") {
          if ("node" in (v as Record<string, unknown>)) {
            const maybe = v as unknown as N8NConnection;
            if (typeof maybe.node === "string") out.push(maybe);
            return;
          }
          Object.values(v).forEach(walk);
        }
      };
      walk(input);
      return out;
    }

    const rawConnections = (data.connections || {}) as Record<
      string,
      Record<string, N8NConnection[][]>
    >;
    const normalizedConnections: Record<string, N8NConnection[]> = {};

    Object.entries(rawConnections).forEach(([fromNodeId, raw]) => {
      normalizedConnections[fromNodeId] = flattenConnections(raw);
    });

    return {
      name: data.name || "Untitled Workflow",
      nodes: data.nodes,
      connections: normalizedConnections,
      rawConnections,
      settings: data.settings,
      description: data.description,
    };
  } catch (e) {
    console.warn("Failed to parse workflow JSON:", e);
    return null;
  }
}

export function getNodeDependencies(
  workflow: N8NWorkflow
): Map<string, string[]> {
  const dependencies = new Map<string, string[]>();

  Object.entries(workflow.connections || {}).forEach(
    ([fromNodeId, outputs]) => {
      const deps: string[] = [];

      if (outputs && typeof outputs === "object") {
        // outputs is a map of outputName -> N8NConnection[]
        Object.values(outputs).forEach((outputValue) => {
          if (!Array.isArray(outputValue)) return;

          // outputValue is expected to be an array of arrays (multiple outputs / indices)
          outputValue.forEach((maybeArrayOrConn) => {
            if (Array.isArray(maybeArrayOrConn)) {
              // inner array of connections
              maybeArrayOrConn.forEach((conn) => {
                if (conn && typeof (conn as N8NConnection).node === "string") {
                  deps.push((conn as N8NConnection).node);
                }
              });
            } else if (
              maybeArrayOrConn &&
              typeof (maybeArrayOrConn as N8NConnection).node === "string"
            ) {
              // sometimes shape may be flattened to a single connection
              deps.push((maybeArrayOrConn as N8NConnection).node);
            }
          });
        });
      } else {
        console.warn(
          `Invalid connections structure for node ${fromNodeId}:`,
          outputs
        );
      }

      dependencies.set(fromNodeId, deps);
    }
  );

  // Ensure every node id is present in the map (no deps => [])
  workflow.nodes.forEach((n) => {
    if (!dependencies.has(n.id)) dependencies.set(n.id, []);
  });

  return dependencies;
}

export function groupNodesByDependency(workflow: N8NWorkflow): string[][] {
  const dependencies = getNodeDependencies(workflow);
  const visited = new Set<string>();
  const groups: string[][] = [];

  // Find all independent nodes (no dependencies)
  const independent = workflow.nodes
    .filter((node) => {
      const deps = dependencies.get(node.id) || [];
      return deps.length === 0;
    })
    .map((n) => n.id);

  if (independent.length > 0) {
    groups.push(independent);
    independent.forEach((id) => visited.add(id));
  }

  // Find dependent groups
  while (visited.size < workflow.nodes.length) {
    const nextGroup = workflow.nodes
      .filter((node) => {
        if (visited.has(node.id)) return false;
        const nodeDeps = dependencies.get(node.id) || [];
        return (
          nodeDeps.length === 0 || nodeDeps.every((dep) => visited.has(dep))
        );
      })
      .map((n) => n.id);

    if (nextGroup.length === 0) break;

    groups.push(nextGroup);
    nextGroup.forEach((id) => visited.add(id));
  }

  return groups;
}
