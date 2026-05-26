import toast from "react-hot-toast";

/**
 * Copy text to clipboard with toast feedback
 */
export const copyToClipboard = async (
  text: string,
  successMsg: string = "Copied!",
  errorMsg: string = "Copy failed"
) => {
  if (!text) {
    toast.error("Nothing to copy");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMsg);
  } catch (err) {
    console.error("Copy error:", err);
    toast.error(errorMsg);
  }
};