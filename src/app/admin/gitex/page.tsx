'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminSidebar from '@/components/Admin/AdminSidebar'
import { 
  Users, 
  Search,
  Download,
  Trash2,
  Phone,
  Mail,
  Eye,
  Building
} from 'lucide-react'
import Link from 'next/link'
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

export default function GitexSubmissions() {
  const [submissions, setSubmissions] = useState<GitexSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredSubmissions, setFilteredSubmissions] = useState<GitexSubmission[]>([])
  const [stats, setStats] = useState({
    total: 0
  })

  const supabase = createClient()

  const fetchSubmissions = useCallback(async () => {
    try {
      setLoading(true)
      
      const { data, error } = await supabase
        .from('gitex_form_submissions')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setSubmissions(data || [])
      
      // Calculate stats
      const total = data?.length || 0

      setStats({ total })
    } catch (error) {
      console.error('Error fetching submissions:', error)
      toast.error('Failed to fetch submissions')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchSubmissions()
  }, [fetchSubmissions])

  // Filter submissions based on search
  useEffect(() => {
    let filtered = submissions

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(submission =>
        submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.message.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredSubmissions(filtered)
  }, [submissions, searchTerm])

  const deleteSubmission = async (id: string) => {
    if (!confirm('Are you sure you want to delete this submission?')) return

    try {
      const { error } = await supabase
        .from('gitex_form_submissions')
        .delete()
        .eq('id', id)

      if (error) throw error

      await fetchSubmissions()
      toast.success('Submission deleted successfully')
    } catch (error) {
      console.error('Error deleting submission:', error)
      toast.error('Failed to delete submission')
    }
  }

  const exportSubmissions = () => {
    const csvContent = [
      ['Name', 'Email', 'Phone', 'Company', 'Message', 'Created Date'],
      ...filteredSubmissions.map(submission => [
        submission.name,
        submission.email,
        submission.phone || '',
        submission.company || '',
        submission.message,
        new Date(submission.created_at).toLocaleDateString()
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'gitex-submissions.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">GITEX Form Submissions</h1>
            <p className="text-gray-500 text-sm">Manage and track GITEX 2025 form submissions</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Submissions</p>
                  <p className="text-3xl font-light text-gray-900 mt-1">{stats.total}</p>
                </div>
                <div className="w-10 h-10 bg-gray-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Actions */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search submissions by name, email, company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 focus:ring-1 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={exportSubmissions}
                className="inline-flex items-center space-x-2 bg-white text-gray-700 px-4 py-2 border border-gray-200 hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>

          {/* Submissions List */}
          <div className="bg-white border border-gray-200">
            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block w-5 h-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin"></div>
                <p className="mt-3 text-gray-500 text-sm">Loading submissions...</p>
              </div>
            ) : filteredSubmissions.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  {searchTerm ? 'No submissions found' : 'No submissions yet'}
                </h3>
                <p className="text-gray-500 text-sm mb-4">
                  {searchTerm
                    ? 'Try adjusting your search terms'
                    : 'Submissions will appear here when someone fills out the GITEX form'
                  }
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredSubmissions.map((submission) => (
                  <div key={submission.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {submission.name}
                          </h3>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                          <div className="flex items-center space-x-1">
                            <Mail className="w-4 h-4" />
                            <span>{submission.email}</span>
                          </div>
                          {submission.phone && (
                            <div className="flex items-center space-x-1">
                              <Phone className="w-4 h-4" />
                              <span>{submission.phone}</span>
                            </div>
                          )}
                          {submission.company && (
                            <div className="flex items-center space-x-1">
                              <Building className="w-4 h-4" />
                              <span>{submission.company}</span>
                            </div>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {submission.message}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>GITEX 2025</span>
                          <span>•</span>
                          <span>{new Date(submission.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <Link
                          href={`/admin/gitex/${submission.id}`}
                          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        
                        <button
                          onClick={() => deleteSubmission(submission.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete submission"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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
  )
}
