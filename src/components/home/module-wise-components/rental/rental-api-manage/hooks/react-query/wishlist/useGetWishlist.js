// Placeholder — real hook shipped with the Rental addon.
export const WishList = async (..._args) => undefined;

export const useGetWishList = (..._args) => ({
  data: undefined,
  error: null,
  isLoading: false,
  isFetching: false,
  isFetched: false,
  isError: false,
  isSuccess: false,
  refetch: async (..._a) => ({}),
});
