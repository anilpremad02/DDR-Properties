import { createContext, useContext, useState, useCallback, useMemo } from 'react'

const InquiryContext = createContext(null)


export function InquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, projectId: '' })

  const openInquiry = useCallback((projectId = '') => setState({ open: true, projectId: String(projectId || '') }), [])
  const closeInquiry = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  const value = useMemo(() => ({ ...state, openInquiry, closeInquiry }), [state, openInquiry, closeInquiry])
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}


export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used inside <InquiryProvider>')
  return ctx
}
