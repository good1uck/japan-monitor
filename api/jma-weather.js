export const config = { runtime: 'edge' };

/**
 * Proxy for JMA (Japan Meteorological Agency) weather warnings/advisories feed.
 * JMA's XML Atom feed doesn't support CORS, so we proxy it through our edge function.
 * Feed URL: https://www.data.jma.go.jp/developer/xml/feed/extra.xml
 */
export default async function handler() {
  try {
    const response = await fetch(
      'https://www.data.jma.go.jp/developer/xml/feed/extra.xml',
      {
        headers: {
          'Accept': 'application/xml',
          'User-Agent': 'JapanMonitor/1.0',
        },
      }
    );

    const data = await response.text();
    return new Response(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (error) {
    return new Response('<feed></feed>', {
      status: 500,
      headers: {
        'Content-Type': 'application/xml',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }
}
