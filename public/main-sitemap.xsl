<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, follow" />
        <title>XML Sitemap | SIMS Home Healthcare</title>
        <style>
          body { margin: 0; font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: #f6f8fb; color: #1e293b; }
          header { background: #003d4d; color: #fff; padding: 32px 24px; }
          header h1 { margin: 0 0 6px; font-size: 24px; }
          header p { margin: 0; color: #cbd5e1; font-size: 14px; }
          header a { color: #5eead4; }
          main { max-width: 1100px; margin: 0 auto; padding: 24px; }
          .count { margin: 0 0 16px; font-size: 14px; color: #475569; }
          table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,.05); }
          th { background: #25b8a7; color: #fff; text-align: left; padding: 12px 14px; font-size: 13px; }
          td { padding: 10px 14px; border-top: 1px solid #eef2f6; font-size: 13px; word-break: break-all; }
          tr:hover td { background: #f0fdfa; }
          a { color: #0a5568; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <header>
          <h1>XML Sitemap</h1>
          <p>
            This sitemap lists the pages of
            <a href="https://www.simshomehealthcare.ae/">SIMS Home Healthcare</a>
            for search engines.
            <xsl:if test="sm:urlset"> <a href="/sitemap_index.xml">Back to sitemap index</a></xsl:if>
          </p>
        </header>
        <main>
          <xsl:apply-templates />
        </main>
      </body>
    </html>
  </xsl:template>

  <xsl:template match="sm:sitemapindex">
    <p class="count">This sitemap index contains <xsl:value-of select="count(sm:sitemap)" /> sitemaps.</p>
    <table>
      <tr><th>Sitemap</th><th style="width:180px">Last Modified</th></tr>
      <xsl:for-each select="sm:sitemap">
        <tr>
          <td><a href="{sm:loc}"><xsl:value-of select="sm:loc" /></a></td>
          <td><xsl:value-of select="sm:lastmod" /></td>
        </tr>
      </xsl:for-each>
    </table>
  </xsl:template>

  <xsl:template match="sm:urlset">
    <p class="count">This sitemap contains <xsl:value-of select="count(sm:url)" /> URLs.</p>
    <table>
      <tr><th>URL</th><th style="width:90px">Priority</th><th style="width:110px">Change Freq.</th><th style="width:140px">Last Modified</th></tr>
      <xsl:for-each select="sm:url">
        <tr>
          <td><a href="{sm:loc}"><xsl:value-of select="sm:loc" /></a></td>
          <td><xsl:value-of select="sm:priority" /></td>
          <td><xsl:value-of select="sm:changefreq" /></td>
          <td><xsl:value-of select="sm:lastmod" /></td>
        </tr>
      </xsl:for-each>
    </table>
  </xsl:template>
</xsl:stylesheet>
