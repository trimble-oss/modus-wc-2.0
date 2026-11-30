import { expectHostEvent } from '../../../assertions/events.js';
import { expect, test } from '../../../fixtures/test.js';

test.describe('Navbar interactions', () => {
  test(
    'should open the user card with the name and email when the profile button is pressed',
    { annotation: { type: 'tc', description: 'navbar-user-menu' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await expect(navbarPage.userCard).toBeHidden();

      const opened = await expectHostEvent(
        navbarPage.host,
        'userMenuOpenChange',
        () => navbarPage.buttonFor('user').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.userCard).toBeVisible();
      await expect(navbarPage.userCard).toContainText('Sonic the Hedgehog');
      await expect(navbarPage.userCard).toContainText('sonic@trimble.com');
      await expect(
        navbarPage.userCard.getByRole('button', { name: 'Access MyTrimble' })
      ).toBeVisible();
      await expect(
        navbarPage.userCard.getByRole('button', { name: 'Sign out' })
      ).toBeVisible();
    }
  );

  test(
    'should emit signOutClick when Sign out is pressed',
    { annotation: { type: 'tc', description: 'navbar-user-menu' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('user').click();

      await expectHostEvent(navbarPage.host, 'signOutClick', () =>
        navbarPage.userCard.getByRole('button', { name: 'Sign out' }).click()
      );
    }
  );

  test(
    'should emit myTrimbleClick when Access MyTrimble is pressed',
    { annotation: { type: 'tc', description: 'navbar-user-menu' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('user').click();

      await expectHostEvent(navbarPage.host, 'myTrimbleClick', () =>
        navbarPage.userCard
          .getByRole('button', { name: 'Access MyTrimble' })
          .click()
      );
    }
  );

  test(
    'should close the user card and emit false when the page outside the navbar is clicked',
    { annotation: { type: 'tc', description: 'navbar-user-menu' } },
    async ({ navbarPage, page }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('user').click();
      await expect(navbarPage.userCard).toBeVisible();

      const closed = await expectHostEvent(
        navbarPage.host,
        'userMenuOpenChange',
        () => page.mouse.click(640, 600)
      );

      expect(closed.detail).toBe(false);
      await expect(navbarPage.userCard).toBeHidden();
    }
  );

  test(
    'should reveal the search input and emit the debounced value when the search button is pressed',
    { annotation: { type: 'tc', description: 'navbar-search' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await expect(navbarPage.searchInput).toHaveCount(0);

      const opened = await expectHostEvent(
        navbarPage.host,
        'searchInputOpenChange',
        () => navbarPage.buttonFor('search').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.searchInput).toBeVisible();

      const changed = await expectHostEvent(
        navbarPage.host,
        'searchChange',
        () => navbarPage.searchInput.fill('hoses')
      );
      expect(changed.detail).toEqual({ value: 'hoses' });
    }
  );

  test(
    'should hide the search input again when the search button is pressed twice',
    { annotation: { type: 'tc', description: 'navbar-search' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.buttonFor('search').click();
      await expect(navbarPage.searchInput).toBeVisible();

      await navbarPage.buttonFor('search').click();

      await expect(navbarPage.searchInput).toHaveCount(0);
    }
  );

  test(
    'should emit trimbleLogoClick when the logo button is pressed',
    { annotation: { type: 'tc', description: 'navbar-events' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();

      await expectHostEvent(navbarPage.host, 'trimbleLogoClick', () =>
        navbarPage.logoButton.click()
      );
    }
  );

  test(
    'should emit helpClick and aiClick when those buttons are pressed',
    { annotation: { type: 'tc', description: 'navbar-events' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();

      await expectHostEvent(navbarPage.host, 'helpClick', () =>
        navbarPage.buttonFor('help').click()
      );
      await expectHostEvent(navbarPage.host, 'aiClick', () =>
        navbarPage.buttonFor('ai').click()
      );
    }
  );

  test(
    'should open the condensed menu and emit helpClick when its Help item is chosen',
    { annotation: { type: 'tc', description: 'navbar-condensed' } },
    async ({ navbarPage }) => {
      await navbarPage.gotoDefault();
      await navbarPage.setCondensed(true);
      await expect(navbarPage.condensedMenu).toHaveCount(0);

      const opened = await expectHostEvent(
        navbarPage.host,
        'condensedMenuOpenChange',
        () => navbarPage.button('More options').click()
      );

      expect(opened.detail).toBe(true);
      await expect(navbarPage.condensedMenu).toBeVisible();
      // The component exposes its menu items with the menuitemradio role.
      for (const name of ['Search', 'Notifications', 'Help', 'Apps']) {
        await expect(
          navbarPage.condensedMenu.getByRole('menuitemradio', { name })
        ).toBeVisible();
      }

      await expectHostEvent(navbarPage.host, 'helpClick', () =>
        navbarPage.condensedMenu.getByRole('menuitemradio', { name: 'Help' }).click()
      );
      await expect(navbarPage.condensedMenu).toHaveCount(0);
    }
  );
});
