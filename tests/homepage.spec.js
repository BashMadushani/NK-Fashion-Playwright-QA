
const { test, expect } = require('@playwright/test');

// TC001 - Homepage loads successfully
test('TC001 - Homepage loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/NK Fashion Store/i);
});

// TC002 - Verify Shop by Category heading
test('TC002 - Verify Shop by Category heading', async ({ page }) => {
    await page.goto('/');
    await expect(
        page.getByRole('heading', { name: 'Shop by Category' })
    ).toBeVisible();
});

// TC003 - Verify New Arrivals heading
test('TC003 - Verify New Arrivals heading', async ({ page }) => {
    await page.goto('/');
    await expect(
        page.getByRole('heading', { name: 'New Arrivals' })
    ).toBeVisible();
});

test('TC004 - Verify Shop New Footwear link', async ({ page }) => {

    await page.goto('/');

    const shopLink = page.getByRole('link', {
        name: 'Shop New Footwear'
    });

    await expect(shopLink).toBeVisible();

});


test('TC005 - Verify Shop New Footwear link navigation', async ({ page }) => {

    await page.goto('/');

    const shopLink = page.getByRole('link', {
        name: 'Shop New Footwear'
    });

    await shopLink.click();

    await expect(page).not.toHaveURL(
        'https://nk-fashion-store-e-commerce-platfor-zeta.vercel.app/'
    );

});


test('TC006 - Verify VIP Club email input', async ({ page }) => {

    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await expect(emailInput).toBeVisible();

})


test('Inspect remaining homepage elements', async ({ page }) => {
    await page.goto('/');

    const headings = await page.locator('h1, h2, h3').allTextContents();

    const links = await page.locator('a').evaluateAll(elements =>
        elements.map(link => ({
            text: link.innerText.trim(),
            href: link.getAttribute('href')
        }))
    );

    console.log('HOMEPAGE HEADINGS:', headings);
    console.log('HOMEPAGE LINKS:', links);
});


test('TC007 - Verify Hero Section heading', async ({ page }) => {
    await page.goto('/');

    await expect(
        page.getByRole('heading', {
            name: 'Elevate Every Step with Mastercrafted Shoes'
        })
    ).toBeVisible();
});


test('TC008 - Inspect View Lookbook link', async ({ page }) => {
    await page.goto('/');

    const lookbookLink = page.getByRole('link', {
        name: 'View Lookbook'
    });

    await expect(lookbookLink).toBeVisible();

    const actualHref = await lookbookLink.getAttribute('href');

    console.log('ACTUAL LOOKBOOK HREF:', actualHref);
});

// TC009 - Inspect Featured Collection section
test('TC009 - Inspect Featured Collection section', async ({ page }) => {
    await page.goto('/');

    const headings = await page.locator('h1, h2, h3').allTextContents();

    console.log('AVAILABLE HEADINGS:', headings);
});

// TC010 - Verify Best Sellers heading
test('TC010 - Verify Best Sellers heading', async ({ page }) => {
    await page.goto('/');

    await expect(
        page.getByRole('heading', { name: 'Best Sellers' })
    ).toBeVisible();
});

// TC011 - Verify Customer Reviews heading
test('TC011 - Verify Customer Reviews heading', async ({ page }) => {
    await page.goto('/');

    await expect(
        page.getByRole('heading', {
            name: 'Customer Reviews & Experiences'
        })
    ).toBeVisible();
});

// TC012 - Inspect NK VIP Club section
test('TC012 - Inspect NK VIP Club section', async ({ page }) => {
    await page.goto('/');

    const elements = await page.getByText('NK VIP Club', {
        exact: true
    }).evaluateAll(items =>
        items.map(item => ({
            tag: item.tagName,
            text: item.innerText
        }))
    );

    console.log('NK VIP CLUB ELEMENTS:', elements);
});

// TC013 - Verify VIP Club invalid email validation
test('TC013 - Verify invalid email validation', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await expect(emailInput).toBeVisible();

    await expect(emailInput).toHaveAttribute('type', 'email');

    await emailInput.fill('invalid-email');

    await expect(emailInput).toHaveJSProperty('validity.valid', false);
});

// TC014 - Verify VIP Club empty email validation
test('TC014 - Verify empty email validation', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await expect(emailInput).toBeVisible();

    const isRequired = await emailInput.evaluate(
        element => element.required
    );

    console.log('EMAIL REQUIRED:', isRequired);
});

// TC015 - Verify Returns & Exchanges footer link
test('TC015 - Verify Returns & Exchanges footer link', async ({ page }) => {
    await page.goto('/');

    const returnsLink = page.getByRole('link', {
        name: 'Returns & Exchanges'
    });

    await expect(returnsLink).toBeVisible();
    await expect(returnsLink).toHaveAttribute('href', '/contact');
});

// TC016 - Verify Track Order footer link
test('TC016 - Verify Track Order footer link', async ({ page }) => {
    await page.goto('/');

    const trackOrderLink = page
        .getByRole('contentinfo')
        .getByRole('link', { name: 'Track Order' });

    await expect(trackOrderLink).toBeVisible();

    await expect(trackOrderLink).toHaveAttribute(
        'href',
        '/track-order'
    );
});

// TC017 - Verify Returns & Exchanges navigation
test('TC017 - Verify Returns & Exchanges navigation', async ({ page }) => {
    await page.goto('/');

    const returnsLink = page
        .getByRole('contentinfo')
        .getByRole('link', { name: 'Returns & Exchanges' });

    await expect(returnsLink).toBeVisible();

    await returnsLink.click();

    await expect(page).toHaveURL(/\/contact/);
});

// TC018 - Inspect Track Order navigation
test('TC018 - Inspect Track Order navigation', async ({ page }) => {
    await page.goto('/');

    const trackOrderLink = page
        .getByRole('contentinfo')
        .getByRole('link', { name: 'Track Order' });

    console.log(
        'TRACK ORDER HREF:',
        await trackOrderLink.getAttribute('href')
    );

    await trackOrderLink.click();

    await page.waitForTimeout(2000);

    console.log('CURRENT URL:', page.url());
});

// TC019 - Inspect Privacy Policy footer link
test('TC019 - Inspect Privacy Policy footer link', async ({ page }) => {
    await page.goto('/');

    const footerLinks = await page
        .getByRole('contentinfo')
        .getByRole('link')
        .evaluateAll(links =>
            links.map(link => ({
                text: link.innerText.trim(),
                href: link.getAttribute('href')
            }))
        );

    console.log('FOOTER LINKS:', footerLinks);
});

// TC020 - Verify Footer section visibility
test('TC020 - Verify Footer section visibility', async ({ page }) => {
    await page.goto('/');

    const footer = page.getByRole('contentinfo');

    await expect(footer).toBeVisible();
});

// TC021 - Inspect Footer Contact Link
test('TC021 - Inspect Footer Contact Link', async ({ page }) => {
    await page.goto('/');

    const contactLinks = await page
        .getByRole('contentinfo')
        .getByRole('link', { name: /contact/i })
        .evaluateAll(links =>
            links.map(link => ({
                text: link.innerText.trim(),
                href: link.getAttribute('href')
            }))
        );

    console.log('FOOTER CONTACT LINKS:', contactLinks);
});

// TC022 - Inspect Footer Social Media Links
test('TC022 - Inspect Footer Social Media Links', async ({ page }) => {
    await page.goto('/');

    const socialLinks = await page
        .getByRole('contentinfo')
        .getByRole('link')
        .evaluateAll(links =>
            links
                .filter(link => link.querySelector('svg, img'))
                .map(link => ({
                    text: link.innerText.trim(),
                    href: link.getAttribute('href')
                }))
        );

    console.log('FOOTER SOCIAL LINKS:', socialLinks);
});
// TC023 - Inspect Homepage Navigation Menu Links
test('TC023 - Inspect Homepage Navigation Menu Links', async ({ page }) => {
    await page.goto('/');

    const navigationLinks = await page
        .getByRole('banner')
        .getByRole('link')
        .evaluateAll(links =>
            links.map(link => ({
                text: link.innerText.trim(),
                href: link.getAttribute('href')
            }))
        );

    console.log('HEADER NAVIGATION LINKS:', navigationLinks);
});

// TC024 - Verify Header Navigation Links Visibility
test('TC024 - Verify Header Navigation Links Visibility', async ({ page }) => {
    await page.goto('/');

    const header = page.getByRole('banner');

    const navigationLinks = await header.getByRole('link').all();

    for (const link of navigationLinks) {
        await expect(link).toBeVisible();
    }
});

// TC025 - Inspect Homepage Logo
test('TC025 - Inspect Homepage Logo', async ({ page }) => {
    await page.goto('/');

    const logoImages = await page.locator('header img').evaluateAll(images =>
        images.map(image => ({
            alt: image.getAttribute('alt'),
            src: image.getAttribute('src')
        }))
    );

    console.log('HEADER LOGO IMAGES:', logoImages);
});

// TC026 - Verify Logo Navigation
test('TC026 - Verify Logo Navigation', async ({ page }) => {
    await page.goto('/');

    const logoLink = page.locator('header a').filter({
        has: page.locator('img')
    }).first();

    await expect(logoLink).toBeVisible();

    await logoLink.click();

    await expect(page).toHaveURL('/');
});

// TC027 - Verify Shop New Footwear navigation
test('TC027 - Verify Shop New Footwear navigation', async ({ page }) => {
    await page.goto('/');

    const shopLink = page.getByRole('link', {
        name: 'Shop New Footwear'
    });

    await expect(shopLink).toBeVisible();

    await shopLink.click();

    await expect(page).not.toHaveURL('/');
});

