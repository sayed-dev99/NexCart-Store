import { toast } from "react-toastify";

const DEFAULT_OPTIONS = {
  position: "top-right",
  autoClose: 3500,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "dark",
};

export const notify = {
  success: (message, options = {}) =>
    toast.success(message, {
      ...DEFAULT_OPTIONS,
      ...options,
      toastId: options.toastId,
    }),

  error: (message, options = {}) =>
    toast.error(message, {
      ...DEFAULT_OPTIONS,
      autoClose: 4500,
      ...options,
      toastId: options.toastId,
    }),

  warning: (message, options = {}) =>
    toast.warning(message, {
      ...DEFAULT_OPTIONS,
      autoClose: 4000,
      ...options,
      toastId: options.toastId,
    }),

  info: (message, options = {}) =>
    toast.info(message, {
      ...DEFAULT_OPTIONS,
      ...options,
      toastId: options.toastId,
    }),

  loading: (message, options = {}) =>
    toast.loading(message, {
      ...DEFAULT_OPTIONS,
      ...options,
    }),

  dismiss: (toastId) => toast.dismiss(toastId),

  update: (toastId, message, type = "success") =>
    toast.update(toastId, {
      render: message,
      type,
      isLoading: false,
      autoClose: 3500,
      closeOnClick: true,
    }),
};
