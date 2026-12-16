# modus-wc-link

In Classic themes, primary links use `--modus-wc-color-blue-light` (light) or
`--modus-wc-color-highlight-blue` (dark), rather than `--modus-wc-color-primary`.
Their active colors match Classic breadcrumbs.
Links in all themes with `underline="hover"` are not underlined while focused,
including focus-visible, regardless of color.

In Connect themes, primary links use the breadcrumb color and hover style
instead of `--modus-wc-color-primary`. They omit the underline on hover when
`underline="hover"`.

<!-- Auto Generated Below -->


## Overview

A customizable link component used to navigate to URLs.

This component supports a 'start-icon' `<slot>` for a start icon, an
'end-icon' `<slot>` for an end icon, and a default slot for the link
text. Either icon, both, or neither may be provided.

## Properties

| Property      | Attribute      | Description                                        | Type                                                                                                  | Default     |
| ------------- | -------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------- |
| `color`       | `color`        | The color of the link.                             | `"danger" \| "info" \| "inherit" \| "primary" \| "secondary" \| "success" \| "tertiary" \| "warning"` | `'primary'` |
| `customClass` | `custom-class` | Custom CSS class to apply to the link element.     | `string \| undefined`                                                                                 | `''`        |
| `href`        | `href`         | The URL to navigate to when the link is activated. | `string \| undefined`                                                                                 | `undefined` |
| `rel`         | `rel`          | The relationship attribute for the link.           | `string \| undefined`                                                                                 | `undefined` |
| `target`      | `target`       | The browsing context for the link.                 | `string \| undefined`                                                                                 | `undefined` |
| `underline`   | `underline`    | The underline behavior of the link.                | `"always" \| "hover" \| "none"`                                                                       | `'always'`  |


## Dependencies

### Used by

 - [modus-wc-breadcrumbs](../modus-wc-breadcrumbs)

### Graph
```mermaid
graph TD;
  modus-wc-breadcrumbs --> modus-wc-link
  style modus-wc-link fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
