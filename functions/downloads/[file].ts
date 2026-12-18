const UPSTREAM_APK_URL =
  'https://github.com/sweesama/velocity-speed/releases/latest/download/Velocity-Android.apk'

export async function onRequest(context: {
  request: Request
  params: { file?: string | string[] }
}): Promise<Response> {
  const method = context.request.method.toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const rawFile = context.params.file
  const fileName = Array.isArray(rawFile) ? rawFile.join('/') : rawFile || ''
  if (fileName !== 'Velocity-Android.apk') {
    return new Response('Not Found', { status: 404 })
  }

  try {
    const upstream = await fetch(UPSTREAM_APK_URL, {
      method,
      redirect: 'follow',
      headers: {
        'User-Agent': 'VelocityGPS-Download-Proxy/1.0'
      }
    })

    if (!upstream.ok) {
      return new Response('APK release not available yet', { status: 502 })
    }

    const headers = new Headers()
    headers.set('Content-Type', 'application/vnd.android.package-archive')
    headers.set('Content-Disposition', 'attachment; filename="Velocity-Android.apk"')
    headers.set('Cache-Control', 'public, max-age=1800')
    headers.set('X-Content-Type-Options', 'nosniff')

    const contentLength = upstream.headers.get('content-length')
    if (contentLength) {
      headers.set('Content-Length', contentLength)
    }
    const etag = upstream.headers.get('etag')
    if (etag) {
      headers.set('ETag', etag)
    }

    return new Response(method === 'HEAD' ? null : upstream.body, {
      status: 200,
      headers
    })
  } catch {
    return new Response('Failed to fetch APK release', { status: 502 })
  }
}
