"use client"

import { useState, useEffect, Fragment } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  Calendar,
  RefreshCw,
  Users,
  FileText,
  ChevronDown,
  ChevronUp
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type LeadStatus = 'new' | 'contacted' | 'scheduled' | 'converted' | 'lost'

interface Lead {
  id: string
  name: string
  phone: string
  email?: string | null
  department?: string | null
  source: string
  formType?: string | null
  pageSlug?: string | null
  // NEW fields
  pageUrl?: string | null
  pageTitle?: string | null
  referrer?: string | null
  userAgent?: string | null
  status: LeadStatus
  telecrmSynced: boolean
  telecrmId?: string | null
  createdAt: string
  updatedAt: string
}

interface LeadsTableProps {
  initialLeads?: Lead[]
  autoRefresh?: boolean
  refreshInterval?: number
}

export default function LeadsTable({
  initialLeads = [],
  autoRefresh = false,
  refreshInterval = 30000
}: LeadsTableProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [departmentFilter, setDepartmentFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("all")
  const [formFilter, setFormFilter] = useState<string>("all")
  const [expandedLead, setExpandedLead] = useState<string | null>(null)
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const fetchLeads = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/leads')
      const data = await response.json()

      if (response.ok && data.success) {
        setLeads(data.leads || [])
      } else {
        console.error('Failed to fetch leads:', data.error)
      }
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  useEffect(() => {
    if (!autoRefresh) return
    const interval = setInterval(fetchLeads, refreshInterval)
    return () => clearInterval(interval)
  }, [autoRefresh, refreshInterval])

  const sortedLeads = [...leads].sort((a, b) => {
    if (!sortConfig) return 0

    const { key, direction } = sortConfig
    let aValue: any = (a as any)[key]
    let bValue: any = (b as any)[key]

    if (key === 'createdAt' || key === 'updatedAt') {
      aValue = new Date(aValue as string).getTime()
      bValue = new Date(bValue as string).getTime()
    } else if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = (bValue as string).toLowerCase()
    }

    if (aValue < bValue) return direction === 'asc' ? -1 : 1
    if (aValue > bValue) return direction === 'asc' ? 1 : -1
    return 0
  })

  const safeString = (value: any): string => {
    if (value === null || value === undefined) return ''
    return String(value).toLowerCase()
  }

  function isWithinDateRange(date: string, range: string): boolean {
    if (!date) return false

    const leadDate = new Date(date)
    const now = new Date()

    switch (range) {
      case "today":
        return leadDate.toDateString() === now.toDateString()
      case "week": {
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)
        return leadDate >= weekAgo
      }
      case "month": {
        const monthAgo = new Date(now)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        return leadDate >= monthAgo
      }
      default:
        return true
    }
  }

  const filteredLeads = sortedLeads.filter((lead) => {
    const matchesSearch =
      safeString(lead.name).includes(safeString(searchTerm)) ||
      safeString(lead.phone).includes(safeString(searchTerm)) ||
      safeString(lead.email).includes(safeString(searchTerm)) ||
      safeString(lead.department).includes(safeString(searchTerm)) ||
      safeString(lead.source).includes(safeString(searchTerm)) ||
      safeString(lead.pageSlug).includes(safeString(searchTerm))

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter
    const matchesDepartment = departmentFilter === "all" || safeString(lead.department) === safeString(departmentFilter)
    const matchesDate = dateFilter === "all" || isWithinDateRange(lead.createdAt, dateFilter)
    const matchesForm = formFilter === "all" || safeString(lead.pageSlug) === safeString(formFilter)

    return matchesSearch && matchesStatus && matchesDepartment && matchesDate && matchesForm
  })

  const getStatusBadge = (status: LeadStatus) => {
    const statusConfig: Record<LeadStatus, { label: string; color: string }> = {
      new: { label: "New", color: "bg-blue-100 text-blue-800 border-blue-200" },
      contacted: { label: "Contacted", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
      scheduled: { label: "Scheduled", color: "bg-purple-100 text-purple-800 border-purple-200" },
      converted: { label: "Converted", color: "bg-green-100 text-green-800 border-green-200" },
      lost: { label: "Lost", color: "bg-red-100 text-red-800 border-red-200" },
    }

    const config = statusConfig[status]
    return <Badge variant="outline" className={`${config.color} border`}>{config.label}</Badge>
  }

  const getFormLabel = (slug?: string | null) => {
    const key = (slug || '').toLowerCase()
    if (key === 'backpain') return 'Back Pain LP'
    if (key === 'kneepain') return 'Knee Pain LP'
    if (key === 'shoulder') return 'Shoulder LP'
    if (key === 'common') return 'Common LP'
    if (!key) return 'Unknown'
    return key
  }

  const getFormBadge = (slug?: string | null) => {
    const label = getFormLabel(slug)
    const key = (slug || '').toLowerCase()

    const color =
      key === 'backpain'
        ? "bg-red-100 text-red-800 border-red-200"
        : key === 'kneepain'
        ? "bg-blue-100 text-blue-800 border-blue-200"
        : key === 'shoulder'
        ? "bg-amber-100 text-amber-800 border-amber-200"
        : key === 'common'
        ? "bg-gray-100 text-gray-800 border-gray-200"
        : "bg-gray-100 text-gray-800 border-gray-200"

    return (
      <Badge variant="outline" className={`${color} border text-xs`}>
        {label}
      </Badge>
    )
  }

  const getTelecrmBadge = (synced: boolean) => {
    return synced
      ? <Badge className="bg-green-100 text-green-800 border-green-200">Synced</Badge>
      : <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>
  }

  const uniqueDepartments = Array.from(
    new Set(
      leads
        .map((lead) => lead.department?.trim())
        .filter((v): v is string => Boolean(v))
    )
  )

  const uniqueForms = Array.from(
    new Set(
      leads
        .map((lead) => lead.pageSlug?.trim())
        .filter((v): v is string => Boolean(v))
    )
  )

  const getFormStats = () => {
    const stats: { [key: string]: { total: number; new: number; converted: number; synced: number } } = {}

    leads.forEach((lead) => {
      const key = getFormLabel(lead.pageSlug)
      if (!stats[key]) {
        stats[key] = { total: 0, new: 0, converted: 0, synced: 0 }
      }

      stats[key].total++
      if (lead.status === 'new') stats[key].new++
      if (lead.status === 'converted') stats[key].converted++
      if (lead.telecrmSynced) stats[key].synced++
    })

    return stats
  }

  const formStats = getFormStats()

const exportToCSV = () => {
  const headers = [
    "Name",
    "Phone",
    "Email",
    "Department",
    "Source URL",        // Changed from "Source"
    "Page Title",        // NEW
    "Referrer",          // NEW
    "Form Type",
    "Page Slug",
    "Status",
    "TeleCRM Synced",
    "TeleCRM ID",
    "Created At",
  ]

  const csvData = filteredLeads.map((lead) => [
    lead.name || '',
    lead.phone || '',
    lead.email || '',
    lead.department || '',
    lead.pageUrl || lead.source || '',  // Prefer pageUrl over source
    lead.pageTitle || '',
    lead.referrer || '',
    lead.formType || '',
    lead.pageSlug || '',
    lead.status || '',
    lead.telecrmSynced ? 'Yes' : 'No',
    lead.telecrmId || '',
    isClient ? new Date(lead.createdAt).toLocaleString('en-IN') : lead.createdAt,
  ])

    const csvContent = [headers, ...csvData]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleCall = (phone: string) => {
    if (phone) {
      window.open(`tel:${phone}`, '_self')
    }
  }

  const handleEmail = (email?: string | null) => {
    if (email) {
      window.open(`mailto:${email}`, '_self')
    }
  }

  const handleSort = (key: string) => {
    setSortConfig((current) => ({
      key,
      direction: current?.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  const toggleLeadExpansion = (leadId: string) => {
    setExpandedLead((current) => (current === leadId ? null : leadId))
  }

  const updateLeadStatus = async (leadId: string, newStatus: LeadStatus) => {
    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        setLeads((prev) =>
          prev.map((lead) =>
            lead.id === leadId ? { ...lead, status: newStatus } : lead
          )
        )
      }
    } catch (error) {
      console.error('Error updating lead status:', error)
    }
  }

  const formatDate = (dateString: string) => {
    if (!isClient || !dateString) return { date: '', time: '' }

    try {
      const date = new Date(dateString)
      return {
        date: date.toLocaleDateString('en-IN'),
        time: date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }
    } catch {
      return { date: 'Invalid Date', time: '' }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4">
      <Card className="w-full bg-white border-gray-200">
        <CardHeader className="border-b border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">Leads Management</CardTitle>
              <CardDescription className="text-gray-600">
                All consultation leads from Vedaa pain landing pages
                {autoRefresh && (
                  <span className="ml-2 text-xs text-green-600">• Auto-refresh enabled</span>
                )}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={fetchLeads}
                disabled={loading}
                className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button
                onClick={exportToCSV}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Form Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {Object.entries(formStats).map(([formLabel, stats]) => (
              <Card key={formLabel} className="p-4 bg-white border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-sm text-gray-900">{formLabel}</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                  </div>
                  <div className="text-right text-xs space-y-1">
                    <div className="flex items-center gap-1 justify-end">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-gray-600">New: {stats.new}</span>
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-600">Converted: {stats.converted}</span>
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      <div className="w-2 h-2 bg-gray-500 rounded-full" />
                      <span className="text-gray-600">Synced: {stats.synced}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search by name, phone, email, department, source..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                />
              </div>
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                <Filter className="h-4 w-4 mr-2 text-gray-500" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300 text-gray-900">
                <SelectItem value="all" className="focus:bg-gray-100">All Status</SelectItem>
                <SelectItem value="new" className="focus:bg-gray-100">New</SelectItem>
                <SelectItem value="contacted" className="focus:bg-gray-100">Contacted</SelectItem>
                <SelectItem value="scheduled" className="focus:bg-gray-100">Scheduled</SelectItem>
                <SelectItem value="converted" className="focus:bg-gray-100">Converted</SelectItem>
                <SelectItem value="lost" className="focus:bg-gray-100">Lost</SelectItem>
              </SelectContent>
            </Select>

            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                <SelectValue placeholder="Pain Area" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300 text-gray-900">
                <SelectItem value="all" className="focus:bg-gray-100">All Pain Areas</SelectItem>
                {uniqueDepartments.map((dept) => (
                  <SelectItem key={dept} value={dept} className="focus:bg-gray-100">
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={formFilter} onValueChange={setFormFilter}>
              <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                <Users className="h-4 w-4 mr-2 text-gray-500" />
                <SelectValue placeholder="Form" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300 text-gray-900">
                <SelectItem value="all" className="focus:bg-gray-100">All Forms</SelectItem>
                {uniqueForms.map((slug) => (
                  <SelectItem key={slug} value={slug} className="focus:bg-gray-100">
                    {getFormLabel(slug)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="bg-white border-gray-300 text-gray-900">
                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300 text-gray-900">
                <SelectItem value="all" className="focus:bg-gray-100">All Time</SelectItem>
                <SelectItem value="today" className="focus:bg-gray-100">Today</SelectItem>
                <SelectItem value="week" className="focus:bg-gray-100">This Week</SelectItem>
                <SelectItem value="month" className="focus:bg-gray-100">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th
                      className="h-12 px-4 text-left align-middle font-medium text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center gap-1">
                        Name
                        {sortConfig?.key === 'name' &&
                          (sortConfig.direction === 'asc'
                            ? <ChevronUp className="h-4 w-4" />
                            : <ChevronDown className="h-4 w-4" />)}
                      </div>
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Contact</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Pain Area</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Form</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Status</th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Sync</th>
                    <th
                      className="h-12 px-4 text-left align-middle font-medium text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSort('createdAt')}
                    >
                      <div className="flex items-center gap-1">
                        Date
                        {sortConfig?.key === 'createdAt' &&
                          (sortConfig.direction === 'asc'
                            ? <ChevronUp className="h-4 w-4" />
                            : <ChevronDown className="h-4 w-4" />)}
                      </div>
                    </th>
                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-gray-500">
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          Loading leads...
                        </div>
                      </td>
                    </tr>
                  ) : filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-gray-500">
                        No leads found matching your criteria
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead) => {
                      const formattedDate = formatDate(lead.createdAt)
                      return (
                        <Fragment key={lead.id}>
                          <tr
                            className="border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
                            onClick={() => toggleLeadExpansion(lead.id)}
                          >
                            <td className="p-4 align-middle font-medium text-gray-900">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-2 h-2 rounded-full ${
                                    lead.status === 'new'
                                      ? 'bg-blue-500'
                                      : lead.status === 'contacted'
                                      ? 'bg-yellow-500'
                                      : lead.status === 'scheduled'
                                      ? 'bg-purple-500'
                                      : lead.status === 'converted'
                                      ? 'bg-green-500'
                                      : 'bg-red-500'
                                  }`}
                                />
                                {lead.name || 'Unknown'}
                              </div>
                            </td>
                            <td className="p-4 align-middle">
                              <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                  <Phone className="h-3 w-3 text-blue-600" />
                                  <span className="text-sm text-gray-700">{lead.phone || 'No phone'}</span>
                                </div>
                                {lead.email && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-3 w-3 text-blue-600" />
                                    <span className="text-sm text-gray-700 truncate max-w-[160px]">
                                      {lead.email}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="p-4 align-middle">
                              <span className="text-sm font-medium text-gray-900">
                                {lead.department || 'Not specified'}
                              </span>
                            </td>
                            <td className="p-4 align-middle">
                              {getFormBadge(lead.pageSlug)}
                            </td>
                            <td className="p-4 align-middle">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <div className="cursor-pointer">
                                    {getStatusBadge(lead.status)}
                                  </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-white border-gray-200 text-gray-900">
                                  {(['new', 'contacted', 'scheduled', 'converted', 'lost'] as LeadStatus[]).map(
                                    (st) => (
                                      <DropdownMenuItem
                                        key={st}
                                        className="focus:bg-gray-100"
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          updateLeadStatus(lead.id, st)
                                        }}
                                      >
                                        {st[0].toUpperCase() + st.slice(1)}
                                      </DropdownMenuItem>
                                    )
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </td>
                            <td className="p-4 align-middle">
                              {getTelecrmBadge(lead.telecrmSynced)}
                            </td>
                            <td className="p-4 align-middle text-sm text-gray-600">
                              {formattedDate.date}
                              <br />
                              <span className="text-xs">{formattedDate.time}</span>
                            </td>
                            <td className="p-4 align-middle">
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleCall(lead.phone)
                                  }}
                                  disabled={!lead.phone}
                                >
                                  <Phone className="h-3 w-3" />
                                </Button>
                                {lead.email && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleEmail(lead.email)
                                    }}
                                  >
                                    <Mail className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
{expandedLead === lead.id && (
  <tr className="bg-gray-50 border-b border-gray-200">
    <td colSpan={8} className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Lead Details</h4>
          <div className="space-y-2 text-gray-700">
            {/* URL Information */}
            <div>
              <span className="font-medium">Source URL:</span>{" "}
              {lead.pageUrl ? (
                <a 
                  href={lead.pageUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {lead.pageUrl}
                </a>
              ) : (
                lead.source || 'Not specified'
              )}
            </div>
            
            {lead.pageTitle && (
              <div>
                <span className="font-medium">Page Title:</span>{" "}
                {lead.pageTitle}
              </div>
            )}
            
            {lead.referrer && lead.referrer !== 'direct' && (
              <div>
                <span className="font-medium">Referrer:</span>{" "}
                <a 
                  href={lead.referrer} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {lead.referrer}
                </a>
              </div>
            )}
            
            <div>
              <span className="font-medium">Form Type:</span>{" "}
              {lead.formType || 'Not specified'}
            </div>
            
            <div>
              <span className="font-medium">Page Slug:</span>{" "}
              {getFormLabel(lead.pageSlug)}
            </div>
            
            {lead.userAgent && (
              <div>
                <span className="font-medium">Device/Browser:</span>{" "}
                <span className="text-xs">{lead.userAgent.substring(0, 100)}...</span>
              </div>
            )}
            
            <div>
              <span className="font-medium">TeleCRM Synced:</span>{" "}
              {lead.telecrmSynced ? 'Yes' : 'No'}
            </div>
            
            {lead.telecrmId && (
              <div>
                <span className="font-medium">TeleCRM ID:</span> {lead.telecrmId}
              </div>
            )}
          </div>
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
          <p className="text-gray-700 bg-white p-3 rounded border border-gray-200">
            {/* You can later plug in extra notes/message if you add it to the schema */}
            No additional notes stored for this lead.
          </p>
        </div>
      </div>
    </td>
  </tr>
)}
                        </Fragment>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 text-sm text-gray-600 gap-2">
            <div>
              Showing {filteredLeads.length} of {leads.length} leads
              {searchTerm && ` • Filtered by: "${searchTerm}"`}
              {formFilter !== 'all' && ` • Form: ${getFormLabel(formFilter)}`}
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span>New: {leads.filter((l) => l.status === 'new').length}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Converted: {leads.filter((l) => l.status === 'converted').length}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full" />
                <span>Synced: {leads.filter((l) => l.telecrmSynced).length}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
