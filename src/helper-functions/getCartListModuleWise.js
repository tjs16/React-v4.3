import {
  getCurrentModuleId,
  getCurrentModuleType,
} from "./getCurrentModuleType";

export const getCartListModuleWise = (cartlist) => {
  if (!cartlist?.length) return [];
  const currentModuleId = getCurrentModuleId();
  if (currentModuleId == null) return cartlist;
  const currentModuleType = getCurrentModuleType();
  return cartlist.filter((cart) => {
    const mid = cart?.module?.id ?? cart?.module_id;
    if (mid != null && String(mid) === String(currentModuleId)) return true;
    if (mid == null && currentModuleType && cart?.module_type) return String(cart.module_type) === String(currentModuleType);
    if (mid == null && currentModuleType && cart?.module?.type) return String(cart.module.type) === String(currentModuleType);
    return false;
  });
};
