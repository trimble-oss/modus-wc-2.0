import { expectHostEvent } from '../../../assertions/events.js';
import { expect, test } from '../../../fixtures/test.js';

/**
 * The Default story fills the `main-menu`, `notifications` and `apps` slots
 * with text. Each slot is hidden until the button that owns it is pressed.
 */
test.describe('Navbar slots', () => {
  test(
    'should keep the main-menu slot hidden until the main menu button is pressed',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();

      await expect(navbarPage.buttonFor('mainMenu')).toBeVisible();
      await expect(navbarPage.mainMenuSlot).toBeAttached();
      await expect(navbarPage.mainMenuSlot).toBeHidden();

      const opened = await expectHostEvent(
        navbarPage.host,
        'mainMenuOpenChange',
        () => navbarPage.buttonFor('mainMenu').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.mainMenuSlot).toBeVisible();
      await expect(navbarPage.mainMenuSlot).toHaveText('Main menu contents');
    }
  );

  test(
    'should hide the main-menu slot again when the main menu button is pressed twice',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('mainMenu').click();
      await expect(navbarPage.mainMenuSlot).toBeVisible();

      const closed = await expectHostEvent(
        navbarPage.host,
        'mainMenuOpenChange',
        () => navbarPage.buttonFor('mainMenu').click()
      );

      expect(closed.detail).toBe(false);
      await expect(navbarPage.mainMenuSlot).toBeHidden();
    }
  );

  test(
    'should close the main-menu slot when the page outside the navbar is clicked',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage, page }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('mainMenu').click();
      await expect(navbarPage.mainMenuSlot).toBeVisible();

      // Far from the navbar, which sits at the top of the story.
      await page.mouse.click(640, 600);

      await expect(navbarPage.mainMenuSlot).toBeHidden();
    }
  );

  test(
    'should show the notifications slot and emit events when the notifications button is pressed',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await expect(navbarPage.notificationsSlot).toBeHidden();

      const opened = await expectHostEvent(
        navbarPage.host,
        'notificationsMenuOpenChange',
        () => navbarPage.buttonFor('notifications').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.notificationsSlot).toBeVisible();
      await expect(navbarPage.notificationsSlot).toHaveText(
        'Notification contents'
      );
    }
  );

  test(
    'should show the apps slot and emit events when the apps button is pressed',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await expect(navbarPage.appsSlot).toBeHidden();

      const opened = await expectHostEvent(
        navbarPage.host,
        'appsMenuOpenChange',
        () => navbarPage.buttonFor('apps').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.appsSlot).toBeVisible();
      await expect(navbarPage.appsSlot).toHaveText('App drawer contents');
    }
  );

  test(
    'should not render the main-menu slot content when the main menu button is hidden',
    { annotation: { type: 'tc', description: 'navbar-slots' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.setVisibility({ user: true, mainMenu: false });

      await expect(navbarPage.buttonFor('mainMenu')).toHaveCount(0);
      await expect(navbarPage.mainMenuSlot).toBeHidden();
    }
  );
});