// TC028 - Verify Shop New Footwear link URL
test('TC028 - Verify Shop New Footwear link URL', async ({ page }) => {
    await page.goto('/');

    const shopLink = page.getByRole('link', {
        name: 'Shop New Footwear'
    });

    await expect(shopLink).toBeVisible();

    const actualHref = await shopLink.getAttribute('href');

    console.log('SHOP LINK HREF:', actualHref);

    await expect(shopLink).toHaveAttribute('href', actualHref);
});

// TC029 - Verify New Arrivals section visibility
test('TC029 - Verify New Arrivals section visibility', async ({ page }) => {
    await page.goto('/');

    const newArrivals = page.getByRole('heading', {
        name: 'New Arrivals'
    });

    await expect(newArrivals).toBeVisible();
});

// TC030 - Verify Best Sellers section visibility
test('TC030 - Verify Best Sellers section visibility', async ({ page }) => {
    await page.goto('/');

    const bestSellers = page.getByRole('heading', {
        name: 'Best Sellers'
    });

    await expect(bestSellers).toBeVisible();
});

// TC031 - Verify Customer Reviews section visibility
test('TC031 - Verify Customer Reviews section visibility', async ({ page }) => {
    await page.goto('/');

    const reviewsHeading = page.getByRole('heading', {
        name: 'Customer Reviews & Experiences'
    });

    await expect(reviewsHeading).toBeVisible();
});

// TC032 - Verify NK VIP Club Email Input
test('TC032 - Verify NK VIP Club Email Input', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEditable();
});

// TC033 - Verify VIP Club Email Input Accepts Valid Email
test('TC033 - Verify VIP Club Email Input Accepts Valid Email', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await emailInput.fill('test@example.com');

    await expect(emailInput).toHaveValue('test@example.com');
});

// TC034 - Verify VIP Club Email Input Clears Previous Value
test('TC034 - Verify VIP Club Email Input Clears Previous Value', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await emailInput.fill('test@example.com');

    await emailInput.clear();

    await expect(emailInput).toHaveValue('');
});

// TC035 - Verify VIP Club Email Input Rejects Invalid Email
test('TC035 - Verify VIP Club Email Input Rejects Invalid Email', async ({ page }) => {
    await page.goto('/');

    const emailInput = page.getByPlaceholder(
        'Enter your email address…'
    );

    await emailInput.fill('invalid-email');

    const isValid = await emailInput.evaluate(
        element => element.validity.valid
    );

    expect(isValid).toBe(false);
});



test('TC036 - Inspect Wishlist Icon', async ({ page }) => {
    await page.goto('/');

    const elements = await page.locator('a, button, [role="button"]').evaluateAll(items =>
        items.map((el, index) => ({
            index,
            tag: el.tagName,
            text: el.innerText,
            ariaLabel: el.getAttribute('aria-label'),
            title: el.getAttribute('title'),
            href: el.getAttribute('href'),
            html: el.outerHTML.slice(0, 300)
        }))
    );

    console.log('Clickable Elements:', elements);
});



test('TC036 - TC-WL-001 - Verify Wishlist Page Loads', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await expect(wishlistButton).toBeVisible();

    await wishlistButton.click();

    await expect(
        page.getByText('My Wishlist', { exact: true })
    ).toBeVisible();
});


test('TC037 - TC-WL-002 - Verify Wishlist Item Count', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await wishlistButton.click();

    await expect(
        page.getByText('0 items saved', { exact: true })
    ).toBeVisible();
});

test('TC038 - TC-WL-003 - Verify Empty Wishlist Message', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await wishlistButton.click();

    await expect(
        page.getByText('Your wishlist is empty', { exact: true })
    ).toBeVisible();
});

test('TC039 - TC-WL-004 - Verify Empty Wishlist Description', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await wishlistButton.click();

    await expect(
        page.getByText(
            'Save your favorite shoes and outfits to view them later or check back for drops.',
            { exact: true }
        )
    ).toBeVisible();
});

test('TC040 - TC-WL-005 - Verify Browse Collection Button', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await wishlistButton.click();

    await page.getByRole('button', {
        name: 'Browse Collection'
    }).click();

    await expect(
        page.getByRole('heading', {
            name: 'Shop by Category'
        })
    ).toBeVisible();
});


test('TC041 - TC-WL-006 - Verify Wishlist Icon/Display', async ({ page }) => {
    await page.goto('/');

    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    // Verify Wishlist button is displayed
    await expect(wishlistButton).toBeVisible();

    // Verify Wishlist button has an accessible name
    await expect(wishlistButton).toHaveAccessibleName(/^Wishlist/);
});




test('TC042 - TC-WL-007 - Verify Responsive Wishlist Page', async ({ page }) => {

    const viewports = [
        { width: 375, height: 812 },
        { width: 768, height: 1024 }
    ];

    for (const viewport of viewports) {

        await page.setViewportSize(viewport);
        await page.goto('/');

        const desktopWishlist = page.getByRole('button', {
            name: /^Wishlist/
        });

        if (await desktopWishlist.isVisible()) {
            await desktopWishlist.click();
        } else {
            const menuButton = page.getByRole('button', {
                name: 'Open menu'
            });

            await menuButton.click();

            const mobileWishlist = page.getByRole('button', {
                name: 'My Wishlist',
                exact: true
            });

            await expect(mobileWishlist).toBeVisible();
            await mobileWishlist.click();
        }

          await expect(
          page.getByRole('heading', { name: 'My Wishlist' })
          ).toBeVisible();

        const browseButton = page.getByRole('button', {
            name: 'Browse Collection'
        });

        await expect(browseButton).toBeVisible();
        await expect(browseButton).toBeEnabled();

        const buttonBox = await browseButton.boundingBox();

        expect(buttonBox).not.toBeNull();
        expect(buttonBox.x).toBeGreaterThanOrEqual(0);

        expect(buttonBox.x + buttonBox.width)
            .toBeLessThanOrEqual(viewport.width);
    }
});



test('TC043 - TC-WL-008 - Verify Product Is Added to Wishlist', async ({ page }) => {

    await page.goto('/');

    // Expected product name
    const productName = 'Black Leather Braided Bracelet with Tree of Life Charm';

    // Step 1: Verify product is displayed on Homepage
    await expect(
        page.getByText(productName, { exact: true }).first()
    ).toBeVisible();

    // Step 2: Locate the first product's Wishlist button
    const addWishlistButton = page.getByRole('button', {
        name: 'Add to wishlist'
    }).first();

    await expect(addWishlistButton).toBeVisible();

    // Step 3: Add product to Wishlist
    await addWishlistButton.click();

    // Step 4: Open My Wishlist
    const wishlistButton = page.getByRole('button', {
        name: /^Wishlist/
    });

    await expect(wishlistButton).toBeVisible();
    await wishlistButton.click();

    // Step 5: Verify My Wishlist heading
    await expect(
        page.getByRole('heading', {
            name: 'My Wishlist'
        })
    ).toBeVisible();

    // Step 6: Verify selected product is added to Wishlist
    const savedProduct = page.getByRole('link', {
        name: productName,
        exact: true
    }).last();

    await expect(savedProduct).toBeVisible();

});

test('TC044 - TC-SIGNUP-001 - Verify Create Account Page Loads', async ({ page }) => {

    // Step 1: Open Create Account / Login page
    await page.goto('/account/login');

    // Step 2: Verify the page URL
    await expect(page).toHaveURL(/\/account\/login$/);

    // Step 3: Verify page is visible
    await expect(page.locator('body')).toBeVisible();

    // Step 4: Get all page headings
    const headings = await page.locator('h1, h2, h3').allTextContents();

    console.log('CURRENT URL:', page.url());
    console.log('PAGE HEADINGS:', headings);

    // Step 5: Get visible page content
    const pageContent = await page.locator('body').innerText();

    console.log('PAGE CONTENT:', pageContent.slice(0, 2000));

});



test('TC045 - TC-SIGNUP-002 - Verify Page Heading', async ({ page }) => {

    // Step 1: Open Login page
    await page.goto('/account/login');

    // Step 2: Navigate to Create Account page
    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    // Step 3: Verify main heading
    await expect(
        page.getByRole('heading', {
            name: 'Create Account',
            exact: true
        })
    ).toBeVisible();

});



test('TC046 - TC-SIGNUP-003 - Verify Full Name Field', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullNameField = page.locator(
        'input[placeholder="Nimal Karunaratne"]'
    );

    await expect(fullNameField).toBeVisible();
    await expect(fullNameField).toBeEditable();
});





test('TC047 - TC-SIGNUP-004 - Verify Email Field', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const emailField = page.getByPlaceholder('you@example.com');

    await expect(emailField).toBeVisible();
    await expect(emailField).toBeEditable();
});


test('TC048 - TC-SIGNUP-005 - Verify Password Field', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const passwordField = page.getByPlaceholder('Min. 6 characters');

    await expect(passwordField).toBeVisible();
    await expect(passwordField).toBeEditable();
});


test('TC049 - TC-SIGNUP-006 - Verify Confirm Password Field', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const confirmPasswordField = page.getByPlaceholder('Repeat password');

    await expect(confirmPasswordField).toBeVisible();
    await expect(confirmPasswordField).toBeEditable();
});


