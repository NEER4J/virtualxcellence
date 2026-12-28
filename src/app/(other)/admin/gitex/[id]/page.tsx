'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import AdminSidebar from '@/components/Admin/AdminSidebar'
import { 
  ArrowLeft,
  Save,
  Phone,
  Mail,
  Building,
  Edit,
  Trash2
} from 'lucide-react'
import toast from 'react-hot-toast'

interface GitexSubmission {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  message: string
  created_at: string
  updated_at: string
}

export default function GitexSubmissionDetail() {
  const params = useParams()
  const router = useRouter()
  const submissionId = params.id as string
  
  const [submission, setSubmission] = useState<GitexSubmission | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)

  const supabase = createClient()

  const fetchSubmission = useCallback(async () => {
    try {
      setLoading(true)
      
      const { data, error } = await supabase
        .from('gitex_form_submissions')
        .select('*')
        .eq('id', submissionId)
        .single()

      if (error) throw error
      setSubmission(data)
    } catch (error) {
      console.error('Error fetching submission:', error)
      toast.error('Failed to fetch submission details')
    } finally {
      setLoading(false)
    }
  }, [supabase, submissionId])

  useEffect(() => {
    if (submissionId) {
      fetchSubmission()
    }
  }, [submissionId, fetchSubmission])

  const handleUpdateSubmission = async (updates: Partial<GitexSubmission>) => {
    try {
      setSaving(true)
      
      const { error } = await supabase
        .from('gitex_form_submissions')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', submissionId)

      if (error) throw error

      await fetchSubmission()
      setEditing(false)
      toast.success('Submission updated successfully')
    } catch (error) {
      console.error('Error updating submission:', error)
      toast.error('Failed to update submission')
    } finally {
      setSaving(false)
    }
  }

  const deleteSubmission = async () => {
    if (!confirm('Are you sure you want to delete this submission?')) return

    try {
      const { error } = await supabase
        .from('gitex_form_submissions')
        .delete()
        .eq('id', submissionId)

      if (error) throw error

      toast.success('Submission deleted successfully')
      router.push('/admin/gitex')
    } catch (error) {
      console.error('Error deleting submission:', error)
      toast.error('Failed to delete submission')
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="flex items-center justify-center h-64">
              <div className="inline-block w-5 h-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin"></div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!submission) {
    return (
      <div className="flex h-screen bg-gray-50">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Submission not found</h2>
              <p className="text-gray-500 mb-4">The submission you&apos;re looking for doesn&apos;t exist.</p>
              <button
                onClick={() => router.push('/admin/gitex')}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Back to GITEX Submissions
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{submission.name}</h1>
                <p className="text-gray-500 text-sm">GITEX 2025 Form Submission</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {editing ? (
                <>
                  <button
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleUpdateSubmission({})}
                    disabled={saving}
                    className="inline-flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 focus:ring-1 focus:ring-gray-900 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center space-x-2 bg-white text-gray-700 px-4 py-2 border border-gray-200 hover:bg-gray-50 transition-colors text-sm font-medium"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={deleteSubmission}
                    className="inline-flex items-center space-x-2 bg-red-600 text-white px-4 py-2 hover:bg-red-700 transition-colors text-sm font-medium"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Submission Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info */}
              <div className="bg-white border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    {editing ? (
                      <input
                        type="text"
                        value={submission.name}
                        onChange={(e) => setSubmission({...submission, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
                      />
                    ) : (
                      <p className="text-sm text-gray-900">{submission.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    {editing ? (
                      <input
                        type="email"
                        value={submission.email}
                        onChange={(e) => setSubmission({...submission, email: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
                      />
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <a href={`mailto:${submission.email}`} className="text-sm text-blue-600 hover:underline">
                          {submission.email}
                        </a>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    {editing ? (
                      <input
                        type="tel"
                        value={submission.phone || ''}
                        onChange={(e) => setSubmission({...submission, phone: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
                      />
                    ) : (
                      submission.phone ? (
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <a href={`tel:${submission.phone}`} className="text-sm text-blue-600 hover:underline">
                            {submission.phone}
                          </a>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No phone number</p>
                      )
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                    {editing ? (
                      <input
                        type="text"
                        value={submission.company || ''}
                        onChange={(e) => setSubmission({...submission, company: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
                      />
                    ) : (
                      submission.company ? (
                        <div className="flex items-center space-x-2">
                          <Building className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{submission.company}</span>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No company</p>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="bg-white border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Message</h2>
                {editing ? (
                  <textarea
                    value={submission.message}
                    onChange={(e) => setSubmission({...submission, message: e.target.value})}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none resize-none text-sm"
                  />
                ) : (
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{submission.message}</p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Submission Details */}
              <div className="bg-white border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Submission Details</h3>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Event:</span>
                    <p className="text-sm text-gray-900">GITEX 2025</p>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500">Created:</span>
                    <p className="text-sm text-gray-900">{new Date(submission.created_at).toLocaleDateString()}</p>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500">Last Updated:</span>
                    <p className="text-sm text-gray-900">{new Date(submission.updated_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  <button
                    onClick={() => window.open(`mailto:${submission.email}`)}
                    className="w-full flex items-center space-x-2 text-left p-3 border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
                  >
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>Send Email</span>
                  </button>
                  
                  {submission.phone && (
                    <button
                      onClick={() => window.open(`tel:${submission.phone}`)}
                      className="w-full flex items-center space-x-2 text-left p-3 border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
                    >
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>Call</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
