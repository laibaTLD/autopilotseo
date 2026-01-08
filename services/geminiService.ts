

import { GoogleGenAI, Type } from "@google/genai";
import { BusinessInfo, MarketAnalysisResult, PagePlan, DesignSystem } from "../types";

// Helper to get a client instance with the best available key
const getAiClient = (userApiKey?: string) => {
  // Safe check for process env
  let envKey = undefined;
  try {
    if (typeof process !== 'undefined' && process.env) {
      envKey = process.env.API_KEY;
    }
  } catch (e) {
    // ignore
  }

  const key = userApiKey || envKey;
  
  if (!key) {
    throw new Error("API Key is missing. Please set it in Settings.");
  }
  return new GoogleGenAI({ apiKey: key });
};

/**
 * Step 1: Analyze Market using Search and Maps Grounding.
 */
export async function gatherMarketIntelligence(
  info: BusinessInfo, 
  lat: number | null, 
  lng: number | null, 
  apiKey?: string,
  gscId?: string,
  ga4Id?: string,
  onUsage?: (usage: any) => void
): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";
  
  let gscContext = "";
  if (gscId) {
    gscContext = `
    CONNECTED DATA:
    - Google Search Console ID: ${gscId}
    - Google Analytics 4 ID: ${ga4Id}
    Please simulate insights derived from these connected accounts, such as "top performing pages" or "high bounce rate areas" that usually appear for this type of business.
    `;
  }

  let prompt = `
    I need a deep competitive analysis for a business named "${info.name}" located in "${info.location}" providing "${info.serviceType}".
    ${info.websiteUrl ? `They already have a website at: ${info.websiteUrl}.` : ""}
    
    ${gscContext}

    Please perform the following actions using Google Search and Maps:
    1. Search for "${info.serviceType} in ${info.location}" to identify 3-5 real competitors. Classify them as "Leader", "Challenger", or "Niche".
    2. Search for "Best ${info.serviceType} in ${info.location}" to see what listicles or directories rank.
    3. Analyze the competitors' weaknesses. What content are they missing?
    4. Identify specific "Problems" or "Use Cases" customers in this area have regarding this service.
    
    ${info.websiteUrl ? `
    IMPORTANT: Visit the user's existing website (${info.websiteUrl}) if possible or search for it.
    Describe their "Design System" in detail:
    - What is their primary brand color? (Guess the hex code if possible)
    - Is their header white, dark, or colored?
    - What specific visible links are in their navigation header? (e.g. Home, About, Services, Contact)
    - What style of fonts do they use? (e.g. Sans-serif, Serif, or a specific family like 'Roboto' or 'Open Sans')
    - Describe their logo text/icon style.
    ` : ""}

    Provide a detailed report used to build a programmatic SEO strategy.
  `;

  const tools: any[] = [{ 
    googleSearch: {}, 
    googleMaps: {} 
  }];
  
  const toolConfig: any = {};

  if (lat && lng) {
    toolConfig.retrievalConfig = {
      latLng: {
        latitude: lat,
        longitude: lng
      }
    };
  }

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      tools: tools,
      toolConfig: Object.keys(toolConfig).length > 0 ? toolConfig : undefined,
    },
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  return response.text || "No analysis generated.";
}

/**
 * Step 2: Structure the Intelligence into the 5-Cluster Blueprint.
 */
