export const config = { runtime: 'edge' };

export default async function handler() {
  try {
    // Fetch earthquakes in the Japan / Western Pacific region (M2.5+ for Japan sensitivity)
    const response = await fetch(
      'https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=2.5&limit=100&minlatitude=20&maxlatitude=50&minlongitude=120&maxlongitude=155&orderby=time',
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    const data = await response.text();
    return new Response(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch data' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }
}
