// Placeholder — real hook shipped with the Rental addon.
export default function useGetRentalSearch(..._args) {
  return {
    data: undefined,
    error: null,
    isLoading: false,
    isFetching: false,
    isFetched: false,
    isError: false,
    isSuccess: false,
    refetch: async (..._a) => ({}),
    fetchNextPage: async (..._a) => ({}),
    hasNextPage: false,
    isFetchingNextPage: false,
  };
}
