from openai import OpenAI

# ========================================
# HARDCODED CONFIGURATION
# ========================================
OPENAI_API_KEY = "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"
OPENAI_MODEL = "gpt-4o-mini"

# Initialize OpenAI client
client = OpenAI(api_key=OPENAI_API_KEY)

template = (
    "You are tasked with extracting specific information from the following text content: {dom_content}. "
    "Please follow these instructions carefully: \n\n"
    "1. **Extract Information:** Only extract the information that directly matches the provided description: {parse_description}. "
    "2. **No Extra Content:** Do not include any additional text, comments, or explanations in your response. "
    "3. **Empty Response:** If no information matches the description, return an empty string ('')."
    "4. **Direct Data Only:** Your output should contain only the data that is explicitly requested, with no other text."
)


def parse_with_openai(dom_chunks, parse_description):
    """Parse content using OpenAI GPT model."""
    parsed_results = []

    for i, chunk in enumerate(dom_chunks, start=1):
        # Create the prompt with the template
        prompt = template.format(
            dom_content=chunk, 
            parse_description=parse_description
        )
        
        # Call OpenAI API
        response = client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "You are a helpful assistant that extracts specific information from text."},
                {"role": "user", "content": prompt}
            ]
        )
        
        result = response.choices[0].message.content
        print(f"Parsed batch: {i} of {len(dom_chunks)}")
        parsed_results.append(result)

    return "\n".join(parsed_results)
