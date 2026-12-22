# modus-wc-file-dropzone



<!-- Auto Generated Below -->


## Overview

File dropzone component that allows users to drag and drop files for upload.

The component supports a `<slot>` called 'dropzone' for adding custom content such as progress indicators or additional instructions within the dropzone area.

The dropzone is a focusable control. Give it an accessible name with `instructions`, visible `dropzone` slot text, or `aria-label`. If none of those are set, the control is unnamed.

## Properties

| Property                      | Attribute                        | Description                                                                                      | Type                                 | Default     |
| ----------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------ | ----------- |
| `acceptFileTypes`             | `accept-file-types`              | Accepted file types (e.g. '.jpg,.png' or 'image/*')                                              | `string \| undefined`                | `undefined` |
| `customClass`                 | `custom-class`                   | Custom CSS class to apply to the file dropzone element                                           | `string \| undefined`                | `''`        |
| `disabled`                    | `disabled`                       | Disable the file input                                                                           | `boolean \| undefined`               | `undefined` |
| `emitInvalidFiles`            | `emit-invalid-files`             | Emit the fileSelect event even when selected or dropped files fail validation                    | `boolean \| undefined`               | `false`     |
| `feedback`                    | `feedback`                       | External feedback to display info, success, or error state with optional custom icon and message | `IFileDropzoneFeedback \| undefined` | `undefined` |
| `fileDraggedOverInstructions` | `file-dragged-over-instructions` | Custom instructions shown when files are dragged over the dropzone                               | `string \| undefined`                | `undefined` |
| `includeStateIcon`            | `include-state-icon`             | Include state icon for default, validation, upload, and feedback states                          | `boolean \| undefined`               | `true`      |
| `instructions`                | `instructions`                   | Custom instructions shown as the default dropzone message                                        | `string \| undefined`                | `undefined` |
| `invalidFileTypeMessage`      | `invalid-file-type-message`      | Custom error message displayed when an invalid file type is selected                             | `string \| undefined`                | `undefined` |
| `maxFileCount`                | `max-file-count`                 | Maximum number of files allowed, will show error if exceeded                                     | `number \| undefined`                | `undefined` |
| `maxFileNameLength`           | `max-file-name-length`           | Maximum allowed length of filename, will show error if exceeded                                  | `number \| undefined`                | `undefined` |
| `maxTotalFileSizeBytes`       | `max-total-file-size-bytes`      | Maximum total file size in bytes allowed, will show error if exceeded                            | `number \| undefined`                | `undefined` |
| `multiple`                    | `multiple`                       | Allow multiple file selection                                                                    | `boolean \| undefined`               | `undefined` |
| `successMessage`              | `success-message`                | Success message displayed when files are uploaded successfully                                   | `string \| undefined`                | `undefined` |


## Events

| Event        | Description                           | Type                    |
| ------------ | ------------------------------------- | ----------------------- |
| `fileSelect` | Event emitted when files are selected | `CustomEvent<FileList>` |


## Methods

### `reset() => Promise<void>`

Reset the dropzone to its initial state, clearing all error and success states

#### Returns

Type: `Promise<void>`




## Dependencies

### Depends on

- [modus-wc-icon](../modus-wc-icon)

### Graph
```mermaid
graph TD;
  modus-wc-file-dropzone --> modus-wc-icon
  style modus-wc-file-dropzone fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
