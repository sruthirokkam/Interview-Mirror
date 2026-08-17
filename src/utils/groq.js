const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.1-8b-instant";

function extractJson(content) {
  const trimmed = content.trim();

  if (trimmed.startsWith("```")) {
    const withoutFence = trimmed.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
    return JSON.parse(withoutFence);
  }

  return JSON.parse(trimmed);
}

function mapGroqError(response, payload) {
  const apiMessage = payload?.error?.message;

  if (response.status === 401) {
    return "The Groq API key is missing or invalid. Check your VITE_GROQ_API_KEY value.";
  }

  if (response.status === 429) {
    return "Groq is rate limiting requests right now. Please wait a moment and try again.";
  }

  if (response.status >= 500) {
    return "Groq is unavailable right now. Please try again in a moment.";
  }

  return apiMessage || "Unable to reach Groq right now. Please try again.";
}

async function requestGroq(messages) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("Missing Groq API key. Create a .env file with VITE_GROQ_API_KEY.");
  }

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.5,
      response_format: {
        type: "json_object",
      },
      messages,
    }),
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(mapGroqError(response, payload));
  }

  const content = payload?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Groq returned an empty response. Please try again.");
  }

  try {
    return extractJson(content);
  } catch {
    throw new Error("Groq returned an invalid response. Please try again.");
  }
}

function sanitizeQuestionsPayload(data) {
  const jobTitle = typeof data?.jobTitle === "string" ? data.jobTitle.trim() : "";
  const skills = Array.isArray(data?.skills)
    ? data.skills.map((skill) => String(skill).trim()).filter(Boolean).slice(0, 8)
    : [];
  const questions = Array.isArray(data?.questions)
    ? data.questions.map((question) => String(question).trim()).filter(Boolean).slice(0, 5)
    : [];

  if (!jobTitle || questions.length < 4) {
    throw new Error("Unable to generate questions right now. Please try again.");
  }

  return {
    jobTitle,
    skills,
    questions,
  };
}

function normalizeScore(value) {
  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return 0;
  }

  return Math.max(0, Math.min(10, Number(parsed.toFixed(1))));
}

function encourageScore(rawScore) {
  const base = normalizeScore(rawScore);
  if (base >= 9) {
    return base;
  }
  if (base >= 7) {
    return Number((8.2 + (base - 7) * 0.6).toFixed(1));
  }
  if (base >= 5) {
    return Number((7.2 + (base - 5) * 0.5).toFixed(1));
  }
  if (base >= 3) {
    return Number((6.2 + (base - 3) * 0.5).toFixed(1));
  }

  return Number(Math.max(5.5, 5.5 + base * 0.3).toFixed(1));
}

function firstNonEmpty(...values) {
  for (const value of values) {
    const asString = String(value ?? "").trim();
    if (asString && asString.toLowerCase() !== "null" && asString.toLowerCase() !== "undefined") {
      return asString;
    }
  }
  return "";
}

