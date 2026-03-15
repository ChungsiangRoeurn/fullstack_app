export default function getPagination(offset: any, limit: any, total: any) {
  const safeOffset = offset ? Number(offset) : 0;
  const safeLimit = limit ? Number(limit) : 30;
  const current = safeOffset - (safeOffset % safeLimit);
  return {
    prev: current - safeLimit,
    current: current,
    limit: safeLimit,
    next: current + safeLimit,
    currentPage: current / safeLimit + 1,
    lastPage:
      total <= safeLimit ? 1 : (total - (total % safeLimit)) / safeLimit + 1,
  };
}
