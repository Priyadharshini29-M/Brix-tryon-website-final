<?php
$base = '/assets/img/examples';
$women = "$base/women-shopper.png";
$men = "$base/mens-shopper.png";

$raw = [
    ['Crop Top & Jeans', 'Casual', 'M', 'crop-top', 'brix-try-on-crop-top', $women],
    ['Party Wear', 'Evening and bridal', 'M', 'partywear', 'brix-try-on-partywear', $women],
    ['Jumpsuit', 'Casual', 'M', 'jumpsuit', 'brix-try-on-jumpsuit', $women],
    ['Pleated Skirt', 'Casual', 'S', 'skirt', 'brix-try-on-skirt', $women],
    ['Sharara', 'Ethnic wear', 'L', 'sharara', 'brix-try-on-sharara', $women],
    ['Bridal Gown', 'Evening and bridal', 'M', 'bridal-gown', 'brix-try-on-bridal-gown', $women],
    ['Kurta Set', 'Ethnic wear', 'S', 'kurta-set', 'brix-tryon-kurta-set', $women],
    ['Casual Wear', 'Casual', 'M', 'casual-wear', 'brix-try-on-casual-wear', $women],
    ['Sports Wear', 'Casual', 'S', 'sports-wear', 'brix-try-on-sports-wear', $women],
    ['Suit', 'Tailoring', 'M', 'suit', 'brix-tryon-suit', $men],
    ['Sherwani', 'Ethnic wear', 'L', 'sherwani', 'brix-tryon-sherwani', $men],
    ['Veshti', 'Ethnic wear', 'M', 'veshti', 'brix-tryon-veshti', $men],
    ["Men's Casual Wear", 'Casual', 'L', 'casualwear', 'brix-tryon-casualwear', $men],
    ["Men's Sports Wear", 'Casual', 'M', 'sportswear', 'brix-tryon-sportswear', $men],
    ['Cargo Pants', 'Casual', 'L', 'cargo-pants', 'brix-try-on-cargo-pants', $men],
    ['Hoodie', 'Casual', 'L', 'hoodie', 'brix-try-on-hoodie', $men],
    ['Baggy Jeans', 'Casual', 'L', 'baggy-jeans', 'brix-try-on-baggy-jeans', $men],
];

return [
    'categories' => ['All', 'Tailoring', 'Evening and bridal', 'Ethnic wear', 'Casual'],
    'examples' => array_map(fn($r) => [
        'slug' => $r[3],
        'title' => $r[0],
        'category' => $r[1],
        'size' => $r[2],
        'garment' => "$base/{$r[3]}.png",
        'looks' => [['shopper' => $r[5], 'tryon' => "$base/{$r[4]}.png"]],
    ], $raw),
];
