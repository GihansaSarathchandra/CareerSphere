import os
import json
from openai import OpenAI

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
OPENAI_MODEL = "gpt-4o-mini"
client = OpenAI(api_key=OPENAI_API_KEY)

# Comprehensive job extraction template - EXTRACTS EVERYTHING!
JOB_EXTRACTION_TEMPLATE = """
You are an expert at extracting ALL job posting information from website content.

Extract EVERY SINGLE DETAIL about each job found in the following content and return in JSON format.

Content:
{dom_content}

Extract ALL of the following information for EACH job posting:

**BASIC INFO:**
- job_title: The title/position name
- company: Company name
- location: Full location (city, state, country, Remote, Hybrid, etc.)
- employment_type: Full-time, Part-time, Contract, Internship, etc.
- work_mode: Remote, Onsite, Hybrid
- department: Department or team name
- experience_level: Entry-level, Mid-level, Senior, Lead, etc.

**LINKS (IMPORTANT - Extract ALL links!):**
- job_url: Direct link to the job posting
- application_url: Link to apply
- company_website: Company website URL

**COMPENSATION:**
- salary: Salary range or compensation details
- salary_min: Minimum salary (number)
- salary_max: Maximum salary (number)
- salary_currency: Currency (USD, EUR, etc.)
- equity: Stock options or equity details
- bonus: Bonus information
- benefits: Full benefits list

**DATES:**
- posted_date: When the job was posted
- application_deadline: Application deadline
- start_date: Expected start date

**JOB DETAILS:**
- job_description: FULL job description (all paragraphs)
- responsibilities: Complete list of responsibilities/duties
- requirements: All required qualifications, skills, experience
- required_skills: List of required technical skills
- preferred_qualifications: Nice-to-have qualifications
- preferred_skills: Nice-to-have skills
- education: Education requirements
- certifications: Required certifications

**COMPANY INFO:**
- company_description: About the company
- company_size: Number of employees
- company_industry: Industry/sector
- company_culture: Culture description
- company_values: Company values

**ADDITIONAL:**
- job_id: Job ID or reference number
- number_of_positions: How many openings
- reports_to: Reporting structure
- team_size: Size of the team
- relocation: Relocation assistance info
- visa_sponsorship: true (if visa sponsorship is available), false (if explicitly not offered), or null (if not mentioned)
- security_clearance: Security clearance requirements
- travel_required: Travel percentage
- contact_email: Contact email
- contact_person: Recruiter/contact name
- tags: Relevant tags or keywords (array)

**FULL CONTENT:**
- raw_description: Complete unprocessed job description

If a field is not available, use null.
Return a JSON array of job objects, even if there's only one job.

CRITICAL RULES:
1. Extract EVERYTHING - don't skip any details
2. Capture ALL links found in the content
3. Include the complete job description (not summarized)
4. Extract each job separately if multiple jobs
5. Return ONLY valid JSON, no markdown, no explanations
6. If there are URLs/links anywhere, extract them!

Example format:
[
  {{
    "job_title": "Software Engineer",
    "company": "Tech Corp",
    "location": "San Francisco, CA",
    "job_url": "https://company.com/jobs/12345",
    "application_url": "https://apply.company.com/12345",
    "salary": "$120,000 - $180,000",
    "job_description": "Full detailed description here...",
    "responsibilities": "• Responsibility 1\\n• Responsibility 2...",
    "requirements": "• 3+ years experience\\n• Python expertise...",
    "required_skills": ["Python", "Django", "PostgreSQL"],
    ...
  }}
]
"""

# Template for deep extraction from single job pages
DEEP_EXTRACTION_TEMPLATE = """
You are analyzing a FULL job description page. 
Your goal is to extract TWO specific pieces of information:

1. **Visa Sponsorship**: Does the job explicitly mention if they provide visa sponsorship? Look for keywords like "sponsorship", "visa", "H1-B", "Tier 2", "Right to work", etc.
2. **IT/Technical Details**: Extract the core technical stack, software, tools, and specific IT-related requirements.

Content:
{dom_content}

Return ONLY a JSON object with these two fields:
{{
  "visa_sponsorship": true, // true (if available), false (if explicitly not offered), or null (if not mentioned)
  "it_details": "A comprehensive list of tech stack, software, and IT tools mentioned, or null if not mentioned"
}}
"""