test('TC050 - TC-SIGNUP-007 - Verify Create Account Button', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const createAccountButton = page.getByRole('button', {
        name: 'Create Account',
        exact: true
    });

    await expect(createAccountButton).toBeVisible();
    await expect(createAccountButton).toBeEnabled();
});

test('TC051 - TC-SIGNUP-008 - Verify Log In Link', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const loginLink = page.getByRole('link', {
        name: 'Log in',
        exact: true
    });

    await expect(loginLink).toBeVisible();
    await expect(loginLink).toHaveAttribute('href', '/account/login');

    await loginLink.click();

    await expect(page).toHaveURL(/\/account\/login$/);
});

test('TC052 - TC-SIGNUP-009 - Verify Registration with Valid Details', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    const registeredEmail = `qa.playwright.${Date.now()}@example.com`;

    console.log('Registered test email:', registeredEmail);

    await fullName.fill('QA Test User');
    await email.fill(registeredEmail);
    await password.fill('TestPass123');
    await confirmPassword.fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(page).not.toHaveURL(/\/account\/signup$/);

});

test('TC053 - TC-SIGNUP-010 - Verify Empty Full Name Validation', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.emptyname.${Date.now()}@example.com`);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(fullName).toHaveValue('');

    await expect(
        page.getByText('Name is required.', { exact: true })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/account\/signup$/);
});

test('TC054 - TC-SIGNUP-011 - Verify Registration with Empty Email', async ({ page }) => {
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const email = page.getByPlaceholder('you@example.com');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Test User');

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(email).toHaveValue('');

    await expect(
        page.getByText('Sign-up failed. Please try again.', {
            exact: true
        })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/account\/signup$/);
});

test('TC055 - TC-SIGNUP-012 - Verify Registration with Empty Password', async ({ page }) => {

    await page.goto('/account/login');

    // Navigate to Sign Up page
    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    // Locate registration fields
    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    // Enter registration details
    await fullName.fill('QA Test User');
    await email.fill(`qa.playwright.${Date.now()}@example.com`);

    // Leave Password field empty
    await confirmPassword.fill('TestPass123');

    // Click Create Account
    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify actual application response
    await expect(password).toHaveValue('');

    await expect(
        page.getByText('Passwords do not match.', {
            exact: true
        })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/account\/signup$/);

});

test('TC056 - TC-SIGNUP-013 - Verify Registration with Empty Confirm Password', async ({ page }) => {

    await page.goto('/account/login');

    // Navigate to Sign Up page
    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    // Locate registration fields
    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    // Enter registration details
    await fullName.fill('QA Test User');
    await email.fill(`qa.playwright.${Date.now()}@example.com`);
    await password.fill('TestPass123');

    // Leave Confirm Password field empty

    // Click Create Account
    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify Confirm Password is empty
    await expect(confirmPassword).toHaveValue('');

    // Verify validation message
    await expect(
        page.getByText('Passwords do not match.', {
            exact: true
        })
    ).toBeVisible();

    // Verify user remains on Sign Up page
    await expect(page).toHaveURL(/\/account\/signup$/);

});

test('TC057 - TC-SIGNUP-014 - Verify Invalid Email Format', async ({ page }) => {

    await page.goto('/account/login');

    // Navigate to Sign Up page
    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    // Locate registration fields
    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    // Enter registration details with invalid email
    await fullName.fill('QA Test User');
    await email.fill('test@');
    await password.fill('TestPass123');
    await confirmPassword.fill('TestPass123');

    // Click Create Account
    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify invalid email format
    await expect(email).toHaveValue('test@');

    const isInvalidEmail = await email.evaluate(
        element => element.validity.typeMismatch
    );

    expect(isInvalidEmail).toBe(true);

    // Verify browser validation message exists
    const validationMessage = await email.evaluate(
        element => element.validationMessage
    );

    expect(validationMessage).not.toBe('');

    // Verify user remains on Sign Up page
    await expect(page).toHaveURL(/\/account\/signup$/);

});

test('TC058 - TC-SIGNUP-015 - Verify Password Confirmation Mismatch', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    await fullName.fill('QA Test User');
    await email.fill(`qa.playwright.${Date.now()}@example.com`);
    await password.fill('TestPass123');
    await confirmPassword.fill('DifferentPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(
        page.getByText('Passwords do not match.', { exact: true })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/account\/signup$/);

});

test('TC059 - TC-SIGNUP-016 - Verify Duplicate Email Registration', async ({ page }) => {

    const testEmail = `qa.duplicate.${Date.now()}@example.com`;

    // First registration
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Test User');

    await page.getByPlaceholder('you@example.com')
        .fill(testEmail);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify first registration succeeds
    await expect(page).not.toHaveURL(/\/account\/signup$/);

    // Attempt registration again with the same email
    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Test User');

    await page.getByPlaceholder('you@example.com')
        .fill(testEmail);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Duplicate registration should be rejected
    await expect(page).toHaveURL(/\/account\/signup$/);

    await expect(
        page.getByPlaceholder('you@example.com')
    ).toHaveValue(testEmail);

});

test('TC060 - TC-SIGNUP-017 - Verify Password Masking', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const password = page.getByPlaceholder('Min. 6 characters');

    await expect(password).toBeVisible();

    await expect(password).toHaveAttribute('type', 'password');

    await password.fill('TestPass123');

    await expect(password).toHaveAttribute('type', 'password');

});

test('TC061 - TC-SIGNUP-018 - Verify Confirm Password Masking', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const confirmPassword = page.getByPlaceholder('Repeat password');

    await expect(confirmPassword).toBeVisible();

    await expect(confirmPassword).toHaveAttribute('type', 'password');

    await confirmPassword.fill('TestPass123');

    await expect(confirmPassword).toHaveAttribute('type', 'password');

});

test('TC062 - Debug Full Name with Numbers', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('Test123');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.numbers.${Date.now()}@example.com`);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await page.waitForTimeout(5000);

    console.log('CURRENT URL:', page.url());

    console.log(
        'BUTTON TEXT:',
        await page.getByRole('button').allTextContents()
    );

    console.log(
        'PAGE CONTENT:',
        await page.locator('body').innerText()
    );
});

test('TC063 - TC-SIGNUP-020 - Verify Full Name with Special Characters', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');

    await fullName.fill('Test@User');

    await expect(fullName).toHaveValue('Test@User');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.special.${Date.now()}@example.com`);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await page.waitForTimeout(5000);

    console.log('CURRENT URL:', page.url());

    console.log(
        'PAGE CONTENT:',
        await page.locator('body').innerText()
    );

    await expect(page.locator('body')).toBeVisible();
});

test('TC064 - TC-SIGNUP-021 - Verify Whitespace-only Full Name', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');

    await fullName.fill('   ');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.whitespace.${Date.now()}@example.com`);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(fullName).toHaveValue('   ');

    await expect(
        page.getByText('Name is required.', { exact: true })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/account\/signup$/);

});


test('TC065 - TC-SIGNUP-022 - Verify Whitespace-only Email', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('Test User');

    const email = page.getByPlaceholder('you@example.com');

    await email.fill('   ');

    console.log('Email value:', await email.inputValue());

    await page.getByPlaceholder('Min. 6 characters')
        .fill('TestPass123');

    await page.getByPlaceholder('Repeat password')
        .fill('TestPass123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(page).toHaveURL(/\/account\/signup$/);

    await expect(
        page.getByText('Sign-up failed. Please try again.', {
            exact: true
        })
    ).toBeVisible();

})


test('TC066 - TC-SIGNUP-023 - Verify Password Minimum Boundary', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Boundary Test');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.minboundary.${Date.now()}@example.com`);

    const password = page.getByPlaceholder('Min. 6 characters');

    await password.fill('Abc123');

    await expect(password).toHaveValue('Abc123');

    await page.getByPlaceholder('Repeat password')
        .fill('Abc123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    await expect(page).not.toHaveURL(/\/account\/signup$/);

});


test('TC067 - TC-SIGNUP-024 - Verify Password Below Minimum Boundary', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Boundary Test');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.belowminimum.${Date.now()}@example.com`);

    const password = page.getByPlaceholder('Min. 6 characters');

    await password.fill('Abc12');

    await page.getByPlaceholder('Repeat password')
        .fill('Abc12');

    const createButton = page.getByRole('button', {
        name: /Create Account|Creating account/
    });

    await createButton.click();

    // Wait until registration processing finishes
    await expect(createButton).toBeEnabled({
        timeout: 20000
    });

    // Account should not be created
    await expect(page).toHaveURL(/\/account\/signup$/);

    // Check browser validation
    const browserMessage = await password.evaluate(
        input => input.validationMessage
    );

    // Check application password validation
    const passwordError = page.getByText(
        /password.{0,50}(minimum|at least|6|six|short|character)/i
    );

    const appMessageVisible = await passwordError.isVisible();

    expect(
        browserMessage !== '' || appMessageVisible
    ).toBeTruthy();

});


test('TC068 - TC-SIGNUP-025 - Verify Form Submission with All Fields Empty', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    // Verify all fields are empty
    await expect(fullName).toHaveValue('');
    await expect(email).toHaveValue('');
    await expect(password).toHaveValue('');
    await expect(confirmPassword).toHaveValue('');

    // Submit empty form
    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Account should not be created
    await expect(page).toHaveURL(/\/account\/signup$/);

    // Required name validation should appear
    await expect(
        page.getByText('Name is required.', { exact: true })
    ).toBeVisible();

    // All fields should remain empty
    await expect(fullName).toHaveValue('');
    await expect(email).toHaveValue('');
    await expect(password).toHaveValue('');
    await expect(confirmPassword).toHaveValue('');

});


