export const ACCESS_EVENT = "open-access";

export const openAccess = () => window.dispatchEvent(new Event(ACCESS_EVENT));
