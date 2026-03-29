import React from "react"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Dashboard | Remi Sohi Art',
  description: 'Manage your artwork collection',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
