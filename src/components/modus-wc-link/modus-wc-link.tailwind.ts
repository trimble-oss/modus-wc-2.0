export type LinkColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'inherit'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger';
export type LinkUnderline = 'always' | 'hover' | 'none';

export const convertPropsToClasses = ({
  color,
  underline,
}: {
  color?: LinkColor;
  underline?: LinkUnderline;
}): string => {
  let classes = '';

  if (color) {
    classes = `${classes} modus-wc-link-color-${color}`;
  }

  if (underline) {
    switch (underline) {
      case 'hover':
        classes = `${classes} modus-wc-link-hover`;
        break;
      case 'none':
        classes = `${classes} modus-wc-no-underline`;
        break;
      case 'always':
        break;
    }
  }

  return classes.trim();
};
