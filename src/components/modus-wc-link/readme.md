# modus-wc-link

In Connect themes, links with `color="inherit"` and `underline="hover"` use
the Connect breadcrumb hover color and background and do not underline on hover
or focus.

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