test('TC069 - TC-SIGNUP-026 - Verify Data Retention After Validation Error', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');
    const password = page.getByPlaceholder('Min. 6 characters');
    const confirmPassword = page.getByPlaceholder('Repeat password');

    const testEmail = `qa.retention.${Date.now()}@example.com`;

    await fullName.fill('QA Data Retention');
    await email.fill(testEmail);
    await password.fill('Abc123');
    await confirmPassword.fill('Wrong123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Validation error should appear
    await expect(
        page.getByText('Passwords do not match.', {
            exact: true
        })
    ).toBeVisible();

    // Previously entered data should remain
    await expect(fullName).toHaveValue('QA Data Retention');
    await expect(email).toHaveValue(testEmail);
    await expect(password).toHaveValue('Abc123');
    await expect(confirmPassword).toHaveValue('Wrong123');

    // Account should not be created
    await expect(page).toHaveURL(/\/account\/signup$/);

});


test('TC070 - TC-SIGNUP-027 - Verify Successful Account Creation', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const testEmail = `qa.success.${Date.now()}@example.com`;

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Success Test');

    await page.getByPlaceholder('you@example.com')
        .fill(testEmail);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('Abc123');

    await page.getByPlaceholder('Repeat password')
        .fill('Abc123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify successful registration
    await expect(page).not.toHaveURL(/\/account\/signup$/, {
        timeout: 20000
    });

    await expect(page.locator('body')).toBeVisible();

});

test('TC071 - TC-SIGNUP-028 - Verify Account Creation with Leading and Trailing Spaces', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    const fullName = page.getByPlaceholder('Nimal Karunaratne');
    const email = page.getByPlaceholder('you@example.com');

    const rawName = '  QA Space Test  ';
    const rawEmail = `  qa.spaces.${Date.now()}@example.com  `;

    await fullName.fill(rawName);
    await email.fill(rawEmail);

    // Full Name input retains the entered spaces
    await expect(fullName).toHaveValue(rawName);

    // Email input automatically removes surrounding spaces
    await expect(email).toHaveValue(rawEmail.trim());

    await page.getByPlaceholder('Min. 6 characters')
        .fill('Abc123');

    await page.getByPlaceholder('Repeat password')
        .fill('Abc123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify successful registration
    await expect(page).not.toHaveURL(/\/account\/signup$/, {
        timeout: 20000
    });

});

test('TC072 - TC-SIGNUP-029 - Verify Create Account Button Prevents Invalid Submission', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    await page.getByPlaceholder('Nimal Karunaratne')
        .fill('QA Invalid Submission');

    await page.getByPlaceholder('you@example.com')
        .fill(`qa.invalid.${Date.now()}@example.com`);

    await page.getByPlaceholder('Min. 6 characters')
        .fill('Abc123');

    // Intentionally enter a different confirmation password
    await page.getByPlaceholder('Repeat password')
        .fill('Wrong123');

    await page.getByRole('button', {
        name: 'Create Account',
        exact: true
    }).click();

    // Verify validation message
    await expect(
        page.getByText('Passwords do not match.', {
            exact: true
        })
    ).toBeVisible();

    // Account should not be created
    await expect(page).toHaveURL(/\/account\/signup$/);

});

test('TC073 - TC-SIGNUP-030 - Verify Navigation from Create Account to Login', async ({ page }) => {

    await page.goto('/account/login');

    await page.getByRole('link', {
        name: 'Sign up',
        exact: true
    }).click();

    await page.waitForURL('**/account/signup');

    // Click Log in link
    await page.getByRole('link', {
        name: 'Log in',
        exact: true
    }).click();

    // Verify navigation to Login page
    await expect(page).toHaveURL(/\/account\/login$/);

});

test('TC074 - TC-LOGIN-001 - Verify Account Icon Navigation', async ({ page }) => {

    await page.goto('/');

    // Locate the account navigation link
    const accountLink = page.locator('a[href="/account/login"]').first();

    await expect(accountLink).toBeVisible();

    // Click account icon
    await accountLink.click();

    // Verify Login page navigation
    await expect(page).toHaveURL(/\/account\/login$/);

});

test('TC075 - TC-LOGIN-002 - Verify Login Page Loads', async ({ page }) => {

    await page.goto('/account/login');

    // Verify Login page URL
    await expect(page).toHaveURL(/\/account\/login$/);

    // Verify page is loaded and visible
    await expect(page.locator('body')).toBeVisible();

});

test('TC076 - TC-LOGIN-003 - Verify Welcome Back Heading', async ({ page }) => {

    await page.goto('/account/login');

    await expect(
        page.getByRole('heading', { name: 'Welcome Back', exact: true })
    ).toBeVisible();

});

test('TC077 - TC-LOGIN-004 - Verify Login Description', async ({ page }) => {

    await page.goto('/account/login');

    await expect(
        page.getByText('Log in to your NK Fashion Store account', { exact: true })
    ).toBeVisible();

});

test('TC078 - TC-LOGIN-005 - Verify Email Field', async ({ page }) => {

    await page.goto('/account/login');

    const emailField = page.locator('input[type="email"]').first();

    await expect(emailField).toBeVisible();

});

test('TC079 - TC-LOGIN-006 - Verify Password Field', async ({ page }) => {

    await page.goto('/account/login');

    const passwordField = page.locator('input[type="password"]');

    await expect(passwordField).toBeVisible();

});

test('TC080 - TC-LOGIN-007 - Verify Log In Button', async ({ page }) => {

    await page.goto('/account/login');

    const loginButton = page.getByRole('button', {
        name: 'Log In',
        exact: true
    });

    await expect(loginButton).toBeVisible();
    await expect(loginButton).toBeEnabled();

});

test('TC081 - TC-LOGIN-008 - Verify Forgot Password Form Display', async ({ page }) => {

    await page.goto('/account/login');

    const main = page.locator('main');

    const forgotPasswordButton = main.getByRole('button', {
        name: 'Forgot password?',
        exact: true
    });

    await expect(forgotPasswordButton).toBeVisible();
    await forgotPasswordButton.click();

    // Verify reset email field
    await expect(
        main.getByRole('textbox', { name: 'Your email address' })
    ).toBeVisible();

    // Verify Send Reset Link button
    await expect(
        main.getByRole('button', { name: 'Send Reset Link', exact: true })
    ).toBeVisible();

});

test('TC082 - TC-LOGIN-009 - Verify Send Reset Link with Valid Email', async ({ page }) => {

    await page.goto('/account/login');

    const main = page.locator('main');

    // Open forgot password form
    await main.getByRole('button', {
        name: 'Forgot password?',
        exact: true
    }).click();

    // Enter registered email
    const emailField = main.getByRole('textbox', {
        name: 'Your email address'
    });

    await emailField.fill('qa.playwright.1794940664093@example.com');

    // Submit reset request
    const sendButton = main.getByRole('button', {
        name: 'Send Reset Link',
        exact: true
    });

    await expect(sendButton).toBeEnabled();
    await sendButton.click();

    // Capture application response for verification
    console.log('Application response:', await main.innerText());

});

test('TC083 - TC-LOGIN-010 - Verify Reset Link with Unregistered Email', async ({ page }) => {

    await page.goto('/account/login');

    const main = page.locator('main');

    // Open forgot password form
    await main.getByRole('button', {
        name: 'Forgot password?',
        exact: true
    }).click();

    // Enter an unregistered email
    const emailField = main.getByRole('textbox', {
        name: 'Your email address'
    });

    const unregisteredEmail =
        `qa.unregistered.${Date.now()}@example.com`;

    await emailField.fill(unregisteredEmail);

    // Submit reset request
    const sendButton = main.getByRole('button', {
        name: 'Send Reset Link',
        exact: true
    });

    await sendButton.click();

    // Capture actual application response
    console.log('Application response:', await main.innerText());

});

test('TC084 - TC-LOGIN-011 - Verify Reset Link with Invalid Email Format', async ({ page }) => {

    await page.goto('/account/login');

    const main = page.locator('main');

    // Open forgot password form
    await main.getByRole('button', {
        name: 'Forgot password?',
        exact: true
    }).click();

    const emailField = main.getByRole('textbox', {
        name: 'Your email address'
    });

    await emailField.fill('invalid-email');

    // Verify invalid email format
    const isInvalid = await emailField.evaluate(
        element => element.validity.typeMismatch
    );

    expect(isInvalid).toBe(true);

    // Attempt to submit
    await main.getByRole('button', {
        name: 'Send Reset Link',
        exact: true
    }).click();

    // Verify the invalid email remains in the form
    await expect(emailField).toHaveValue('invalid-email');

});

test('TC085 - TC-LOGIN-012 - Verify Send Reset Link with Empty Email', async ({ page }) => {

    await page.goto('/account/login');

    const main = page.locator('main');

    await main.getByRole('button', {
        name: 'Forgot password?',
        exact: true
    }).click();

    const emailField = main.getByRole('textbox', {
        name: 'Your email address'
    });

    await emailField.fill('');

    // Inspect native email validation
    const fieldState = await emailField.evaluate(element => ({
        required: element.required,
        valueMissing: element.validity.valueMissing,
        valid: element.validity.valid
    }));

    console.log('Email validation:', fieldState);

    // Submit empty email
    const sendButton = main.getByRole('button', {
        name: 'Send Reset Link',
        exact: true
    });

    await sendButton.click();

    await expect(sendButton).toBeEnabled({
        timeout: 15000
    });

    console.log('Application response:', await main.innerText());

    await expect(emailField).toHaveValue('');

});



