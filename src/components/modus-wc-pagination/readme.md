# modus-wc-pagination



<!-- Auto Generated Below -->


## Overview

Pagination component to navigate through pages of content

## Properties

| Property          | Attribute           | Description                                                              | Type                                   | Default     |
| ----------------- | ------------------- | ------------------------------------------------------------------------ | -------------------------------------- | ----------- |
| `ariaLabelValues` | `aria-label-values` | Aria label values for pagination buttons                                 | `IAriaLabelValues \| undefined`        | `undefined` |
| `count`           | `count`             | Total number of pages                                                    | `number`                               | `1`         |
| `customClass`     | `custom-class`      | Custom CSS class to apply                                                | `string \| undefined`                  | `''`        |
| `nextButtonText`  | `next-button-text`  | The next page button text. If not set, an icon control will be used.     | `string \| undefined`                  | `undefined` |
| `page`            | `page`              | The current page number                                                  | `number`                               | `1`         |
| `prevButtonText`  | `prev-button-text`  | The previous page button text. If not set, an icon control will be used. | `string \| undefined`                  | `undefined` |
| `size`            | `size`              | Size of the pagination buttons                                           | `"lg" \| "md" \| "sm" \| "xl" \| "xs"` | `'md'`      |


## Events

| Event        | Description                     | Type                       |
| ------------ | ------------------------------- | -------------------------- |
| `pageChange` | Event emitted when page changes | `CustomEvent<IPageChange>` |


## Dependencies

### Used by

 - [modus-wc-table](../modus-wc-table)

### Depends on

- [modus-wc-button](../modus-wc-button)
- [modus-wc-tooltip](../modus-wc-tooltip)
- [modus-wc-icon](../modus-wc-icon)

### Graph
```mermaid
graph TD;
  modus-wc-pagination --> modus-wc-button
  modus-wc-pagination --> modus-wc-tooltip
  modus-wc-pagination --> modus-wc-icon
  modus-wc-table --> modus-wc-pagination
  style modus-wc-pagination fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
