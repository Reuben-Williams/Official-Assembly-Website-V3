const normalizedBasePath = () => {
  const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

  if (!rawBasePath || rawBasePath === "/") {
    return "";
  }

  return rawBasePath.startsWith("/") ? rawBasePath.replace(/\/$/, "") : `/${rawBasePath}`;
};

export function assetPath(path: string) {
  if (!path.startsWith("/") || path.startsWith("http")) {
    return path;
  }

  const basePath = normalizedBasePath();
  if (!basePath || path === basePath || path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path}`;
}