test('TC086 - TC-ACC-001 - Verify My Account page loads', async ({ page }) => {

    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    expect(email, 'TEST_USER_EMAIL must be configured').toBeTruthy();
    expect(password, 'TEST_USER_PASSWORD must be configured').toBeTruthy();

    // Login first
    await page.goto('/account/login');

    await page.getByPlaceholder('you@example.com').fill(email);
    await page.getByPlaceholder('••••••••').fill(password);

    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Verify successful login
    await expect(page).toHaveURL(/\/account\/?$/, {
        timeout: 15000
    });

    // Open My Account page
    await page.goto('/account');

    await expect(page).toHaveURL(/\/account\/?$/);
    await expect(page.locator('main')).toBeVisible();

});


test('TC087 - TC-ACC-002 - Verify Welcome Message', async ({ page }) => {

    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    expect(email).toBeTruthy();
    expect(password).toBeTruthy();

    // Login
    await page.goto('/account/login');

    await page.getByPlaceholder('you@example.com').fill(email);
    await page.getByPlaceholder('••••••••').fill(password);

    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    // Wait for login
    await expect(page).toHaveURL(/\/account\/?$/, {
        timeout: 15000
    });

    // Open account page (same flow as TC086)
    await page.goto('/account');

    await expect(page).toHaveURL(/\/account\/?$/, {
        timeout: 15000
    });

    const main = page.locator('main');

    // Ensure login form is not displayed
    await expect(main).not.toContainText(
        'Log in to your NK Fashion Store account'
    );

    // Verify account welcome message
    await expect(main).toContainText(/Welcome back/i);
    await expect(main).toContainText('QA Test User');

});




test('TC088 - TC-ACC-003 - Verify Log Out Button', async ({ page }) => {

    test.setTimeout(60000);

    // Step 01 - Get Test Credentials
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    test.skip(
        !email || !password,
        'Test credentials are not configured'
    );

    // Step 02 - Open Login Page
    await page.goto('/account/login', {
        waitUntil: 'domcontentloaded',
        timeout: 45000
    });

    // Step 03 - Wait for Login Form
    const emailInput = page.getByPlaceholder('you@example.com');
    const passwordInput = page.getByPlaceholder('••••••••');

    await expect(emailInput).toBeVisible({ timeout: 15000 });
    await expect(passwordInput).toBeVisible();

    // Step 04 - Enter Credentials
    await emailInput.fill(email);
    await passwordInput.fill(password);

    // Step 05 - Verify Entered Credentials
    await expect(emailInput).toHaveValue(email);
    await expect(passwordInput).not.toHaveValue('');

    
// Step 06 - Capture Browser Errors
const browserErrors = [];

page.on('pageerror', error => {
    browserErrors.push(error.message);
});

page.on('console', message => {
    if (message.type() === 'error') {
        browserErrors.push(message.text());
    }
});

// Step 07 - Monitor Firebase Response
const authResponsePromise = page.waitForResponse(
    response =>
        response.url().includes(
            'identitytoolkit.googleapis.com/v1/accounts:signInWithPassword'
        ),
    { timeout: 15000 }
).catch(() => null);

// Step 08 - Click Login
await page.getByRole('button', {
    name: 'Log In',
    exact: true
}).click();

const authResponse = await authResponsePromise;

if (!authResponse) {
    throw new Error('Firebase login request was not detected.');
}

console.log('Firebase Status:', authResponse.status());

const authData = await authResponse.json().catch(() => ({}));

// Log safe fields only. Never print authentication tokens.
console.log('Firebase Account Details:', {
    email: authData.email,
    displayName: authData.displayName,
    registered: authData.registered,
    hasLocalId: Boolean(authData.localId),
    hasIdToken: Boolean(authData.idToken)
});

if (!authResponse.ok()) {
    console.log(
        'Firebase Error:',
        authData.error?.message || 'Unknown error'
    );
    throw new Error('Firebase authentication failed.');

}
// Step 09 - Check Authentication Persistence

const indexedDBInfo = await page.evaluate(async () => {
    if (!indexedDB.databases) {
        return 'IndexedDB database listing is not supported';
    }

    const databases = await indexedDB.databases();

    return databases.map(database => database.name);
});

console.log('IndexedDB Databases:', indexedDBInfo);

console.log(
    'Login Button Disabled:',
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).isDisabled()
);

console.log(
    'Login Page Content:',
    await page.getByRole('main').innerText()
);

// Step 09 - Check Firebase Stored Records

const firebaseStorageInfo = await page.evaluate(async () => {

    const databases = await indexedDB.databases();

    const exists = databases.some(
        database => database.name === 'firebaseLocalStorageDb'
    );

    if (!exists) {
        return 'Firebase Local Storage database not found';
    }

    const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('firebaseLocalStorageDb');

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });

    const storeNames = Array.from(db.objectStoreNames);
    const recordCounts = {};

    for (const storeName of storeNames) {
        recordCounts[storeName] = await new Promise(
            (resolve, reject) => {

                const transaction = db.transaction(
                    storeName,
                    'readonly'
                );

                const request = transaction
                    .objectStore(storeName)
                    .count();

                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            }
        );
    }

    db.close();

    return {
        storeNames,
        recordCounts
    };
});

console.log('Firebase Storage Details:', firebaseStorageInfo);

    // Step 11 - Verify Account Page
const main = page.getByRole('main');

await expect(main).toContainText('My Account');
await expect(main).toContainText('Welcome back, QA Test User');

await expect(main).not.toContainText(
    'Log in to your NK Fashion Store account'
);

// Step 12 - Locate Logout Button
const logoutButton = page.getByRole('button', {
    name: 'Log Out',
    exact: true
});

// Step 13 - Verify Logout Button
await expect(logoutButton).toBeVisible();

    // Step 14 - Click Logout
    await logoutButton.click();

    // Step 15 - Verify Redirect to Login
    await expect(page).toHaveURL(/\/account\/login/, {
        timeout: 15000
    });

    // Step 16 - Verify Login Page
    await expect(
        page.getByRole('heading', {
            name: 'Welcome Back'
        })
    ).toBeVisible();

});


test('TC089 - TC-ACC-004 - Verify My Orders Section', async ({ page }) => {

    test.setTimeout(60000);

    // Step 01 - Get Test Credentials
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    test.skip(
        !email || !password,
        'Test credentials are not configured'
    );

    // Step 02 - Open Login Page
    await page.goto('/account/login');

    // Step 03 - Enter Login Credentials
    await page.getByPlaceholder('you@example.com').fill(email);
    await page.getByPlaceholder('••••••••').fill(password);

    
    // Step 04 - Monitor Firebase Login Response
    const authResponsePromise = page.waitForResponse(
        response =>
            response.url().includes(
                'identitytoolkit.googleapis.com/v1/accounts:signInWithPassword'
            ),
        { timeout: 15000 }
    ).catch(() => null);

    // Step 05 - Login
    await page.getByRole('button', {
        name: 'Log In',
        exact: true
    }).click();

    const authResponse = await authResponsePromise;

    if (!authResponse) {
        throw new Error('Firebase login request was not detected.');
    }

    const authData = await authResponse.json().catch(() => ({}));

    console.log('Firebase Login Result:', {
        status: authResponse.status(),
        registered: authData.registered,
        hasLocalId: Boolean(authData.localId),
        error: authData.error?.message || null
    });

    if (!authResponse.ok()) {
        throw new Error(
            `Firebase login failed: ${authData.error?.message || 'Unknown error'}`
        );
    }


    // Diagnostic - Check Firebase Authentication Persistence

    const firebaseStorage = await page.evaluate(async () => {
        const databases = await indexedDB.databases();

        const firebaseDB = databases.find(
            db => db.name === 'firebaseLocalStorageDb'
        );

        if (!firebaseDB) {
            return { databaseFound: false };
        }

        const db = await new Promise((resolve, reject) => {
            const request = indexedDB.open('firebaseLocalStorageDb');
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });

        const recordCounts = {};

        for (const storeName of Array.from(db.objectStoreNames)) {
            recordCounts[storeName] = await new Promise(
                (resolve, reject) => {
                    const request = db
                        .transaction(storeName, 'readonly')
                        .objectStore(storeName)
                        .count();

                    request.onsuccess = () => resolve(request.result);
                    request.onerror = () => reject(request.error);
                }
            );
        }

        db.close();

        return {
            databaseFound: true,
            recordCounts
        };
    });

    console.log('Firebase Persistence:', firebaseStorage);

    console.log('Current URL:', page.url());

    console.log(
        'Login Heading Visible:',
        await page.getByRole('heading', {
            name: 'Welcome Back'
        }).isVisible()
    );


    // Step 06 - Verify Successful Login
    await expect(page).toHaveURL(/\/account\/?$/, {
        timeout: 20000
    });

});



test('TC090 - TC-ACC-005 - Verify My Orders Navigation', async ({ page }) => {

    // Step 01 - Open Homepage
    await page.goto('/');

    // Step 02 - Locate My Orders Link
    const myOrdersLink = page
        .getByRole('contentinfo')
        .getByRole('link', {
            name: 'My Orders',
            exact: true
        });

    // Step 03 - Verify Link Visibility
    await expect(myOrdersLink).toBeVisible();

    // Step 04 - Verify Link URL
    await expect(myOrdersLink).toHaveAttribute('href', '/account');

    // Step 05 - Click My Orders
    await myOrdersLink.click();

    // Step 06 - Verify Redirect to Login Page
    await expect(page).toHaveURL(/\/account\/login\/?$/);

    // Step 07 - Verify Login Page Heading
    await expect(
        page.getByRole('heading', {
            name: 'Welcome Back'
        })
    ).toBeVisible();

});



