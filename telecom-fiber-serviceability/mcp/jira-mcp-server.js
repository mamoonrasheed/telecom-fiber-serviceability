#!/usr/bin/env node
import axios from "axios";
import readline from "readline";


const jira = axios.create({
  baseURL: process.env.JIRA_BASE_URL,
  auth: {
    username: process.env.JIRA_EMAIL,
    password: process.env.JIRA_API_TOKEN
  }
});

async function handleRequest(req) {
  const { tool, params, id } = req;

  try {
    if (tool === "getIssue") {
      const res = await jira.get(`/rest/api/3/issue/${params.key}`);
      return { id, ok: true, result: res.data };
    }

    if (tool === "addComment") {
      const res = await jira.post(`/rest/api/3/issue/${params.key}/comment`, {
        body: params.comment
      });
      return { id, ok: true, result: res.data };
    }

    if (tool === "transitionIssue") {
      const res = await jira.post(`/rest/api/3/issue/${params.key}/transitions`, {
        transition: { id: params.transitionId }
      });
      return { id, ok: true, result: res.data };
    }

    if (tool === "searchIssues") {
      const res = await jira.get(`/rest/api/3/search`, {
        params: { jql: params.jql }
      });
      return { id, ok: true, result: res.data };
    }

    return { id, ok: false, error: "Unknown tool" };
  } catch (e) {
    return { id, ok: false, error: e.toString() };
  }
}

// Simple stdin/stdout loop (replace with your MCP protocol transport)
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on("line", async (line) => {
  try {
    const req = JSON.parse(line);
    const res = await handleRequest(req);
    process.stdout.write(JSON.stringify(res) + "\n");
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.toString() }) + "\n");
  }
});
