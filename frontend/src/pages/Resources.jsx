import {
  ArrowRight,
  Bookmark,
  Clock,
  FileCheck,
  MessageSquare,
  Search,
  ShieldCheck
} from 'lucide-react';
import { useState } from 'react';
import '../css/Resources.css';

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedResources, setSavedResources] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const categories = ['All', 'Visa & Sponsorship', 'CV & Cover Letter', 'Interview Preparation'];

  const resourceCategories = [
    {
      id: 1,
      title: 'Visa & Sponsorship',
      icon: ShieldCheck,
      color: 'green',
      items: [
        {
          id: 101,
          type: 'Official',
          title: 'Skilled worker visa Route',
          description: 'Official UK government guide for the Skilled Worker visa, including eligibility and application process.',
          url: 'https://www.gov.uk/skilled-worker-visa',
          tags: ['Visa', 'Government'],
          readTime: '15 min read'
        },
        {
          id: 102,
          type: 'Registry',
          title: 'Register of licensed sponsors',
          description: 'The updated list of UK organizations licensed to sponsor workers on the Skilled Worker and Global Business Mobility routes.',
          url: 'https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers',
          tags: ['Sponsorship', 'Database'],
          readTime: '10 min read'
        },
        {
          id: 103,
          type: 'Advice',
          title: 'UKCISA Tips',
          description: 'UK Council for International Student Affairs providing independent advice on student visas and work rights.',
          url: 'https://www.ukcisa.org.uk/',
          tags: ['Advice', 'Students'],
          readTime: '12 min read'
        },
        {
          id: 104,
          type: 'Guidance',
          title: 'Right to Work Check Guidance',
          description: 'How to prove your right to work in the UK to employers using official online services or share codes.',
          url: 'https://www.gov.uk/prove-right-to-work',
          tags: ['Official', 'Work Rights'],
          readTime: '8 min read'
        }
      ]
    },
    {
      id: 2,
      title: 'CV & Cover Letter',
      icon: FileCheck,
      color: 'orange',
      items: [
        {
          id: 201,
          type: 'Guide',
          title: 'ATS Friendly CV UK Guide 2026',
          description: 'Comprehensive guide on writing a CV that passes Applicant Tracking Systems used by major UK employers.',
          url: 'https://www.icover.org.uk/applicant-tracking-systems-uk/',
          tags: ['ATS', 'CV Writing'],
          readTime: '12 min read'
        },
        {
          id: 202,
          type: 'Tool',
          title: 'Jobscan ATS Checker',
          description: 'Instantly check your CV against a job description to see how well it matches for ATS systems.',
          url: 'https://www.jobscan.co/',
          tags: ['Tool', 'Analysis'],
          readTime: '5 min read'
        },
        {
          id: 203,
          type: 'Template',
          title: 'Canva CV Templates',
          description: 'Modern, professional resume templates that you can customize easily to stand out.',
          url: 'https://www.canva.com/templates/resumes/',
          tags: ['Templates', 'Design'],
          readTime: '3 min read'
        },
        {
          id: 204,
          type: 'Guide',
          title: 'Standard UK CV Format Guide',
          description: 'National Careers Service breakdown of sections every UK CV must include.',
          url: 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections',
          tags: ['Format', 'Essentials'],
          readTime: '10 min read'
        },
        {
          id: 205,
          type: 'Template',
          title: 'Canva Cover Letter Templates',
          description: 'Beautifully designed cover letter templates to accompany your applications.',
          url: 'https://www.canva.com/letters/templates/cover-letters/',
          tags: ['Cover Letter', 'Templates'],
          readTime: '5 min read'
        },
        {
          id: 206,
          type: 'Tool',
          title: 'Grammarly Writing Assistant',
          description: 'Improve your job applications with real-time grammar and clarity checks.',
          url: 'https://app.grammarly.com/',
          tags: ['Writing', 'Assistant'],
          readTime: 'Continuous'
        }
      ]
    },
    {
      id: 3,
      title: 'Interview Preparation',
      icon: MessageSquare,
      color: 'indigo',
      items: [
        {
          id: 301,
          type: 'Method',
          title: 'STAR Method Guide',
          description: 'Learn the Situation, Task, Action, Result technique to ace behavioral interview questions.',
          url: 'https://nationalcareers.service.gov.uk/',
          tags: ['STAR', 'Interview'],
          readTime: '18 min read'
        },
        {
          id: 302,
          type: 'Guide',
          title: 'Indeed Interview Guide',
          description: 'A deep dive into common interview questions and how to prepare your talking points.',
          url: 'https://www.indeed.com/career-advice/interviewing',
          tags: ['Indeed', 'Tips'],
          readTime: '20 min read'
        }
      ]
    }
  ];

  const filteredCategories = resourceCategories
    .filter(cat => selectedCategory === 'All' || cat.title === selectedCategory)
    .map(category => ({
      ...category,
      items: category.items.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }))
    .filter(category => category.items.length > 0);

  const toggleSaveResource = (resourceId) => {
    setSavedResources(prev =>
      prev.includes(resourceId)
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    );
  };

  const ResourceCard = ({ resource }) => {
    return (
      <div className="resource-card group">
        <div className="card-header">
          <div className="resource-type-container">
            <span className="resource-type">
              {resource.type}
            </span>
          </div>
          <div className="card-actions">
            <button
              className="action-button"
              onClick={() => toggleSaveResource(resource.id)}
              title={savedResources.includes(resource.id) ? 'Unsave' : 'Save'}
            >
              <Bookmark
                size={20}
                fill={savedResources.includes(resource.id) ? "#2D4B37" : "none"}
                className={savedResources.includes(resource.id) ? "text-forest-green" : ""}
              />
            </button>
          </div>
        </div>

        <h3 className="resource-title">{resource.title}</h3>
        <p className="resource-description">{resource.description}</p>

        <div className="resource-tags">
          {resource.tags.map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-footer">
          <span className="read-time">
            <Clock size={14} />
            {resource.readTime}
          </span>
          <a href={resource.url} target="_blank" rel="noopener noreferrer" className="read-more">
            Visit Resource
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className={`resources-page ${isDarkMode ? 'dark' : ''}`}>
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <header className="resources-header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="page-title">Resources</h1>
          </div>

          <div className="header-right">
            <div className="new-search-form">
              <Search size={20} className="search-icon" />
              <input
                className="search-input"
                placeholder="Search resources..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="filter-bar-container">
        <div className="category-scroll">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(cat)}
              className={`category-tag ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="resources-main">
        {filteredCategories.map((category) => {
          const Icon = category.icon;
          return (
            <section key={category.id} className="category-section">
              <div className="category-header">
                <div className="category-title-container">
                  <div className="category-icon">
                    <Icon size={24} className="text-forest-green" />
                  </div>
                  <h2 className="category-title">{category.title}</h2>
                </div>
              </div>

              <div className="resources-grid">
                {category.items.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="no-results">
            <h3>No resources found matching "{searchQuery}"</h3>
            <p>Try adjusting your search terms or select a different category.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Resources;