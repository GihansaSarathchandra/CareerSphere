# 🤖 AI Web Scraper

An advanced AI-powered web scraper that can extract content and job details from any website using either **Ollama (local)** or **OpenAI API**.

## ✨ Features

- 🔄 **Multi-Model Support**: Choose between local Ollama models or OpenAI API
- 💼 **Job Details Extraction**: Automatically extract comprehensive job information from careers pages
- 📝 **General Content Parsing**: Extract any custom information you need
- 📊 **Export Options**: Download results as JSON or CSV
- 🚀 **Smart Scraping**: Handles captchas and dynamic content with Selenium
- 🎨 **Beautiful UI**: Interactive Streamlit interface

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd AI-Web-Scraper
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root (or rename `sample.env`):

```env
# Chrome WebDriver Configuration
SBR_WEBDRIVER="https://storage.googleapis.com/chrome-for-testing-public/145.0.7632.67/win64/chromedriver-win64.zip"

# Model Provider Configuration
DEFAULT_MODEL_PROVIDER="ollama"  # or "openai"

# Ollama Configuration (for local models)
OLLAMA_MODEL="llama3"
OLLAMA_BASE_URL="http://localhost:11434"

# OpenAI Configuration (for cloud API)
OPENAI_API_KEY="your-api-key-here"
OPENAI_MODEL="gpt-4o-mini"
```

### 4. Set Up Your Preferred Model

**Option A: Using Ollama (Local, Free)**
1. Install Ollama from [ollama.ai](https://ollama.ai)
2. Pull a model: `ollama pull llama3`
3. Set `DEFAULT_MODEL_PROVIDER="ollama"` in `.env`

**Option B: Using OpenAI API**
1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)
2. Add it to `.env` as `OPENAI_API_KEY`
3. Set `DEFAULT_MODEL_PROVIDER="openai"` in `.env`

**Option C: Using Ollama with OpenAI API Compatibility**
```bash
# Start Ollama with OpenAI API compatibility
ollama serve

# In .env, set:
DEFAULT_MODEL_PROVIDER="openai"
OPENAI_BASE_URL="http://localhost:11434/v1"
OPENAI_API_KEY="ollama"  # Can be any value for local Ollama
```

## 🚀 Usage

### Start the Application
```bash
streamlit run main.py
```

### General Content Extraction
1. Enter the website URL
2. Click "Scrape Website"
3. Select "General Parsing" mode
4. Describe what you want to extract (e.g., "Extract all product names and prices")
5. Click "Parse Content"

### Job Details Extraction
1. Enter a careers/jobs page URL (e.g., `https://company.com/careers`)
2. Click "Scrape Website"
3. Select "Job Details Extraction" mode
4. Click "Extract Job Details"
5. View extracted jobs and download as JSON or CSV

## 📋 Job Fields Extracted

The job extractor captures:
- Job Title
- Company Name
- Location
- Employment Type (Full-time, Part-time, etc.)
- Salary Range
- Posted Date & Application Deadline
- Job Description
- Responsibilities
- Requirements (Required & Preferred)
- Benefits
- Application URL
- Job ID
- Department
- Experience Level

## 🎯 Example Use Cases

### Extract Job Listings
```
URL: https://jobs.netflix.com/
Mode: Job Details Extraction
Result: All Netflix job postings with complete details
```

### Extract Product Information
```
URL: https://example.com/products
Mode: General Parsing
Query: "Extract all product names, prices, and descriptions"
```

### Extract Contact Information
```
URL: https://company.com/contact
Mode: General Parsing
Query: "Extract email addresses, phone numbers, and office locations"
```

## 🔧 Configuration

### Model Selection
- **Ollama**: Best for privacy, free, works offline, requires local setup
- **OpenAI**: Best for accuracy, paid, requires API key, cloud-based

### Model Recommendations
- **Ollama**: `llama3`, `mistral`, `mixtral`
- **OpenAI**: `gpt-4o-mini` (cost-effective), `gpt-4o` (most accurate)

## 📝 Technical Details

### Architecture
- **Scraping**: Selenium with ChromeDriver
- **Parsing**: BeautifulSoup4
- **AI Models**: LangChain with Ollama/OpenAI
- **UI**: Streamlit
- **Data Export**: Pandas

### Files
- `main.py`: Streamlit UI
- `scrape.py`: Web scraping logic
- `parse.py`: General content parsing
- `parse_openai.py`: OpenAI integration
- `job_extractor.py`: Specialized job extraction

## 🐛 Troubleshooting

### "OPENAI_API_KEY not found"
- Add your OpenAI API key to `.env`
- Or switch to Ollama by setting `DEFAULT_MODEL_PROVIDER="ollama"`

### "Connection refused" (Ollama)
- Make sure Ollama is running: `ollama serve`
- Check `OLLAMA_BASE_URL` in `.env`

### No jobs extracted
- Verify the URL is a careers/jobs page
- Try scraping again (some sites have dynamic content)
- Check the raw DOM content to ensure the page loaded

## 📄 License

This project is provided as-is for educational purposes.

## 🙏 Credits

Built with: Ollama, OpenAI, LangChain, Streamlit, Selenium, BeautifulSoup
  
