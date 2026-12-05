function containsControlCharacters(value: string): boolean {
  for (const character of value) {
    const code = character.charCodeAt(0);

    if (code <= 31 || code === 127) {
      return true;
    }
  }

  return false;
}

export function parseStrictHttpUrl(value: string): URL | null {
  if (
    !/^https?:\/\/[^/]/.test(value) ||
    /[\s\\?#]/.test(value) || containsControlCharacters(value)
  ) {
    return null;
  }

  const authority = value.split('://')[1]?.split('/')[0];

  if (!authority || authority.includes('@')) {
    return null;
  }

  try {
    const url = new URL(value);

    if (
      !['http:', 'https:'].includes(url.protocol) ||
      !url.hostname ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    const pathStart = value.indexOf('/', value.indexOf('://') + 3);

    const rawPath = pathStart === -1
      ? '/'
      : value.slice(pathStart);

    if (
      rawPath !== url.pathname ||
      rawPath.includes('//') ||
      /%(?:2e|2f|5c|25)/i.test(rawPath)
    ) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
}

export function isHttpUrl(value: string): boolean {
  return parseStrictHttpUrl(value) !== null;
}

export function isApiBaseUrl(value: string): boolean {
  if (value === '/api/v1') {
    return true;
  }

  const url = parseStrictHttpUrl(value);

  return url !== null && url.pathname === '/api/v1';
}

export function isProxyTarget(value: string): boolean {
  const url = parseStrictHttpUrl(value);

  return url !== null && url.pathname === '/';
}
