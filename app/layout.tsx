import { Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import type { Metadata } from 'next'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://docs.jellyfishbbhs.com'),
  title: {
    default: 'JellyDocs',
    template: '%s – JellyDocs',
  },
  description: 'A guide to FTC by Team 4654 Jellyfish',
  openGraph: {
    title: 'JellyDocs',
    description: 'A guide to FTC by Team 4654 Jellyfish',
    url: 'https://docs.jellyfishbbhs.com',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

const navbar = <Navbar logo={<b style={{fontSize: '1.4em'}}><img src="/assets/jellyfish.png" style={{ width:'22px', display: 'inline', verticalAlign: 'middle', marginRight: '7px' }}/> JellyDocs</b>} />

export default async function RootLayout({ children }) {
  return (
      <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
      <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/Jellyfish4654/JellyDocs/tree/main"
          sidebar={{
            defaultMenuCollapseLevel: 2,
            toggleButton: true,
          }}
          toc={{
            float: true,
            backToTop: true,
          }}
          feedback={{
              link: "mailto:bbhsrobotics4654@gmail.com"
          }}
          copyPageButton={false}
          footer={null}
      >
        {children}
      </Layout>
      </body>
      </html>
  )
}
