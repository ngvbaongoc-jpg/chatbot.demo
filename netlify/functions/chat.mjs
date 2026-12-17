// 모델은 이 한 곳에서 바꿀 수 있습니다.
const MODEL = "gpt-6-luna";
const INSTRUCTIONS = "한국어로 핵심을 3~5문장 안에서 설명해 주세요.";
const OPENAI_URL = "https://api.openai.com/v1/responses";

const json = (statusCode, body) => new Response(JSON.stringify(body), {
  status: statusCode,
  headers: { "Content-Type": "application/json; charset=utf-8" },
});

export default async (request) => {
  if (request.method !== "POST") {
    return json(405, { error: "POST 요청만 사용할 수 있습니다." });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey?.trim()) {
    return json(503, { code: "missing_key", error: "키 미설정: .env에 OPENAI_API_KEY를 입력하고 서버를 다시 시작해 주세요." });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: "요청 내용을 읽을 수 없습니다." });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 21) {
    return json(400, { error: "대화 메시지를 확인해 주세요." });
  }
  const validMessages = messages.every((message) =>
    message && ["user", "assistant"].includes(message.role) &&
    typeof message.content === "string" && message.content.trim() && message.content.length <= 4000,
  );
  if (!validMessages || messages.at(-1)?.role !== "user") {
    return json(400, { error: "메시지는 4,000자 이내로 입력해 주세요." });
  }

  try {
    // 이 요청 본문에 지침과 현재 페이지의 대화 전체를 담아 보냅니다.
    const openAIResponse = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        instructions: INSTRUCTIONS,
        input: messages.map(({ role, content }) => ({ role, content })),
        reasoning: { effort: "low" },
        max_output_tokens: 500,
      }),
      signal: AbortSignal.timeout(25000),
    });

    // Upstream failures (or proxy errors) may return an empty or non-JSON body.
    // Parse defensively so the function can still return a useful JSON error.
    let result;
    try {
      result = JSON.parse(await openAIResponse.text());
    } catch {
      return json(502, {
        code: "invalid_upstream_response",
        error: "OpenAI에서 읽을 수 있는 응답을 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
      });
    }
    if (!openAIResponse.ok) {
      if (openAIResponse.status === 401 || openAIResponse.status === 403) {
        return json(502, { code: "auth_error", error: "API 키 인증에 실패했습니다. 키가 정확한지 확인해 주세요." });
      }
      if (openAIResponse.status === 429) {
        return json(429, { code: "usage_limit", error: "요청 한도에 도달했거나 사용 한도가 초과되었습니다. 잠시 후 사용량과 결제 설정을 확인해 주세요." });
      }
      return json(502, { code: "upstream_error", error: "OpenAI 요청에 실패했습니다. 잠시 후 다시 시도해 주세요." });
    }

    // REST 응답의 output 여러 항목을 살펴 실제 답변 텍스트를 모읍니다.
    const answer = (result.output || [])
      .filter((item) => item.type === "message" && item.role === "assistant")
      .flatMap((item) => item.content || [])
      .filter((part) => part.type === "output_text" && typeof part.text === "string")
      .map((part) => part.text)
      .join("\n")
      .trim();

    if (!answer) {
      return json(502, { code: "empty_answer", error: "답변 텍스트를 받지 못했습니다. 다시 시도해 주세요." });
    }
    return json(200, { answer });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      return json(504, { code: "timeout", error: "요청 시간이 초과되었습니다. 질문을 짧게 바꾸어 다시 시도해 주세요." });
    }
    return json(502, { code: "network_error", error: "OpenAI에 연결하지 못했습니다. 네트워크를 확인하고 다시 시도해 주세요." });
  }
};
