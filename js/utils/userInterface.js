export const isActivePath = (currentPath, href) => {
  if (href === '/') {
    return currentPath === '/' || currentPath === '/index.html'
  } else {
    return currentPath.startsWith(href)
  }
}
