import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Navbar stories', () => {
  test(
    'should cover default stories for navbar',
    tc('navbar-stories-1'),
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault({ 'logo-name': 'trimble' });
      await expect(navbarPage.host).toBeAttached();
      await expect(navbarPage.host).toBeVisible();
      await expect(navbarPage.embeddedLogo).toBeAttached();
      await expect(navbarPage.mainMenuSlot).toBeAttached();
    }
  );

  test(
    'should size the profile avatar from the sm size token',
    tc('navbar-stories-2'),
    async ({ navbarPage }) => {
      // The profile button uses avatar size `sm` (`modus-wc-w-12`). That class
      // has been seen computing to 500px, so the avatar paints as a huge square.
      // Delete `test.fail` when the box is the token size.
      test.fail(
        true,
        'Profile avatar renders at 500×500 because modus-wc-w-12 computes to 500px'
      );
      await navbarPage.gotoDefault();
      const box = await navbarPage
        .buttonFor('user')
        .locator('modus-wc-avatar .modus-wc-w-12')
        .boundingBox();
      expect(box).not.toBeNull();
      expect(box?.width ?? 0).toBeLessThanOrEqual(40);
      expect(box?.height ?? 0).toBeLessThanOrEqual(40);
    }
  );
});
