import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import '../css/JobFinder.css';

export default function SavedJobs() {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('savedJobs');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading saved jobs:', error);
      return [];
    }
  });

  const reloadSavedJobs = () => {
    try {
      const saved = localStorage.getItem('savedJobs');
      setSavedJobs(saved ? JSON.parse(saved) : []);
      toast.success('Saved jobs loaded');
    } catch (error) {
      console.error('Error reloading saved jobs:', error);
      toast.error('Unable to reload saved jobs');
    }
  };

  const removeSavedJob = (jobId) => {
    setSavedJobs((prev) => {
      const next = prev.filter((job) => job.id !== jobId);
      localStorage.setItem('savedJobs', JSON.stringify(next));
      toast.success('Job removed from saved jobs');
      return next;
    });
  };

  const handleApplyNow = (job) => {
    const targetUrl = job.jobUrl || job.applicationUrl || job.link;
    if (targetUrl && targetUrl !== '#') {
      window.open(targetUrl, '_blank');
    } else {
      toast.error('No application link available for this job');
    }
  };

  return (
    <div className="job-finder">
      <section className="job-hero">
        <img
          alt="Saved jobs background"
          className="hero-background"
          src="../job.png"
        />
        <div className="hero-content">
          <h1 className="hero-title">Saved Jobs</h1>
          
          {/* <div className="hero-actions" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button className="search-button" onClick={() => navigate('/job-search')}>
              Search Jobs
            </button>
            <button className="search-button" onClick={reloadSavedJobs}>
              Reload Saved Jobs
            </button>
          </div> */}
        </div>
      </section>

      <main className="job-main">
        <div className="layout-container">
          <div className="jobs-list" style={{ width: '100%' }}>
            <div className="jobs-header">
              <p className="jobs-count">
                Showing <span className="count-number">{savedJobs.length}</span> saved job{savedJobs.length === 1 ? '' : 's'}
              </p>
            </div>

            {savedJobs.length === 0 ? (
              <div className="jobs-container">
                <p>No saved jobs yet. Save jobs from the job search page first.</p>
              </div>
            ) : (
              <div className="jobs-container">
                {savedJobs.map((job) => (
                  <div key={job.id} className="job-card">
                    <button
                      className="save-button"
                      onClick={() => removeSavedJob(job.id)}
                      title="Remove from saved jobs"
                    >
                      <span className="material-symbols-outlined">bookmark_remove</span>
                    </button>

                    <div className="job-content">
                      <div className="job-details">
                        <h3 className="job-title">{job.title}</h3>
                        <p className="company-name">{job.company}</p>

                        <div className="job-meta">
                          <span className="meta-item">
                            <span className="material-symbols-outlined">location_on</span>
                            {job.location}
                          </span>
                          <span className="meta-item">
                            <span className="material-symbols-outlined">schedule</span>
                            {job.type}
                          </span>
                          <span className="meta-item">
                            <span className="material-symbols-outlined">payments</span>
                            {job.salary}
                          </span>
                          <span className="meta-item">
                            <span className="material-symbols-outlined">calendar_today</span>
                            {job.posted}
                          </span>
                        </div>

                        <p className="job-description">{job.description}</p>

                        <div className="job-footer">
                          <div className="job-tags">
                            {job.tags?.map((tag, index) => (
                              <span key={index} className={`job-tag ${tag === 'Visa Sponsorship' ? 'visa-tag' : ''}`}>
                                {tag === 'Visa Sponsorship' && <span className="material-symbols-outlined">check_circle</span>}
                                {tag}
                              </span>
                            ))}
                          </div>
                          <button
                            className="apply-button"
                            onClick={() => handleApplyNow(job)}
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
