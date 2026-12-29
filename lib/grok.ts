type Message = { role: "user" | "assistant"; content: string };
type Output = { type: string; content?: {type: string; text?: string}[] };

export async function askGrok(system: string, messages: Message[], key: string) {
  const response = await fetch("https://api.x.ai/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.XAI_MODEL?.trim() || "grok-4.7",
      input: [{ role: "system", content: system }, ...messages],
      store: false,
      max_output_tokens: 1800,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(40000),
  });
  if (!response.ok) throw new Error("xAI HTTP " + response.status);
  const data = await response.json();
  const output: Output[] = data.output ?? [];
  const answer = output.filter(item => item.type === "message")
    .flatMap(item => item.content ?? [])
    .filter(part => part.type === "output_text")
    .map(part => part.text?.trim()).filter(Boolean).join("\n");
  if (!answer) throw new Error("Resposta vazia da xAI");
  return answer;
}
