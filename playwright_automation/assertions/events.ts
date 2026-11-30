import type { Locator } from '@playwright/test';

/**
 * What the helper reads from a Modus event. Modus form controls emit an
 * `InputEvent` as `detail`, so the value is on `detail.target`.
 */
export interface CapturedEvent {
  type: string;
  checked?: boolean;
  value?: string;
  /**
   * The event `detail` when it is a primitive or a plain object, such as the
   * `true` in `mainMenuOpenChange`, the `{ value }` in `searchChange`, or the
   * array in `sortChange`.
   * Undefined when the detail is a DOM event (`InputEvent`, `MouseEvent`).
   */
  detail?: unknown;
}

interface ArmedListener {
  controller: AbortController;
  captured: Promise<CapturedEvent>;
}

/**
 * Arms a one-shot listener on `host`, runs `action`, and returns the event
 * payload. Rejects with `No "<name>" event within <timeout> ms` if the event
 * does not fire, which is how a negative test asserts that nothing is emitted.
 *
 * The listener is attached before the action so the event cannot be missed,
 * and it is removed afterwards. Playwright locators pierce open shadow roots,
 * so the same helper works for hosts inside a shadow boundary.
 */
export async function expectHostEvent(
  host: Locator,
  name: string,
  action: () => Promise<void>,
  timeout = 5_000
): Promise<CapturedEvent> {
  const key = `__armed_${name}`;

  // Arm the listener. evaluate (not evaluateHandle) returns as soon as the
  // listener is attached; the pending promise is stored on the element.
  await host.evaluate(
    (el, { key, name }) => {
      const controller = new AbortController();
      const captured = new Promise<CapturedEvent>((resolve) => {
        el.addEventListener(
          name,
          (event) => {
            const detail = (
              event as CustomEvent<
                { target?: { checked?: boolean; value?: string } } | undefined
              >
            ).detail;
            // Only values that survive serialization are returned. DOM
            // events are not plain objects or arrays, so they are left out.
            const isPlain =
              detail === null ||
              ['boolean', 'number', 'string'].includes(typeof detail) ||
              Array.isArray(detail) ||
              (typeof detail === 'object' &&
                Object.getPrototypeOf(detail) === Object.prototype);
            resolve({
              type: event.type,
              checked: detail?.target?.checked,
              value: detail?.target?.value,
              detail: isPlain ? detail : undefined,
            });
          },
          { once: true, signal: controller.signal }
        );
      });
      (el as unknown as Record<string, ArmedListener>)[key] = {
        controller,
        captured,
      };
    },
    { key, name }
  );

  await action();

  // Wait for the event or the timeout, then clean up either way.
  return host.evaluate(
    async (el, { key, name, ms }) => {
      const store = el as unknown as Record<string, ArmedListener>;
      const armed = store[key];
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        return await Promise.race([
          armed.captured,
          new Promise<never>((_, reject) => {
            timer = setTimeout(
              () => reject(new Error(`No "${name}" event within ${ms} ms`)),
              ms
            );
          }),
        ]);
      } finally {
        clearTimeout(timer);
        armed.controller.abort();
        delete store[key];
      }
    },
    { key, name, ms: timeout }
  );
}