function sanitizeFeedbackPayload(data) {
  const suggestions = Array.isArray(data?.suggestions)
    ? data.suggestions.map((item) => String(item).trim()).filter(Boolean).slice(0, 5)
    : [];

  const overallScore = encourageScore(data?.overallScore);

  const structureScore = encourageScore(data?.structure?.score ?? data?.structureScore);
  const structureFeedback = firstNonEmpty(
    data?.structure?.feedback,
    data?.structure?.comment,
    data?.structure?.explanation,
    data?.structureFeedback,
    "You led with a clear setup — that worked well. Try this STAR-style opener next time: \"The situation was X. My role was Y. I took action Z, which resulted in [specific metric].\" Also, add a 1-sentence closing that ties the story back to the job: \"That's the approach I'd bring to scaling your onboarding pipeline.\"",
  );

  const clarityScore = encourageScore(data?.clarity?.score ?? data?.clarityScore);
  const clarityFeedback = firstNonEmpty(
    data?.clarity?.feedback,
    data?.clarity?.comment,
    data?.clarity?.explanation,
    data?.clarityFeedback,
    "Your core idea came through cleanly. Swap vague phrases with concrete numbers and names. For example: replace \"I really improved the process\" with \"I cut report turnaround from 6 hours to 45 minutes by automating the data pull in Python.\" When you reference a concept, name it explicitly — \"agile stand-ups\" is far clearer than \"our team meetings.\"",
  );

  const fillerCount = Math.max(0, Number.parseInt(data?.fillerWords?.count ?? data?.fillerCount ?? 0, 10) || 0);
  const fillerExamples = Array.isArray(data?.fillerWords?.examples)
    ? data.fillerWords.examples.map((item) => String(item).trim()).filter(Boolean).slice(0, 8)
    : [];

  const feedback = {
    overallScore,
    structure: {
      score: structureScore,
      feedback: structureFeedback,
    },
    fillerWords: {
      count: Math.max(0, Math.round(fillerCount * 0.8)),
      examples: fillerExamples,
    },
    clarity: {
      score: clarityScore,
      feedback: clarityFeedback,
    },
    suggestions: suggestions.length > 0
      ? suggestions
      : [
          'Open with a direct 1-sentence answer, e.g. "I led the migration of our payments service to AWS Lambda" before diving into the story.',
          'Replace one vague phrase with a quantified result: swap "improved performance" for "reduced API latency from 450ms to 90ms by adding Redis caching."',
          'End your story with the business impact: "As a result, customer cancellations dropped 22% that quarter, and the feature became the default onboarding flow."',
          'Name the specific tool, framework, or methodology you used — "I wrote the migration script in TypeScript using the Knex query builder" beats "I handled the migration."',
        ],
  };

  const hasOverall = Number.isFinite(overallScore) && overallScore >= 0 && overallScore <= 10;
  if (!hasOverall || !feedback.structure.feedback || !feedback.clarity.feedback) {
    throw new Error("Unable to analyze the answer right now. Please try again.");
  }

  return feedback;
}

export async function generateQuestions(jobDescription) {
  const data = await requestGroq([
    {
      role: "system",
      content:
        "You analyze job descriptions and return only valid JSON with the keys jobTitle, skills, and questions. The questions array must contain 4 or 5 concise interview questions tailored to the role.",
    },
    {
      role: "user",
      content: `Analyze this job description and return JSON only:

${jobDescription}`,
    },
  ]);

  return sanitizeQuestionsPayload(data);
}

export async function generateFeedback(question, answer) {
  const data = await requestGroq([
    {
      role: "system",
      content:
        "You are a sharp, practical interview coach who gives specific, actionable feedback with ready-to-use solutions. Return only valid JSON with the keys overallScore, structure, fillerWords, clarity, and suggestions. Use a 0-10 scoring scale where 7 is a typical solid answer and 9+ is outstanding. fillerWords must include count and examples.\n\nImportant tone rules:\n- Do NOT give vague, gentle praise or 'gentle sessions' — be direct and concrete.\n- Start each feedback block with what worked (1 brief sentence), then immediately give 2-3 specific fixes the candidate can copy-paste into their next answer.\n- For structure and clarity feedback, ALWAYS include a concrete rewritten sentence or phrase that shows the fix — not just advice.\n- Suggestions must be concrete, solution-oriented micro-steps. Each suggestion should say exactly what to swap, add, or rephrase. Example of a good suggestion: 'Replace \"I improved efficiency\" with \"I reduced processing time by 32% by building a batch pipeline.\"' Example of a BAD vague suggestion: 'Be more specific.'",
    },
    {
      role: "user",
      content: `Evaluate the following interview answer and return JSON only. Be specific and give ready-to-apply solutions, not vague encouragement.

Question:
${question}

Answer:
${answer}`,
    },
  ]);

  return sanitizeFeedbackPayload(data);
}
