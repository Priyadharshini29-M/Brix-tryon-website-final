<?php
require_once __DIR__ . '/../../legal.php';
$L = data('legal')['links'];

$titles = ['Overview', 'Eligibility', 'Merchant Responsibilities', 'AI Try-On Results', 'Subscription & Billing', 'Usage Limits', 'Intellectual Property', 'Uploaded Content', 'Availability', 'Liability', 'Indemnification', 'Termination', 'Modifications', 'Governing Law', 'Contact'];
$sections = [];
foreach ($titles as $i => $t) {
    $sections[] = ['s' . ($i + 1), $t];
}

legal_open([
    'title' => 'Terms of Service',
    'updated' => 'May 19, 2026',
    'intro' => 'These Terms of Service (“Terms”) govern your access to and use of the Brix-Tryon application and services. By installing or using Brix-Tryon, you agree to these Terms.',
    'sections' => $sections,
]);

lg_section_open(1, 'Overview');
lg_p('Brix-Tryon provides AI-powered virtual try-on functionality for Shopify merchants, including storefront widgets, analytics, variant mapping, and related services.');
lg_section_close();

lg_section_open(2, 'Eligibility');
lg_p('You must:');
lg_list(['Be legally capable of entering into agreements', 'Have a valid Shopify store', 'Comply with Shopify’s policies and applicable laws']);
lg_section_close();

lg_section_open(3, 'Merchant Responsibilities');
lg_p('Merchants are responsible for:');
lg_list(['Ensuring lawful operation of their stores', 'Providing accurate product information', 'Obtaining necessary customer consents', 'Maintaining compliance with privacy regulations', 'Properly configuring Brix-Tryon features']);
lg_callout('Important', 'Merchants must not use Brix-Tryon for unlawful, deceptive, harmful, or abusive purposes.');
lg_section_close();

lg_section_open(4, 'AI Try-On Results');
lg_p('Brix-Tryon generates AI-enhanced virtual try-on images for visualization purposes only.');
lg_sub('Disclaimer');
lg_list([
    'Results may vary depending on uploaded photos and product imagery.',
    'Brix-Tryon does not guarantee exact real-world fit, sizing accuracy, or appearance.',
    'AI-generated outputs are intended for customer experience enhancement only.',
], 'info');
lg_section_close();

lg_section_open(5, 'Subscription & Billing');
lg_p('Brix-Tryon offers subscription-based pricing plans.');
lg_sub('Billing Terms');
lg_list([
    'Subscription fees are billed through Shopify.',
    'Fees are non-refundable unless required by law.',
    'Additional try-on usage may incur extra charges based on plan limits.',
    'Pricing may change with prior notice.',
    'Failure to pay may result in service suspension.',
]);
lg_section_close();

lg_section_open(6, 'Usage Limits');
lg_p('Each pricing plan includes monthly try-on limits. Excessive abuse, automated misuse, or fraudulent activity may result in:');
lg_list(['Rate limiting', 'Temporary suspension', 'Permanent account termination'], 'warn');
lg_section_close();

lg_section_open(7, 'Intellectual Property');
echo '<div class="lg-split"><div><h3>Brix-Tryon retains</h3>';
lg_list(['Software', 'Branding', 'AI systems', 'Widgets', 'Dashboard interfaces', 'Technology infrastructure'], 'dot');
echo '</div><div><h3>Merchants retain</h3>';
lg_list(['Products', 'Branding', 'Store content'], 'dot');
echo '</div></div>';
lg_section_close();

lg_section_open(8, 'Customer Uploaded Content');
lg_p('Customers and merchants are responsible for ensuring uploaded images:');
lg_list(['Do not infringe third-party rights', 'Are lawful and appropriate', 'Do not contain harmful or illegal material']);
lg_p('Brix-Tryon reserves the right to block abusive or prohibited content.');
lg_section_close();

lg_section_open(9, 'Availability of Service');
lg_p('We strive to maintain reliable service but do not guarantee uninterrupted availability. Service interruptions may occur due to:');
lg_list(['Maintenance', 'Third-party failures', 'Network issues', 'Infrastructure outages'], 'clock');
lg_section_close();

lg_section_open(10, 'Limitation of Liability');
lg_p('To the maximum extent permitted by law, Brix-Tryon shall not be liable for:');
lg_list(['Lost profits', 'Business interruption', 'Data loss', 'Indirect or consequential damages', 'Customer disputes related to try-on results'], 'minus');
lg_p('Use of Brix-Tryon is at the merchant’s own risk.');
lg_section_close();

lg_section_open(11, 'Indemnification');
lg_p('You agree to indemnify and hold Brix-Tryon harmless from claims arising from:');
lg_list(['Your store operations', 'Violation of laws', 'Customer disputes', 'Misuse of the app', 'Uploaded content']);
lg_section_close();

lg_section_open(12, 'Termination');
lg_p('We may suspend or terminate access if:');
lg_list(['These Terms are violated', 'Fraudulent activity is detected', 'Shopify access is revoked', 'Required payments are not made'], 'warn');
lg_p('Merchants may uninstall the app at any time.');
lg_section_close();

lg_section_open(13, 'Modifications');
lg_p('We may update these Terms periodically. Continued use of Brix-Tryon after updates constitutes acceptance of the revised Terms.');
lg_section_close();

lg_section_open(14, 'Governing Law');
lg_p('These Terms shall be governed by applicable laws in the jurisdiction where Brix-Tryon operates, unless otherwise required by local law.');
lg_section_close();

lg_section_open(15, 'Contact Information');
lg_contact();
lg_section_close();

legal_close([
    [$L['privacy'], 'Also read the Privacy Policy', true],
    [$L['home'], 'Return to Home'],
]);
