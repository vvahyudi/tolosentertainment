const EVENT_PATH = '/road-to-lepaspenat-vol-5/'

export default {
  fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/') {
      url.pathname = EVENT_PATH
      return Response.redirect(url, 302)
    }

    return env.ASSETS.fetch(request)
  },
}
