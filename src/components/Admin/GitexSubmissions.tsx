"use client";
import React, { useState, useEffect } from "react";
import { createClient } from '@/lib/supabase/client';

interface GitexSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  created_at: string;
}

const GitexSubmissions: React.FC = () => {
  const [submissions, setSubmissions] = useState<GitexSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const supabase = createClient();
      
      const { data, error } = await supabase
        .from('gitex_form_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setSubmissions(data || []);
    } catch (err) {
      console.error('Error fetching submissions:', err);
      setError('Failed to fetch submissions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading submissions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-error">
        <p>{error}</p>
        <button onClick={fetchSubmissions} className="retry-btn">
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      <style jsx>{`
        .admin-dashboard {
          min-height: 100vh;
          background: #f8fafc;
        }
        
        .admin-layout {
          display: flex;
          min-height: 100vh;
        }
        
        .admin-main {
          flex: 1;
          padding: 2rem;
        }
        
        .admin-header {
          margin-bottom: 2rem;
        }
        
        .admin-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }
        
        .admin-subtitle {
          color: #64748b;
          font-size: 1.1rem;
        }
        
        .submissions-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }
        
        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.5rem;
        }
        
        .stat-label {
          color: #64748b;
          font-size: 0.9rem;
        }
        
        .submissions-table {
          background: white;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          overflow: hidden;
        }
        
        .table-header {
          background: #f8fafc;
          padding: 1rem;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .table-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1e293b;
        }
        
        .submissions-list {
          max-height: 600px;
          overflow-y: auto;
        }
        
        .submission-item {
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
          transition: background-color 0.2s;
        }
        
        .submission-item:hover {
          background: #f8fafc;
        }
        
        .submission-item:last-child {
          border-bottom: none;
        }
        
        .submission-header {
          display: flex;
          justify-content: between;
          align-items: start;
          margin-bottom: 1rem;
        }
        
        .submission-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }
        
        .submission-email {
          color: #3b82f6;
          text-decoration: none;
          font-size: 0.9rem;
        }
        
        .submission-email:hover {
          text-decoration: underline;
        }
        
        .submission-date {
          color: #64748b;
          font-size: 0.8rem;
          margin-left: auto;
        }
        
        .submission-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 1rem;
        }
        
        .detail-item {
          display: flex;
          flex-direction: column;
        }
        
        .detail-label {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .detail-value {
          color: #1e293b;
          font-size: 0.9rem;
        }
        
        .submission-message {
          background: #f8fafc;
          padding: 1rem;
          border-radius: 0.5rem;
          border-left: 4px solid #3b82f6;
        }
        
        .message-label {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .message-text {
          color: #1e293b;
          line-height: 1.5;
        }
        
        .admin-loading, .admin-error {
          text-align: center;
          padding: 3rem;
          color: #64748b;
        }
        
        .loading-spinner {
          width: 2rem;
          height: 2rem;
          border: 2px solid #e2e8f0;
          border-top: 2px solid #3b82f6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .retry-btn {
          background: #3b82f6;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 0.25rem;
          cursor: pointer;
          margin-top: 1rem;
        }
        
        .retry-btn:hover {
          background: #2563eb;
        }
        
        @media (max-width: 768px) {
          .admin-main {
            padding: 1rem;
          }
          
          .submissions-stats {
            grid-template-columns: 1fr;
          }
          
          .submission-details {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      
      <div className="submissions-stats">
        <div className="stat-card">
          <div className="stat-number">{submissions.length}</div>
          <div className="stat-label">Total Submissions</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {submissions.filter(s => {
              const today = new Date();
              const submissionDate = new Date(s.created_at);
              return submissionDate.toDateString() === today.toDateString();
            }).length}
          </div>
          <div className="stat-label">Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {submissions.filter(s => {
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return new Date(s.created_at) > weekAgo;
            }).length}
          </div>
          <div className="stat-label">This Week</div>
        </div>
      </div>

      <div className="submissions-table">
        <div className="table-header">
          <h3 className="table-title">Recent Submissions</h3>
        </div>
        <div className="submissions-list">
          {submissions.length === 0 ? (
            <div className="admin-loading">
              <p>No submissions yet</p>
            </div>
          ) : (
            submissions.map((submission) => (
              <div key={submission.id} className="submission-item">
                <div className="submission-header">
                  <div>
                    <div className="submission-name">{submission.name}</div>
                    <a 
                      href={`mailto:${submission.email}`}
                      className="submission-email"
                    >
                      {submission.email}
                    </a>
                  </div>
                  <div className="submission-date">
                    {formatDate(submission.created_at)}
                  </div>
                </div>
                
                <div className="submission-details">
                  {submission.phone && (
                    <div className="detail-item">
                      <div className="detail-label">Phone</div>
                      <div className="detail-value">{submission.phone}</div>
                    </div>
                  )}
                  {submission.company && (
                    <div className="detail-item">
                      <div className="detail-label">Company</div>
                      <div className="detail-value">{submission.company}</div>
                    </div>
                  )}
                </div>
                
                <div className="submission-message">
                  <div className="message-label">Message</div>
                  <div className="message-text">{submission.message}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default GitexSubmissions;
