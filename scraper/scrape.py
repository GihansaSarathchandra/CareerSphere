from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import time

# ========================================
# CONFIGURATION
# ========================================
# Set to True to see the browser window, False to run in background
HEADLESS_MODE = True


def scrape_website(website):
    """Scrape website using local Chrome browser."""
    print("Launching Chrome browser...")
    
    # Configure Chrome options
    chrome_options = Options()
    
    if HEADLESS_MODE:
        chrome_options.add_argument("--headless")  # Run in background
    
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--window-size=1920,1080")
    chrome_options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
    
    # Automatically download and use correct ChromeDriver
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=chrome_options)
    
    try:
        print(f"Navigating to {website}...")
        driver.get(website)
        
        # Wait for page to load
        time.sleep(3)
        
        print("Scraping page content...")
        html = driver.page_source
        return html, website  # Return both HTML and base URL
        
    finally:
        driver.quit()
        print("Browser closed")


def scrape_single_job(job_url):
    """Simplified scrape specifically for single job pages."""
    if not job_url or job_url == "null":
        return None
        
    print(f"--- Deep scraping: {job_url}")
    
    chrome_options = Options()
    if HEADLESS_MODE:
        chrome_options.add_argument("--headless")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_argument("--window-size=1280,720")
    
    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=chrome_options)
    
    try:
        driver.get(job_url)
        time.sleep(2) # Shorter wait for single pages
        html = driver.page_source
        return html
    except Exception as e:
        print(f"⚠️ Error scraping {job_url}: {e}")
        return None
    finally:
        driver.quit()


def extract_all_links(html_content, base_url):
    """Extract ALL links from the HTML content and convert to absolute URLs."""
    soup = BeautifulSoup(html_content, "html.parser")
    links = []
    
    # Find all <a> tags with href
    for link in soup.find_all('a', href=True):
        href = link['href']
        text = link.get_text(strip=True)
        
        # Skip javascript and anchor links
        if href and not href.startswith('javascript:') and not href.startswith('#'):
            # Convert relative URLs to absolute URLs
            absolute_url = urljoin(base_url, href)
            links.append({
                'url': absolute_url,
                'text': text
            })
    
    print(f"Found {len(links)} links")
    return links


def extract_body_content(html_content):
    """Extract body content while preserving some structure."""
    soup = BeautifulSoup(html_content, "html.parser")
    body_content = soup.body
    if body_content:
        return str(body_content)
    return ""


def clean_body_content(body_content, base_url, preserve_links=True):
    """Clean body content - optionally preserve link information with absolute URLs."""
    soup = BeautifulSoup(body_content, "html.parser")

    # Remove scripts and styles
    for script_or_style in soup(["script", "style"]):
        script_or_style.extract()

    if preserve_links:
        # Replace links with [LINK: url] markers using ABSOLUTE URLs
        for link in soup.find_all('a', href=True):
            href = link['href']
            text = link.get_text(strip=True)
            
            # Skip javascript and anchor links
            if href and not href.startswith('javascript:') and not href.startswith('#'):
                # Convert relative URL to absolute URL
                absolute_url = urljoin(base_url, href)
                # Replace the link with visible text that includes the ABSOLUTE URL
                link.replace_with(f"{text} [LINK: {absolute_url}]")
    
    # Get text
    cleaned_content = soup.get_text(separator="\n")
    cleaned_content = "\n".join(
        line.strip() for line in cleaned_content.splitlines() if line.strip()
    )

    return cleaned_content


def split_dom_content(dom_content, max_length=6000):
    """Split content into chunks."""
    return [
        dom_content[i : i + max_length] for i in range(0, len(dom_content), max_length)
    ]
