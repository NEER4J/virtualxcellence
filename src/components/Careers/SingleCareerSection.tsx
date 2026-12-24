'use client'

import { useState } from 'react'
import { CareerPost } from '@/types/database.types'
import toast, { Toaster } from 'react-hot-toast'

interface SingleCareerSectionProps {
  career: CareerPost
}

export default function SingleCareerSection({ career }: SingleCareerSectionProps) {
  const [applicationData, setApplicationData] = useState({
    applicant_name: '',
    applicant_email: '',
    applicant_phone: '',
    cover_letter: '',
    resume_url: '',
    portfolio_url: '',
    linkedin_url: '',
    experience_years: '',
    current_position: '',
    current_company: '',
    expected_salary: '',
    availability_date: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setApplicationData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Send data to API route which handles both database save and email sending
      const response = await fetch('/api/send-career-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          career_post_id: career.id,
          applicant_name: applicationData.applicant_name,
          applicant_email: applicationData.applicant_email,
          applicant_phone: applicationData.applicant_phone || undefined,
          cover_letter: applicationData.cover_letter || undefined,
          resume_url: applicationData.resume_url || undefined,
          portfolio_url: applicationData.portfolio_url || undefined,
          linkedin_url: applicationData.linkedin_url || undefined,
          experience_years: applicationData.experience_years || undefined,
          current_position: applicationData.current_position || undefined,
          current_company: applicationData.current_company || undefined,
          expected_salary: applicationData.expected_salary || undefined,
          availability_date: applicationData.availability_date || undefined,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit application');
      }

      toast.success('Application sent. We will reply by email.')
      setApplicationData({
        applicant_name: '',
        applicant_email: '',
        applicant_phone: '',
        cover_letter: '',
        resume_url: '',
        portfolio_url: '',
        linkedin_url: '',
        experience_years: '',
        current_position: '',
        current_company: '',
        expected_salary: '',
        availability_date: ''
      })
    } catch (error) {
      console.error('Error submitting application:', error)
      toast.error('Your application was not sent. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const lists = [
    { title: 'What you will do', items: career.responsibilities },
    { title: 'What we look for', items: career.requirements },
    { title: 'Skills', items: career.skills_required },
    { title: 'Benefits', items: career.benefits }
  ].filter((l) => l.items && l.items.length > 0)

  const field = (name: keyof typeof applicationData, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className={`vx-field${props.type === 'url' ? ' wide' : ''}`}>
      <span>{label} {!props.required && <small>(optional)</small>}</span>
      <input name={name} value={applicationData[name]} onChange={handleInputChange} {...props} />
    </label>
  )

  return (
    <div className="vx">
      <Toaster position="top-center" />
      <div className="container vx-contact">
        <div className="vx-prose vx-prose--legal">
          <h2>About the role</h2>
          <div dangerouslySetInnerHTML={{ __html: career.content }} />
          {lists.map((l) => (
            <div key={l.title}>
              <h2>{l.title}</h2>
              <ul>{l.items?.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>

        <div className="vx-panel">
          <h2>Apply for this role</h2>
          <form onSubmit={handleSubmit} className="vx-form">
            {field('applicant_name', 'Full name', { required: true, autoComplete: 'name' })}
            {field('applicant_email', 'Email', { required: true, type: 'email', autoComplete: 'email' })}
            {field('applicant_phone', 'Phone', { type: 'tel', autoComplete: 'tel' })}
            {field('experience_years', 'Years of experience', { type: 'number', min: 0 })}
            {field('current_position', 'Current position', { autoComplete: 'organization-title' })}
            {field('current_company', 'Current company', { autoComplete: 'organization' })}
            {field('resume_url', 'Link to your CV', { type: 'url', placeholder: 'https://' })}
            {field('portfolio_url', 'Portfolio link', { type: 'url', placeholder: 'https://' })}
            {field('linkedin_url', 'LinkedIn profile', { type: 'url', placeholder: 'https://linkedin.com/in/' })}
            <label className="vx-field wide">
              <span>Why this role? <small>(optional)</small></span>
              <textarea name="cover_letter" value={applicationData.cover_letter} onChange={handleInputChange} />
            </label>
            <div className="wide">
              <button type="submit" className="vx-btn vx-btn--primary" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send application'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
