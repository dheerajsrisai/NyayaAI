/**
 * AI Service – RAG Pipeline for Legal Analysis
 * 
 * Flow: User input → Search legal knowledge base → Build prompt with context → 
 *       Call Gemini API → Parse structured JSON response
 */
const { GoogleGenerativeAI } = require('@google/generative-ai');
const LegalKnowledge = require('../models/LegalKnowledge');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Search the legal knowledge base for relevant documents using MongoDB text search.
 * Acts as the "retrieval" step in RAG.
 */
async function retrieveRelevantLaws(query) {
    try {
        // Use MongoDB text search to find relevant legal documents
        const results = await LegalKnowledge.find(
            { $text: { $search: query } },
            { score: { $meta: 'textScore' } }
        )
            .sort({ score: { $meta: 'textScore' } })
            .limit(5)
            .lean();

        // If text search returns nothing, fall back to keyword matching
        if (results.length === 0) {
            const keywords = query.toLowerCase().split(/\s+/).filter(w => w.length > 3);
            const regexPatterns = keywords.map(k => new RegExp(k, 'i'));

            const fallbackResults = await LegalKnowledge.find({
                $or: [
                    { keywords: { $in: keywords } },
                    { description: { $in: regexPatterns } },
                    { category: { $in: regexPatterns } }
                ]
            })
                .limit(5)
                .lean();

            return fallbackResults;
        }

        return results;
    } catch (error) {
        console.error('Knowledge base search error:', error.message);
        return [];
    }
}

/**
 * Build the structured prompt for Gemini, injecting retrieved legal context.
 */
function buildPrompt(userDescription, location, retrievedDocs) {
    const contextBlock = retrievedDocs.length > 0
        ? retrievedDocs.map((doc, i) =>
            `[${i + 1}] ${doc.title} (${doc.section})\nCategory: ${doc.category}\n${doc.content}\nPenalties: ${doc.penalties || 'N/A'}`
        ).join('\n\n')
        : 'No specific legal documents found in knowledge base. Use your general legal knowledge for Indian law.';

    return `You are an expert Indian legal analyst AI assistant named Nyaya AI. Analyze the following legal situation and provide a structured legal assessment.

RELEVANT LEGAL DOCUMENTS FROM KNOWLEDGE BASE:
${contextBlock}

USER'S LEGAL SITUATION:
"${userDescription}"

LOCATION: ${location}

Provide your analysis as a valid JSON object with exactly these fields:
{
  "case_type": "Category of the legal issue (e.g., Criminal, Civil, Cybercrime, Traffic Violation, Harassment, Property Dispute, Consumer Rights, Family Law)",
  "detected_laws": ["List of specific relevant Indian laws, sections, and acts that apply"],
  "user_rights": ["List of rights the user has in this situation under Indian law"],
  "mistakes": ["Common mistakes people make in this type of situation"],
  "defense_options": ["Possible legal defenses or remedies available"],
  "next_steps": ["Ordered list of concrete next steps the user should take"],
  "risk_level": "Low OR Medium OR High",
  "summary": "A 2-3 sentence plain-English summary of the legal assessment"
}

IMPORTANT RULES:
- Return ONLY the JSON object, no markdown formatting, no code blocks, no extra text.
- Each array must have at least 2 items and at most 6 items.
- risk_level must be exactly one of: "Low", "Medium", "High".
- Be specific to Indian law and the user's location.
- Be practical and actionable in your advice.
- Always recommend consulting a qualified lawyer for serious matters.`;
}

/**
 * Analyze a legal case using RAG + Gemini.
 * Returns structured analysis JSON.
 */
async function analyzeCase(description, location) {
    // Step 1: Retrieve relevant legal documents
    const retrievedDocs = await retrieveRelevantLaws(description);
    console.log(`📚 Retrieved ${retrievedDocs.length} relevant legal documents`);

    // Step 2: Build prompt with context
    const prompt = buildPrompt(description, location, retrievedDocs);

    // Step 3: Call Gemini API
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        // Step 4: Parse & validate JSON response
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const analysis = JSON.parse(cleaned);

        // Validate required fields
        const requiredFields = ['case_type', 'detected_laws', 'user_rights', 'mistakes', 'defense_options', 'next_steps', 'risk_level'];
        for (const field of requiredFields) {
            if (!analysis[field]) {
                throw new Error(`Missing required field: ${field}`);
            }
        }

        // Validate risk_level
        if (!['Low', 'Medium', 'High'].includes(analysis.risk_level)) {
            analysis.risk_level = 'Medium';
        }

        return analysis;
    } catch (error) {
        console.error('AI Analysis error:', error.message);

        // Return a fallback analysis if AI fails
        return {
            case_type: 'General Legal Matter',
            detected_laws: ['Please consult a qualified lawyer for specific legal provisions applicable to your case.'],
            user_rights: [
                'Right to legal representation under Article 22 of the Indian Constitution',
                'Right to file a complaint with relevant authorities'
            ],
            mistakes: [
                'Delaying legal action can weaken your position',
                'Not documenting evidence properly'
            ],
            defense_options: [
                'Consult a qualified lawyer for case-specific defense strategies',
                'Gather all relevant documentation and evidence'
            ],
            next_steps: [
                'Document all relevant facts and evidence',
                'Consult a qualified legal professional in your area',
                'File necessary complaints with appropriate authorities if applicable'
            ],
            risk_level: 'Medium',
            summary: 'Your case requires professional legal assessment. We recommend consulting a qualified lawyer who specializes in this area of law for personalized advice. The AI analysis could not be completed fully – please provide more details or try again.'
        };
    }
}

module.exports = { analyzeCase, retrieveRelevantLaws };
