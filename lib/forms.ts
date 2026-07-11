type SubmissionPayload = Record<string, string | boolean | string[]>;

export async function submitForm(_formName: string, _payload: SubmissionPayload) {
  await Promise.resolve();

  return {
    ok: true,
    message: "Your information has been received.",
  };
}
