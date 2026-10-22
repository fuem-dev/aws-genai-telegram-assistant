export type ErrorCategory =
  | "retryable"
  | "non-retryable"
  | "review-required";

export function classifyBedrockError(
  error: unknown
): ErrorCategory {
  if (!(error instanceof Error)) {
    return "review-required";
  }

  switch (error.name) {
    case "ThrottlingException":
    case "InternalServerException":
    case "ServiceUnavailableException":
      return "retryable";

    case "ValidationException":
    case "AccessDeniedException":
    case "ResourceNotFoundException":
      return "non-retryable";

    default:
      return "review-required";
  }
}