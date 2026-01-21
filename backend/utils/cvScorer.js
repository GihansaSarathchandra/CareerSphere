const readabilityMeter = require('readability-meter');

/**
 * Deterministic CV Scorer
 * Provides algorithmic evaluation based on structure, content patterns, and readability.
 */

// Core sections to look for
const CORE_SECTIONS = [
    { name: 'Experience', regex: /\b(experience|work history|employment|professional background)\b/i },
    { name: 'Education', regex: /\b(education|academic|university|college|certification)\b/i },
    { name: 'Skills', regex: /\b(skills|technical skills|competencies|expertise|proficiencies)\b/i },
    { name: 'Projects', regex: /\b(projects|personal projects|portfolio|academic projects)\b/i },
    { name: 'Summary', regex: /\b(summary|objective|profile|about me)\b/i }
];

// Contact info patterns
const CONTACT_PATTERNS = {
    email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
    phone: /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/,
    linkedin: /linkedin\.com\/in\/[a-zA-Z0-9_-]+/,
    github: /github\.com\/[a-zA-Z0-9_-]+/
};

// Common action verbs for achievement-oriented content
const ACTION_VERBS = [
    'achieved', 'managed', 'developed', 'led', 'created', 'designed', 'implemented',
    'improved', 'increased', 'reduced', 'saved', 'organized', 'engineered', 'built',
    'delivered', 'collaborated', 'optimized', 'presented', 'analyzed', 'solved'
];

/**
 * Main scoring function
 * @param {string} text - The extracted CV text
 * @returns {object} - Score breakdown and total deterministic score
 */
const calculateDeterministicScore = (text) => {
    if (!text || text.trim().length === 0) return { total: 0, breakdown: {} };

    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const wordCount = words.length;

    // 1. Section Presence (30 points)
    let sectionCount = 0;
    const foundSections = [];
    CORE_SECTIONS.forEach(section => {
        if (section.regex.test(text)) {
            sectionCount++;
            foundSections.push(section.name);
        }
    });
    const sectionScore = (sectionCount / CORE_SECTIONS.length) * 30;

    // 2. Contact Information (10 points)
    let contactPoints = 0;
    if (CONTACT_PATTERNS.email.test(text)) contactPoints += 4;
    if (CONTACT_PATTERNS.phone.test(text)) contactPoints += 3;
    if (CONTACT_PATTERNS.linkedin.test(text) || CONTACT_PATTERNS.github.test(text)) contactPoints += 3;
    const contactScore = contactPoints;

    // 3. Readability (15 points)
    let readabilityScore = 0;
    try {
        const ease = readabilityMeter.ease(text);
        // Flesch Reading Ease 60-70 is standard professional. 
        // We map 0-100 to 0-15.
        readabilityScore = (Math.min(Math.max(ease.score, 0), 100) / 100) * 15;
    } catch (e) {
        readabilityScore = 10; // Default average
    }

    // 4. Length Assessment (15 points)
    // Ideal range: 400 - 1000 words. Penalize extremes.
    let lengthScore = 0;
    if (wordCount >= 400 && wordCount <= 1000) {
        lengthScore = 15;
    } else if (wordCount > 1000 && wordCount < 1500) {
        lengthScore = 10;
    } else if (wordCount > 1500) {
        lengthScore = 5; // Too long
    } else if (wordCount >= 200 && wordCount < 400) {
        lengthScore = 8;
    } else {
        lengthScore = 2; // Too short
    }

    // 5. Action Verb Density (30 points)
    let actionVerbCount = 0;
    const foundVerbs = new Set();
    words.forEach(word => {
        if (ACTION_VERBS.includes(word)) {
            actionVerbCount++;
            foundVerbs.add(word);
        }
    });
    // Target: At least 15-20 action verbs for a full score
    const verbScore = Math.min((actionVerbCount / 15) * 30, 30);

    const structuralScore = sectionScore + contactScore + readabilityScore + lengthScore; // Max 70
    const keywordScore = verbScore; // Max 30

    return {
        total: Math.round(structuralScore + keywordScore),
        structural: Math.round((structuralScore / 70) * 100),
        keyword: Math.round((keywordScore / 30) * 100),
        breakdown: {
            sections: { score: Math.round(sectionScore), max: 30, found: foundSections },
            contact: { score: Math.round(contactScore), max: 10 },
            readability: { score: Math.round(readabilityScore), max: 15 },
            length: { score: Math.round(lengthScore), max: 15, wordCount },
            actionVerbs: { score: Math.round(verbScore), max: 30, count: actionVerbCount }
        }
    };
};

module.exports = {
    calculateDeterministicScore
};
