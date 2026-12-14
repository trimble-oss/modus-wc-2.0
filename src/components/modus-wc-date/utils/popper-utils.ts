import type { Placement } from '@popperjs/core';

export function createPopperOptions(placement: Placement = 'bottom-start') {
  const fallbackPlacements =
    placement === 'bottom-end'
      ? (['top-end', 'bottom-start', 'top-start'] as const)
      : placement === 'bottom-start'
        ? (['top-start', 'bottom-end', 'top-end'] as const)
        : undefined;
  return {
    placement,
    strategy: 'fixed' as const,
    modifiers: [
      { name: 'offset', options: { offset: [0, 8] } },
      {
        name: 'flip',
        options: {
          fallbackPlacements,
        },
      },
    ],
  };
}