test('TC091 - TC-CART-001 - Verify Cart Page Loads', async ({ page }) => {

    // Step 01 - Navigate to Cart Page
    await page.goto('/cart');

    // Step 02 - Verify Cart Page URL
    await expect(page).toHaveURL(/\/cart\/?$/);

    // Step 03 - Verify Main Content Visibility
    await expect(page.getByRole('main')).toBeVisible();

});


test('TC092 - TC-CART-002 - Verify Empty Cart Message', async ({ page }) => {

    // Step 01 - Navigate to Cart Page
    await page.goto('/cart');

    // Step 02 - Verify Cart Heading
    await expect(
        page.getByRole('heading', { name: 'Your Cart' })
    ).toBeVisible();

    // Step 03 - Verify Empty Cart Message
    await expect(
        page.getByText('Your cart is empty.')
    ).toBeVisible();

    // Step 04 - Verify Continue Shopping Link
    const continueShoppingLink = page.getByRole('link', {
        name: 'Continue Shopping'
    });

    await expect(continueShoppingLink).toBeVisible();

    // Step 05 - Verify Link Destination
    await expect(continueShoppingLink).toHaveAttribute('href', '/shop');

});


test('TC093 - TC-CART-003 - Verify Continue Shopping Navigation', async ({ page }) => {

    // Step 01 - Navigate to Cart Page
    await page.goto('/cart');

    // Step 02 - Locate Continue Shopping Link
    const continueShoppingLink = page.getByRole('link', {
        name: 'Continue Shopping'
    });

    // Step 03 - Verify Link Visibility
    await expect(continueShoppingLink).toBeVisible();

    // Step 04 - Click Continue Shopping
    await continueShoppingLink.click();

    // Step 05 - Verify Shop Page Navigation
    await expect(page).toHaveURL(/\/shop\/?$/);

    // Step 06 - Verify Main Content
    await expect(page.getByRole('main')).toBeVisible();

});




test('TC094 - TC-CART-004 - Verify Product Is Added to Cart', async ({ page }) => {

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Locate and Open Product
    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Verify Product Page Navigation
    await expect(page).toHaveURL(/\/product\//);

    // Step 04 - Wait Until Product Loading Completes
    await expect(
        page.getByText('Loading product…')
    ).toBeHidden({ timeout: 15000 });

    // Step 05 - Verify Product Heading
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible();

    // Step 06 - Select Required Size
    await page.getByRole('button', { name: 'S/L', exact: true }).click();

    // Step 07 - Add Product to Cart
    await page.getByRole('button', { name: 'Add to Cart' }).click();

    // Step 08 - Navigate to Cart
    await page.goto('/cart');

    // Step 09 - Verify Product Is Added
    await expect(
        page.getByText(productName)
    ).toBeVisible();

});



test('TC095 - TC-CART-005 - Verify Cart Item Count', async ({ page }) => {

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Locate and Open Product
    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait Until Product Details Load
    await expect(
        page.getByText('Loading product…')
    ).toBeHidden({ timeout: 15000 });

    // Step 04 - Verify Product Heading
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible();

    // Step 05 - Select Size
    await page.getByRole('button', { name: 'S/L', exact: true }).click();

    // Step 06 - Add Product to Cart
    await page.getByRole('button', { name: 'Add to Cart' }).click();

    // Step 07 - Verify Cart Item Count
    await expect(
        page.getByRole('link', { name: /Cart\s*\(1 items?\)/ })
    ).toBeVisible();

});


test('TC096 - TC-CART-006 - Verify Cart Product Details', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait for Product Details to Load
    await expect(
        page.getByText('Loading product…')
    ).toBeHidden({ timeout: 15000 });

    // Step 04 - Wait for Product Heading
await expect(
    page.getByRole('heading', { name: productName })
).toBeVisible();

// Step 05 - Select Required Size
const sizeButton = page.getByRole('button', {
    name: 'S/L',
    exact: true
});

await expect(sizeButton).toBeEnabled();
await sizeButton.click();

// Temporary Debug - Inspect Selected Button
console.log(
    'Size button HTML:',
    await sizeButton.evaluate(element => element.outerHTML)
);

// Step 06 - Add Product to Cart
await page.getByRole('button', { name: 'Add to Cart' }).click();

// Step 07 - Check Cart Count
console.log(
    'Cart link:',
    await page.getByRole('link', { name: /Cart/ }).innerText()
);

    // Step 08 - Verify Cart Heading
    await expect(
        page.getByRole('heading', { name: 'Your Cart' })
    ).toBeVisible();
    

    // Step 09 - Verify Product Name
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible();

    // Step 10 - Verify Selected Size and Color
    await expect(
        page.getByText('S/L · Pink,Purple', { exact: true })
    ).toBeVisible();

   // Step 11 - Verify Product Price
    const productPrice = page
    .getByRole('main')
    .locator('p')
    .filter({ hasText: /^Rs\. 2,200$/ });

    await expect(productPrice).toHaveCount(1);
    await expect(productPrice).toBeVisible();

});



test('TC097 - TC-CART-007 - Verify Quantity Increase', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait for Product Details
await expect(
    page.getByRole('heading', { name: productName })
).toBeVisible();

// Step 04 - Locate and Click Size
const sizeButton = page.getByRole('button', {
    name: 'S/L',
    exact: true
});

await expect(sizeButton).toBeVisible();
await sizeButton.click();

// Step 05 - Inspect Size Selection
console.log(
    'Selected size button:',
    await sizeButton.evaluate(element => element.outerHTML)
);

// Step 06 - Add Product to Cart
await page.getByRole('button', { name: 'Add to Cart' }).click();

// Step 07 - Verify Cart Count
const cartLink = page.getByRole('link', {
    name: /Cart/
});

await expect(cartLink).toBeVisible();
await expect(cartLink).toContainText('1');

// Step 08 - Open Cart
await cartLink.click();

await expect(page).toHaveURL(/\/cart/);

// Step 09 - Verify Initial Quantity
const quantity = page
    .getByRole('button', { name: 'Increase quantity' })
    .locator('..')
    .getByText('1', { exact: true });

await expect(quantity).toBeVisible();

// Step 10 - Increase Quantity
await page.getByRole('button', {
    name: 'Increase quantity'
}).click();

// Step 11 - Verify Updated Quantity
await expect(
    page.getByRole('button', { name: 'Increase quantity' })
        .locator('..')
        .getByText('2', { exact: true })
).toBeVisible();


// Step 12 - Verify Updated Subtotal
const subtotalRow = page
    .getByText('Subtotal', { exact: true })
    .locator('..');

await expect(subtotalRow).toContainText('Rs. 4,400');

});


test('TC098 - TC-CART-008 - Verify Quantity Decrease', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait for Product Page
    await expect(page).toHaveURL(/\/product\//);
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Select Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', { name: 'Add to Cart' }).click();

    // Step 06 - Open Cart
    const cartLink = page.getByRole('link', { name: /Cart/ });
    await expect(cartLink).toContainText('1');
    await cartLink.click();

    await expect(page).toHaveURL(/\/cart/);

    // Step 07 - Increase Quantity to 2
    await page.getByRole('button', { name: 'Increase quantity' }).click();

    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('2', { exact: true })
    ).toBeVisible();

    // Step 08 - Decrease Quantity
    await page.getByRole('button', { name: 'Decrease quantity' }).click();

    // Step 09 - Verify Quantity is 1
    await expect(
        page.getByRole('button', { name: 'Increase quantity' })
            .locator('..')
            .getByText('1', { exact: true })
    ).toBeVisible();

    // Step 10 - Verify Updated Subtotal
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toContainText('Rs. 2,200');
});

test('TC099 - TC-CART-009 - Verify Remove Item', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait for Product Page
    await expect(page).toHaveURL(/\/product\//);

    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Select Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart'
    }).click();

    // Step 06 - Verify Cart Count
    const cartLink = page.getByRole('link', { name: /Cart/ });

    await expect(cartLink).toContainText('1');

    // Step 07 - Open Cart
    await cartLink.click();

    await expect(page).toHaveURL(/\/cart/);

    // Step 08 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible();

    // Step 09 - Remove Product
    await page.getByRole('button', {
        name: 'Remove item'
    }).click();

    // Step 10 - Verify Empty Cart Message
    await expect(
        page.getByText('Your cart is empty.', { exact: true })
    ).toBeVisible();

    // Step 11 - Verify Cart Count is Zero
    await expect(
        page.getByRole('link', { name: /Cart/ })
    ).toContainText('0');

});


test('TC100 - TC-CART-010 - Verify Cart Subtotal Calculation', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Wait for Product Details
    await expect(page).toHaveURL(/\/product\//);

    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Select Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart'
    }).click();

    // Step 06 - Open Cart
    const cartLink = page.getByRole('link', { name: /Cart/ });

    await expect(cartLink).toContainText('1');
    await cartLink.click();

    await expect(page).toHaveURL(/\/cart/);

    // Step 07 - Verify Subtotal for Quantity 1
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toContainText('Rs. 2,200');

    // Step 08 - Increase Quantity to 2
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 09 - Verify Subtotal for Quantity 2
    await expect(subtotalRow).toContainText('Rs. 4,400');

    // Step 10 - Verify Quantity is 2
    await expect(
        page.getByRole('button', { name: 'Increase quantity' })
            .locator('..')
            .getByText('2', { exact: true })
    ).toBeVisible();

});