export async function performFullAnalysis(
  info: BusinessInfo, 
  lat: number | null, 
  lng: number | null, 
  apiKey?: string,
  gscId?: string,
  ga4Id?: string,
  onUsage?: (usage: any) => void
): Promise<MarketAnalysisResult> {
  // Optionally pull design hints via server-side scrape
  let scrapedDesign = '';
  try {
    if (info.websiteUrl) {
      const r = await fetch('/api/scrape/site', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: info.websiteUrl }) });
      const j = await r.json();
      if (j && j.header && j.footer) {
        scrapedDesign = `SCRAPED HEADER\n- Logo: ${j.header.logo}\n- Font: ${j.header.fontFamily}\n- ThemeColor: ${j.header.themeColor}\n- Nav Parents: ${(j.header.navParents||[]).map((n:any)=>n.label).join(', ')}\nSCRAPED FOOTER\n- Links: ${(j.footer.links||[]).map((l:any)=>l.label).join(', ')}\n- Contact: phone=${j.footer?.contact?.phone||''}, email=${j.footer?.contact?.email||''}, address=${j.footer?.contact?.address||''}`;
      }
    }
  } catch {}
  // 1. Gather raw data with tools
  const rawAnalysis = await gatherMarketIntelligence(info, lat, lng, apiKey, gscId, ga4Id, onUsage);

  // 2. Structure data into JSON using the Autopilot SEO Blueprint Strategy
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";
  
  let strategyInstruction = "";
  if (info.websiteUrl) {
    strategyInstruction = `
    IMPORTANT: The user already has an existing website at "${info.websiteUrl}".
    - DO NOT recommend a generic "Home" or "Index" page in the sitemap. Assume the homepage exists.
    - Focus heavily on generating NEW content clusters (sub-pages) that are missing from their current strategy.
    - Extract the visual design details from the analysis text to populate the "designSystem" field. Be very specific about navLinks and fontFamily.
    `;
  } else {
    strategyInstruction = `
    - You MUST include a strong "Home" page as the foundation of the sitemap.
    `;
  }

  let analyticsInstruction = "";
  if (gscId) {
    analyticsInstruction = `
    - Populate the "gscDataSummary" field with simulated insights about search queries relevant to ${gscId}.
    - Populate the "ga4DataSummary" field with simulated insights about user engagement from ${ga4Id}.
    `;
  }

  const prompt = `
    You are the "Autopilot SEO" architecture engine. 
    
    Context:
    - Business: "${info.name}" (${info.serviceType} in ${info.location})
    - Raw Intelligence: ${rawAnalysis.substring(0, 20000)}
    - Design Hints: ${scrapedDesign}
    
    ${strategyInstruction}
    ${analyticsInstruction}

    Task:
    Generate a strategic Sitemap Blueprint JSON based strictly on the "Content Cluster" methodology.
    
    You MUST generate pages for the following 5 Clusters:
    
    1. **Alternative Cluster** (Capture comparison traffic):
       - 1 Hub Page: "${info.name} Alternatives & Competitors"
       - Sub Pages: "${info.name} vs [Competitor Name]" or "Top [Competitor] Alternatives"
    
    2. **BestOf Cluster** (Capture high-intent "best" searches):
       - 1 Hub Page: "Best ${info.serviceType} in ${info.location} (2025 Guide)"
       - Sub Pages: "Top 5 [Specific Niche] Services in ${info.location}"
    
    3. **Solution Cluster** (Problem/Solution):
       - 1 Hub Page: "${info.serviceType} Solutions for [Target Audience]"
       - Sub Pages: "How to Solve [Specific Problem]" or "[Service] for [Specific Industry]"
    
    4. **FAQ Cluster** (Long-tail questions):
       - 1 Hub Page: "${info.serviceType} FAQs: Everything You Need to Know"
       - Sub Pages: Specific questions like "Cost of ${info.serviceType} in ${info.location}" or "How does [Service] work?"
    
    5. **Testimonials Cluster** (Social Proof):
       - 1 Hub Page: "${info.name} Reviews & Success Stories"

    CRITICAL JSON SCHEMA REQUIREMENTS:
    - "slug": Must be kebab-case and unique.
    - "cluster": Must be exactly one of: "alternative", "bestof", "solution", "faq", "testimonials".
    - "type": "hub" (main category page) or "sub" (child page).
    - "intent": "informational" or "commercial".
    
    Generate at least 12-15 high-quality pages total across these clusters.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          competitors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING, enum: ["leader", "challenger", "niche"] },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                url: { type: Type.STRING },
              }
            }
          },
          marketSummary: { type: Type.STRING },
          strategy: { type: Type.STRING },
          gscDataSummary: { type: Type.STRING, description: "Insights derived from simulated GSC data" },
          ga4DataSummary: { type: Type.STRING, description: "Insights derived from simulated GA4 data" },
          designSystem: {
            type: Type.OBJECT,
            properties: {
              primaryColor: { type: Type.STRING, description: "Hex code e.g. #1d4ed8" },
              secondaryColor: { type: Type.STRING, description: "Hex code" },
              headerStyle: { type: Type.STRING, enum: ["light", "dark", "colored"] },
              fontStyle: { type: Type.STRING, description: "General style description e.g. Clean Sans-Serif" },
              fontFamily: { type: Type.STRING, description: "Specific font family name if detected, e.g. 'Roboto'" },
              logoDescription: { type: Type.STRING },
              navLinks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of extracted header links" }
            },
            required: ["primaryColor", "headerStyle"]
          },
          recommendedSitemap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                slug: { type: Type.STRING },
                purpose: { type: Type.STRING },
                cluster: { type: Type.STRING, enum: ["alternative", "bestof", "solution", "faq", "testimonials"] },
                type: { type: Type.STRING, enum: ["hub", "sub"] },
                intent: { type: Type.STRING, enum: ["informational", "commercial", "transactional"] },
                seoKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              }
            }
          }
        }
      }
    }
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  let jsonText = response.text || "{}";
  jsonText = jsonText.replace(/```json/gi, "").replace(/```/g, "").trim();

  try {
    const result = JSON.parse(jsonText) as MarketAnalysisResult;
    
    // Post-processing to ensure Homepage exists ONLY IF no websiteUrl provided
    if (result.recommendedSitemap) {
      const slugSet = new Set<string>();
      
      if (!info.websiteUrl) {
        const homeIndex = result.recommendedSitemap.findIndex(p => p.slug === 'home' || p.title.toLowerCase() === 'home');
        if (homeIndex === -1) {
          result.recommendedSitemap.unshift({
            title: "Home",
            slug: "home",
            purpose: "Main landing page converting visitors.",
            cluster: "solution", 
            type: "hub",
            intent: "commercial",
            seoKeywords: [info.serviceType, info.location, info.name]
          });
        } else if (homeIndex > 0) {
          // Move to top if it exists but isn't first
          const home = result.recommendedSitemap.splice(homeIndex, 1)[0];
          result.recommendedSitemap.unshift(home);
        }
      }

      result.recommendedSitemap.forEach(page => {
        // Clean slugs
        let baseSlug = (page.slug || 'page').toLowerCase().replace(/[^a-z0-9-]/g, '-');
        if (!baseSlug) baseSlug = 'page';
        
        let uniqueSlug = baseSlug;
        let counter = 2;
        while (slugSet.has(uniqueSlug)) {
          uniqueSlug = `${baseSlug}-${counter}`;
          counter++;
        }
        page.slug = uniqueSlug;
        slugSet.add(uniqueSlug);

        // Ensure arrays
        if (!Array.isArray(page.seoKeywords)) page.seoKeywords = [];
      });
    }
    
    return result;

  } catch (e) {
    console.error("JSON Parsing Error:", e);
    return {
      competitors: [],
      marketSummary: "Error parsing analysis.",
      strategy: "Focus on core services.",
      recommendedSitemap: [
        { title: "Home", slug: "home", purpose: "Homepage", seoKeywords: ["home"], cluster: "solution", type: "hub" }
      ]
    };
  }
}

export async function generatePageHtml(
  info: BusinessInfo, 
  page: PagePlan, 
  allPages: PagePlan[],
  designSystem?: DesignSystem,
  apiKey?: string,
  referenceLayoutHtml?: string, 
  onUsage?: (usage: any) => void
): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";
  
  const primaryColorHex = designSystem?.primaryColor?.replace('#', '') || '2563eb';
  const fontFamily = designSystem?.fontFamily || 'Inter, sans-serif';

  let brandingInstruction = "";
  if (designSystem) {
    brandingInstruction = `
    CRITICAL BRANDING & LAYOUT EXTRACTION:
    The user has an existing brand/website. You MUST match these details strictly to resemble the working project domain:
    - Primary Color: ${designSystem.primaryColor} (Use this for buttons, links, active states)
    - Header Style: ${designSystem.headerStyle} background.
    - Font Family: Use '${fontFamily}'. If it's a Google Font, import it in <head>.
    - Logo: Render text "${designSystem.logoDescription || info.name}" with a font-weight of 800.
    ${designSystem.navLinks ? `- Navigation Links: You MUST render these specific links in the <header>: ${designSystem.navLinks.join(', ')}` : ''}
    `;
  } else {
    brandingInstruction = `
    Establish a premium, trustworthy Design System:
    - Primary Color: Blue-600 or Emerald-600 (Choose based on industry).
    - Header: Sticky, white background, shadow-sm.
    - Logo: Text "${info.name}" with a relevant SVG icon.
    `;
  }

  const otherPages = allPages.filter(p => p.slug !== page.slug).slice(0, 10);
  const internalLinksContext = `
    INTERNAL LINKING RULES:
    I have a list of other pages on this site. If you mention these topics in the text, naturally link to them using <a href="slug.html" class="text-blue-600 underline">Keyword</a>.
    Pages available:
    ${otherPages.map(p => `- "${p.title}" (slug: ${p.slug})`).join('\n')}
  `;

  let clusterInstruction = "";
  switch(page.cluster) {
    case 'alternative':
      clusterInstruction = "This is a COMPARISON page. Include a detailed comparison table comparing us vs competitors. CRITICAL: Wrap the table in a <div class='overflow-x-auto shadow-sm rounded-lg'> to ensure responsiveness and graceful stacking on mobile.";
      break;
    case 'bestof':
      clusterInstruction = "This is a LISTICLE/RANKING page. Structure content with numbered items.";
      break;
    case 'faq':
      clusterInstruction = "This is an FAQ HUB. Focus heavily on accordion questions.";
      break;
    case 'testimonials':
      clusterInstruction = "This is a SOCIAL PROOF page. Focus on quote blocks and case studies.";
      break;
    default:
      clusterInstruction = "This is a PROBLEM/SOLUTION page. Identify customer pain points and offer clear solutions.";
      break;
  }

  const prompt = `
    You are a world-class Frontend Developer and Technical SEO Copywriter.
    Create a COMPLETE, PUBLISH-READY HTML file for the "${page.title}" page of a website.
    
    Business: "${info.name}" (${info.serviceType} in ${info.location}).
    Purpose: ${page.purpose}
    Cluster: ${page.cluster}
    Keywords: ${page.seoKeywords.join(', ')}
    
    ${brandingInstruction}
    ${internalLinksContext}
    ${clusterInstruction}

    **STRICT LAYOUT REQUIREMENTS (MUST HAVE THESE SECTIONS):**
    1. **Hero Section:** High-impact background or side-by-side layout. H1 must contain primary keyword. Includes "Primary CTA" button with text "Get a Free Analysis" linking to "#contact".
    2. **Features/Benefits Grid:** 3 or 4 columns with SVG icons.
    3. **Problem/Solution Section:** A comprehensive section addressing the user's specific pain points. You MUST include at least 3 distinct customer pain points related to "${info.serviceType}" and provide detailed, actionable AI-generated solutions for each. The H2 for this section must be descriptive and specific (e.g., "Solving Your [Specific] Challenges", not just "Problems").
    4. **Social Proof:** Testimonials or "Trusted By" logo strip.
    5. **FAQ Section:** Accordion style <details> elements. MUST include at least 4 questions relevant to "${page.title}".
    6. **Final CTA Section:** A distinct bottom section driving the user to contact or buy. Button text MUST be "Start Building Your Website" linking to "#".
    7. **Footer:** Standard footer with links.

    **IMAGE GENERATION INSTRUCTIONS (IMPORTANT):**
    We are using a dynamic AI image generator. 
    You MUST generate <img> tags with src attributes in this format: 
    \`https://image.pollinations.ai/prompt/{URL_ENCODED_DESCRIPTION}\`
    
    Example: <img src="https://image.pollinations.ai/prompt/photorealistic%20plumber%20fixing%20sink%20with%20wrench" alt="..." />
    
    - Do NOT use placehold.co.
    - **CRITICAL:** Prompts MUST be highly specific, visually descriptive, and photorealistic. 
      - Bad: "business owner working"
      - Good: "photorealistic image of a small business owner smiling while working on their laptop in a bright, modern office with natural light"
    - Ensure prompts are relevant to the surrounding content.
    - Ensure you have at least 4 images throughout the page (Hero, Feature, Detail, etc).

    **SEO REQUIREMENTS:**
    - Title Tag: 40-60 chars, includes keyword.
    - Meta Desc: 120-160 chars, actionable.
    - H1: One only.
    - Word count: >600 words.
    - Schema: JSON-LD for LocalBusiness.

    **TECHNICAL:**
    - Use Tailwind CSS via CDN.
    - Fully responsive (mobile-first).
    - Clean, semantic HTML5.
    
    Output ONLY the raw HTML code.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  let html = response.text || "";
  html = html.replace(/```html/g, "").replace(/```/g, "");
  
  return html;
}

export async function refinePageHtml(currentHtml: string, instruction: string, apiKey?: string, onUsage?: (usage: any) => void): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are an expert Web Developer assisting a user in editing their website.
    User Instruction: "${instruction}"
    Current HTML Content:
    ${currentHtml}
    
    Task:
    1. Modify the HTML to strictly follow the user's instruction.
    2. Preserve the rest of the layout, design, and structure.
    3. If the user asks to change an image, update the <img> src to strictly use: https://image.pollinations.ai/prompt/{NEW_DESCRIPTION}
    4. Ensure the HTML remains valid and complete.
    
    Return ONLY the updated raw HTML code. No markdown formatting.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  let html = response.text || currentHtml;
  html = html.replace(/```html/g, "").replace(/```/g, "");
  return html;
}

export async function restructurePageHtml(currentHtml: string, layoutStyle: string, apiKey?: string, onUsage?: (usage: any) => void): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are an expert Frontend Developer.
    I need you to restructure the <main> content of the following HTML page to use a "${layoutStyle}" layout.
    
    Rules:
    1. KEEP the <header> and <footer> exactly as they are.
    2. KEEP the text content, images, and information from the <main> section.
    3. REARRANGE the HTML structure of the <main> section to match the requested style.
    4. Ensure valid HTML + Tailwind CSS.
    
    HTML Content:
    ${currentHtml}
    
    Return ONLY the updated raw HTML code. No markdown formatting.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  let html = response.text || currentHtml;
  html = html.replace(/```html/g, "").replace(/```/g, "");
  return html;
}

export async function optimizePageSeo(
  html: string,
  page: PagePlan,
  allPages: PagePlan[],
  apiKey?: string,
  auditFindings?: string[], 
  onUsage?: (usage: any) => void
): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";

  const otherPages = allPages.filter(p => p.slug !== page.slug);
  
  let specificFixInstructions = "";
  if (auditFindings && auditFindings.length > 0) {
      specificFixInstructions = `
      CRITICAL SEO FIXES REQUIRED:
      An audit has detected the following specific issues. You MUST fix these immediately:
      ${auditFindings.map(f => `- ${f}`).join('\n')}
      `;
  }

  const prompt = `
    You are an expert Technical SEO Specialist and Frontend Developer.
    OPTMIZE the following HTML code.

    Page: "${page.title}"
    Keywords: ${page.seoKeywords.join(', ')}

    Internal Links Context:
    ${otherPages.map(p => `- Title: "${p.title}", Link: ${p.slug}.html`).join('\n')}
    
    ${specificFixInstructions}

    TASKS:
    1. Optimize Title Tag (40-60 chars) and Meta Description (120-160 chars).
    2. Ensure exactly ONE H1 tag with primary keyword.
    3. Increase keyword density (1-2%) in body text naturally.
    4. Add at least 3 internal links to other pages if context allows.
    5. Add descriptive 'alt' text to all images.
    6. Add JSON-LD Schema.
    7. Ensure content is at least 600 words.

    HTML CONTENT:
    ${html}

    OUTPUT:
    Return ONLY the complete, valid, optimized HTML code. No markdown formatting.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
  });

  if (response.usageMetadata && onUsage) {
    onUsage(response.usageMetadata);
  }

  let optimizedHtml = response.text || html;
  optimizedHtml = optimizedHtml.replace(/```html/g, "").replace(/```/g, "").trim();
  return optimizedHtml;
}

