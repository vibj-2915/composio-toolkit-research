"""
Thin wrapper around Anthropic + Composio that gives the research agent in
research_agent.py a real web-search / web-fetch tool loop.

This is the piece that makes it an *agent* rather than a single completion:
the model can issue multiple tool calls (search -> fetch -> search again)
before returning its final structured JSON row.
"""

import json
from anthropic import Anthropic

try:
    from composio import Composio
except ImportError:
    Composio = None  # composio-core is an optional dep for local dry-runs


class ResearchClient:
    def __init__(self, anthropic_key: str, composio_key: str | None = None):
        self.anthropic = Anthropic(api_key=anthropic_key)
        self.composio = Composio(api_key=composio_key) if (Composio and composio_key) else None

    def _tools(self):
        if self.composio:
            # Composio-hosted web search + fetch + (optional) hosted browser
            # toolkits — this is the "using Composio's own SDK/MCP to build
            # it" the assignment explicitly asks for.
            return self.composio.tools.get(
                user_id="research-agent",
                toolkits=["WEBTOOLS"],
            )
        # Fallback: native Anthropic web_search tool if Composio key isn't set
        return [{"type": "web_search_20250305", "name": "web_search"}]

    def research(self, prompt: str, max_tool_turns: int = 6) -> str:
        messages = [{"role": "user", "content": prompt}]
        tools = self._tools()

        for _ in range(max_tool_turns):
            resp = self.anthropic.messages.create(
                model="claude-opus-4-1",
                max_tokens=1500,
                tools=tools,
                messages=messages,
            )

            if resp.stop_reason != "tool_use":
                # Model returned its final JSON answer
                text = "".join(b.text for b in resp.content if b.type == "text")
                return _extract_json(text)

            # Feed the assistant turn + tool results back in, then loop
            messages.append({"role": "assistant", "content": resp.content})
            if self.composio:
                result = self.composio.provider.handle_tool_calls(response=resp, user_id="research-agent")
                messages.append({"role": "user", "content": result})
            else:
                # native web_search tool_use blocks are auto-executed server-side
                messages.append({"role": "user", "content": [
                    {"type": "tool_result", "tool_use_id": b.id, "content": "see search results above"}
                    for b in resp.content if b.type == "tool_use"
                ]})

        raise TimeoutError("Research agent did not converge on a final answer in time")


def _extract_json(text: str) -> str:
    text = text.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    json.loads(text)  # validate — raises if malformed, which is the point
    return text
