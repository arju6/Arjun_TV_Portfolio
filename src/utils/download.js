/**
 * Reliably triggers a file download in modern browsers (Chrome, Safari, Firefox, Edge)
 * by fetching as a blob to bypass default PDF inline viewer interception.
 *
 * @param {string} url - Primary URL or asset path
 * @param {string} filename - Desired filename for the download
 * @param {string} [fallbackUrl] - Optional fallback URL if primary fetch fails
 */
export async function downloadFile(url, filename = 'document.pdf', fallbackUrl = null) {
  const tryDownload = async (targetUrl) => {
    const response = await fetch(targetUrl)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    const blob = await response.blob()
    const blobUrl = window.URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = blobUrl
    link.download = filename
    link.style.display = 'none'

    document.body.appendChild(link)
    link.click()

    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link)
      }
      window.URL.revokeObjectURL(blobUrl)
    }, 2000)

    return true
  }

  try {
    await tryDownload(url)
    return { success: true }
  } catch (primaryErr) {
    console.warn(`Primary download attempt failed for ${url}:`, primaryErr)

    if (fallbackUrl && fallbackUrl !== url) {
      try {
        await tryDownload(fallbackUrl)
        return { success: true, usedFallback: true }
      } catch (fallbackErr) {
        console.warn(`Fallback download attempt failed for ${fallbackUrl}:`, fallbackErr)
      }
    }

    // Direct browser navigation/open fallback
    try {
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link)
        }
      }, 2000)
      return { success: true, directNavFallback: true }
    } catch (finalErr) {
      window.open(url, '_blank')
      return { success: false, error: finalErr }
    }
  }
}