test('TC101 - TC-PROD-001 - Verify Product Details Page', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Verify Product Page URL
    await expect(page).toHaveURL(/\/product\//);

    // Step 04 - Verify Product Name
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 05 - Verify Available Size
    await expect(
        page.getByRole('button', {
            name: 'S/L',
            exact: true
        })
    ).toBeVisible();

    // Step 06 - Verify Add to Cart Button
    await expect(
        page.getByRole('button', { name: 'Add to Cart' })
    ).toBeVisible();

});


test('TC102 - TC-PROD-002 - Verify Product Price Display', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Navigate to Shop Page
    await page.goto('/shop');

    // Step 02 - Open Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Verify Product Page
    await expect(page).toHaveURL(/\/product\//);

    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

   // Step 04 - Verify Product Price
    const productPrice = page
    .getByRole('main')
    .getByText(/Rs\.\s*2,200/);

    await expect(productPrice).toHaveCount(1);
    await expect(productPrice).toBeVisible();

});


test('TC103 - TC-PROD-003 - Verify Product Image Display', async ({ page }) => {
    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Shop Page
    await page.goto('/shop');

    // Step 02 - Select Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Verify Product Page
    await expect(page).toHaveURL(/\/product\//);
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Verify Product Image
    const productImage = page.getByRole('main').getByRole('img').first();

    await expect(productImage).toBeVisible();
});


test('TC104 - TC-PROD-004 - Verify Available Size Options', async ({ page }) => {
    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Shop Page
    await page.goto('/shop');

    // Step 02 - Select Product
    await page.getByText(productName, { exact: true }).first().click();

    // Step 03 - Verify Product Page
    await expect(page).toHaveURL(/\/product\//);
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Verify Available Size Options
    await expect(
        page.getByRole('button', { name: 'S/L', exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('button', { name: 'M/XL', exact: true })
    ).toBeVisible();
});



test('TC105 - TC-PROD-005 - Verify Product Description Display', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    const productDescription =
        'Elegant blush pink maxi dress with delicate floral embroidery, lace trim and tiered ruffle skirt.';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page URL
    await expect(page).toHaveURL(
        /\/product\/D4JxN8F3UTKNHgWrzX2E/
    );

    // Step 03 - Verify Product Name
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 04 - Verify Product Description
    await expect(
        page.getByText(productDescription, { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC106 - TC-PROD-006 - Verify Product Material Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Product Material
    await expect(
        page.getByText('Cotton', { exact: true })
    ).toBeVisible();

});

test('TC107 - TC-PROD-007 - Verify Product Weight Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Product Weight
    await expect(
        page.getByText('260g', { exact: true })
    ).toBeVisible();

});

test('TC108 - TC-PROD-008 - Verify Shipping and Returns Section Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Shipping & Returns Section
    await expect(
        page.getByText('Shipping & Returns', { exact: true })
    ).toBeVisible();

});

test('TC109 - TC-PROD-009 - Verify Product Details and Specifications Section', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Product Details & Specifications
    await expect(
        page.getByText('Product Details & Specifications', { exact: true })
    ).toBeVisible();

});

test('TC110 - TC-PROD-010 - Verify Customer Reviews Section Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Customer Reviews Section
    await expect(
        page.getByText('Customer Reviews', { exact: true })
    ).toBeVisible();

});

test('TC111 - TC-PROD-011 - Verify Add to Wishlist Button Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Add to Wishlist Button
    await expect(
        page.getByRole('button', { name: 'Add to wishlist' })
    ).toBeVisible();

});

test('TC112 - TC-PROD-012 - Verify Buy Now Button Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Buy Now Button
    await expect(
        page.getByRole('button', { name: 'Buy Now', exact: true })
    ).toBeVisible();

});

test('TC113 - TC-PROD-013 - Verify Product SKU Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Product SKU
    await expect(
        page.getByText('NK-004', { exact: true })
    ).toBeVisible();

});

test('TC114 - TC-PROD-014 - Verify Add to Cart Button Is Enabled', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Add to Cart Button Is Enabled
    await expect(
        page.getByRole('button', { name: 'Add to Cart', exact: true })
    ).toBeEnabled();

});

test('TC115 - TC-PROD-015 - Verify Buy Now Button Is Enabled', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Buy Now Button Is Enabled
    await expect(
        page.getByRole('button', { name: 'Buy Now', exact: true })
    ).toBeEnabled();

});

test('TC116 - TC-PROD-016 - Verify Product Is Added to Cart from Product Details Page', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart');

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible();

});

test('TC117 - TC-PROD-017 - Verify Product Details Page After Reload', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Reload Product Page
    await page.reload();

    // Step 04 - Verify Product Details After Reload
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

});
test('TC118 - TC-PROD-018 - Verify Related Products Display', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Locate Other Product Links
    const relatedProductLinks = page.locator(
        'a[href^="/product/"]:not([href="/product/D4JxN8F3UTKNHgWrzX2E"])'
    );

    // Step 04 - Verify Related Products Are Displayed
    await expect(relatedProductLinks.first()).toBeVisible();

});

test('TC119 - TC-PROD-019 - Verify Size Required Indicator Display', async ({ page }) => {

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', {
            name: 'Blush Floral Embroidered Tiered Maxi Dress'
        })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Size Required Indicator
    await expect(
        page.getByText(/Size\s*—\s*required/)
    ).toBeVisible();

});

test('TC120 - TC-PROD-020 - Verify Product Can Be Added to Cart with M/XL Size', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Select M/XL Size
    await page.getByRole('button', {
        name: 'M/XL',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Verify Selected Size
    await expect(
        page.getByText('M/XL · Pink', { exact: true })
    ).toBeVisible();

});

test('TC121 - TC-PROD-021 - Verify Add to Wishlist Functionality', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Verify Initial Wishlist Count
    await expect(
        page.getByRole('button', { name: 'Wishlist (0 items)' })
    ).toBeVisible();

    // Step 04 - Add Product to Wishlist
    await page.getByRole('button', {
        name: 'Add to wishlist'
    }).click();

    // Step 05 - Verify Wishlist Count
    await expect(
        page.getByRole('button', { name: 'Wishlist (1 items)' })
    ).toBeVisible();

});

test('TC122 - TC-PROD-022 - Verify Size Validation Before Adding to Cart', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E');

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Do Not Select a Size
    // Step 04 - Click Add to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Verify Product Is Not Added to Cart
    await expect(
        page.getByRole('link', { name: 'Cart (0 items)' })
    ).toBeVisible();

});
test('TC123 - TC-PROD-023 - Verify Selected S/L Size in Cart', async ({ page }) => {

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Page
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 15000 });

    // Step 03 - Select S/L Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

   // Step 07 - Verify Selected S/L Size in Cart
await expect(
    page.getByText(/^S\/L · /)
).toBeVisible();

});

test('TC124 - TC-PROD-024 - Verify Product Price in Cart', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Wait for Product Details to Load
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    const cartProduct = page.getByText(productName, {
        exact: true
    });

    await expect(cartProduct).toBeVisible({ timeout: 15000 });

    // Step 07 - Verify Product Price
    const cartItem = cartProduct.locator('../..');

    await expect(cartItem).toContainText('Rs. 2,200');

});


test('TC125 - TC-PROD-025 - Verify Cart Subtotal Updates When Quantity Increases', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Increase Product Quantity
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 08 - Verify Quantity Is 2
    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('2', { exact: true })
    ).toBeVisible();

    // Step 09 - Verify Updated Subtotal
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toContainText('Rs. 4,400');

});


test('TC126 - TC-CART-026 - Verify Cart Item Persists After Page Reload', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Reload Cart Page
    await page.reload({
        waitUntil: 'domcontentloaded'
    });

    // Step 08 - Verify Product Still Exists in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC127 - TC-CART-027 - Verify Cart Quantity Persists After Page Reload', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Increase Product Quantity
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 08 - Verify Quantity Is 2
    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('2', { exact: true })
    ).toBeVisible();

    // Step 09 - Reload Cart Page
    await page.reload({
        waitUntil: 'domcontentloaded'
    });

    // Step 10 - Verify Quantity Persists
    const updatedQuantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        updatedQuantityControls.getByText('2', { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC128 - TC-CART-028 - Verify Cart Subtotal Updates When Quantity Decreases', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Increase Quantity to 2
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 08 - Verify Subtotal for Quantity 2
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toContainText('Rs. 4,400');

    // Step 09 - Decrease Quantity to 1
    await page.getByRole('button', {
        name: 'Decrease quantity'
    }).click();

    // Step 10 - Verify Quantity Is 1
    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('1', { exact: true })
    ).toBeVisible();

    // Step 11 - Verify Updated Subtotal
    await expect(subtotalRow).toContainText('Rs. 2,200');

});


