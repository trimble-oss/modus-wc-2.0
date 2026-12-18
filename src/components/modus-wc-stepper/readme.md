# modus-wc-steps



<!-- Auto Generated Below -->


## Overview

Used to show a list of steps in a process.

## Properties

| Property      | Attribute      | Description                                                                     | Type                                      | Default     |
| ------------- | -------------- | ------------------------------------------------------------------------------- | ----------------------------------------- | ----------- |
| `customClass` | `custom-class` | Custom CSS class to apply to the steps element.                                 | `string \| undefined`                     | `''`        |
| `interactive` | `interactive`  | If true, steps will be rendered as buttons and emit `stepClick` when activated. | `boolean \| undefined`                    | `false`     |
| `orientation` | `orientation`  | The orientation of the steps.                                                   | `"horizontal" \| "vertical" \| undefined` | `undefined` |
| `steps`       | `steps`        | The steps to display.                                                           | `IStepperItem[]`                          | `[]`        |


## Events

| Event       | Description                                                                             | Type                              |
| ----------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| `stepClick` | Emitted with the 0-based step index when a step is activated and `interactive` is true. | `CustomEvent<{ index: number; }>` |


## Dependencies

### Depends on

- [modus-wc-icon](../modus-wc-icon)

### Graph
```mermaid
graph TD;
  modus-wc-stepper --> modus-wc-icon
  style modus-wc-stepper fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
