// Pretends a request takes some time. DEMO ONLY: we have no login server yet.
export function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}
