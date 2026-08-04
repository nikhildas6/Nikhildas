import type { Metadata } from 'next';
import './globals.css';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Navbar } from '@/components/ui/Navbar';

export const metadata: Metadata = {
  title: 'Nikhildas R // AI Engineer & Agentic Systems Builder | Portfolio OS',
  description:
    'Award-winning cinematic AI Operating System portfolio of Nikhildas R — specializing in Multi-Agent Systems (AgentVerse), Enterprise Shopify/Zoho Automation, Multi-Brain RAG, and ROS2 Robotics.',
  keywords: [
    'Nikhildas R',
    'AI Engineer',
    'Agentic AI',
    'Multi-Agent Systems',
    'Enterprise Automation',
    'RAG Systems',
    'Shopify Automation',
    'Zoho CRM',
    'ROS2 Robotics',
    'Next.js Portfolio',
    'Three.js',
  ],
  authors: [{ name: 'Nikhildas R' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#03050c] text-slate-100 antialiased selection:bg-cyber-cyan selection:text-bg-darkest font-sans min-h-screen">
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