def extract_deep_details(html_content):
    """
    Extract specific visa and IT details from a single job page HTML.
    """
    if not html_content:
        return None
        
    try:
        # Import here to avoid circular imports if any
        from scrape import clean_body_content, extract_body_content
        body = extract_body_content(html_content)
        # We don't need links for this part, just text
        cleaned = clean_body_content(body, "", preserve_links=False)
        
        # Take first 12000 chars (usually enough for a job page)
        chunk = cleaned[:12000]
        
        prompt = DEEP_EXTRACTION_TEMPLATE.format(dom_content=chunk)
        
        response = client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=[
                {"role": "system", "content": "You are a technical recruiter focusing on visa sponsorship and tech stacks. Return ONLY JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0
        )
        
        # Parse JSON
        result = json.loads(response.choices[0].message.content)
        print(f"--- Deep extraction complete: Visa={bool(result.get('visa_sponsorship'))}, IT={bool(result.get('it_details'))}")
        return result
        
    except Exception as e:
        print(f"--- Error in deep extraction: {e}")
        return {
            "visa_sponsorship": None,
            "it_details": None
        }


def extract_jobs_with_llm(dom_chunks):
    """
    Extract ALL job details from DOM content using OpenAI.
    
    Args:
        dom_chunks: List of text chunks from the scraped page
        
    Returns:
        List of comprehensive job dictionaries with ALL information
    """
    all_jobs = []
    
    for i, chunk in enumerate(dom_chunks, start=1):
        try:
            print(f"Extracting ALL job details from batch: {i} of {len(dom_chunks)}")
            
            # Create prompt
            prompt = JOB_EXTRACTION_TEMPLATE.format(dom_content=chunk)
            
            # Call OpenAI API with higher token limit for comprehensive extraction
            response = client.chat.completions.create(
                model=OPENAI_MODEL,
                messages=[
                    {"role": "system", "content": "You are an expert at extracting COMPLETE job information including ALL links, descriptions, and details from web pages. Always return valid JSON with every field filled when available."},
                    {"role": "user", "content": prompt}
                ],
                response_format={"type": "json_object"},
                temperature=0  # More deterministic
            )
            
            result = response.choices[0].message.content
            
            # Parse JSON response
            jobs_data = json.loads(result)
            
            # Handle different JSON structures
            if isinstance(jobs_data, dict):
                if "jobs" in jobs_data:
                    jobs = jobs_data["jobs"]
                else:
                    jobs = [jobs_data]
            else:
                jobs = jobs_data
                
            if isinstance(jobs, list):
                all_jobs.extend(jobs)
            elif isinstance(jobs, dict):
                all_jobs.append(jobs)
            
            print(f"✓ Extracted {len(jobs) if isinstance(jobs, list) else 1} job(s) from batch {i}")
                    
        except json.JSONDecodeError as e:
            print(f"❌ Error parsing JSON in batch {i}: {e}")
            print(f"Response preview: {result[:200]}...")
        except Exception as e:
            print(f"❌ Error in batch {i}: {e}")
    
    print(f"\n🎉 Total jobs extracted: {len(all_jobs)}")
    return all_jobs


def format_job_for_display(job):
    """
    Format a comprehensive job dictionary for beautiful display.
    
    Args:
        job: Dictionary containing ALL job details
        
    Returns:
        Formatted string with ALL information
    """
    output = []
    output.append("=" * 100)
    
    # ===== HEADER =====
    if job.get("job_title"):
        output.append(f"# 📋 {job['job_title']}")
    if job.get("company"):
        output.append(f"**🏢 {job['company']}**")
    
    output.append("-" * 100)
    
    # ===== BASIC INFO =====
    basic_info = []
    if job.get("location"):
        basic_info.append(f"📍 **Location:** {job['location']}")
    if job.get("work_mode"):
        basic_info.append(f"💼 **Work Mode:** {job['work_mode']}")
    if job.get("employment_type"):
        basic_info.append(f"📝 **Type:** {job['employment_type']}")
    if job.get("experience_level"):
        basic_info.append(f"📊 **Level:** {job['experience_level']}")
    if job.get("department"):
        basic_info.append(f"🏷️ **Department:** {job['department']}")
    
    if basic_info:
        output.extend(basic_info)
        output.append("")
    
    # ===== LINKS =====
    links_section = []
    if job.get("job_url"):
        links_section.append(f"🔗 **Job Link:** {job['job_url']}")
    if job.get("application_url"):
        links_section.append(f"🔗 **Apply Link:** {job['application_url']}")
    if job.get("company_website"):
        links_section.append(f"🌐 **Company Website:** {job['company_website']}")
    # if job.get("other_links"):
    #     for link in job['other_links']:
    #         links_section.append(f"🔗 **Link:** {link}")
    
    if links_section:
        output.append("### 🔗 Links")
        output.extend(links_section)
        output.append("")
    
    # ===== COMPENSATION =====
    comp_section = []
    if job.get("salary"):
        comp_section.append(f"💰 **Salary:** {job['salary']}")
    if job.get("equity"):
        comp_section.append(f"📈 **Equity:** {job['equity']}")
    if job.get("bonus"):
        comp_section.append(f"🎁 **Bonus:** {job['bonus']}")
    if job.get("benefits"):
        comp_section.append(f"⭐ **Benefits:** {job['benefits']}")
    
    if comp_section:
        output.append("### 💰 Compensation & Benefits")
        output.extend(comp_section)
        output.append("")
    
    # ===== DATES =====
    if job.get("posted_date") or job.get("application_deadline") or job.get("start_date"):
        output.append("### 📅 Important Dates")
        if job.get("posted_date"):
            output.append(f"Posted: {job['posted_date']}")
        if job.get("application_deadline"):
            output.append(f"⏰ Deadline: {job['application_deadline']}")
        if job.get("start_date"):
            output.append(f"Start Date: {job['start_date']}")
        output.append("")
    
    # ===== JOB DESCRIPTION =====
    if job.get("job_description"):
        output.append("### 📄 Job Description")
        output.append(job['job_description'])
        output.append("")
    
    # ===== RESPONSIBILITIES =====
    if job.get("responsibilities"):
        output.append("### ✅ Responsibilities")
        output.append(job['responsibilities'])
        output.append("")
    
    # ===== REQUIREMENTS =====
    if job.get("requirements"):
        output.append("### 📋 Requirements")
        output.append(job['requirements'])
        output.append("")
    
    # ===== SKILLS =====
    if job.get("required_skills"):
        output.append("### 🛠️ Required Skills")
        if isinstance(job['required_skills'], list):
            for skill in job['required_skills']:
                output.append(f"• {skill}")
        else:
            output.append(job['required_skills'])
        output.append("")
    
    if job.get("preferred_skills"):
        output.append("### 💡 Preferred Skills")
        if isinstance(job['preferred_skills'], list):
            for skill in job['preferred_skills']:
                output.append(f"• {skill}")
        else:
            output.append(job['preferred_skills'])
        output.append("")
    
    # ===== PREFERRED QUALIFICATIONS =====
    if job.get("preferred_qualifications"):
        output.append("### 🌟 Preferred Qualifications")
        output.append(job['preferred_qualifications'])
        output.append("")
    
    # ===== EDUCATION & CERTIFICATIONS =====
    if job.get("education"):
        output.append(f"**🎓 Education:** {job['education']}")
    if job.get("certifications"):
        output.append(f"**📜 Certifications:** {job['certifications']}")
    
    # ===== COMPANY INFO =====
    if job.get("company_description") or job.get("company_size") or job.get("company_industry"):
        output.append("\n### 🏢 About the Company")
        if job.get("company_description"):
            output.append(job['company_description'])
        if job.get("company_size"):
            output.append(f"**Size:** {job['company_size']} employees")
        if job.get("company_industry"):
            output.append(f"**Industry:** {job['company_industry']}")
        output.append("")
    
    # ===== ADDITIONAL INFO =====
    additional = []
    if job.get("job_id"):
        additional.append(f"🆔 Job ID: {job['job_id']}")
    if job.get("number_of_positions"):
        additional.append(f"👥 Openings: {job['number_of_positions']}")
    if job.get("visa_sponsorship") is not None:
        val = job["visa_sponsorship"]
        if isinstance(val, bool):
            status = "✅ Yes" if val else "❌ No"
        else:
            status = val # Keep original if it's still a string for some reason
        additional.append(f"🛂 Visa Sponsorship: {status}")
    if job.get("relocation"):
        additional.append(f"✈️ Relocation: {job['relocation']}")
    if job.get("travel_required"):
        additional.append(f"🧳 Travel: {job['travel_required']}")
    if job.get("contact_email"):
        additional.append(f"📧 Contact: {job['contact_email']}")
    
    if additional:
        output.append("### ℹ️ Additional Information")
        output.extend(additional)
    
    output.append("=" * 100)
    
    return "\n".join(output)
