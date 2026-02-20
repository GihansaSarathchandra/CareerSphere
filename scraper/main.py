import streamlit as st
import pandas as pd
import json
from scrape import (
    scrape_website,
    extract_body_content,
    clean_body_content,
    split_dom_content,
)
from parse import parse_with_openai
from job_extractor import extract_jobs_with_llm, format_job_for_display

# Streamlit UI
st.set_page_config(page_title="AI Web Scraper", page_icon="🤖", layout="wide")

st.title("🤖 AI Web Scraper")
st.markdown("Extract content and job details from any website using OpenAI")

# Sidebar for configuration
with st.sidebar:
    st.header("⚙️ Configuration")
    st.info("☁️ Using OpenAI API")
    
    st.markdown("---")
    
    # Mode Selection
    scrape_mode = st.radio(
        "Scraping Mode",
        ["General Parsing", "Job Details Extraction"],
        help="Choose what type of content to extract"
    )

# Main content area
url = st.text_input("🔗 Enter Website URL", placeholder="https://example.com/careers")

# Step 1: Scrape the Website
if st.button("🚀 Scrape Website", type="primary"):
    if url:
        with st.spinner("Scraping the website..."):
            try:
                # Scrape the website (returns HTML and base URL)
                dom_content, base_url = scrape_website(url)
                body_content = extract_body_content(dom_content)
                cleaned_content = clean_body_content(body_content, base_url, preserve_links=True)

                # Store the DOM content in Streamlit session state
                st.session_state.dom_content = cleaned_content
                st.session_state.url = url
                st.session_state.base_url = base_url
                
                st.success(f"✅ Successfully scraped {len(cleaned_content)} characters")

                # Display the DOM content in an expandable text box
                with st.expander("👁️ View Raw DOM Content"):
                    st.text_area("DOM Content", cleaned_content, height=300, key="dom_display")
                    
            except Exception as e:
                st.error(f"❌ Error scraping website: {str(e)}")
    else:
        st.warning("⚠️ Please enter a URL first")


# Step 2: Parse Content
if "dom_content" in st.session_state:
    st.markdown("---")
    
    if scrape_mode == "General Parsing":
        st.subheader("📝 General Content Parsing")
        parse_description = st.text_area(
            "Describe what you want to extract",
            placeholder="e.g., Extract all product names and prices, or Extract contact information",
            height=100
        )

        if st.button("🔍 Parse Content", type="primary"):
            if parse_description:
                with st.spinner("Parsing content using OpenAI..."):
                    try:
                        # Parse the content with OpenAI
                        dom_chunks = split_dom_content(st.session_state.dom_content)
                        parsed_result = parse_with_openai(dom_chunks, parse_description)
                        
                        st.success("✅ Parsing complete!")
                        
                        # Display results
                        st.markdown("### 📄 Extracted Content")
                        st.markdown(parsed_result)
                        
                        # Download button
                        st.download_button(
                            label="💾 Download Results",
                            data=parsed_result,
                            file_name="parsed_content.txt",
                            mime="text/plain"
                        )
                        
                    except Exception as e:
                        st.error(f"❌ Error parsing content: {str(e)}")
            else:
                st.warning("⚠️ Please describe what you want to extract")
                
    else:  # Job Details Extraction
        st.subheader("💼 Job Details Extraction")
        st.info("This will automatically extract all job details including title, location, salary, requirements, etc.")
        
        if st.button("🎯 Extract Job Details", type="primary"):
            with st.spinner("Extracting job details using OpenAI..."):
                try:
                    # Extract jobs
                    dom_chunks = split_dom_content(st.session_state.dom_content)
                    jobs = extract_jobs_with_llm(dom_chunks)
                    
                    if jobs:
                        st.success(f"✅ Found {len(jobs)} job(s)!")
                        
                        # Store in session state
                        st.session_state.jobs = jobs
                        
                        # Display each job
                        for idx, job in enumerate(jobs, 1):
                            st.markdown(f"### Job {idx}")
                            st.markdown(format_job_for_display(job))
                            st.markdown("")
                        
                        # Create DataFrame for export
                        df = pd.DataFrame(jobs)
                        
                        # Export options
                        col1, col2 = st.columns(2)
                        
                        with col1:
                            # JSON export
                            json_str = json.dumps(jobs, indent=2)
                            st.download_button(
                                label="💾 Download as JSON",
                                data=json_str,
                                file_name="jobs.json",
                                mime="application/json"
                            )
                        
                        with col2:
                            # CSV export
                            csv = df.to_csv(index=False)
                            st.download_button(
                                label="📊 Download as CSV",
                                data=csv,
                                file_name="jobs.csv",
                                mime="text/csv"
                            )
                        
                        # Show table view
                        with st.expander("📊 View as Table"):
                            st.dataframe(df, use_container_width=True)
                            
                    else:
                        st.warning("⚠️ No jobs found. Try a different careers page or check if the website loaded correctly.")
                        
                except Exception as e:
                    st.error(f"❌ Error extracting jobs: {str(e)}")
                    st.exception(e)

# Footer
st.markdown("---")
st.markdown("💡 **Tip:** For best results with job extraction, provide the careers/jobs page URL of a company website.")
