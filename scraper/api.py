from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import uvicorn
import json

from scrape import (
    scrape_website,
    scrape_single_job,
    extract_body_content,
    clean_body_content,
    split_dom_content,
)
from job_extractor import extract_jobs_with_llm, extract_deep_details


app = FastAPI(
    title="AI Job Scraper API",
    description="Extract ALL job details - Same code as your working Streamlit app",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class JobExtractionRequest(BaseModel):
    url: str
    deep_extract: bool = False


class JobExtractionResponse(BaseModel):
    success: bool
    url: str
    total_jobs: int
    jobs: List[Dict[str, Any]]



@app.get("/")
def root():
    """API info."""
    return {
        "status": "online",
        "service": "AI Job Scraper API",
        "endpoint": "POST /extract-jobs"
    }


@app.post("/extract-jobs", response_model=JobExtractionResponse)
async def extract_jobs(request: JobExtractionRequest):
    """
    Extract jobs - EXACT SAME CODE as your main.py lines 41-111
    """
    try:
       
        dom_content, base_url = scrape_website(request.url)
        body_content = extract_body_content(dom_content)
        cleaned_content = clean_body_content(body_content, base_url, preserve_links=True)
      
        dom_chunks = split_dom_content(cleaned_content)
        jobs = extract_jobs_with_llm(dom_chunks)
        
      
        if jobs:
            # Deep Extraction Logic
            if request.deep_extract:
                print(f"\n--- Starting Deep Extraction for {len(jobs)} jobs...")
                for idx, job in enumerate(jobs, start=1):
                    job_url = job.get("job_url")
                    if job_url and job_url != "null":
                        print(f"[{idx}/{len(jobs)}] Scraping details for: {job.get('job_title')}")
                        job_html = scrape_single_job(job_url)
                        if job_html:
                            extra_info = extract_deep_details(job_html)
                            if extra_info:
                                # Update job with extra info
                                job["visa_sponsorship"] = extra_info.get("visa_sponsorship", job.get("visa_sponsorship"))
                                job["it_details"] = extra_info.get("it_details")
                                print(f"   --- Updated details for {job.get('job_title')}")
                    else:
                        print(f"[{idx}/{len(jobs)}] Skipping: No URL found for {job.get('job_title')}")

            return JobExtractionResponse(
                success=True,
                url=request.url,
                total_jobs=len(jobs),
                jobs=jobs  # Same jobs data as your Streamlit JSON export
            )
        else:
            return JobExtractionResponse(
                success=True,
                url=request.url,
                total_jobs=0,
                jobs=[]
            )
                        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail={
                "success": False,
                "error": str(e)
            }
        )



if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")
