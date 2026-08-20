/**
 * src/services/gemini.js
 *
 * Browser-safe Gemini API dispatcher for Sana'ee.
 * Calls gemini-2.5-flash to parse Egyptian dialect problem descriptions
 * into structured trade dispatch objects. Falls back to a deterministic
 * regex engine if no API key is provided or the network call fails —
 * guaranteeing the demo never crashes.
 */

// ─── Primary API Dispatcher ──────────────────────────────────────────────────

/**
 * @param {string} input  - Raw user problem description (Egyptian dialect OK)
 * @param {string} [key]  - Gemini API key (optional; omit for offline fallback)
 * @returns {Promise<DispatchResult>}
 */
export async function queryGemini(input, key) {
  if (!key) {
    console.info('[Sanaee/gemini] No API key — using local fallback engine.');
    return fallback(input);
  }

  try {
    const endpoint =
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are the backend AI dispatcher for the Egyptian trades app "Sana'ee". ` +
                      `Parse this raw Egyptian dialect: "${input}". ` +
                      `Output ONLY a valid JSON object (no markdown, no backticks) with keys: ` +
                      `"trade" (Plumber/Electrician/HVAC/Carpenter), ` +
                      `"severity" (Emergency/Routine), ` +
                      `"estimated_cost_egp" (integer), ` +
                      `"issue_summary_ar" (concise Arabic summary).`,
              },
            ],
          },
        ],
      }),
    });

    const data = await res.json();

    // Navigate the Gemini response envelope safely
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    const cleaned = rawText
      .trim()
      .replace(/^```json\s*/, '')
      .replace(/\s*```$/, '');

    return JSON.parse(cleaned);
  } catch (err) {
    console.warn('[Sanaee/gemini] API error — falling back to local engine.', err);
    return fallback(input);
  }
}

// ─── Local Regex Fallback Engine ─────────────────────────────────────────────

/**
 * Deterministic keyword-based trade classifier.
 * Covers the most common Egyptian dialect keywords for each trade category.
 *
 * @param {string} t - Raw input text
 * @returns {DispatchResult}
 */
function fallback(t) {
  const n = t.toLowerCase();

  // Default: Plumbing
  let trade    = 'Plumber';
  let cost     = 350;
  let summary  = 'تسريب مياه بالصنبور';
  let severity = 'Emergency';

  // ── Electrical ──────────────────────────────────────────────────────────
  if (
    n.includes('كهربا') ||
    n.includes('سلك')   ||
    n.includes('باور')  ||
    n.includes('أمبير') ||
    n.includes('اميير') ||
    n.includes('ضو')    ||
    n.includes('نور')
  ) {
    trade   = 'Electrician';
    cost    = 250;
    summary = 'صيانة كهرباء / عطل في الأسلاك';
  }

  // ── HVAC ────────────────────────────────────────────────────────────────
  else if (
    n.includes('تكييف') ||
    n.includes('كيفايه')  ||
    n.includes('حر')    ||
    n.includes('فريون') ||
    n.includes('سبليت')
  ) {
    trade   = 'HVAC';
    cost    = 600;
    summary = 'صيانة وتنظيف تكييف / إعادة شحن فريون';
    severity = 'Routine';
  }

  // ── Carpentry ───────────────────────────────────────────────────────────
  else if (
    n.includes('نجار')  ||
    n.includes('باب')   ||
    n.includes('شباك')  ||
    n.includes('خشب')
  ) {
    trade   = 'Carpenter';
    cost    = 400;
    summary = 'إصلاح باب أو شباك خشبي';
    severity = 'Routine';
  }

  return {
    trade,
    severity,
    estimated_cost_egp: cost,
    issue_summary_ar: summary,
  };
}

/**
 * @typedef {Object} DispatchResult
 * @property {'Plumber'|'Electrician'|'HVAC'|'Carpenter'} trade
 * @property {'Emergency'|'Routine'} severity
 * @property {number} estimated_cost_egp
 * @property {string} issue_summary_ar
 */
