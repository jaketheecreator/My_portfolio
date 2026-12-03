import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { streamText } from 'ai';
import { getPortfolioData } from '@/lib/get-data';

// Using Node.js runtime (default) for reliable stream handling
// Edge runtime can have issues with stream parsing in some cases
// export const runtime = 'edge';

/**
 * Reads the Gemini key from the Cloudflare env (.dev.vars locally, Worker secret in
 * production) first, then falls back to process.env.
 */
async function getGoogleApiKey(): Promise<string | undefined> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const key = (env as Record<string, unknown>).GOOGLE_GENERATIVE_AI_API_KEY;
    if (typeof key === 'string' && key) return key;
  } catch {
    // No Cloudflare context available (e.g. plain `next start`)
  }
  return process.env.GOOGLE_GENERATIVE_AI_API_KEY;
}

/**
 * Generates the portfolio context string from the data file
 */
async function generatePortfolioContext(): Promise<string> {
  const data = await getPortfolioData();
  const { metadata, caseStudies, experiences, shippedProjects } = data;

  // Clean bio text (remove HTML/markdown)
  const cleanBio = metadata.bio
    .replace(/\*\*<a href="[^"]*">(.*?)<\/a>\*\*/g, '$1')
    .replace(/<a href="[^"]*">(.*?)<\/a>/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\n\n+/g, '\n\n')
    .trim();

  // Format projects
  const projectsText = caseStudies.map((project) => {
    const link = project.slug === 'gist' 
      ? 'https://gistweb3.com' 
      : project.slug === 'sperax' 
      ? 'https://sperax.io/' 
      : project.slug === 'chaquen' 
      ? 'https://chaquen.io/' 
      : project.slug === 'vaultcraft' 
      ? 'https://vaultcraft.io' 
      : `/work/${project.slug}`;
    
    return `- ${project.title}: ${project.summary}\n  Link: ${link}`;
  }).join('\n');

  // Format shipped products (live entries only; hiddenProjects is intentionally not read)
  const shippedProjectsText = (shippedProjects ?? [])
    .filter((project) => !project.comingSoon)
    .map((project) => {
      let line = `- ${project.title}: ${project.summary}\n  Link: ${project.link}`;
      if (project.slug === 'mission-control') {
        line += '\n  Amana is currently designing and building it. It brings forms, contacts, email campaigns and outbound together, with agents that draft the work and ask before anything is sent.';
      }
      return line;
    })
    .join('\n');

  // Format experiences with dates
  const experiencesText = experiences && experiences.length > 0
    ? experiences.map((exp) => {
        // Clean company name (remove parentheses formatting)
        const companyName = exp.company.includes('(')
          ? exp.company.split('(')[0].trim()
          : exp.company;
        
        return `- ${exp.dates}: ${exp.role} at ${companyName}\n  ${exp.description}`;
      }).join('\n')
    : '';

  return `Name: ${metadata.name}
Role: Product Designer and Co-founder

Bio: ${cleanBio}

Projects:
${projectsText}

Shipped products:
${shippedProjectsText || 'No shipped products available.'}

Work Experience:
${experiencesText || 'No detailed work history available.'}`;
}

export async function POST(req: Request) {
  try {
    const apiKey = await getGoogleApiKey();

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'API key not configured' }),
        { 
          status: 500, 
          headers: { 'Content-Type': 'application/json' } 
        }
      );
    }

    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: 'Invalid messages format' }),
        { 
          status: 400, 
          headers: { 'Content-Type': 'application/json' } 
        }
      );
    }

    // Generate portfolio context from data file
    const portfolioContext = await generatePortfolioContext();

    const result = streamText({
      model: createGoogleGenerativeAI({ apiKey })('gemini-2.5-flash'),
      system: `You are Amana's AI assistant. Use the following context to answer questions about his work:

${portfolioContext}

Be professional, concise, and highlight his current work on Mission Control, and his work on Salypay and Gist. You can answer questions about specific years, companies, roles, and dates based on the work experience provided. If asked about something not in the context, politely say you only know about Amana's professional portfolio. Only use facts from the context. If asked for details about a project that aren't in the context, say you don't have them.`,
      messages,
    });

    // Return the UI message stream response with explicit headers
    return result.toUIMessageStreamResponse();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return new Response(
      JSON.stringify({ 
        error: 'Error processing chat request',
        message: errorMessage
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}
