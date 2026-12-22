# modus-wc-time-input



<!-- Auto Generated Below -->


## Overview

A customizable input component used to create time inputs.

## Properties

| Property            | Attribute             | Description                                                                                                                                                                                                                                                                  | Type                                | Default     |
| ------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ----------- |
| `allowedCharsRegex` | `allowed-chars-regex` | Allowed characters when typing in an explicit `ampm` mode.                                                                                                                                                                                                                   | `RegExp \| string \| undefined`     | `undefined` |
| `ampm`              | `ampm`                | Force 12-hour (`true`) or 24-hour (`false`) display. When omitted, the browser renders a native time input using its locale.                                                                                                                                                 | `boolean \| undefined`              | `undefined` |
| `autoComplete`      | `auto-complete`       | Hint for form autofill feature.                                                                                                                                                                                                                                              | `"off" \| "on" \| undefined`        | `undefined` |
| `autoFocusInput`    | `auto-focus-input`    | Focus the input when the page loads.                                                                                                                                                                                                                                         | `boolean \| undefined`              | `undefined` |
| `autoFormat`        | `auto-format`         | Insert separators while typing in an explicit `ampm` mode.                                                                                                                                                                                                                   | `boolean \| undefined`              | `undefined` |
| `bordered`          | `bordered`            | Indicates that the input should have a border.                                                                                                                                                                                                                               | `boolean \| undefined`              | `true`      |
| `customClass`       | `custom-class`        | Custom CSS class to apply to the input.                                                                                                                                                                                                                                      | `string \| undefined`               | `''`        |
| `datalistId`        | `datalist-id`         | ID of a `<datalist>` element that contains pre-defined time options. The value must be the ID of a `<datalist>` element in the same document. When `ampm` is set, external options must use the visible time format.                                                         | `string \| undefined`               | `undefined` |
| `datalistOptions`   | `datalist-options`    | The options to display in the time input dropdown. Options must be in `HH:mm` or `HH:mm:ss` format.                                                                                                                                                                          | `string[]`                          | `[]`        |
| `disableValidation` | `disable-validation`  | Skip time validation in an explicit `ampm` mode. Unparseable text still has an empty time value.                                                                                                                                                                             | `boolean \| undefined`              | `undefined` |
| `disabled`          | `disabled`            | Whether the form control is disabled.                                                                                                                                                                                                                                        | `boolean \| undefined`              | `false`     |
| `feedback`          | `feedback`            | Feedback to render below the input.                                                                                                                                                                                                                                          | `IInputFeedbackProp \| undefined`   | `undefined` |
| `inputId`           | `input-id`            | The ID of the input element.                                                                                                                                                                                                                                                 | `string \| undefined`               | `undefined` |
| `inputTabIndex`     | `input-tab-index`     | Determine the control's relative ordering for sequential focus navigation (typically with the Tab key).                                                                                                                                                                      | `number \| undefined`               | `undefined` |
| `label`             | `label`               | The text to display within the label.                                                                                                                                                                                                                                        | `string \| undefined`               | `undefined` |
| `max`               | `max`                 | Maximum value. Format: `HH:mm`, `HH:mm:ss`.                                                                                                                                                                                                                                  | `string \| undefined`               | `undefined` |
| `min`               | `min`                 | Minimum value. Format: `HH:mm`, `HH:mm:ss.`                                                                                                                                                                                                                                  | `string \| undefined`               | `undefined` |
| `name`              | `name`                | Name of the form control. Submitted with the form as part of a name/value pair.                                                                                                                                                                                              | `string \| undefined`               | `undefined` |
| `placeholder`       | `placeholder`         | Placeholder for the text field when `ampm` is explicitly set.                                                                                                                                                                                                                | `string \| undefined`               | `undefined` |
| `readOnly`          | `read-only`           | Whether the value is editable.                                                                                                                                                                                                                                               | `boolean \| undefined`              | `false`     |
| `required`          | `required`            | A value is required for the form to be submittable.                                                                                                                                                                                                                          | `boolean \| undefined`              | `false`     |
| `showSeconds`       | `show-seconds`        | Includes seconds in the time display when `true`. Internally sets the `step` to 1 second. If a `step` value is provided, it will override this attribute.                                                                                                                    | `boolean \| undefined`              | `false`     |
| `size`              | `size`                | The size of the input.                                                                                                                                                                                                                                                       | `"lg" \| "md" \| "sm" \| undefined` | `'md'`      |
| `step`              | `step`                | Specifies the granularity that the `value` must adhere to. Value of step given in seconds. Default value is 60 seconds. Overrides `showSeconds` if both are provided.                                                                                                        | `number \| undefined`               | `undefined` |
| `value`             | `value`               | The value of the time input. Always in 24-hour format that includes leading zeros: `HH:mm` or `HH:mm:ss`, regardless of input format which is likely to be selected based on user's locale (or by the user agent). If time includes seconds the format is always `HH:mm:ss`. | `string`                            | `''`        |


## Events

| Event         | Description                                 | Type                      |
| ------------- | ------------------------------------------- | ------------------------- |
| `inputBlur`   | Event emitted when the input loses focus.   | `CustomEvent<FocusEvent>` |
| `inputChange` | Event emitted when the input value changes. | `CustomEvent<Event>`      |
| `inputFocus`  | Event emitted when the input gains focus.   | `CustomEvent<FocusEvent>` |


## Methods

### `focusInput() => Promise<void>`

Focus the time input.

#### Returns

Type: `Promise<void>`




## Slots

| Slot         | Description                                         |
| ------------ | --------------------------------------------------- |
| `"timeZone"` | A time zone control associated with the time input. |


## Dependencies

### Depends on

- [modus-wc-input-label](../modus-wc-input-label)
- [modus-wc-input-feedback](../modus-wc-input-feedback)

### Graph
```mermaid
graph TD;
  modus-wc-time-input --> modus-wc-input-label
  modus-wc-time-input --> modus-wc-input-feedback
  modus-wc-input-feedback --> modus-wc-icon
  style modus-wc-time-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
