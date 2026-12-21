# modus-wc-breadcrumbs

Breadcrumb links default to `primary`. Links with `color: 'inherit'` inherit
their surrounding color.


<!-- Auto Generated Below -->


## Overview

A customizable breadcrumbs component used to help users navigate through a website.

## Properties

| Property      | Attribute      | Description                                 | Type                                | Default |
| ------------- | -------------- | ------------------------------------------- | ----------------------------------- | ------- |
| `customClass` | `custom-class` | Custom CSS class to apply to the inner div. | `string \| undefined`               | `''`    |
| `items`       | `items`        | The breadcrumbs to render.                  | `IBreadcrumb[]`                     | `[]`    |
| `size`        | `size`         | The size of the breadcrumbs.                | `"lg" \| "md" \| "sm" \| undefined` | `'md'`  |


## Events

| Event             | Description                                 | Type                       |
| ----------------- | ------------------------------------------- | -------------------------- |
| `breadcrumbClick` | Event emitted when a breadcrumb is clicked. | `CustomEvent<IBreadcrumb>` |


## Dependencies

### Depends on

- [modus-wc-link](../modus-wc-link)

### Graph
```mermaid
graph TD;
  modus-wc-breadcrumbs --> modus-wc-link
  style modus-wc-breadcrumbs fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
