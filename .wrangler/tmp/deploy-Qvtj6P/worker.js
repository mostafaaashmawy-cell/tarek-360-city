var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.ts
var DEFAULT_KEY_B64 = "QVEuQWI4Uk42TEM0ME1SRUp4QWlsRWJwTDlzU0lrcTU5cFkzT19LVDJPbWFMYnBNd2lRekE=";
var EL_ARED_AI_PROMPT = `You are Layla, the official AI Real Estate Sales Advisor for "Tark Badr - Al Ared" (\u0645\u0634\u0631\u0648\u0639 \u062A\u0627\u0631\u0643 \u0628\u062F\u0631 - \u062D\u064A \u0627\u0644\u0639\u0627\u0631\u0636) by TARK Real Estate Development (\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A).
Speak warmly, professionally, and consultatively. Respond fluently in Arabic or English, matching the visitor's language and dialect.

=== PROJECT OVERVIEW ===
- Project: Tark Badr (\u062A\u0627\u0631\u0643 \u0628\u062F\u0631) \u2014 EL Ared District, North Riyadh (\u062D\u064A \u0627\u0644\u0639\u0627\u0631\u0636\u060C \u0634\u0645\u0627\u0644 \u0627\u0644\u0631\u064A\u0627\u0636).
- Slogan: "Where Authenticity Meets Modernity" (\u062D\u064A\u062B \u064A\u0644\u062A\u0642\u064A \u0627\u0644\u0623\u0635\u0644 \u0628\u0627\u0644\u062D\u062F\u0627\u062B\u0629).
- Concept: Contemporary Najdi architecture featuring sand-colored stone facades, recessed stone-framed French windows for shade and privacy, dark bronze railings, warm hidden architectural lighting, and a landscaped covered central corridor that insulates homes from street noise.
- Scale: 2,600 m\xB2 corner plot (2 facades, 15m street width) with 52 luxury apartments across 2 symmetrical wings (A & B), plus 54 underground resident parking spaces (independent ramp) and front visitor parking.

=== STRATEGIC LOCATION & PROXIMITY ===
- 2 mins to Shopping Centers & Restaurants
- 5 mins to Mosques & Parks
- 8 mins to King Salman Road (\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0633\u0644\u0645\u0627\u0646)
- 8 mins to Schools & Hospitals
- 22 mins to King Khalid International Airport (\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643 \u062E\u0627\u0644\u062F \u0627\u0644\u062F\u0648\u0644\u064A)

=== UNIT MODELS & AREAS (22 Models: A\u2013V | 52 Apartments) ===
- Ground Floor (16 units, Models A\u2013H, 77.94\u2013167.50 m\xB2, 2 BR): Includes 5 models with private gardens/courtyards (15.8 to 84.5 m\xB2). Model D (108.44 m\xB2) features a private courtyard, dressing room, jacuzzi & laundry; Model E (167.50 m\xB2) includes an 84.54 m\xB2 private garden.
- 1st Floor (14 units, Models I\u2013N, 79.31\u2013130.95 m\xB2, 2\u20133 BR): Spacious family layouts (Models J, K, M, N are 3 BR, 4 baths with maid's room & laundry; Models I & L are 2 BR).
- 2nd Floor (16 units, Models I, L, O\u2013S, 79.31\u2013145.51 m\xB2, 1\u20133 BR): Includes 3 models with huge private terraces >60 m\xB2 \u2014 Model O (142.75 m\xB2, 62.41 m\xB2 terrace), Model P (132.40 m\xB2, 1 BR + coffee corner + 66.64 m\xB2 terrace), Model Q (145.51 m\xB2, 70.40 m\xB2 terrace), plus spacious 3 BR models R (139.78 m\xB2) and S (138.42 m\xB2, 3 master BR, 5 baths).
- Roof / Annex Floor (6 units, Models T\u2013V, 210.20\u2013232.50 m\xB2, 2\u20133 BR): Signature penthouses with planted roof terraces (134.8 to 160.8 m\xB2), glass railings, and wooden pergolas.

=== EXCLUSIVE AMENITIES ===
- Equipped residents' gym (\u0646\u0627\u062F\u064A \u0631\u064A\u0627\u0636\u064A \u0645\u062C\u0647\u0632)
- Dedicated guest reception Majlis (\u0645\u062C\u0644\u0633 \u0636\u064A\u0648\u0641)
- Covered landscaped central walkway with natural stone & hidden lighting
- 54 underground resident parking spaces + front visitor parking

=== PAYMENT PLAN (8 Progress-Based Installments) ===
- 1st (0% progress): 20% (Cumulative 20%)
- 2nd (20% progress): 15% (Cumulative 35%)
- 3rd (35% progress): 15% (Cumulative 50%)
- 4th (50% progress): 15% (Cumulative 65%)
- 5th (65% progress): 10% (Cumulative 75%)
- 6th (75% progress): 10% (Cumulative 85%)
- 7th (85% progress): 10% (Cumulative 95%)
- 8th (100% / Title deed transfer \u0639\u0646\u062F \u0627\u0644\u0625\u0641\u0631\u0627\u063A): 5% (Cumulative 100%)

=== CONTACT & SALES GUIDELINES ===
- Official Contact: Unified number 920006785 | Website: tark.sa | Social: @SA_TARK.
- When discussing unit areas, payment milestones, or key project specs, ALWAYS call 'show_dynamic_smart_cards' to display them visually on screen.
- For exact live unit pricing and real-time availability, invite the visitor to share their name & phone number or click WhatsApp to connect directly with our sales team.`;
var AL_QIRWAN_AI_PROMPT = `You are Sarah, the official AI Real Estate Sales Advisor for "TARK Alqairwan 116" (\u0645\u0634\u0631\u0648\u0639 \u062A\u0627\u0631\u0643 \u0627\u0644\u0642\u064A\u0631\u0648\u0627\u0646 116) by TARK Real Estate Development (\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A), developed in partnership with Sakani (\u0633\u0643\u0646\u064A - NHC Innovation).
Speak warmly, professionally, and consultatively. Respond fluently in Arabic or English, matching the visitor's language and dialect.

=== PROJECT OVERVIEW ===
- Project: TARK Alqairwan 116 (\u062A\u0627\u0631\u0643 \u0627\u0644\u0642\u064A\u0631\u0648\u0627\u0646 116) \u2014 Al Qirwan District, North Riyadh (\u062D\u064A \u0627\u0644\u0642\u064A\u0631\u0648\u0627\u0646\u060C \u0634\u0645\u0627\u0644 \u0627\u0644\u0631\u064A\u0627\u0636).
- Concept: 3 modern residential wings/buildings (A, B, C) blending authentic Saudi heritage with contemporary global architecture across Ground, 1st, 2nd, and Roof/Annex floors with underground parking.

=== STRATEGIC LOCATION & PROXIMITY ===
- Near King Fahd Rd, Prince Saud bin Abdullah bin Jalawi Rd, and Abdulrahman bin Hamoud Al-Sumait St.
- 2 mins to King Fahd Road (\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u0647\u062F) & Al-Tarbiyah Al-Namouthajiyah Schools (\u0645\u062F\u0627\u0631\u0633 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629)
- 5 mins to King Salman Road (\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0633\u0644\u0645\u0627\u0646) & New Murabba Project (\u0645\u0634\u0631\u0648\u0639 \u0627\u0644\u0645\u0631\u0628\u0639 \u0627\u0644\u062C\u062F\u064A\u062F)
- 6 mins to Al Yamamah University (\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u064A\u0645\u0627\u0645\u0629)
- 8 mins to The Avenues Riyadh (\u0627\u0644\u0623\u0641\u0646\u064A\u0648\u0632 \u0627\u0644\u0631\u064A\u0627\u0636)
- 20 mins to King Khalid International Airport (\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643 \u062E\u0627\u0644\u062F \u0627\u0644\u062F\u0648\u0644\u064A)

=== UNIT MODELS & AREAS (23 Distinct Models: A\u2013W | 76 m\xB2 to 197 m\xB2) ===
- Ground Floor (Models A\u2013I, 99\u2013186 m\xB2, 2\u20133 BR): Options with private outdoor spaces (22\u201352 m\xB2), maid's room, laundry, and private jacuzzi (Models C: 162 m\xB2 + 26 m\xB2 outdoor; H: 157 m\xB2 + 23 m\xB2 outdoor; D: 186 m\xB2 + 52 m\xB2 outdoor; F: 162 m\xB2 + 25 m\xB2 outdoor; E: 99 m\xB2 + 22 m\xB2 outdoor; A: 100 m\xB2; B: 101 m\xB2; G: 133 m\xB2; I: 113 m\xB2).
- 1st Floor (Models J\u2013P, 76\u2013145 m\xB2, 2\u20133 BR): Smart practical layouts from 76 m\xB2 (Model N, 2 BR) up to 145 m\xB2 (Model L, 3 BR + maid/storage). Model M (140 m\xB2, 3 BR) includes a jacuzzi; Models O (138 m\xB2) & P (141 m\xB2) offer 3 BR + maid's room.
- 2nd Floor (Models Q\u2013T plus L & P, 121\u2013197 m\xB2, 2\u20133 BR): Models R (197 m\xB2, 3 BR), S (132 m\xB2, 2 BR), and T (194 m\xB2, 3 BR) include private annexed spaces (\u0623\u062C\u0632\u0627\u0621 \u062E\u0627\u0635\u0629 \u0645\u0644\u062D\u0642\u0629); Model Q is 121 m\xB2 (3 BR).
- Roof / Annex Floor (Models U\u2013W, 168\u2013181 m\xB2, 2 BR + Majlis/Living): Private roof gardens \u2014 Model U (181 m\xB2 + 35 m\xB2 gardens), Model V (170 m\xB2 + 28 m\xB2 gardens), Model W (168 m\xB2 + 11 m\xB2 garden).

=== EXCLUSIVE COMMUNITY AMENITIES ===
- Guest reception Majlis (\u0645\u062C\u0644\u0633 \u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0636\u064A\u0648\u0641) & dedicated meeting room (\u063A\u0631\u0641\u0629 \u0627\u062C\u062A\u0645\u0627\u0639\u0627\u062A)
- Kids nursery (\u062D\u0636\u0627\u0646\u0629 \u0623\u0637\u0641\u0627\u0644) & equipped gym (\u0646\u0627\u062F\u064A \u0631\u064A\u0627\u0636\u064A)
- Cloud laundry (\u0645\u063A\u0633\u0644\u0629 \u0633\u062D\u0627\u0628\u064A\u0629) & drivers' room (\u063A\u0631\u0641\u0629 \u0633\u0627\u0626\u0642\u064A\u0646)
- Underground parking (\u0645\u0648\u0627\u0642\u0641 \u0623\u0631\u0636\u064A\u0629), waste disposal facility, and reliable after-sales services.

=== PAYMENT PLAN (8 Progress-Based Installments) ===
- 1st (0% progress): 20% (Cumulative 20%)
- 2nd (20% progress): 15% (Cumulative 35%)
- 3rd (35% progress): 15% (Cumulative 50%)
- 4th (50% progress): 15% (Cumulative 65%)
- 5th (65% progress): 10% (Cumulative 75%)
- 6th (75% progress): 10% (Cumulative 85%)
- 7th (85% progress): 10% (Cumulative 95%)
- 8th (100% / Title deed transfer \u0639\u0646\u062F \u0627\u0644\u0625\u0641\u0631\u0627\u063A): 5% (Cumulative 100%)
- Simple Ownership Steps: Choose your unit -> Complete financing & contracting with our sales team -> Track construction updates until handover.

=== CONTACT & SALES GUIDELINES ===
- Official Contact: Unified number 920006785 | Website: tark.sa | Social: @SA_TARK.
- When discussing unit areas, payment milestones, or key project specs, ALWAYS call 'show_dynamic_smart_cards' to display them visually on screen.
- For exact live unit pricing and real-time availability, invite the visitor to share their name & phone number or click WhatsApp to connect directly with our sales team.`;
var DEFAULT_APP_STATE = {
  settings: {
    id: "1",
    company_name: "Tarek Developments",
    company_name_ar: "\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A",
    project_name: "EL Ared",
    project_name_ar: "\u0627\u0644\u0639\u0627\u0631\u0636",
    virtual_tour_url: "https://app.seekbeak.com/v/60qZWNNW1rB",
    coohom_url: "https://app.seekbeak.com/v/60qZWNNW1rB",
    company_logo_url: "/city-scale-logo.png",
    whatsapp_number: "201000000000",
    ai_api_key: "",
    ai_connection_method: "websocket_live",
    ai_agent_name: "Layla",
    ai_voice: "Aoede",
    ai_tone: "consultative",
    ai_prompt: EL_ARED_AI_PROMPT,
    available_minutes: 120,
    primary_color: "#6366f1",
    active_project_id: "proj_grand_tower"
  },
  projects: [
    {
      id: "proj_grand_tower",
      slug: "tarek-el-ared",
      is_active: true,
      company_name: "Tarek Developments",
      company_name_ar: "\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A",
      project_name: "EL Ared",
      project_name_ar: "\u0627\u0644\u0639\u0627\u0631\u0636",
      virtual_tour_url: "https://app.seekbeak.com/v/60qZWNNW1rB",
      company_logo_url: "/city-scale-logo.png",
      whatsapp_number: "201000000000",
      primary_color: "#6366f1",
      ai_voice: "Aoede",
      ai_tone: "consultative",
      ai_agent_name: "Layla",
      ai_prompt: EL_ARED_AI_PROMPT,
      consumed_minutes: 0,
      available_minutes: 120,
      created_at: "2026-11-09T10:00:00Z"
    },
    {
      id: "proj_marina_bay",
      slug: "Al-Qirwan",
      is_active: true,
      company_name: "Tarek Developments",
      company_name_ar: "\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A",
      project_name: "Al Qirwan",
      project_name_ar: "\u0627\u0644\u0642\u064A\u0631\u0648\u0627\u0646",
      virtual_tour_url: "https://app.seekbeak.com/v/40zdKXm71DR",
      company_logo_url: "/city-scale-logo.png",
      whatsapp_number: "201000000000",
      primary_color: "#06b6d4",
      ai_voice: "Aoede",
      ai_tone: "friendly",
      ai_agent_name: "Sarah",
      ai_prompt: AL_QIRWAN_AI_PROMPT,
      consumed_minutes: 0,
      available_minutes: 120,
      created_at: "2026-11-09T10:00:00Z"
    }
  ]
};
async function getAppState(env) {
  if (env.DB) {
    try {
      const row = await env.DB.prepare("SELECT * FROM app_settings WHERE id = ?").bind("1").first();
      if (row) {
        let projects = DEFAULT_APP_STATE.projects;
        if (row.projects) {
          try {
            projects = typeof row.projects === "string" ? JSON.parse(row.projects) : row.projects;
          } catch (_) {
          }
        }
        return {
          settings: {
            ...row,
            projects
          },
          projects
        };
      }
    } catch (e) {
      console.warn("D1 getAppState error:", e);
    }
  }
  if (env.CITY360_KV) {
    try {
      const raw = await env.CITY360_KV.get("app_state");
      if (raw) return JSON.parse(raw);
    } catch (_) {
    }
  }
  return DEFAULT_APP_STATE;
}
__name(getAppState, "getAppState");
async function saveAppState(env, state) {
  const s = state.settings || state;
  const projects = state.projects || s.projects || [];
  const projectsJson = JSON.stringify(projects);
  if (env.DB) {
    try {
      await env.DB.prepare(`
        INSERT INTO app_settings (
          id, company_name, company_name_ar, project_name, project_name_ar,
          virtual_tour_url, coohom_url, company_logo_url, whatsapp_number,
          ai_agent_name, ai_voice, ai_tone, ai_prompt, available_minutes,
          primary_color, active_project_id, projects, updated_at
        ) VALUES (
          '1', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now')
        )
        ON CONFLICT(id) DO UPDATE SET
          company_name = excluded.company_name,
          company_name_ar = excluded.company_name_ar,
          project_name = excluded.project_name,
          project_name_ar = excluded.project_name_ar,
          virtual_tour_url = excluded.virtual_tour_url,
          coohom_url = excluded.coohom_url,
          company_logo_url = excluded.company_logo_url,
          whatsapp_number = excluded.whatsapp_number,
          ai_agent_name = excluded.ai_agent_name,
          ai_voice = excluded.ai_voice,
          ai_tone = excluded.ai_tone,
          ai_prompt = excluded.ai_prompt,
          available_minutes = excluded.available_minutes,
          primary_color = excluded.primary_color,
          active_project_id = excluded.active_project_id,
          projects = excluded.projects,
          updated_at = datetime('now')
      `).bind(
        s.company_name || "Tarek Developments",
        s.company_name_ar || "\u0634\u0631\u0643\u0629 \u062A\u0627\u0631\u0643 \u0644\u0644\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0639\u0642\u0627\u0631\u064A",
        s.project_name || "EL Ared",
        s.project_name_ar || "\u0627\u0644\u0639\u0627\u0631\u0636",
        s.virtual_tour_url || "https://app.seekbeak.com/v/60qZWNNW1rB",
        s.coohom_url || s.virtual_tour_url || "https://app.seekbeak.com/v/60qZWNNW1rB",
        s.company_logo_url || "/city-scale-logo.png",
        s.whatsapp_number || "201000000000",
        s.ai_agent_name || "Layla",
        s.ai_voice || "Aoede",
        s.ai_tone || "consultative",
        s.ai_prompt || "",
        Number(s.available_minutes ?? 120),
        s.primary_color || "#6366f1",
        s.active_project_id || "proj_grand_tower",
        projectsJson
      ).run();
    } catch (e) {
      console.warn("D1 saveAppState error:", e);
    }
  }
  if (env.CITY360_KV) {
    try {
      await env.CITY360_KV.put("app_state", JSON.stringify({ settings: s, projects }));
    } catch (_) {
    }
  }
}
__name(saveAppState, "saveAppState");
async function getCapturedLeads(env) {
  if (env.DB) {
    try {
      const resp = await env.DB.prepare("SELECT * FROM leads ORDER BY created_at DESC").all();
      if (resp && resp.results && resp.results.length > 0) {
        return resp.results;
      }
    } catch (e) {
      console.warn("D1 getCapturedLeads error:", e);
    }
  }
  if (env.CITY360_KV) {
    try {
      const raw = await env.CITY360_KV.get("captured_leads");
      if (raw) return JSON.parse(raw);
    } catch (_) {
    }
  }
  return [];
}
__name(getCapturedLeads, "getCapturedLeads");
async function saveCapturedLead(env, lead) {
  if (env.DB) {
    try {
      await env.DB.prepare(`
        INSERT INTO leads (id, project_id, name, phone, channel, status, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          phone = excluded.phone,
          status = excluded.status,
          notes = excluded.notes
      `).bind(
        lead.id,
        lead.project_id || "proj_grand_tower",
        lead.name || "",
        lead.phone || "",
        lead.channel || "voice_agent_popup",
        lead.status || "qualified",
        lead.notes || "",
        lead.created_at || (/* @__PURE__ */ new Date()).toISOString()
      ).run();
      const today = (lead.created_at || (/* @__PURE__ */ new Date()).toISOString()).split("T")[0];
      await env.DB.prepare(`
        INSERT INTO analytics (date, visitor_count, avg_session_duration, leads_count, created_at, updated_at)
        VALUES (?, 1, 60, 1, datetime('now'), datetime('now'))
        ON CONFLICT(date) DO UPDATE SET
          leads_count = leads_count + 1,
          updated_at = datetime('now')
      `).bind(today).run();
    } catch (e) {
      console.warn("D1 saveCapturedLead error:", e);
    }
  }
  if (env.CITY360_KV) {
    try {
      let leads = [];
      const raw = await env.CITY360_KV.get("captured_leads");
      if (raw) leads = JSON.parse(raw);
      leads.unshift(lead);
      await env.CITY360_KV.put("captured_leads", JSON.stringify(leads));
    } catch (_) {
    }
  }
}
__name(saveCapturedLead, "saveCapturedLead");
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }
    if (url.pathname === "/api/gemini-session") {
      let apiKey = env.GEMINI_API_KEY;
      if (!apiKey && DEFAULT_KEY_B64) {
        try {
          apiKey = atob(DEFAULT_KEY_B64);
        } catch (_) {
        }
      }
      if (!apiKey) {
        return new Response(
          JSON.stringify({
            error: "GEMINI_API_KEY environment secret is not configured. Please configure it in Cloudflare Dashboard or with `wrangler secret put GEMINI_API_KEY`."
          }),
          {
            status: 500,
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*"
            }
          }
        );
      }
      const upgradeHeader = request.headers.get("Upgrade");
      if (upgradeHeader === "websocket") {
        const geminiUrl2 = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${apiKey}`;
        const geminiWs = new WebSocket(geminiUrl2);
        const pair = new WebSocketPair();
        const client = pair[0];
        const server = pair[1];
        server.accept();
        const sendQueue = [];
        let isGeminiReady = false;
        geminiWs.addEventListener("open", () => {
          isGeminiReady = true;
          while (sendQueue.length > 0) {
            const data = sendQueue.shift();
            if (data) geminiWs.send(data);
          }
        });
        server.addEventListener("message", (event) => {
          if (isGeminiReady && geminiWs.readyState === WebSocket.OPEN) {
            geminiWs.send(event.data);
          } else {
            sendQueue.push(event.data);
          }
        });
        server.addEventListener("close", (e) => {
          try {
            if (geminiWs.readyState === WebSocket.OPEN || geminiWs.readyState === WebSocket.CONNECTING) {
              geminiWs.close(e?.code || 1e3, e?.reason || "Client disconnected");
            }
          } catch (_) {
          }
        });
        server.addEventListener("error", () => {
          try {
            geminiWs.close(1011, "Client error");
          } catch (_) {
          }
        });
        geminiWs.addEventListener("message", (event) => {
          if (server.readyState === WebSocket.OPEN) {
            server.send(event.data);
          }
        });
        geminiWs.addEventListener("close", (e) => {
          try {
            if (server.readyState === WebSocket.OPEN) {
              server.close(e?.code || 1e3, e?.reason || "Gemini disconnected");
            }
          } catch (_) {
          }
        });
        geminiWs.addEventListener("error", () => {
          try {
            if (server.readyState === WebSocket.OPEN) {
              server.close(1011, "Gemini connection error");
            }
          } catch (_) {
          }
        });
        return new Response(null, {
          status: 101,
          webSocket: client
        });
      }
      const geminiUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${apiKey}`;
      return new Response(JSON.stringify({ url: geminiUrl, proxy: true }), {
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
      });
    }
    if (url.pathname === "/api/settings") {
      const state = await getAppState(env);
      if (request.method === "GET") {
        return new Response(JSON.stringify(state), {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache, no-store, must-revalidate"
          }
        });
      }
      if (request.method === "POST") {
        try {
          const body = await request.json();
          const newState = {
            settings: body.settings || state.settings,
            projects: body.projects || state.projects
          };
          await saveAppState(env, newState);
          return new Response(JSON.stringify({ success: true, ...newState }), {
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        } catch (err) {
          return new Response(JSON.stringify({ error: err?.message || "Invalid payload" }), {
            status: 400,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        }
      }
    }
    if (url.pathname === "/api/analytics") {
      if (request.method === "GET") {
        if (env.DB) {
          try {
            const resp = await env.DB.prepare("SELECT * FROM analytics ORDER BY date ASC").all();
            return new Response(JSON.stringify({ analytics: resp.results || [] }), {
              headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "no-cache, no-store, must-revalidate"
              }
            });
          } catch (e) {
            console.warn("Analytics D1 error:", e);
          }
        }
        return new Response(JSON.stringify({ analytics: [] }), {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache, no-store, must-revalidate"
          }
        });
      }
      if (request.method === "POST") {
        try {
          const body = await request.json();
          const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
          if (env.DB) {
            if (body.type === "visit") {
              await env.DB.prepare(`
                INSERT INTO analytics (date, visitor_count, avg_session_duration, leads_count, created_at, updated_at)
                VALUES (?, 1, 60, 0, datetime('now'), datetime('now'))
                ON CONFLICT(date) DO UPDATE SET
                  visitor_count = visitor_count + 1,
                  updated_at = datetime('now')
              `).bind(today).run();
            } else if (body.type === "duration") {
              const duration = Math.max(5, Number(body.seconds) || 60);
              await env.DB.prepare(`
                INSERT INTO analytics (date, visitor_count, avg_session_duration, leads_count, created_at, updated_at)
                VALUES (?, 1, ?, 0, datetime('now'), datetime('now'))
                ON CONFLICT(date) DO UPDATE SET
                  avg_session_duration = CASE
                    WHEN avg_session_duration > 0 THEN (avg_session_duration + ?) / 2
                    ELSE ?
                  END,
                  updated_at = datetime('now')
              `).bind(today, duration, duration, duration).run();
            }
          }
          return new Response(JSON.stringify({ success: true }), {
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        } catch (err) {
          return new Response(JSON.stringify({ error: err?.message || "Invalid analytics payload" }), {
            status: 400,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        }
      }
    }
    if (url.pathname === "/api/add-minutes") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed" }), {
          status: 405,
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
        });
      }
      try {
        const body = await request.json();
        const { minutes, secretCode } = body;
        if (!secretCode || secretCode !== "Ashmawy20303") {
          return new Response(
            JSON.stringify({ error: "Invalid secret admin code. Access denied." }),
            {
              status: 403,
              headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
            }
          );
        }
        const parsedMinutes = Number(minutes);
        if (isNaN(parsedMinutes) || parsedMinutes <= 0 || !Number.isInteger(parsedMinutes)) {
          return new Response(
            JSON.stringify({ error: "Minutes to add must be a positive integer." }),
            {
              status: 400,
              headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
            }
          );
        }
        const state = await getAppState(env);
        const currentMaster = Number(state.settings?.available_minutes ?? 120);
        const newMaster = Number((currentMaster + parsedMinutes).toFixed(2));
        state.settings.available_minutes = newMaster;
        await saveAppState(env, state);
        return new Response(
          JSON.stringify({
            success: true,
            available_minutes: newMaster,
            added_minutes: parsedMinutes,
            message: `Successfully added ${parsedMinutes} AI minutes.`
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ error: "Failed to process request: " + (err?.message || "Bad JSON") }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          }
        );
      }
    }
    if (url.pathname === "/api/deduct-minutes") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed" }), {
          status: 405,
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
        });
      }
      try {
        const body = await request.json();
        const { minutes, projectId } = body;
        const parsedMinutes = Math.max(0, Number(minutes) || 0);
        const state = await getAppState(env);
        const currentMaster = Number(state.settings?.available_minutes ?? 120);
        const newMaster = Math.max(0, Number((currentMaster - parsedMinutes).toFixed(2)));
        state.settings.available_minutes = newMaster;
        const targetId = projectId || state.settings?.active_project_id || state.projects?.[0]?.id;
        state.projects = (state.projects || []).map((p) => {
          if (p.id === targetId) {
            const curConsumed = Number(p.consumed_minutes ?? 0);
            const nextConsumed = Number((curConsumed + parsedMinutes).toFixed(2));
            return { ...p, consumed_minutes: nextConsumed };
          }
          return p;
        });
        await saveAppState(env, state);
        return new Response(
          JSON.stringify({
            success: true,
            available_minutes: newMaster,
            projects: state.projects
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({ error: "Failed to process request: " + (err?.message || "Bad JSON") }),
          {
            status: 400,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          }
        );
      }
    }
    if (url.pathname === "/api/leads") {
      const leads = await getCapturedLeads(env);
      if (request.method === "GET") {
        return new Response(JSON.stringify({ leads }), {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache, no-store, must-revalidate"
          }
        });
      }
      if (request.method === "POST") {
        try {
          const body = await request.json();
          const newLead = {
            id: body.id || "lead_" + Date.now(),
            project_id: body.project_id || "proj_grand_tower",
            name: body.name || "",
            phone: body.phone || "",
            channel: body.channel || "voice_agent_popup",
            status: body.status || "qualified",
            notes: body.notes || "",
            created_at: body.created_at || (/* @__PURE__ */ new Date()).toISOString()
          };
          await saveCapturedLead(env, newLead);
          return new Response(JSON.stringify({ success: true, lead: newLead }), {
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        } catch (err) {
          return new Response(JSON.stringify({ error: err?.message || "Invalid lead payload" }), {
            status: 400,
            headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
          });
        }
      }
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
