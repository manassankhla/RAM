import { POST } from "./app/mcp/route";

async function runTest() {
  console.log("=== Running MCP Tool Call Test ===");
  const payload = {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: {
      name: "search_jewellery",
      arguments: {
        occasion: "Wedding",
        outfitColor: "Red",
        outfitType: "Lehenga",
        style: "Royal",
      },
    },
  };

  const req = new Request("http://localhost:3000/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
    },
    body: JSON.stringify(payload),
  });

  const res = await POST(req);
  console.log("HTTP Status:", res.status);
  const text = await res.text();
  console.log("Response Raw Text:\n", text);

  // Parse SSE data event
  const lines = text.split("\n");
  const dataLine = lines.find(line => line.startsWith("data:"));
  if (dataLine) {
    const jsonStr = dataLine.substring(5).trim();
    const data = JSON.parse(jsonStr);
    console.log("Response JSON:");
    console.log(JSON.stringify(data, null, 2));

    // Verify format
    if (data.result && data.result.content && data.result.content[0]) {
      const textStr = data.result.content[0].text;
      console.log("\nDecoded Tool Content Text:");
      console.log(JSON.stringify(JSON.parse(textStr), null, 2));
    }
  }
}

async function runErrorTest() {
  console.log("\n=== Running MCP Validation Error Test ===");
  const payload = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: {
      name: "search_jewellery",
      arguments: {
        occasion: "", // Should trigger validation error
        outfitColor: "Red",
        outfitType: "Lehenga",
        style: "", // Missing/empty
      },
    },
  };

  const req = new Request("http://localhost:3000/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
    },
    body: JSON.stringify(payload),
  });

  const res = await POST(req);
  console.log("HTTP Status:", res.status);
  const text = await res.text();
  console.log("Response Raw Text:\n", text);

  // Parse SSE data event
  const lines = text.split("\n");
  const dataLine = lines.find(line => line.startsWith("data:"));
  if (dataLine) {
    const jsonStr = dataLine.substring(5).trim();
    const data = JSON.parse(jsonStr);
    console.log("Response JSON:");
    console.log(JSON.stringify(data, null, 2));
  }
}

async function runResourceTest() {
  console.log("\n=== Running MCP Resource Read Test ===");
  const payload = {
    jsonrpc: "2.0",
    id: 3,
    method: "resources/read",
    params: {
      uri: "ui://widget/jewellery-carousel",
    },
  };

  const req = new Request("http://localhost:3000/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
    },
    body: JSON.stringify(payload),
  });

  const res = await POST(req);
  console.log("HTTP Status:", res.status);
  const text = await res.text();
  console.log("Response Raw Text length:", text.length);

  // Parse SSE data event
  const lines = text.split("\n");
  const dataLine = lines.find(line => line.startsWith("data:"));
  if (dataLine) {
    const jsonStr = dataLine.substring(5).trim();
    const data = JSON.parse(jsonStr);
    console.log("Response JSON Structure:");
    console.log(
      JSON.stringify(
        {
          jsonrpc: data.jsonrpc,
          id: data.id,
          result: {
            contents: data.result?.contents?.map((c: any) => ({
              uri: c.uri,
              mimeType: c.mimeType,
              textSnippet: c.text ? c.text.substring(0, 100) + "..." : null,
            })),
          },
        },
        null,
        2
      )
    );
  }
}

async function run() {
  await runTest();
  await runErrorTest();
  await runResourceTest();
}

run().catch(console.error);
