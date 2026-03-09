import { useState } from 'react';
import '../css/Blog.css';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const blogCategories = [
    'All',
    'Visa & Sponsorship',
    'Student Stories',
    'News & Changes',
    'Job Search',
    'CV & Applications',
    'Interview Prep'
  ];

  const blogPosts = [
    // Visa & Sponsorship
    {
      id: 1,
      category: 'Visa & Sponsorship',
      title: 'UK Sponsorship Licenses Update 2026',
      description: 'The latest details on approved and revoked sponsorship licenses in the UK. Essential for those monitoring employer eligibility.',
      author: 'VisaJob',
      readTime: '8 min read',
      url: 'https://visajob.co.uk/blog/week-13-of-2026-uk-sponsorship-licenses-update-new-approvals-and-revocations',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      category: 'Visa & Sponsorship',
      title: 'Preparing Your Visa Sponsorship Job Search for 2026',
      description: 'A strategic plan for international graduates to secure sponsored roles in the new year.',
      author: 'UK Visa Jobs',
      readTime: '10 min read',
      url: 'https://www.ukvisajobs.com/resources/a-new-year-a-clearer-plan-preparing-your-visa-sponsorship-job-search-for-2026-1767121629?utm_source=chatgpt.com',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      category: 'Visa & Sponsorship',
      title: 'Stop Applying to Jobs That Don\'t Sponsor',
      description: 'Learn how to identify truly sponsored roles and save time in your job search.',
      author: 'Tarve',
      readTime: '5 min read',
      url: 'https://tarve.co.uk/?utm_source=chatgpt.com',
      image: 'https://images.unsplash.com/photo-1454165833767-02755157f8fe?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 4,
      category: 'Visa & Sponsorship',
      title: 'UK Visa Sponsorship Rules Are Changing Again in 2025',
      description: 'A guide on what to do as rules shift, ensuring your application remains compliant.',
      author: 'Synergy Immigration',
      readTime: '12 min read',
      url: 'https://www.synergyimmigrationsolutions.com/blog/uk-visa-sponsorship-rules-are-changing-again-in-2025-heres-what-to-do/',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 5,
      category: 'Visa & Sponsorship',
      title: 'How Long Does UK Visa Sponsorship Take?',
      description: 'A realistic timeline of the sponsorship process from start to finish.',
      author: 'Tarve Blog',
      readTime: '6 min read',
      url: 'https://tarve.co.uk/blog/how-long-does-uk-visa-sponsorship-take',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      category: 'Visa & Sponsorship',
      title: 'Staying in the UK After Your Graduate Visa Expires',
      description: 'Exploring options and next steps when your post-study work visa reaches its end.',
      author: 'Synergy Immigration',
      readTime: '9 min read',
      url: 'https://www.synergyimmigrationsolutions.com/blog/how-long-can-i-stay-in-the-uk-after-my-graduate-visa-expires/',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
    },
    // Student Stories
    {
      id: 7,
      category: 'Student Stories',
      title: 'My Experience as an International Student: Challenges & Discoveries',
      description: 'Navigating study and life in the UK as an international student at Reading.',
      author: 'Reading Univ',
      readTime: '15 min read',
      url: 'https://blogs.reading.ac.uk/uorstudentlife/2024/02/27/my-experience-as-an-international-student-navigating-a-world-of-challenges-and-discoveries/',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 8,
      category: 'Student Stories',
      title: 'What I Wish I Knew Before Moving to the UK',
      description: 'Practical advice and reflections for students planning their move to the UK.',
      author: 'Huddersfield Blogs',
      readTime: '10 min read',
      url: 'https://blogs.hud.ac.uk/students/student-life/whatiwishiknewbeforemovingtotheuktostudy/',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 9,
      category: 'Student Stories',
      title: 'Visa Sponsorship Success Stories: Real-Life Insights',
      description: 'Success stories of landing UK jobs with visa sponsorship from international grads.',
      author: 'Reference',
      readTime: '12 min read',
      url: 'https://www.reference.com/world-view/visa-sponsorship-success-stories-real-life-experiences-landing-uk-jobs',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 10,
      category: 'Student Stories',
      title: 'Best Universities in the UK: Complete Student Guide',
      description: 'A comprehensive guide for students planning their academic journey in the UK.',
      author: 'Optimum Global',
      readTime: '20 min read',
      url: 'https://www.optimumgloballinks.co.uk/best-universities-in-the-uk-complete-guide-for-students-uk/',
      image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 11,
      category: 'Student Stories',
      title: 'Staying in the UK via the Graduate Route',
      description: 'How the graduate route provides a simple path to remain and work in the UK.',
      author: 'British Council',
      readTime: '8 min read',
      url: 'https://study-uk.britishcouncil.org/blog/graduate-route-fast-simple-stay-uk-after-studies',
      image: 'https://images.unsplash.com/photo-152305085306e-88e4f6e0ad24?auto=format&fit=crop&q=80&w=800'
    },
    // News & Changes
    {
      id: 12,
      category: 'News & Changes',
      title: 'ILR English Language Requirement Changes 2027',
      description: 'New updates on the English language requirements for Indefinite Leave to Remain.',
      author: 'EIN Blog',
      readTime: '5 min read',
      url: 'https://www.ein.org.uk/blog/changes-english-language-requirement-ilr-applications-26-march-2027',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 13,
      category: 'News & Changes',
      title: 'Timeline of UK Migration Policy Changes (1983-2025)',
      description: 'Historical context and future shifts in UK immigration legislation.',
      author: 'EIN Blog',
      readTime: '15 min read',
      url: 'https://www.ein.org.uk/blog/policy-and-legislative-changes-affecting-migration-uk-timeline-1983-2024',
      image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 14,
      category: 'News & Changes',
      title: 'The Innovator Founder Visa: Why It Matters',
      description: 'Why this route is set to become one of the most attractive for entrepreneurs.',
      author: 'EIN',
      readTime: '11 min read',
      url: 'https://www.ein.org.uk/blog/why-innovator-founder-visa-matters-uk-and-set-become-one-most-attractive-routes',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 15,
      category: 'News & Changes',
      title: 'UK Immigration Law 2026: Major Changes',
      description: 'What you need to know about the upcoming legal shifts and how to prepare.',
      author: 'UVS Law',
      readTime: '10 min read',
      url: 'https://www.uvslaw.co.uk/news-guides/uk-immigration-law-2026-major-changes-you-need-to-know-and-how-uvs-law-can-help',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 16,
      category: 'News & Changes',
      title: 'My Life as an International Student in Aberdeen',
      description: 'A personal story of studying and living in Scotland as an international student.',
      author: 'Aberdeen Univ',
      readTime: '7 min read',
      url: 'https://www.abdn.ac.uk/students/student-channel/blog/my-life-as-an-international-student/',
      image: 'https://images.unsplash.com/photo-1525921429624-479b6a29d84c?auto=format&fit=crop&q=80&w=800'
    },
    // Job Search
    {
      id: 17,
      category: 'Job Search',
      title: 'Top Job Search Strategies for the UK Market',
      description: 'A comprehensive guide on employment opportunities and search techniques.',
      author: 'VisaJob',
      readTime: '13 min read',
      url: 'https://visajob.co.uk/guides/top-job-search-strategies-for-employment-opportunities-in-the-uk-a-comprehensive-guide/',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 18,
      category: 'Job Search',
      title: '5 Proven Methods for Sponsored Job Success',
      description: 'Techniques used by successful sponsored UK job seekers to land roles.',
      author: 'Sponsor Companies',
      readTime: '10 min read',
      url: 'https://sponsorcompanies.co.uk/resources/5-proven-methods-used-by-successful-sponsored-uk-job-seekers',
      image: 'https://images.unsplash.com/photo-1521791136364-798a7bc0d262?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 19,
      category: 'Job Search',
      title: '8 Creative Job Hunting Tips',
      description: 'Fresh and creative ways to find your next career move in the UK.',
      author: 'Spencer Clarke',
      readTime: '8 min read',
      url: 'https://www.spencerclarkegroup.co.uk/career-hub/blog/8-creative-job-hunting-tips/',
      image: 'https://images.unsplash.com/photo-1454165833767-02755157f8fe?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 20,
      category: 'Job Search',
      title: 'Finding a New Job: 10 Simple Success Tips',
      description: 'Follow these straightforward tips to streamline your job search process.',
      author: 'Spencer Clarke',
      readTime: '6 min read',
      url: 'https://www.spencerclarkegroup.co.uk/career-hub/blog/finding-a-new-job-10-simple-tips-for-success/',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 21,
      category: 'Job Search',
      title: 'UK Job Timeline for International Students',
      description: 'A step-by-step timeline of when to apply and how to prepare during your studies.',
      author: 'Bristol Blog',
      readTime: '9 min read',
      url: 'https://universityofbristolcareers.blogs.bristol.ac.uk/2025/09/05/get-a-uk-job-a-timeline-for-international-students-2/',
      image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800'
    },
    // CV & Applications
    {
      id: 22,
      category: 'CV & Applications',
      title: 'How to Write a CV with No Experience (2026)',
      description: 'Perfect for fresh graduates looking to enter the UK workforce.',
      author: 'CV Maker',
      readTime: '7 min read',
      url: 'https://www.cvmaker.uk/blog/cv/cv-no-experience',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 23,
      category: 'CV & Applications',
      title: 'CV Tips for UK Sponsor Visa Success',
      description: 'Tailoring your CV for employers who provide sponsorship.',
      author: 'Sponsor Companies',
      readTime: '10 min read',
      url: 'https://sponsorcompanies.co.uk/resources/cv-tips-for-uk-sponsor-visa-success',
      image: 'https://images.unsplash.com/photo-1586282391129-59a998fd034c?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 24,
      category: 'CV & Applications',
      title: '7 Tips for a Winning CV Personal Profile',
      description: 'Make a powerful first impression with a standout personal profile section.',
      author: 'Brendan Hope',
      readTime: '5 min read',
      url: 'https://brendanhope.com/blog/cv-personal-profile-writing-tips-2025/',
      image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 25,
      category: 'CV & Applications',
      title: 'Photo on a CV: Should You Include One?',
      description: 'Understanding the norms and expectations around photos on UK CVs.',
      author: 'Purple CV',
      readTime: '6 min read',
      url: 'https://purplecv.co.uk/blog/photo-on-a-cv',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 26,
      category: 'CV & Applications',
      title: 'Four Cover Letter Blunders to Avoid',
      description: 'Common mistakes that could weaken your application and how to avoid them.',
      author: 'TargetJobs',
      readTime: '8 min read',
      url: 'https://targetjobs.co.uk/careers-advice/cvs-applications-and-tests/four-covering-letter-blunders-and-how-avoid-them',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 27,
      category: 'CV & Applications',
      title: 'Step-by-Step CV Writing Guide',
      description: 'A complete walkthrough of writing a CV that stands out to recruiters.',
      author: 'Sellick Partnership',
      readTime: '11 min read',
      url: 'https://www.sellickpartnership.co.uk/resources/blog/cv-writing-tips-a-step-by-step-guide/',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800'
    },
    // Interview Prep
    {
      id: 28,
      category: 'Interview Prep',
      title: '21 Things to Avoid Saying in an Interview',
      description: 'Expert advice on red flags and common interview dialogue mistakes.',
      author: 'MyPerfectCV',
      readTime: '9 min read',
      url: 'https://www.myperfectcv.co.uk/blog/what-not-to-say-in-an-interview',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 29,
      category: 'Interview Prep',
      title: 'Interview Tips for Sponsored Positions',
      description: 'Advice specifically for international students navigating sponsored role interviews.',
      author: 'Sponsor Companies',
      readTime: '12 min read',
      url: 'https://sponsorcompanies.co.uk/resources/interview-tips-for-visa-sponsored-positions',
      image: 'https://images.unsplash.com/photo-1521791136364-798a7bc0d262?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 30,
      category: 'Interview Prep',
      title: 'How to Prepare for an Online Interview',
      description: 'Master the tech and the delivery for your next virtual interview.',
      author: 'Reading Careers',
      readTime: '10 min read',
      url: 'https://blogs.reading.ac.uk/careers/how-to-prepare-for-an-online-interview/',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 31,
      category: 'Interview Prep',
      title: 'Top 4 Interview Mistakes to Avoid',
      description: 'Common errors that candidates make and how to steer clear of them.',
      author: 'Ambition',
      readTime: '7 min read',
      url: 'https://www.ambition.co.uk/blog/2019/09/top-4-mistakes-to-avoid-in-an-interview',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 32,
      category: 'Interview Prep',
      title: 'Top UK Visa Interview Questions Guide',
      description: 'Prepare for your student visa or graduate route interviews with these key questions.',
      author: 'Studies Overseas',
      readTime: '11 min read',
      url: 'https://www.studies-overseas.com/blogs/uk-visa-interview-questions',
      image: 'https://images.unsplash.com/photo-1521791136364-798a7bc0d262?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-page">
      {/* Header aligned with Resources page */}
      <header className="blog-header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="page-title">Blogs</h1>
            <br></br>

          </div>

          <div className="header-right">
            <div className="new-search-form">
              <SearchIcon size={20} className="search-icon" />
              <input
                className="search-input"
                placeholder="Search articles..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="filter-bar-container">
        <div className="category-scroll">
          {blogCategories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(category)}
              className={`category-tag ${selectedCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <section className="blog-grid">
        {filteredPosts.map((post) => (
          <article key={post.id} className="blog-card" onClick={() => window.open(post.url, '_blank')}>
            <div className="blog-card-body">
              <div className="category-badge">{post.category}</div>
              <h3 className="blog-card-title">{post.title}</h3>
              <p className="blog-card-description">{post.description}</p>
              <div className="blog-card-footer">
                <span className="author">By {post.author}</span>
                <span className="read-time">{post.readTime}</span>
              </div>
            </div>
          </article>
        ))}
        {filteredPosts.length === 0 && (
          <div className="no-results">
            <h3>No articles found matching "{searchQuery}"</h3>
            <p>Try a different search term or category.</p>
          </div>
        )}
      </section>
    </div>
  );
};

const SearchIcon = ({ size = 20, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

export default Blog;