/**
 * NEW: Analyzes text content surrounding an image and suggests 3 prompts.
 */
export async function generateImageSuggestions(
  contextText: string, 
  currentSrc: string,
  apiKey?: string
): Promise<string[]> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are an AI Art Director.
    Based on the following website section text, suggest 3 creative, high-quality image prompts that would look great in this section.
    
    Section Text: "${contextText.substring(0, 500)}..."
    Current Image URL: "${currentSrc}"
    
    Rules:
    1. Prompts should be descriptive (e.g., "photorealistic modern office with natural light", "minimalist vector illustration of a rocket").
    2. Return ONLY a JSON array of strings. No markdown.
    
    Example Output:
    ["modern happy plumber fixing sink", "blue schematic blueprint on table", "3d render of pipes"]
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });

  try {
    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (e) {
    return ["professional photo related to business", "high quality abstract background", "minimalist illustration"];
  }
}

/**
 * NEW: Enhances a specific text section.
 */
export async function enhanceSectionContent(
  currentText: string,
  instruction: string,
  apiKey?: string
): Promise<string> {
  const ai = getAiClient(apiKey);
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are a Professional Copywriter.
    Enhance the following website content based on this instruction: "${instruction}".
    
    Current Content:
    "${currentText}"
    
    Rules:
    1. Return ONLY the inner content. Do not wrap it in a parent tag (like <div>, <p>) if the input didn't have one.
    2. Maintain existing HTML tags/structure within the content if relevant (e.g., <span>, <strong>).
    3. Focus on persuasion, clarity, and impact.
    4. Do not include markdown code blocks (no \`\`\`html).
    5. Do not include conversational text ("Here is the updated text:").
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
  });

  let text = response.text || currentText;
  // Cleanup any potential markdown blocks if model disobeys
  text = text.replace(/```html/gi, "").replace(/```/g, "").trim();
  return text;
}
