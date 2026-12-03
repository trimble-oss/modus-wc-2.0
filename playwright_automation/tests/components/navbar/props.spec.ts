import { expect, tc, test } from '../../../fixtures/test.js';
import { NAVBAR_BUTTONS, type NavbarButtonFlag } from '../../../pages/navbar.page.js';

const FLAGS = Object.keys(NAVBAR_BUTTONS) as NavbarButtonFlag[];

test.describe('Navbar props', () => {
  test(
    'should apply logoName and condensed to the embedded logo',
    tc('navbar-props-1'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault({ condensed: false });
      await navbarPage.setLogoName('developer_console');
      await navbarPage.setCondensed(false);

      // The logo's size class is the behavior under test, so this is a class locator.
      const logoRoot = navbarPage.embeddedLogo.locator('.modus-wc-logo');
      await expect(logoRoot).toHaveClass(/logo-full/);
      await expect(logoRoot).not.toHaveClass(/logo-combined/);
      await expect(navbarPage.embeddedLogo.locator('svg')).toBeAttached();
    }
  );

  test(
    'should name the logo button after the logoName prop',
    tc('navbar-props-2'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.setLogoName('developer_console');

      await expect(navbarPage.logoButton).toHaveAccessibleName(
        'Developer Console logo'
      );
    }
  );

  for (const flag of FLAGS) {
    test(
      `should render only the ${NAVBAR_BUTTONS[flag]} button when only visibility.${flag} is set`,
      tc(`navbar-visibility-${flag}`),
      async ({ navbarPage }) => {
        await navbarPage.gotoDefault();
        await navbarPage.setVisibility({ [flag]: true, logo: false });

        await expect(navbarPage.buttonFor(flag)).toBeVisible();
        for (const other of FLAGS.filter((name) => name !== flag)) {
          await expect(navbarPage.buttonFor(other)).toHaveCount(0);
        }
        await expect(navbarPage.logoButton).toHaveCount(0);
      }
    );
  }

  test(
    'should show the logo button unless visibility.logo is false',
    tc('navbar-visibility-logo'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();

      // `logo` is omitted, which means visible.
      await navbarPage.setVisibility({ user: true });
      await expect(navbarPage.logoButton).toBeVisible();

      await navbarPage.setVisibility({ user: true, logo: false });
      await expect(navbarPage.logoButton).toHaveCount(0);
    }
  );

  test(
    'should replace the search, notifications, help and apps buttons with a more-options button when condensed',
    tc('navbar-props-3'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.setCondensed(true);

      await expect(navbarPage.button('More options')).toBeVisible();
      for (const flag of ['search', 'notifications', 'help', 'apps'] as const) {
        await expect(navbarPage.buttonFor(flag)).toHaveCount(0);
      }
      // Buttons that stay in the bar are unaffected.
      await expect(navbarPage.buttonFor('user')).toBeVisible();
      await expect(navbarPage.buttonFor('mainMenu')).toBeVisible();
    }
  );

  test(
    'should apply condensed through Storybook controls',
    tc('navbar-props-4'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault({ condensed: false });
      await navbarPage.setCondensed(false);
      await navbarPage.setPropViaControls('condensed', true);
      await expect(navbarPage.button('More options')).toBeVisible();
    }
  );
});
