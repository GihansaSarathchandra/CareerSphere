const mammoth = require('mammoth');
const pdf = require('pdf-parse');
const OpenAI = require('openai');
const { calculateDeterministicScore } = require('../utils/cvScorer');

const openai = new OpenAI({
    apiKey: (process.env.OPENAI_API_KEY || "").trim(),
});

if (!process.env.OPENAI_API_KEY) {
    console.error("CRITICAL: OPENAI_API_KEY is missing from environment variables!");
}

const extractTextFromFile = async (buffer, mimetype) => {
    try {
        if (mimetype === 'application/pdf') {
            const data = await pdf(buffer);
            return data.text;
        } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ buffer });
            return result.value;
        } else {
            throw new Error("Unsupported file type: " + mimetype);
        }
    } catch (error) {
        console.error("Error extracting text from file:", error);
        throw new Error("Failed to extract text from " + (mimetype === 'application/pdf' ? 'PDF' : 'DOCX'));
    }
};

const analyzeCV = async (fileBuffer, mimetype = 'application/pdf') => {
    try {
        // 1. Extract text from PDF or DOCX
        const text = await extractTextFromFile(fileBuffer, mimetype);

        if (!text || text.trim().length === 0) {
            throw new Error("Could not extract text from the CV. Please ensure it's a text-based PDF.");
        }

        // 2. Run Deterministic Scoring (Maths Formula)
        const deterministicResult = calculateDeterministicScore(text);


        // 3. Send to OpenAI for Qualitative Analysis
        const prompt = `
        You are an expert ATS (Applicant Tracking System) and Senior Technical Recruiter. 
        Analyze the following CV text. Be EXTREMELY CRITICAL AND STRICT with your qualitative assessment. 
        Most CVs should score between 40-70. Only truly exceptional, perfectly optimized CVs should score above 80.
        
        Focus on:
        1. Content Quality (Action verbs, metrics, clarity - penalize vague statements)
        2. Relevance (How well the skills and experience are presented)
        3. Strategic Impact (Does the candidate show *results* or just *tasks*?)
        4. Typos/Grammar (Heavily penalize errors)

        CV TEXT:
        ${text.substring(0, 4000)}
        
        Return ONLY a JSON object with this EXACT structure:
        {
          "qualitativeScore": <number 0-100, focus on impact and achievements>,
          "atsScore": <number 0-100, focus on keyword optimization and ATS readability>,
          "summary": "<short summary paragraph>",
          "strengths": [
            { "title": "<short title>", "description": "<description>", "icon": "check_circle" }
          ],
          "improvements": [
            { "title": "<short title>", "description": "<description>", "icon": "warning" }
          ],
          "missingKeywords": ["<keyword1>", "<keyword2>", ...],
          "formattingIssues": [
            { "title": "<short title>", "description": "<description>", "icon": "format_shapes" }
          ],
          "atsMatch": "High" | "Moderate" | "Low"
        }
        `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful career assistant." }, { role: "user", content: prompt }],
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
        });

        const aiResult = JSON.parse(completion.choices[0].message.content);

        // 4. Calculate Final Hybrid Score
        // Formula: (Structural * 0.3) + (ATS Optimization * 0.3) + (Qualitative AI * 0.4)
        const structuralMetric = deterministicResult.structural;
        const atsMetric = Math.round((deterministicResult.keyword * 0.4) + (aiResult.atsScore * 0.6));
        const qualitativeMetric = aiResult.qualitativeScore;

        const finalScore = Math.round(
            (structuralMetric * 0.3) +
            (atsMetric * 0.3) +
            (qualitativeMetric * 0.4)
        );

        return {
            score: finalScore,
            structuralScore: structuralMetric,
            atsScore: atsMetric,
            qualitativeScore: qualitativeMetric,
            summary: aiResult.summary,
            strengths: aiResult.strengths,
            improvements: aiResult.improvements,
            missingKeywords: aiResult.missingKeywords,
            formattingIssues: aiResult.formattingIssues,
            atsMatch: aiResult.atsMatch,
            metrics: deterministicResult.breakdown
        };

    } catch (error) {
        console.error("Error analyzing CV:", error);
        throw error;
    }
};

module.exports = {
    analyzeCV
};
