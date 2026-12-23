// Placeholder — real logic shipped with the Rental addon.
export const checkoutInitialState = {
  additionalNotes: "",
  rental_coupon_code: "",
  couponDiscount: 0,
  schedule_at: 0,
  id: null,
  updateCartObject: null,
};

export const rentalCheckoutReducer = (state) => state;

export const ACTIONS = {
  setAdditionalNotes: "setAdditionalNotes",
  setRentalCouponCode: "setRentalCouponCode",
  setCouponDiscount: "setCouponDiscount",
  setScheduleAt: "setScheduleAt",
  setId: "setId",
  setUpdateCartObject: "setUpdateCartObject",
};
