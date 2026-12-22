import { withActions } from '@storybook/addon-actions/decorator';
import { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { createShadowHostClass } from '../../providers/shadow-dom/shadow-host-helper';
import { IFileDropzoneFeedback } from '../types';

interface FileDropzoneArgs {
  'accept-file-types'?: string;
  'custom-class'?: string;
  disabled?: boolean;
  'emit-invalid-files'?: boolean;
  feedback?: IFileDropzoneFeedback;
  'file-dragged-over-instructions'?: string;
  'include-state-icon'?: boolean;
  instructions?: string;
  'invalid-file-type-message'?: string;
  'max-file-name-length'?: number;
  'max-file-count'?: number;
  'max-total-file-size-bytes'?: number;
  multiple?: boolean;
  'success-message'?: string;
  reset?: () => Promise<void>;
}

const meta: Meta<FileDropzoneArgs> = {
  title: 'Components/File Dropzone',
  component: 'modus-wc-file-dropzone',
  args: {
    'accept-file-types': '.doc, .docx, .pdf',
    disabled: false,
    'emit-invalid-files': false,
    'include-state-icon': true,
    instructions: 'Drag files here or browse to upload',
  },
  argTypes: {
    'accept-file-types': {
      control: 'text',
      description: "Accepted file types (e.g. '.jpg,.png' or 'image/*')",
    },
    'custom-class': {
      control: 'text',
      description: 'Custom CSS class to apply to the file dropzone element',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the file input',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    'emit-invalid-files': {
      control: 'boolean',
      description:
        'Emit the fileSelect event even when selected or dropped files fail validation',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    feedback: {
      control: 'object',
      description:
        'External feedback to display info, success, or error state with optional custom icon and message',
      table: {
        type: {
          summary: 'IFileDropzoneFeedback',
          detail: `{
  type: 'info' | 'error' | 'success';
  icon?: string;
  message?: string;
}`,
        },
      },
    },
    instructions: {
      control: 'text',
      description:
        'Default instructions displayed in the dropzone. Visible instructions, dropzone slot text, or aria-label name the focusable dropzone. If none are set, the control is unnamed.',
    },
    'invalid-file-type-message': {
      control: 'text',
      description:
        'Custom error message displayed when an invalid file type is selected',
    },
    'max-file-name-length': {
      control: 'number',
      description:
        'Maximum allowed length of filename, will show error if exceeded',
    },
    'max-file-count': {
      control: 'number',
      description:
        'Maximum number of files allowed, will show error if exceeded',
    },
    'max-total-file-size-bytes': {
      control: 'number',
      description:
        'Maximum total file size in bytes allowed, will show error if exceeded',
    },
    multiple: {
      control: 'boolean',
      description: 'Allow multiple file selection',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    reset: {
      description:
        'Reset the dropzone to its initial state, clearing all error and success states',
      table: {
        category: 'Methods',
        type: { summary: '() => Promise<void>' },
      },
    },
  },
  decorators: [withActions],
  parameters: {
    actions: {
      handles: ['fileSelect'],
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <modus-wc-file-dropzone
      accept-file-types=${ifDefined(args['accept-file-types'])}
      custom-class=${ifDefined(args['custom-class'])}
      ?disabled=${args.disabled}
      ?emit-invalid-files=${args['emit-invalid-files']}
      file-dragged-over-instructions=${ifDefined(
        args['file-dragged-over-instructions']
      )}
      ?include-state-icon=${args['include-state-icon']}
      instructions=${ifDefined(args['instructions'])}
      invalid-file-type-message=${ifDefined(args['invalid-file-type-message'])}
      max-file-name-length=${ifDefined(args['max-file-name-length'])}
      max-file-count=${ifDefined(args['max-file-count'])}
      max-total-file-size-bytes=${ifDefined(args['max-total-file-size-bytes'])}
      ?multiple=${args.multiple}
      success-message=${ifDefined(args['success-message'])}
      .feedback=${args.feedback}
    ></modus-wc-file-dropzone>
  `,
};

export const customContent: Story = {
  args: {
    'accept-file-types': '.pdf, .doc, .docx',
    'success-message': 'Files uploaded successfully!',
  },

  parameters: {
    docs: {
      source: {
        code: `<div style="display: flex; flex-direction: column; gap: 1rem;">
  <modus-wc-file-dropzone
    id="custom-dropzone"
    accept-file-types=".pdf, .doc, .docx"
    success-message="Files uploaded successfully!"
    instructions="Drag files here or browse to upload"
  >
    <div slot="dropzone" style="width: 300px; margin-top: 1rem;">
      <modus-wc-progress value="70" label="70% Uploaded"></modus-wc-progress>
    </div>
  </modus-wc-file-dropzone>

  <modus-wc-button id="reset-button">
    Reset Dropzone
  </modus-wc-button>
</div>

<script>
  const dropzone = document.getElementById('custom-dropzone');
  const resetButton = document.getElementById('reset-button');
  
  resetButton.addEventListener('click', () => {
    if (dropzone?.reset) {
      dropzone.reset();
    }
  });
</script>`,
      },
    },
  },

  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <modus-wc-file-dropzone
        id="custom-dropzone"
        accept-file-types=${ifDefined(args['accept-file-types'])}
        success-message=${ifDefined(args['success-message'])}
        instructions="Drag files here or browse to upload"
      >
        <div slot="dropzone" style="width: 300px; margin-top: 1rem;">
          <modus-wc-progress
            value="70"
            label="70% Uploaded"
          ></modus-wc-progress>
        </div>
      </modus-wc-file-dropzone>

      <modus-wc-button
        @buttonClick=${() => {
          const dropzone = document.getElementById(
            'custom-dropzone'
          ) as HTMLElement & {
            reset?: () => Promise<void>;
          };
          if (dropzone?.reset) {
            void dropzone.reset();
          }
        }}
      >
        Reset Dropzone
      </modus-wc-button>
    </div>
  `,
};

export const fileValidations: Story = {
  args: {
    multiple: true,
    'max-file-name-length': 20,
    'max-file-count': 3,
    'max-total-file-size-bytes': 10485760, // 10MB
    'invalid-file-type-message':
      'Invalid file format. Please upload correct file type.',
  },
  render: (args) => html`
    <modus-wc-file-dropzone
      accept-file-types=${ifDefined(args['accept-file-types'])}
      ?emit-invalid-files=${args['emit-invalid-files']}
      invalid-file-type-message=${ifDefined(args['invalid-file-type-message'])}
      max-file-name-length=${ifDefined(args['max-file-name-length'])}
      max-file-count=${ifDefined(args['max-file-count'])}
      max-total-file-size-bytes=${ifDefined(args['max-total-file-size-bytes'])}
      ?multiple=${args.multiple}
      instructions="Upload files (max 3 files, 10MB total, filename ≤ 20 chars)"
    ></modus-wc-file-dropzone>
  `,
};

export const multipleFiles: Story = {
  args: {
    multiple: true,
    'accept-file-types': 'image/*',
  },
  render: (args) => html`
    <modus-wc-file-dropzone
      accept-file-types=${ifDefined(args['accept-file-types'])}
      multiple=${args.multiple}
      instructions="Select multiple image files"
    ></modus-wc-file-dropzone>
  `,
};

const successFeedback: IFileDropzoneFeedback = {
  type: 'success',
  message: 'Files uploaded successfully!',
};

const errorFeedback: IFileDropzoneFeedback = {
  type: 'error',
  message: 'Upload failed. Please try again.',
};

const infoFeedback: IFileDropzoneFeedback = {
  type: 'info',
  message: 'Release to upload your files',
};

export const withFeedback: Story = {
  args: {
    'accept-file-types': '.pdf, .doc, .docx',
    feedback: successFeedback,
  },

  parameters: {
    docs: {
      source: {
        code: `<div style="display: flex; flex-direction: column; gap: 1rem;">
  <modus-wc-file-dropzone
    id="feedback-dropzone"
    accept-file-types=".pdf, .doc, .docx"
    instructions="Drag files here or browse to upload"
  ></modus-wc-file-dropzone>

  <div style="display: flex; gap: 0.5rem;">
    <modus-wc-button id="success-button">Show Success</modus-wc-button>
    <modus-wc-button id="error-button" color="danger">Show Error</modus-wc-button>
    <modus-wc-button id="info-button" color="tertiary">Show Info</modus-wc-button>
    <modus-wc-button id="clear-button" color="secondary">Clear Feedback</modus-wc-button>
  </div>
</div>

<script>
  const dropzone = document.getElementById('feedback-dropzone');
  const successFeedback = { type: 'success', message: 'Files uploaded successfully!' };
  const errorFeedback = { type: 'error', message: 'Upload failed. Please try again.' };
  const infoFeedback = { type: 'info', message: 'Release to upload your files' };

  document.getElementById('success-button')?.addEventListener('click', () => {
    if (dropzone) dropzone.feedback = successFeedback;
  });
  document.getElementById('error-button')?.addEventListener('click', () => {
    if (dropzone) dropzone.feedback = errorFeedback;
  });
  document.getElementById('info-button')?.addEventListener('click', () => {
    if (dropzone) dropzone.feedback = infoFeedback;
  });
  document.getElementById('clear-button')?.addEventListener('click', () => {
    if (dropzone) dropzone.feedback = undefined;
  });
</script>`,
      },
    },
  },

  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      <modus-wc-file-dropzone
        id="feedback-dropzone"
        accept-file-types=${ifDefined(args['accept-file-types'])}
        .feedback=${args.feedback}
        ?include-state-icon=${args['include-state-icon']}
        instructions="Drag files here or browse to upload"
      ></modus-wc-file-dropzone>

      <div style="display: flex; gap: 0.5rem;">
        <modus-wc-button
          @buttonClick=${() => {
            const dropzone = document.getElementById(
              'feedback-dropzone'
            ) as HTMLElement & { feedback?: IFileDropzoneFeedback };
            if (dropzone) {
              dropzone.feedback = successFeedback;
            }
          }}
        >
          Show Success
        </modus-wc-button>
        <modus-wc-button
          color="danger"
          @buttonClick=${() => {
            const dropzone = document.getElementById(
              'feedback-dropzone'
            ) as HTMLElement & { feedback?: IFileDropzoneFeedback };
            if (dropzone) {
              dropzone.feedback = errorFeedback;
            }
          }}
        >
          Show Error
        </modus-wc-button>
        <modus-wc-button
          color="tertiary"
          @buttonClick=${() => {
            const dropzone = document.getElementById(
              'feedback-dropzone'
            ) as HTMLElement & { feedback?: IFileDropzoneFeedback };
            if (dropzone) {
              dropzone.feedback = infoFeedback;
            }
          }}
        >
          Show Info
        </modus-wc-button>
        <modus-wc-button
          color="secondary"
          @buttonClick=${() => {
            const dropzone = document.getElementById(
              'feedback-dropzone'
            ) as HTMLElement & { feedback?: IFileDropzoneFeedback };
            if (dropzone) {
              dropzone.feedback = undefined;
            }
          }}
        >
          Clear Feedback
        </modus-wc-button>
      </div>
    </div>
  `,
};

export const ShadowDomParent: Story = {
  render: (args) => {
    if (!customElements.get('file-dropzone-shadow-host')) {
      const FileDropzoneShadowHost = createShadowHostClass<FileDropzoneArgs>({
        componentTag: 'modus-wc-file-dropzone',
        propsMapper: (v: FileDropzoneArgs, el: HTMLElement) => {
          const dropzoneEl = el as unknown as {
            acceptFileTypes: string;
            customClass: string;
            disabled: boolean;
            emitInvalidFiles: boolean;
            feedback?: IFileDropzoneFeedback;
            fileDraggedOverInstructions: string;
            includeStateIcon: boolean;
            instructions: string;
            invalidFileTypeMessage: string;
            maxFileCount: number;
            maxFileNameLength: number;
            maxTotalFileSizeBytes: number;
            multiple: boolean;
            successMessage: string;
          };
          dropzoneEl.acceptFileTypes = v['accept-file-types'] ?? '';
          dropzoneEl.customClass = v['custom-class'] || '';
          dropzoneEl.disabled = Boolean(v.disabled);
          dropzoneEl.emitInvalidFiles = Boolean(v['emit-invalid-files']);
          dropzoneEl.feedback = v.feedback;
          dropzoneEl.fileDraggedOverInstructions =
            v['file-dragged-over-instructions'] ?? '';
          dropzoneEl.includeStateIcon = Boolean(v['include-state-icon']);
          dropzoneEl.instructions = v.instructions ?? '';
          dropzoneEl.invalidFileTypeMessage =
            v['invalid-file-type-message'] ?? '';
          dropzoneEl.maxFileCount = v['max-file-count'] ?? 0;
          dropzoneEl.maxFileNameLength = v['max-file-name-length'] ?? 0;
          dropzoneEl.maxTotalFileSizeBytes =
            v['max-total-file-size-bytes'] ?? 0;
          dropzoneEl.multiple = Boolean(v.multiple);
          dropzoneEl.successMessage = v['success-message'] ?? '';
        },
      });
      customElements.define(
        'file-dropzone-shadow-host',
        FileDropzoneShadowHost
      );
    }

    return html`<file-dropzone-shadow-host
      .props=${{ ...args }}
    ></file-dropzone-shadow-host>`;
  },
};