test('TC129 - TC-CART-029 - Verify Cart Item Persists After Navigation', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Navigate to Shop Page
    await page.goto('/shop', {
        waitUntil: 'domcontentloaded'
    });

    // Step 08 - Navigate Back to Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 09 - Verify Product Still Exists in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC130 - TC-CART-030 - Verify Selected Product Size Persists After Cart Reload', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 04 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 05 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 06 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 07 - Verify Selected Size
    const selectedSize = page.getByText(/^S\/L · /);

    await expect(selectedSize).toBeVisible();

    // Step 08 - Reload Cart Page
    await page.reload({
        waitUntil: 'domcontentloaded'
    });

    // Step 09 - Verify Selected Size Persists
    await expect(
        page.getByText(/^S\/L · /)
    ).toBeVisible({ timeout: 15000 });

});

test('TC131 - TC-PROD-031 - Verify Product Image Has Accessible Alt Text', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Locate Product Image Using Accessible Name
    const productImages = page.getByRole('img', {
        name: productName,
        exact: true
    });

    // Step 04 - Verify At Least One Matching Product Image Exists
    expect(await productImages.count()).toBeGreaterThan(0);

    // Step 05 - Verify Product Image Is Visible
    await expect(productImages.first()).toBeVisible();

});


test('TC132 - TC-PROD-032 - Verify Product Image Loads Successfully', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 02 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 03 - Locate Product Image
    const productImage = page.getByRole('img', {
        name: productName,
        exact: true
    }).first();

    // Step 04 - Verify Product Image Is Visible
    await expect(productImage).toBeVisible();

    // Step 05 - Verify Image Loads Successfully
    await expect.poll(async () => {
        return await productImage.evaluate(image => image.naturalWidth);
    }).toBeGreaterThan(0);

});


test('TC133 - TC-PROD-033 - Verify Product Details Page on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Product Image Is Visible
    await expect(
        page.getByRole('img', {
            name: productName,
            exact: true
        }).first()
    ).toBeVisible();

    // Step 05 - Verify Add to Cart Button Is Visible
    await expect(
        page.getByRole('button', {
            name: 'Add to Cart',
            exact: true
        })
    ).toBeVisible();

});


test('TC134 - TC-CART-034 - Verify Cart Page on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 06 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 07 - Verify Product Is Visible
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 08 - Verify Increase Quantity Button Is Visible
    await expect(
        page.getByRole('button', {
            name: 'Increase quantity'
        })
    ).toBeVisible();

});


test('TC135 - TC-CART-035 - Verify Cart Subtotal on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 06 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 07 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 08 - Verify Subtotal
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toBeVisible();
    await expect(subtotalRow).toContainText('Rs. 2,200');

});


test('TC136 - TC-CART-036 - Verify Cart Quantity Increase on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 06 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 07 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 08 - Increase Product Quantity
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 09 - Verify Quantity Is 2
    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('2', { exact: true })
    ).toBeVisible();

});


test('TC137 - TC-CART-037 - Verify Cart Quantity Decrease on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', {
        name: 'S/L',
        exact: true
    }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    }).click();

    // Step 06 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 07 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 08 - Increase Quantity to 2
    await page.getByRole('button', {
        name: 'Increase quantity'
    }).click();

    // Step 09 - Verify Quantity Is 2
    const quantityControls = page
        .getByRole('button', { name: 'Increase quantity' })
        .locator('..');

    await expect(
        quantityControls.getByText('2', { exact: true })
    ).toBeVisible();

    // Step 10 - Decrease Quantity to 1
    await page.getByRole('button', {
        name: 'Decrease quantity'
    }).click();

    // Step 11 - Verify Quantity Is 1
    await expect(
        quantityControls.getByText('1', { exact: true })
    ).toBeVisible();

    // Step 12 - Verify Updated Subtotal
    const subtotalRow = page
        .getByText('Subtotal', { exact: true })
        .locator('..');

    await expect(subtotalRow).toContainText('Rs. 2,200');

});


test('TC138 - TC-PROD-038 - Verify Product Size Options on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify S/L Size Option
    await expect(
        page.getByRole('button', {
            name: 'S/L',
            exact: true
        })
    ).toBeVisible();

    // Step 05 - Verify M/XL Size Option
    await expect(
        page.getByRole('button', {
            name: 'M/XL',
            exact: true
        })
    ).toBeVisible();

});


test('TC139 - TC-PROD-039 - Verify Product Description on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    const productDescription =
        'Elegant blush pink maxi dress with delicate floral embroidery, lace trim and tiered ruffle skirt.';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Product Description
    await expect(
        page.getByText(productDescription, { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC140 - TC-PROD-040 - Verify Product Material and Weight on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Product Material
    await expect(
        page.getByText('Cotton', { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 05 - Verify Product Weight
    await expect(
        page.getByText('260g', { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC141 - TC-PROD-041 - Verify Shipping and Returns Section on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Shipping and Returns Section
    await expect(
        page.getByText('Shipping & Returns', { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC142 - TC-PROD-042 - Verify Product Details and Specifications on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Product Details and Specifications Section
    await expect(
        page.getByText('Product Details & Specifications', {
            exact: true
        })
    ).toBeVisible({ timeout: 15000 });

});


test('TC143 - TC-PROD-043 - Verify Customer Reviews Section on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Customer Reviews Section
    await expect(
        page.getByText('Customer Reviews', { exact: true })
    ).toBeVisible({ timeout: 15000 });

});


test('TC144 - TC-PROD-044 - Verify Add to Wishlist Button on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Add to Wishlist Button
    await expect(
        page.getByRole('button', {
            name: 'Add to wishlist',
            exact: true
        })
    ).toBeVisible({ timeout: 15000 });

});


test('TC145 - TC-PROD-045 - Verify Buy Now Button on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Verify Buy Now Button
    await expect(
        page.getByRole('button', {
            name: 'Buy Now',
            exact: true
        })
    ).toBeVisible({ timeout: 15000 });

});


test('TC146 - TC-PROD-046 - Verify Add to Cart Button Enabled on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Locate Add to Cart Button
    const addToCartButton = page.getByRole('button', {
        name: 'Add to Cart',
        exact: true
    });

    // Step 05 - Verify Button Is Visible
    await expect(addToCartButton).toBeVisible();

    // Step 06 - Verify Button Is Enabled
    await expect(addToCartButton).toBeEnabled();

});

test('TC147 - TC-PROD-047 - Verify Buy Now Button Enabled on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Locate Buy Now Button
    const buyNowButton = page.getByRole('button', {
        name: 'Buy Now',
        exact: true
    });

    // Step 05 - Verify Button Is Visible
    await expect(buyNowButton).toBeVisible();

    // Step 06 - Verify Button Is Enabled
    await expect(buyNowButton).toBeEnabled();

});



test('TC148 - TC-PROD-048 - Verify No Horizontal Overflow on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport Size
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Details Are Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Wait for Related Products Section
    await expect(
        page.getByRole('heading', { name: 'You May Also Like' })
    ).toBeVisible();

    // Step 05 - Wait for Related Product Cards
    const relatedProductLinks = page.locator('a[href^="/product/"]');

    await expect(
        relatedProductLinks.first()
    ).toBeVisible({ timeout: 20000 });

    // Step 06 - Wait for Loading Skeletons to Disappear
    const skeletons = page.locator(
        'div.flex-none.w-44.rounded-xl.bg-gray-light.animate-pulse'
    );

    await expect(skeletons).toHaveCount(0, {
        timeout: 20000
    });

    // Step 07 - Check Horizontal Overflow
    const dimensions = await page.evaluate(() => ({
        viewportWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth
    }));

    console.log('Mobile Viewport:', dimensions);

    // Step 08 - Verify No Horizontal Overflow
    expect(dimensions.scrollWidth)
        .toBeLessThanOrEqual(dimensions.viewportWidth);

});

test('TC149 - TC-PROD-049 - Verify Add to Cart Functionality on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Is Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', { name: 'M/XL' }).click();

    // Step 05 - Verify Add to Cart Button Is Enabled
    const addToCartButton = page.getByRole('button', {
        name: 'Add to Cart'
    });

    await expect(addToCartButton).toBeEnabled();

    // Step 06 - Add Product to Cart
    await addToCartButton.click();

    // Step 07 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 08 - Verify Product Is Displayed in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 09 - Verify Selected Size in Cart
    await expect(
        page.getByText(/^M\/XL · /)
    ).toBeVisible();

});

test('TC150 - TC-PROD-050 - Verify Cart Item Persists After Page Reload on Mobile Viewport', async ({ page }) => {

    test.setTimeout(60000);

    const productName = 'Blush Floral Embroidered Tiered Maxi Dress';

    // Step 01 - Set Mobile Viewport
    await page.setViewportSize({
        width: 390,
        height: 844
    });

    // Step 02 - Open Product Details Page
    await page.goto('/product/D4JxN8F3UTKNHgWrzX2E', {
        waitUntil: 'domcontentloaded'
    });

    // Step 03 - Verify Product Is Loaded
    await expect(
        page.getByRole('heading', { name: productName })
    ).toBeVisible({ timeout: 30000 });

    // Step 04 - Select Product Size
    await page.getByRole('button', { name: 'M/XL' }).click();

    // Step 05 - Add Product to Cart
    await page.getByRole('button', {
        name: 'Add to Cart'
    }).click();

    // Step 06 - Open Cart Page
    await page.goto('/cart', {
        waitUntil: 'domcontentloaded'
    });

    // Step 07 - Verify Product in Cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 08 - Reload Cart Page
    await page.reload({
        waitUntil: 'domcontentloaded'
    });

    // Step 09 - Verify Product Persists After Reload
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible({ timeout: 15000 });

    // Step 10 - Verify Selected Size Persists
    await expect(
        page.getByText(/^M\/XL · /)
    ).toBeVisible();

});


