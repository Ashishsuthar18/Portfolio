import { useCallback, useEffect, useState } from "react";

/**
 * Generic fetch hook used by public sections.
 * @param {Function} fetcher - function returning an axios promise, e.g. () => projectApi.list()
 * @param {Array} deps - dependency array to re-run the fetch on
 */
const useFetch = (fetcher, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetcher();
      setData(response.data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load content");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
};

export default useFetch;
