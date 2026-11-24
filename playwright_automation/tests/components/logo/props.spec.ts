import {
  CONNECT_EMBLEM_VIEWBOX,
  CONNECT_WORDMARK_VIEWBOX,
  DEVELOPER_CONSOLE_WORDMARK_VIEWBOX,
  TRIMBLE_ACCENT_FILL,
  TRIMBLE_EMBLEM_VIEWBOX,
  TRIMBLE_WORDMARK_VIEWBOX,
  expectSvgGeometry,
  expectSvgViewBox,
} from '../../../assertions/svg-geometry.js';
import { expect, test } from '../../../fixtures/test.js';

test.describe('Logo props', () => {
  test('should render the full wordmark for name trimble', async ({
    logoPage,
  }) => {
    await logoPage.gotoDefault();
    await logoPage.setName('trimble');
    await expect(logoPage.logoRoot).toHaveClass(/logo-full/);
  });

  test('should switch to emblem class when emblem is true', async ({
    logoPage,
  }) => {
    await logoPage.gotoDefault({ emblem: true });
    await logoPage.setName('trimble');
    await logoPage.setEmblem(true);
    await expect(logoPage.logoRoot).toHaveClass(/logo-emblem/);
  });

  test('should use alt prop for the accessible name when provided', async ({
    logoPage,
  }) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setAlt('Trimble corporate');
    await expect(logoPage.logoRoot).toHaveAccessibleName('Trimble corporate');
  });

  test('should default the accessible name from name when alt omitted', async ({
    logoPage,
  }) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setName('trimble');
    await expect(logoPage.logoRoot).toHaveAccessibleName(/trimble/i);
  });

  test('should assert emblem viewBox 0 0 32 32 not wordmark', async ({
    logoPage,
    page,
  }) => {
    await logoPage.gotoDefault({ emblem: true });
    await logoPage.setName('trimble');
    await logoPage.setEmblem(true);
    await expectSvgGeometry(
      page,
      logoPage.hostSelector,
      logoPage.primarySvg,
      TRIMBLE_EMBLEM_VIEWBOX,
      [TRIMBLE_ACCENT_FILL]
    );
    await expect(logoPage.primarySvg).not.toHaveAttribute(
      'viewBox',
      TRIMBLE_WORDMARK_VIEWBOX
    );
  });

  test('should assert wordmark viewBox 0 0 106 32 on combined logo', async ({
    logoPage,
    page,
  }) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setName('trimble');
    await logoPage.setEmblem(false);
    await expectSvgGeometry(
      page,
      logoPage.hostSelector,
      logoPage.primarySvg,
      TRIMBLE_WORDMARK_VIEWBOX,
      [TRIMBLE_ACCENT_FILL]
    );
  });

  test('should load the connect emblem svg and not the wordmark', async ({
    logoPage,
  }) => {
    await logoPage.gotoDefault({ emblem: true });
    await logoPage.setName('connect');
    await logoPage.setEmblem(true);
    await expectSvgViewBox(logoPage.primarySvg, CONNECT_EMBLEM_VIEWBOX);
    await expect(logoPage.primarySvg).not.toHaveAttribute(
      'viewBox',
      CONNECT_WORDMARK_VIEWBOX
    );
  });

  test(
    'should render developer_console self-contained wordmark without combined split',
    { annotation: { type: 'tc', description: 'LOGO-PROPS-8' } },
    async ({ logoPage }) => {
      await logoPage.gotoDefault({ emblem: false });
      await logoPage.setName('developer_console');
      await expect(logoPage.logoRoot).toHaveClass(/logo-full/);
      await expect(logoPage.logoRoot).not.toHaveClass(/logo-combined/);
      await expect(logoPage.host.locator('.logo-combined-emblem')).toHaveCount(
        0
      );
      await expectSvgViewBox(
        logoPage.primarySvg,
        DEVELOPER_CONSOLE_WORDMARK_VIEWBOX
      );
      await expect(logoPage.host.locator('.logo-accent')).not.toHaveCount(0);
    }
  );
});
